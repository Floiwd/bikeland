// Affichage PixiJS : fond peint, bâtiments et riders en sprites isométriques, tri en profondeur.
import { Application, Assets, Container, Graphics, Sprite, Text, Texture, type TextStyleOptions } from 'pixi.js'
import art from './art.json'
import { PISTES, ROAD, SPOTS, WORLD_H, WORLD_W, elementById, pathLength, pointAt, type BuildingId } from './data'
import type { Engine } from './engine'
import { upgradeValue } from './sim'

const LEVEL_COLOR = { verte: 0x2e9e4f, bleue: 0x2f6fd6 }
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
const txt = (text: string, style: TextStyleOptions) => new Text({ text, style: { fontFamily: FONT, ...style } })
const flat = (pts: { x: number; y: number }[]) => pts.flatMap((p) => [p.x, p.y])

type SpriteKey = keyof typeof art.sprites
const ART_SCALE = 0.5 // sprites dessinés à l'échelle du fond (×2)
const RIDER_SCALE = 1.35
const BUILDING_SCALE = 0.72 // bâtiments un peu agrandis : le village a de la place
const RIDER_KEYS: SpriteKey[] = ['rider1', 'rider2', 'rider3', 'rider4', 'rider5', 'rider6']

export async function createScene(engine: Engine, parent: HTMLElement, onProgress?: (p: number) => void): Promise<() => void> {
  const app = new Application()
  await app.init({
    resizeTo: parent,
    backgroundAlpha: 0,
    antialias: true,
    resolution: Math.min(window.devicePixelRatio || 1, 2),
    autoDensity: true,
  })

  // ---------- Chargement des images ----------
  const base = import.meta.env.BASE_URL + 'art/'
  const files: Record<string, string> = { background: base + art.background.webp }
  for (const [k, v] of Object.entries(art.sprites)) files[k] = base + v.file
  const tex: Record<string, Texture> = {}
  const keys = Object.keys(files)
  let done = 0
  await Promise.all(
    keys.map(async (k) => {
      tex[k] = await Assets.load<Texture>(files[k])
      onProgress?.(++done / keys.length)
    }),
  )
  parent.appendChild(app.canvas)

  const world = new Container()
  app.stage.addChild(world)

  /** Sprite posé au sol : ancre au pied (ou au centre de la dalle si footCenter). */
  function placed(key: SpriteKey, x: number, y: number, scale = ART_SCALE, useFoot = true) {
    const def = art.sprites[key] as { anchor: number[]; footCenter?: number[] }
    const sp = new Sprite(tex[key])
    const a = useFoot && def.footCenter ? def.footCenter : def.anchor
    sp.anchor.set(a[0], a[1])
    sp.scale.set(scale)
    sp.position.set(x, y)
    return sp
  }

  // ---------- Fond ----------
  const bg = new Sprite(tex.background)
  bg.width = WORLD_W
  bg.height = WORLD_H
  bg.eventMode = 'static'
  // glisser pour faire défiler horizontalement ; un simple tap ferme les panneaux
  let drag: { x: number; wx: number; moved: boolean } | null = null
  bg.on('pointerdown', (e) => { drag = { x: e.global.x, wx: world.x, moved: false } })
  app.stage.eventMode = 'static'
  app.stage.on('pointermove', (e) => {
    if (!drag) return
    const dx = e.global.x - drag.x
    if (Math.abs(dx) > 8) drag.moved = true
    if (drag.moved) { world.x = drag.wx + dx; clampPan() }
  })
  const endDrag = () => { if (drag && !drag.moved) engine.select(null); drag = null }
  app.stage.on('pointerup', endDrag)
  app.stage.on('pointerupoutside', endDrag)
  world.addChild(bg)

  const overlay = new Graphics()
  world.addChild(overlay)
  const signs = new Container()
  world.addChild(signs)
  const slotsLayer = new Container()
  world.addChild(slotsLayer)

  // couche triée en profondeur (bâtiments, éléments, riders, navette)
  const depth = new Container()
  depth.sortableChildren = true
  world.addChild(depth)

  // ---------- Bâtiments ----------
  function makeBuilding(id: BuildingId | 'location' | 'parking', key: SpriteKey, x: number, y: number, label?: string) {
    const c = new Container()
    c.addChild(placed(key, 0, 0, BUILDING_SCALE))
    if (label) {
      const t = txt(label, { fontSize: 13, fontWeight: '700', fill: 0xffffff, stroke: { color: 0x1d2b1f, width: 3 } })
      t.anchor.set(0.5, 0)
      t.position.set(0, 6)
      c.addChild(t)
    }
    c.position.set(x, y)
    c.zIndex = y
    c.eventMode = 'static'
    c.cursor = 'pointer'
    c.on('pointertap', (e) => {
      e.stopPropagation()
      if (id === 'location') engine.showToast('Location de vélos : dans une prochaine version')
      else if (id === 'parking') engine.showToast('Parking : les riders arrivent ici')
      else engine.select({ type: 'building', id })
    })
    depth.addChild(c)
    return c
  }
  makeBuilding('parking', 'parking', SPOTS.parking.x, SPOTS.parking.y)
  makeBuilding('caisse', 'caisse', SPOTS.caisse.x, SPOTS.caisse.y, 'Caisse')
  makeBuilding('location', 'location', SPOTS.location.x, SPOTS.location.y)
  makeBuilding('cafe', 'cafe', SPOTS.cafe.x, SPOTS.cafe.y, 'Café')
  makeBuilding('navette', 'navette', SPOTS.navetteBase.x, SPOTS.navetteBase.y, 'Navette')

  // ---------- Riders ----------
  const pool: { sp: Sprite; lastX: number }[] = []

  // ---------- Navette ----------
  const van = new Container()
  const vanSp = placed('minibus', 0, 0, ART_SCALE * 0.85, false)
  van.addChild(vanSp)
  const vanCount = txt('', { fontSize: 12, fontWeight: '800', fill: 0xffffff, stroke: { color: 0x000000, width: 3 } })
  vanCount.anchor.set(0.5, 1)
  vanCount.position.set(0, -34)
  van.addChild(vanCount)
  depth.addChild(van)

  // ---------- Bulles de récolte ----------
  const bubbles = new Container()
  world.addChild(bubbles)
  const floaters = new Container()
  world.addChild(floaters)
  function makeBubble(id: BuildingId, x: number, y: number) {
    const c = new Container()
    const g = new Graphics()
    const t = txt('', { fontSize: 15, fontWeight: '800', fill: 0x3a2a00 })
    t.anchor.set(0.5)
    c.addChild(g, t)
    c.position.set(x, y)
    c.eventMode = 'static'
    c.cursor = 'pointer'
    c.on('pointertap', (e) => {
      e.stopPropagation()
      const n = engine.collect(id)
      if (n > 0) floatText(`+${n.toLocaleString('fr-FR')} €`, x, y - 16)
    })
    bubbles.addChild(c)
    return { c, g, t, id, y }
  }
  const bubbleList = [
    makeBubble('caisse', SPOTS.caisse.x, SPOTS.caisse.y - 112),
    makeBubble('cafe', SPOTS.cafe.x - 30, SPOTS.cafe.y - 128),
  ]
  const managerBadges: Record<string, Text> = {}
  for (const b of bubbleList) {
    const t = txt('Gérant ✓', { fontSize: 12, fontWeight: '700', fill: 0xffffff, stroke: { color: 0x2f6b3a, width: 3 } })
    t.anchor.set(0.5)
    t.position.set(b.c.x, b.y + 6)
    t.visible = false
    world.addChild(t)
    managerBadges[b.id] = t
  }

  const floatList: { t: Text; life: number }[] = []
  function floatText(text: string, x: number, y: number) {
    const t = txt(text, { fontSize: 20, fontWeight: '800', fill: 0xfff3b0, stroke: { color: 0x3a2a00, width: 4 } })
    t.anchor.set(0.5)
    t.position.set(x, y)
    floaters.addChild(t)
    floatList.push({ t, life: 1.2 })
  }

  const night = new Graphics()
  night.rect(-3000, -3000, WORLD_W + 6000, 6000).fill(0x0b1630)
  night.alpha = 0
  night.eventMode = 'none'
  world.addChild(night)

  // ---------- Pistes : voiles, panneaux, pastilles, éléments ----------
  const elementSprites: Sprite[] = []
  let drawnVersion = -1
  function drawPistes() {
    const s = engine.state
    overlay.clear()
    signs.removeChildren().forEach((c) => c.destroy())
    slotsLayer.removeChildren().forEach((c) => c.destroy())
    for (const sp of elementSprites.splice(0)) sp.destroy()

    for (const def of PISTES) {
      const st = s.pistes[def.id]
      if (!st.open) {
        overlay.poly(flat(def.path.slice(0, -1)), false).stroke({ width: 26, color: 0x1e2a1a, alpha: 0.5, join: 'round', cap: 'round' })
      }
      const top = pointAt(def.path, 70)
      const sign = new Container()
      const sg = new Graphics()
      const label = st.open ? def.name : `${def.name} · ${def.unlockCost.toLocaleString('fr-FR')} €`
      const t = txt(label, { fontSize: 12, fontWeight: '700', fill: 0xffffff })
      t.anchor.set(0.5)
      const w = t.width + 14
      sg.roundRect(-w / 2, -11, w, 22, 7).fill(st.open ? LEVEL_COLOR[def.level] : 0x444444).stroke({ width: 2, color: 0xffffff })
      sign.addChild(sg, t)
      const off = def.id === 'myrtilles' ? { x: -30, y: 0 } : def.id === 'foret' ? { x: 40, y: 20 } : { x: 0, y: 60 }
      sign.position.set(top.x + off.x, top.y + off.y)
      sign.eventMode = 'static'
      sign.cursor = 'pointer'
      sign.on('pointertap', (e) => { e.stopPropagation(); engine.select({ type: 'piste', pisteId: def.id }) })
      signs.addChild(sign)

      if (!st.open) continue
      const len = pathLength(def.path)
      def.slots.forEach((frac, i) => {
        const p = pointAt(def.path, len * frac)
        const el = st.slots[i]
        if (el) {
          const sp = placed(el as SpriteKey, p.x, p.y, ART_SCALE * 0.8)
          sp.zIndex = p.y - 1
          sp.eventMode = 'static'
          sp.cursor = 'pointer'
          sp.on('pointertap', (e) => {
            e.stopPropagation()
            engine.showToast(`${elementById(el).name} (+${elementById(el).fun} de fun)`)
          })
          depth.addChild(sp)
          elementSprites.push(sp)
          return
        }
        const c = new Container()
        c.position.set(p.x, p.y)
        const g = new Graphics()
        g.circle(0, 0, 11).fill({ color: 0xffffff, alpha: 0.95 }).stroke({ width: 2.5, color: LEVEL_COLOR[def.level] })
        g.rect(-1.5, -6, 3, 12).fill(LEVEL_COLOR[def.level])
        g.rect(-6, -1.5, 12, 3).fill(LEVEL_COLOR[def.level])
        c.addChild(g)
        c.eventMode = 'static'
        c.cursor = 'pointer'
        c.hitArea = { contains: (x: number, y: number) => x * x + y * y < 24 * 24 }
        c.on('pointertap', (e) => {
          e.stopPropagation()
          const gp = c.toGlobal({ x: 0, y: 0 })
          engine.select({ type: 'slot', pisteId: def.id, slot: i, sx: gp.x, sy: gp.y })
        })
        slotsLayer.addChild(c)
      })
    }
    drawnVersion = engine.structVersion
  }

  // ---------- Mise en page ----------
  // remplit l'écran (rogne les côtés sur iPhone), défilement horizontal au doigt
  function clampPan() {
    const W = app.screen.width
    const minX = Math.min(0, W - WORLD_W * world.scale.x)
    world.x = Math.max(minX, Math.min(Math.max(0, (W - WORLD_W * world.scale.x) / 2), world.x))
  }
  function layout() {
    const W = app.screen.width, H = app.screen.height
    const scale = Math.max(Math.min(W / WORLD_W, H / WORLD_H), Math.min(H / WORLD_H, (W / WORLD_W) * 1.35))
    world.scale.set(scale)
    world.position.set((W - WORLD_W * scale) / 2, (H - WORLD_H * scale) / 2)
    clampPan()
  }
  layout()
  app.renderer.on('resize', layout)

  // ---------- Boucle ----------
  app.ticker.add((ticker) => {
    const dt = ticker.deltaMS / 1000
    engine.update(dt)
    const s = engine.state
    if (drawnVersion !== engine.structVersion) drawPistes()

    let n = 0
    for (const r of s.riders) {
      if (r.phase === 'inNavette') continue
      let e = pool[n]
      if (!e) {
        const sp = new Sprite()
        sp.anchor.set(0.5, 1)
        depth.addChild(sp)
        e = { sp, lastX: r.x }
        pool.push(e)
      }
      const sp = e.sp
      const key = RIDER_KEYS[r.id % RIDER_KEYS.length]
      if (sp.texture !== tex[key]) sp.texture = tex[key]
      sp.visible = true
      // les sprites regardent vers la gauche : on retourne quand le rider va à droite
      const dx = r.x - e.lastX
      const sc = ART_SCALE * RIDER_SCALE * (r.phase === 'riding' ? 1.1 : 1)
      const dir = Math.abs(dx) > 0.05 ? (dx > 0 ? -1 : 1) : Math.sign(sp.scale.x) || 1
      sp.scale.set(dir * sc, sc)
      e.lastX = r.x
      sp.position.set(r.x, r.y)
      sp.zIndex = r.y
      n++
    }
    for (let i = n; i < pool.length; i++) pool[i].sp.visible = false

    // navette
    const p = pointAt(ROAD, s.navette.dist)
    const ahead = pointAt(ROAD, s.navette.dist + (s.navette.phase === 'down' ? -6 : 6))
    van.position.set(p.x, p.y + 4)
    van.zIndex = p.y + 4
    if (Math.abs(ahead.x - p.x) > 0.5) vanSp.scale.x = (ahead.x > p.x ? -1 : 1) * Math.abs(vanSp.scale.x)
    vanCount.text = s.navette.passengers.length ? `${s.navette.passengers.length}/${upgradeValue(s, 'navette', 'places')}` : ''

    // bulles
    for (const b of bubbleList) {
      const bs = s.buildings[b.id]
      const cap = b.id === 'caisse' ? upgradeValue(s, 'caisse', 'coffre') : upgradeValue(s, 'cafe', 'caisse')
      const amount = Math.floor(bs.pending)
      b.c.visible = !bs.manager && amount > 0
      if (b.c.visible) {
        const full = amount >= cap
        const label = `${amount.toLocaleString('fr-FR')} €`
        if (b.t.text !== label) b.t.text = label
        const w = Math.max(50, b.t.width + 20)
        b.g.clear()
        b.g.roundRect(-w / 2, -15, w, 30, 15).fill(full ? 0xff7b5c : 0xffd23f).stroke({ width: 2.5, color: 0xffffff })
        b.g.poly([-6, 14, 6, 14, 0, 23]).fill(full ? 0xff7b5c : 0xffd23f)
        b.c.y = b.y + Math.sin(performance.now() / 250) * 2.5
      }
      managerBadges[b.id].visible = bs.manager
    }

    for (let i = floatList.length - 1; i >= 0; i--) {
      const f = floatList[i]
      f.life -= dt
      f.t.y -= 30 * dt
      f.t.alpha = Math.max(0, f.life / 1.2)
      if (f.life <= 0) { f.t.destroy(); floatList.splice(i, 1) }
    }

    const targetNight = s.dayOver > 0 ? 0.45 : 0
    night.alpha += (targetNight - night.alpha) * Math.min(1, dt * 3)
  })

  return () => {
    app.destroy(true, { children: true })
  }
}
