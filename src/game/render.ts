// Affichage PixiJS : fond peint, bâtiments et riders en sprites isométriques, tri en profondeur.
import { Application, Container, Graphics, Sprite, Text, Texture, type TextStyleOptions } from 'pixi.js'
import art from './art.json'
import { BG_FILE, BUILDINGS, FRICHES, LIFTS, REVENUE_BUILDINGS, LOTS, MAP, type LiftId, PISTES, ROAD, WORLD_H, WORLD_W, elementById, pathLength, pointAt, pointDirAt, type BuildingId } from './data'
import { loadTextures } from './assets'
import { Camera } from './camera'
import type { Engine } from './engine'
import { capOf, isBuilt, lotOf, parkLevel, upgradeValue } from './sim'

const LEVEL_COLOR = { verte: 0x2e9e4f, bleue: 0x2f6fd6, rouge: 0xd8342c, noire: 0x1b1b1b }
const FONT = 'Fredoka, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
const txt = (text: string, style: TextStyleOptions) => new Text({ text, resolution: 3, style: { fontFamily: FONT, ...style } })
const flat = (pts: { x: number; y: number }[]) => pts.flatMap((p) => [p.x, p.y])

type SpriteKey = keyof typeof art.sprites
const ART_SCALE = 0.5 // sprites dessinés à l'échelle du fond (×2)
const RIDER_SCALE = 1.35
const BUILDING_SCALE = 0.72 // bâtiments un peu agrandis : le village a de la place
const RIDER_KEYS: SpriteKey[] = ['rider1', 'rider2', 'rider3', 'rider4', 'rider5', 'rider6']

export async function createScene(engine: Engine, parent: HTMLElement, onProgress?: (p: number) => void): Promise<() => void> {
  // la police doit être prête avant de dessiner les textes du canvas
  try { await Promise.race([document.fonts.load('700 12px Fredoka'), new Promise((r) => setTimeout(r, 1500))]) } catch { /* police système */ }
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
  const files: Record<string, string> = { background: base + BG_FILE }
  for (const [k, v] of Object.entries(art.sprites)) files[k] = base + v.file
  for (const [id, f] of Object.entries(FRICHES)) files['friche-' + id] = base + f.file
  for (const p of PISTES) if (p.overlay) files['ov-' + p.id] = base + p.overlay.file
  const tex = await loadTextures(files, ['background'], onProgress)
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
  bg.position.set(MAP.x, MAP.y)
  bg.width = MAP.w
  bg.height = MAP.h
  bg.eventMode = 'static'
  const cam = new Camera(world, app.canvas, MAP)
  cam.insetBottom = 96 // barre de boutons
  /** tap qui ignore la fin d'un glissement de caméra */
  const onTap = (obj: Container, fn: () => void) => {
    obj.eventMode = 'static'
    obj.cursor = 'pointer'
    obj.on('pointertap', (e) => { e.stopPropagation(); if (!cam.dragged) fn() })
  }
  bg.on('pointertap', () => { if (!cam.dragged) engine.select(null) })
  world.addChild(bg)

  const overlay = new Graphics()
  world.addChild(overlay)
  const signs = new Container()
  world.addChild(signs)
  const slotsLayer = new Container()
  world.addChild(slotsLayer)
  // (calques des remontées ajoutés plus bas)

  // couche triée en profondeur (bâtiments, éléments, riders, navette)
  const depth = new Container()
  depth.sortableChildren = true
  world.addChild(depth)
  const liftsSlot = new Container()
  world.addChild(liftsSlot)

  // ---------- Emplacements et bâtiments (redessinés quand on achète ou construit) ----------
  const lotViews: Container[] = []
  const chantierBars: { g: Graphics; lotId: string; total: number }[] = []
  function drawLots() {
    for (const c of lotViews.splice(0)) c.destroy({ children: true, context: true })
    chantierBars.length = 0
    const s = engine.state
    for (const def of LOTS) {
      const st = s.lots[def.id]
      const c = new Container()
      c.position.set(def.x, def.y)
      c.zIndex = def.y
      if (st.building && st.buildLeft > 0) {
        c.addChild(placed('chantier', 0, 0, BUILDING_SCALE))
        const t = txt(`Chantier : ${BUILDINGS[st.building as BuildingId].name}`, { fontSize: 12, fontWeight: '700', fill: 0xffffff, stroke: { color: 0x1d2b1f, width: 3 } })
        t.anchor.set(0.5, 0)
        t.position.set(0, 8)
        c.addChild(t)
        const bar = new Graphics()
        c.addChild(bar)
        chantierBars.push({ g: bar, lotId: def.id, total: BUILDINGS[st.building as BuildingId].build!.time })
        onTap(c, () => engine.select({ type: 'lot', lotId: def.id }))
      } else if (st.building) {
        const key = st.building as SpriteKey
        c.addChild(placed(key, 0, 0, BUILDING_SCALE))
        const name = st.building === 'parking' ? '' : BUILDINGS[st.building].name
        if (name) {
          const t = txt(name, { fontSize: 12, fontWeight: '700', fill: 0xffffff, stroke: { color: 0x1d2b1f, width: 3 } })
          t.anchor.set(0.5, 0)
          t.position.set(0, 8)
          c.addChild(t)
          // pastille de niveau, visible sans toucher le bâtiment
          const bs = s.buildings[st.building as BuildingId]
          const lvl = 1 + Object.values(bs.levels).reduce((a, v) => a + v, 0)
          const max = 1 + BUILDINGS[st.building as BuildingId].upgrades.reduce((a, u) => a + u.costs.length, 0)
          const badge = new Container()
          const bg = new Graphics()
          bg.circle(0, 0, 12).fill(lvl >= max ? 0xffbf1f : 0x2f7d3c).stroke({ color: 0xffffff, width: 2.5 })
          badge.addChild(bg)
          const n = txt(lvl >= max ? 'M' : String(lvl), { fontSize: 14, fontWeight: '700', fill: lvl >= max ? 0x4a3209 : 0xffffff })
          n.anchor.set(0.5)
          badge.addChild(n)
          badge.position.set(-t.width / 2 - 14, 8 + t.height / 2)
          c.addChild(badge)
          if (bs.manager) {
            const m = new Graphics()
            m.star(0, 0, 5, 9, 4).fill(0xffd23f).stroke({ color: 0x6b3d00, width: 2 })
            m.position.set(t.width / 2 + 13, 8 + t.height / 2)
            c.addChild(m)
          }
        }
        const b = st.building
        onTap(c, () => (b === 'parking' ? engine.showToast('Parking : les riders arrivent ici') : engine.select({ type: 'building', id: b })))
      } else {
        // dalle libre : losange + panneau en bois
        const g = new Graphics()
        const w = 62, h = 32
        const locked = !st.owned && parkLevel(s) < def.level
        g.poly([0, -h, w, 0, 0, h, -w, 0]).fill({ color: st.owned ? 0xffe9a8 : 0xffffff, alpha: st.owned ? 0.35 : 0.15 })
          .stroke({ width: 2.5, color: st.owned ? 0xffd23f : 0xffffff, alpha: locked ? 0.4 : 0.9 })
        c.addChild(g)
        if (!st.owned) {
          const pan = placed('panneau', -30, 4, ART_SCALE * 0.9, false)
          pan.alpha = locked ? 0.6 : 1
          c.addChild(pan)
        }
        const label = st.owned ? '＋ Construire' : locked ? `Niveau ${def.level}` : `À vendre · ${def.price.toLocaleString('fr-FR')} €`
        const t = txt(label, { fontSize: 12, fontWeight: '800', fill: st.owned ? 0x3a2a00 : 0xffffff, stroke: { color: st.owned ? 0xffffff : 0x1d2b1f, width: 3 } })
        t.anchor.set(0.5)
        c.addChild(t)
        c.hitArea = { contains: (x: number, y: number) => Math.abs(x) / w + Math.abs(y) / h <= 1.1 }
        onTap(c, () => engine.select({ type: 'lot', lotId: def.id }))
        c.zIndex = def.y - 40 // reste sous les riders qui passent
      }
      depth.addChild(c)
      lotViews.push(c)
    }
  }

  // ---------- Riders ----------
  // chaque rider : une ombre au sol + le sprite du vélo, avec position lissée, inclinaison et rebond
  const shadowG = new Graphics().ellipse(16, 6, 14, 5).fill({ color: 0x000000, alpha: 0.28 })
  const shadowTex = app.renderer.generateTexture({ target: shadowG, resolution: 2 })
  type RiderView = { c: Container; body: Sprite; shadow: Sprite; x: number; y: number; vx: number; vy: number; dir: number; tilt: number; alpha: number; id: number; dust: number }
  const views = new Map<number, RiderView>()
  const free: RiderView[] = []
  function getView(id: number, x: number, y: number, skin?: string): RiderView {
    let v = views.get(id)
    if (v) return v
    v = free.pop()
    if (!v) {
      const c = new Container()
      const shadow = new Sprite(shadowTex)
      shadow.anchor.set(0.5)
      shadow.scale.set(0.5)
      const body = new Sprite()
      body.anchor.set(0.5, 0.92)
      c.addChild(shadow, body)
      depth.addChild(c)
      v = { c, body, shadow, x, y, vx: 0, vy: 0, dir: 1, tilt: 0, alpha: 0, id, dust: 0 }
    }
    Object.assign(v, { x, y, vx: 0, vy: 0, alpha: 0, id, tilt: 0, dust: 0 })
    v.body.texture = tex[skin && tex[skin] ? skin : RIDER_KEYS[id % RIDER_KEYS.length]]
    v.body.tint = skin === 'star5' ? 0xffb347 : skin === 'star6' ? 0x7fd3ff : 0xffffff
    v.c.visible = true
    views.set(id, v)
    return v
  }

  // poussière soulevée dans les descentes
  const dustLayer = new Container()
  world.addChild(dustLayer)
  const dustG = new Graphics().circle(8, 8, 7).fill(0xd8c3a0)
  const dustTex = app.renderer.generateTexture({ target: dustG, resolution: 1 })
  const dust: { sp: Sprite; life: number; vx: number; vy: number }[] = []
  function puff(x: number, y: number) {
    let d = dust.find((p) => p.life <= 0)
    if (!d) {
      if (dust.length > 160) return
      const sp = new Sprite(dustTex)
      sp.anchor.set(0.5)
      dustLayer.addChild(sp)
      d = { sp, life: 0, vx: 0, vy: 0 }
      dust.push(d)
    }
    d.life = 0.7
    d.vx = (Math.random() - 0.5) * 8
    d.vy = -4 - Math.random() * 6
    d.sp.position.set(x + (Math.random() - 0.5) * 4, y - 1)
    d.sp.visible = true
  }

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
    onTap(c, () => {
      const n = engine.collect(id)
      if (n > 0) floatText(`+${n.toLocaleString('fr-FR')} €`, c.x, c.y - 16)
    })
    bubbles.addChild(c)
    return { c, g, t, id, y }
  }
  const bubbleList = REVENUE_BUILDINGS.map((id) => makeBubble(id, 0, 0))
  const managerBadges: Record<string, Text> = {}
  for (const b of bubbleList) {
    const t = txt('Gérant ✓', { fontSize: 12, fontWeight: '700', fill: 0xffffff, stroke: { color: 0x2f6b3a, width: 3 } })
    t.anchor.set(0.5)
    t.visible = false
    world.addChild(t)
    managerBadges[b.id] = t
  }
  const BUBBLE_H: Record<string, number> = { caisse: 112, cafe: 128, location: 112, snack: 120, atelier: 118, boutique: 124, hebergement: 135 }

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
  const drone = placed('drone' as SpriteKey, 0, 0, ART_SCALE * 0.8, false)
  drone.visible = false
  drone.eventMode = 'none'
  let droneT = 0
  // halos des lampadaires, par-dessus la nuit, en mode additif
  const glowLayer = new Container()
  glowLayer.eventMode = 'none'
  world.addChild(glowLayer)
  world.addChild(drone)
  const glowTex = (() => {
    const cv = document.createElement('canvas')
    cv.width = cv.height = 128
    const g = cv.getContext('2d')!
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64)
    gr.addColorStop(0, 'rgba(255,230,160,0.95)')
    gr.addColorStop(0.35, 'rgba(255,200,110,0.45)')
    gr.addColorStop(1, 'rgba(255,180,80,0)')
    g.fillStyle = gr
    g.fillRect(0, 0, 128, 128)
    return Texture.from(cv)
  })()
  const lampSprites: Sprite[] = []

  // ---------- Pistes : voiles, panneaux, pastilles, éléments ----------
  const elementSprites: Sprite[] = []
  const overlaySprites: Sprite[] = []
  let drawnVersion = -1
  function drawPistes() {
    const s = engine.state
    overlay.clear()
    signs.removeChildren().forEach((c) => c.destroy({ children: true, context: true }))
    slotsLayer.removeChildren().forEach((c) => c.destroy({ children: true, context: true }))
    for (const sp of elementSprites.splice(0)) sp.destroy()

    for (const sp of overlaySprites.splice(0)) sp.destroy()
    for (const sp of lampSprites.splice(0)) sp.destroy()
    glowLayer.removeChildren().forEach((c) => c.destroy())
    // décor de course le jour d'une compétition
    if (s.competition && !s.competition.done && s.competition.day === s.totalDays) {
      const def = PISTES.find((p) => p.id === s.competition!.pisteId)!
      const a = def.path[0], z = def.path[def.path.length - 1]
      const len = pathLength(def.path)
      const add = (k: string, x: number, y: number, sc = ART_SCALE * 0.7) => {
        const sp = placed(k as SpriteKey, x, y, sc)
        sp.zIndex = y
        depth.addChild(sp)
        lampSprites.push(sp)
      }
      add('depart', a.x, a.y + 6)
      const near = pointAt(def.path, len - 40)
      add('arrivee', near.x, near.y + 4)
      add('tribune', near.x + 70, near.y + 20, ART_SCALE * 0.6)
      add('podium', near.x - 75, near.y + 26, ART_SCALE * 0.55)
      const mid = pointAt(def.path, len * 0.5)
      add('banderole', mid.x + 26, mid.y, ART_SCALE * 0.7)
      const mid2 = pointAt(def.path, len * 0.3)
      add('banderole', mid2.x - 26, mid2.y, ART_SCALE * 0.7)
    }
    for (const def of PISTES) {
      if (s.pistes[def.id].open && s.pistes[def.id].lit) {
        const len = pathLength(def.path)
        let side = 1
        for (let d = 50; d < len - 30; d += 95) {
          const p = pointDirAt(def.path, d)
          const nx = -p.dy, ny = p.dx
          const x = p.x + nx * 18 * side, y = p.y + ny * 18 * side
          side = -side
          const lamp = placed('lampadaire' as SpriteKey, x, y, ART_SCALE * 0.9, false)
          lamp.zIndex = y
          depth.addChild(lamp)
          lampSprites.push(lamp)
          const glow = new Sprite(glowTex)
          glow.anchor.set(0.5)
          glow.position.set(x, y - 22)
          glow.width = glow.height = 46
          glow.blendMode = 'add'
          glowLayer.addChild(glow)
          const pool = new Sprite(glowTex)
          pool.anchor.set(0.5)
          pool.position.set(x - nx * 10 * -side, y + 4)
          pool.width = 64
          pool.height = 30
          pool.blendMode = 'add'
          glowLayer.addChild(pool)
        }
      }
    }
    for (const def of PISTES) {
      const st = s.pistes[def.id]
      if (def.overlay) {
        const sp = new Sprite(tex['ov-' + def.id])
        sp.position.set(def.overlay.x, def.overlay.y)
        sp.width = def.overlay.w
        sp.height = def.overlay.h
        sp.alpha = st.open ? 1 : 0.4
        world.addChildAt(sp, world.getChildIndex(overlay))
        overlaySprites.push(sp)
      } else if (!st.open && FRICHES[def.id]) {
        const f = FRICHES[def.id]
        const sp = new Sprite(tex['friche-' + def.id])
        sp.position.set(f.x, f.y)
        sp.width = f.w
        sp.height = f.h
        world.addChildAt(sp, world.getChildIndex(overlay))
        overlaySprites.push(sp)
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
      const OFFS: Record<string, { x: number; y: number }> = { myrtilles: { x: -30, y: 0 }, foret: { x: 40, y: 20 }, lac: { x: 0, y: 60 } }
      const off = OFFS[def.id] ?? { x: 0, y: 10 }
      sign.position.set(top.x + off.x, top.y + off.y)
      onTap(sign, () => engine.select({ type: 'piste', pisteId: def.id }))
      signs.addChild(sign)

      if (!st.open) continue
      const len = pathLength(def.path)
      def.slots.forEach((frac, i) => {
        const p = pointAt(def.path, len * frac)
        const el = st.slots[i]
        if (el) {
          const sp = placed(el as SpriteKey, p.x, p.y, ART_SCALE * 0.8)
          sp.zIndex = p.y - 1
          onTap(sp, () => engine.showToast(`${elementById(el).name} (+${elementById(el).fun} de fun)`))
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
        c.hitArea = { contains: (x: number, y: number) => x * x + y * y < 24 * 24 }
        onTap(c, () => {
          const gp = c.toGlobal({ x: 0, y: 0 })
          engine.select({ type: 'slot', pisteId: def.id, slot: i, sx: gp.x, sy: gp.y })
        })
        slotsLayer.addChild(c)
      })
    }
    drawLifts()
    drawnVersion = engine.structVersion
  }

  // ---------- Remontées : gares, câble, pylônes, sièges qui défilent ----------
  const liftLayer = new Container()
  const seatLayer = new Container()
  liftsSlot.addChild(liftLayer, seatLayer)
  const liftSeats: { sp: Sprite; id: LiftId; k: number }[] = []
  function drawLifts() {
    liftLayer.removeChildren().forEach((c) => c.destroy({ children: true, context: true }))
    for (const sp of liftSeats.splice(0)) sp.sp.destroy()
    const s = engine.state
    for (const id of Object.keys(LIFTS) as LiftId[]) {
      const L = LIFTS[id]
      const piste = PISTES.find((p) => p.lift === id)
      if (!piste) continue
      const open = s.pistes[piste.id].open
      const a = open ? 1 : 0.45
      const cable = new Graphics()
      cable.moveTo(L.bottom.x, L.bottom.y - 30).lineTo(L.top.x, L.top.y - 30).stroke({ width: 1.2, color: 0x2a2a2a, alpha: 0.8 * a })
      liftLayer.addChild(cable)
      const len = Math.hypot(L.top.x - L.bottom.x, L.top.y - L.bottom.y)
      const n = Math.max(2, Math.floor(len / 140))
      for (let i = 1; i < n; i++) {
        const t = i / n
        const py = placed('pylone', L.bottom.x + (L.top.x - L.bottom.x) * t, L.bottom.y + (L.top.y - L.bottom.y) * t, ART_SCALE * 0.55, false)
        py.alpha = a
        py.zIndex = py.y
        depth.addChild(py)
        elementSprites.push(py)
      }
      for (const [key, p] of [[L.sprBas, L.bottom], [L.sprHaut, L.top]] as const) {
        const st = placed(key as SpriteKey, p.x, p.y, BUILDING_SCALE * 0.75)
        st.alpha = a
        st.zIndex = p.y
        onTap(st, () => engine.select({ type: 'building', id }))
        depth.addChild(st)
        elementSprites.push(st)
      }
      if (open && id === 'telesiege') {
        const count = Math.floor(len / 45)
        for (let k = 0; k < count; k++) {
          const sp = placed('siege', 0, 0, ART_SCALE * 0.5, false)
          sp.anchor.set(0.5, 0)
          seatLayer.addChild(sp)
          liftSeats.push({ sp, id, k: k / count })
        }
      }
    }
  }

  // ---------- Mise en page ----------
  // cadrage de départ : le parc entier en hauteur, centré sur le bas des pistes
  let first = true
  function layout() {
    const W = app.screen.width, H = app.screen.height
    const zoom = Math.max(Math.min(W / WORLD_W, H / WORLD_H), Math.min(H / WORLD_H, (W / WORLD_W) * 1.35))
    cam.resize(W, H, first, { x: WORLD_W / 2, y: WORLD_H / 2, zoom })
    first = false
  }
  layout()
  app.renderer.on('resize', layout)

  engine.toScreen = (x, y) => ({ x: world.x + x * cam.zoom, y: world.y + y * cam.zoom })

  let lastFocus = 0
  // ---------- Boucle ----------
  app.ticker.add((ticker) => {
    const dt = ticker.deltaMS / 1000
    engine.update(dt)
    const s = engine.state
    if (drawnVersion !== engine.structVersion) { drawPistes(); drawLots() }

    if (engine.focus && engine.focus.id !== lastFocus) { lastFocus = engine.focus.id; cam.flyTo(engine.focus.x, engine.focus.y) }
    cam.update(ticker.deltaMS)
    const now = performance.now() / 1000
    const k = 1 - Math.exp(-dt * 18) // lissage visuel
    const seen = new Set<number>()
    for (const r of s.riders) {
      if (r.phase === 'inNavette') continue
      seen.add(r.id)
      const v = getView(r.id, r.x, r.y, r.skin)
      // gros saut (embarquement, changement de lieu) : on recale sans glisser à travers la carte
      if (Math.hypot(r.x - v.x, r.y - v.y) > 60) { v.x = r.x; v.y = r.y }
      const nx = v.x + (r.x - v.x) * k, ny = v.y + (r.y - v.y) * k
      const ivx = (nx - v.x) / Math.max(dt, 1e-3), ivy = (ny - v.y) / Math.max(dt, 1e-3)
      v.vx += (ivx - v.vx) * Math.min(1, dt * 10)
      v.vy += (ivy - v.vy) * Math.min(1, dt * 10)
      v.x = nx; v.y = ny
      const speed = Math.hypot(v.vx, v.vy)
      const riding = r.phase === 'riding'
      // les sprites regardent vers la gauche : on retourne quand le rider va vers la droite
      if (Math.abs(v.vx) > 3) v.dir = v.vx > 0 ? -1 : 1
      // inclinaison : penche dans la pente et dans les virages
      const slope = speed > 2 ? Math.atan2(v.vy, Math.abs(v.vx) + 1e-3) : 0
      const targetTilt = riding ? -v.dir * Math.max(-0.35, Math.min(0.35, slope * 0.35)) : 0
      v.tilt += (targetTilt - v.tilt) * Math.min(1, dt * 6)
      // petit rebond sur les bosses du chemin, plus marqué en descente rapide
      const bob = speed > 2 ? Math.abs(Math.sin(now * (riding ? 14 : 8) + r.id)) * (riding ? 1.1 : 0.6) : 0
      // apparition / disparition en douceur au parking
      const fadeOut = r.phase === 'toParking' ? Math.min(1, Math.max(0, (r.pathLen - r.dist) / 25)) : 1
      v.alpha += (fadeOut - v.alpha) * Math.min(1, dt * 5)
      const sc = ART_SCALE * RIDER_SCALE * (riding ? 1.1 : 1)
      v.body.scale.set(v.dir * sc, sc)
      v.body.rotation = v.tilt
      v.body.y = -bob - (r.phase === 'inLift' && r.pisteId === 'rouge' ? 26 : 0)
      v.c.position.set(v.x, v.y)
      v.c.alpha = v.alpha
      v.c.zIndex = v.y
      if (riding && speed > 45) {
        v.dust += dt * speed * 0.08
        while (v.dust > 1) { v.dust -= 1; puff(v.x + v.dir * 5, v.y) }
      }
    }
    for (const [id, v] of views) {
      if (seen.has(id)) continue
      v.c.visible = false
      views.delete(id)
      free.push(v)
    }
    for (const d of dust) {
      if (d.life <= 0) continue
      d.life -= dt
      d.sp.x += d.vx * dt
      d.sp.y += d.vy * dt
      d.sp.alpha = Math.max(0, d.life / 0.7) * 0.6
      d.sp.scale.set(0.35 + (0.7 - d.life) * 0.9)
      if (d.life <= 0) d.sp.visible = false
    }

    // sièges du télésiège : boucle montante
    for (const st of liftSeats) {
      const L = LIFTS[st.id]
      const t = (st.k + now * 0.02) % 1
      st.sp.position.set(L.bottom.x + (L.top.x - L.bottom.x) * t, L.bottom.y - 30 + (L.top.y - L.bottom.y) * t)
    }
    for (const b of chantierBars) {
      const left = s.lots[b.lotId]?.buildLeft ?? 0
      const f = 1 - left / b.total
      b.g.clear()
      b.g.roundRect(-40, -96, 80, 9, 4).fill({ color: 0x000000, alpha: 0.55 })
      b.g.roundRect(-39, -95, 78 * Math.max(0, Math.min(1, f)), 7, 3).fill(0xffd23f)
    }

    // navette
    const p = pointAt(ROAD, s.navette.dist)
    const ahead = pointAt(ROAD, s.navette.dist + (s.navette.phase === 'down' ? -6 : 6))
    const moving = s.navette.phase !== 'loading'
    vanSp.y = moving ? -Math.abs(Math.sin(now * 9)) * 0.6 : 0
    van.position.set(p.x, p.y + 4)
    van.zIndex = p.y + 4
    if (Math.abs(ahead.x - p.x) > 0.5) vanSp.scale.x = (ahead.x > p.x ? -1 : 1) * Math.abs(vanSp.scale.x)
    vanCount.text = s.navette.passengers.length ? `${s.navette.passengers.length}/${upgradeValue(s, 'navette', 'places')}` : ''

    // bulles
    for (const b of bubbleList) {
      const bs = s.buildings[b.id]
      const lot = lotOf(s, b.id)
      const cap = capOf(s, b.id)
      const amount = Math.floor(bs.pending)
      if (lot) {
        b.c.x = lot.x
        b.y = lot.y - (BUBBLE_H[b.id] ?? 122)
        managerBadges[b.id].position.set(lot.x, b.y + 6)
      }
      b.c.visible = !!lot && isBuilt(s, b.id) && !bs.manager && amount > 0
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
      managerBadges[b.id].visible = !!lot && bs.manager
    }

    for (let i = floatList.length - 1; i >= 0; i--) {
      const f = floatList[i]
      f.life -= dt
      f.t.y -= 30 * dt
      f.t.alpha = Math.max(0, f.life / 1.2)
      if (f.life <= 0) { f.t.destroy(); floatList.splice(i, 1) }
    }

    // drone de la star vidéaste : suit son rider en vol
    const filmer = s.riders.find((r) => r.star === 'star5' && r.phase !== 'gone')
    drone.visible = !!filmer
    if (filmer) {
      droneT += dt
      drone.x += (filmer.x + 18 - drone.x) * Math.min(1, dt * 2)
      drone.y += (filmer.y - 46 + Math.sin(droneT * 3) * 4 - drone.y) * Math.min(1, dt * 2)
    }
    // la nuit tombe vers 18 h ; pendant les nocturnes le parc reste éclairé
    const dusk = Math.max(0, Math.min(1, (s.time - 17.5 * 60) / 75))
    const targetNight = s.dayOver > 0 ? 0.5 : dusk * 0.58
    night.alpha += (targetNight - night.alpha) * Math.min(1, dt * 3)
    glowLayer.alpha = Math.min(0.85, night.alpha * 1.3)
  })

  return () => {
    cam.destroy()
    app.destroy(true, { children: true })
  }
}
