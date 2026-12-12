// Affichage PixiJS : montagne, pistes, bâtiments, riders, navette.
// Graphismes en formes simples (provisoires, en attendant la direction artistique).
import { Application, Container, Graphics, Sprite, Text, Texture, type TextStyleOptions } from 'pixi.js'
import {
  MOUNTAIN, MOUNTAIN_SHADE, PISTES, ROAD, ROCKS, SPOTS, WORLD_H, WORLD_W,
  elementById, pathLength, pointAt, type BuildingId, type Pt,
} from './data'
import type { Engine } from './engine'
import { upgradeValue } from './sim'

const LEVEL_COLOR = { verte: 0x2e9e4f, bleue: 0x2f6fd6 }
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
const txt = (text: string, style: TextStyleOptions) => new Text({ text, style: { fontFamily: FONT, ...style } })

function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296
    return seed / 4294967296
  }
}
const flat = (pts: Pt[]) => pts.flatMap((p) => [p.x, p.y])

function distToPath(p: Pt, path: Pt[]): number {
  let best = Infinity
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1], b = path[i]
    const dx = b.x - a.x, dy = b.y - a.y
    const k = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy)))
    best = Math.min(best, Math.hypot(p.x - a.x - k * dx, p.y - a.y - k * dy))
  }
  return best
}
function insidePoly(p: Pt, poly: Pt[]) {
  let inside = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i], b = poly[j]
    if (a.y > p.y !== b.y > p.y && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) inside = !inside
  }
  return inside
}

/** Petit bâtiment isométrique : façade, côté, toit. */
function isoBox(g: Graphics, cx: number, by: number, w: number, d: number, h: number, wall: number, side: number, roof: number) {
  const hw = w / 2, dd = d / 2
  // façade avant gauche
  g.poly([cx - hw, by - dd / 2, cx, by, cx, by - h, cx - hw, by - dd / 2 - h]).fill(wall)
  // côté droit
  g.poly([cx, by, cx + hw, by - dd / 2, cx + hw, by - dd / 2 - h, cx, by - h]).fill(side)
  // toit
  g.poly([cx - hw, by - dd / 2 - h, cx, by - h, cx + hw, by - dd / 2 - h, cx, by - dd - h]).fill(roof)
}

export async function createScene(engine: Engine, parent: HTMLElement): Promise<() => void> {
  const app = new Application()
  await app.init({
    resizeTo: parent,
    background: '#9fd3ea',
    antialias: true,
    resolution: Math.min(window.devicePixelRatio || 1, 2),
    autoDensity: true,
  })
  parent.appendChild(app.canvas)

  const world = new Container()
  app.stage.addChild(world)

  // ---------- Décor fixe ----------
  const bg = new Graphics()
  bg.rect(-3000, -3000, WORLD_W + 6000, 6000).fill(0x9fd3ea)
  bg.circle(610, 120, 46).fill(0xffd166)
  // montagnes lointaines
  bg.poly([-100, 700, 120, 330, 260, 520, 420, 300, 600, 500, 760, 320, 900, 700]).fill(0xb7cfdc)
  bg.poly(flat(MOUNTAIN)).fill(0x6fae5a)
  bg.poly(flat(MOUNTAIN_SHADE)).fill(0x5a9549)
  bg.poly(flat(ROCKS)).fill(0x9c9a92)
  // sol du village
  bg.rect(-3000, 1040, WORLD_W + 6000, 3000).fill(0x7fb565)
  bg.poly([-20, 1070, 770, 1070, 770, 1040, -20, 1040]).fill(0x6fae5a)
  // lac
  bg.ellipse(105, 1008, 62, 20).fill(0x5fb0d8)
  bg.ellipse(105, 1004, 48, 13).fill(0x7cc4e6)
  // place, allées, parking
  bg.roundRect(20, 1205, 230, 110, 14).fill(0x8d8f93)
  for (let i = 0; i < 6; i++) bg.rect(38 + i * 36, 1215, 3, 34).fill(0xe8e8e8)
  bg.ellipse(SPOTS.plaza.x, SPOTS.plaza.y, 120, 46).fill(0xd9c49a)
  bg.moveTo(SPOTS.parking.x + 60, SPOTS.parking.y - 20).lineTo(SPOTS.plaza.x, SPOTS.plaza.y)
    .lineTo(SPOTS.navetteBoard.x, SPOTS.navetteBoard.y).stroke({ width: 26, color: 0xd9c49a, cap: 'round', join: 'round' })
  bg.moveTo(SPOTS.plaza.x, SPOTS.plaza.y).lineTo(SPOTS.cafeFront.x, SPOTS.cafeFront.y)
    .stroke({ width: 22, color: 0xd9c49a, cap: 'round' })
  bg.moveTo(SPOTS.pisteArrival.x, SPOTS.pisteArrival.y).lineTo(SPOTS.plaza.x, SPOTS.plaza.y)
    .stroke({ width: 18, color: 0xd9c49a, cap: 'round' })
  bg.eventMode = 'static'
  bg.on('pointertap', () => engine.select(null))
  world.addChild(bg)

  // route de la navette
  const road = new Graphics()
  road.poly(flat(ROAD), false).stroke({ width: 16, color: 0x6b6b6b, join: 'round', cap: 'round' })
  road.poly(flat(ROAD), false).stroke({ width: 2, color: 0xe8e2c8, join: 'round' })
  world.addChild(road)

  // arbres (évitent pistes, route et sommet)
  const trees = new Graphics()
  const rand = rng(42)
  const spots: Pt[] = []
  for (let i = 0; i < 900 && spots.length < 260; i++) {
    const p = { x: rand() * WORLD_W, y: 250 + rand() * 800 }
    if (!insidePoly({ x: p.x, y: p.y - 10 }, MOUNTAIN)) continue
    if (distToPath(p, ROAD) < 24) continue
    if (PISTES.some((d) => distToPath(p, d.path) < 24)) continue
    if (Math.hypot(p.x - 105, p.y - 1008) < 75) continue
    spots.push(p)
  }
  spots.sort((a, b) => a.y - b.y)
  for (const p of spots) {
    const s = 0.7 + rand() * 0.6
    trees.rect(p.x - 1.5 * s, p.y - 4 * s, 3 * s, 6 * s).fill(0x6b4a2b)
    trees.poly([p.x - 9 * s, p.y - 3 * s, p.x + 9 * s, p.y - 3 * s, p.x, p.y - 26 * s]).fill(rand() < 0.5 ? 0x2f6b3a : 0x3b7d45)
  }
  world.addChild(trees)

  // pistes (redessinées quand on aménage)
  const pistesG = new Graphics()
  world.addChild(pistesG)
  const signs = new Container()
  world.addChild(signs)

  // ---------- Bâtiments ----------
  const buildings = new Container()
  world.addChild(buildings)
  function makeBuilding(id: BuildingId, x: number, y: number, draw: (g: Graphics) => void, label: string) {
    const c = new Container()
    const g = new Graphics()
    draw(g)
    c.addChild(g)
    const t = txt(label, { fontSize: 20, fontWeight: '700', fill: 0xffffff, stroke: { color: 0x1d2b1f, width: 4 } })
    t.anchor.set(0.5)
    t.position.set(x, y + 22)
    c.addChild(t)
    c.eventMode = 'static'
    c.cursor = 'pointer'
    c.on('pointertap', (e) => { e.stopPropagation(); engine.select({ type: 'building', id }) })
    buildings.addChild(c)
    return c
  }
  makeBuilding('caisse', SPOTS.caisse.x, SPOTS.caisse.y, (g) => {
    isoBox(g, SPOTS.caisse.x, SPOTS.caisse.y + 18, 110, 60, 46, 0xe9dcc3, 0xcdbd9f, 0xb5523b)
    g.rect(SPOTS.caisse.x - 40, SPOTS.caisse.y - 18, 22, 16).fill(0x3b5b7a)
  }, 'Caisse')
  makeBuilding('cafe', SPOTS.cafe.x, SPOTS.cafe.y, (g) => {
    isoBox(g, SPOTS.cafe.x, SPOTS.cafe.y + 16, 120, 64, 44, 0xf2e6d0, 0xd8c7a8, 0x3f7f62)
    g.roundRect(SPOTS.cafe.x - 60, SPOTS.cafe.y + 22, 120, 34, 8).fill({ color: 0xb08a5c, alpha: 0.6 })
    for (let i = 0; i < 4; i++) g.circle(SPOTS.cafe.x - 42 + i * 28, SPOTS.cafe.y + 38, 6).fill(0xffffff)
  }, 'Café')
  makeBuilding('navette', SPOTS.navetteBase.x, SPOTS.navetteBase.y, (g) => {
    isoBox(g, SPOTS.navetteBase.x + 30, SPOTS.navetteBase.y + 10, 90, 50, 30, 0xd9d9d9, 0xbdbdbd, 0x4a6fa5)
  }, 'Navette')
  // gare d'arrivée au sommet (décor)
  const topG = new Graphics()
  isoBox(topG, SPOTS.navetteTop.x - 5, SPOTS.navetteTop.y + 6, 50, 30, 20, 0xd9d9d9, 0xbdbdbd, 0x4a6fa5)
  world.addChild(topG)

  // pastilles / éléments
  const slotsLayer = new Container()
  world.addChild(slotsLayer)

  // riders
  const riderLayer = new Container()
  world.addChild(riderLayer)
  const dot = new Graphics().circle(8, 8, 6).fill(0xffffff).circle(8, 8, 4.5).fill(0xffffff)
  const riderTex: Texture = app.renderer.generateTexture({ target: dot, resolution: 2 })
  const pool: Sprite[] = []

  // navette
  const van = new Container()
  const vanG = new Graphics()
  vanG.roundRect(-20, -14, 40, 22, 5).fill(0xf2c14e).roundRect(-14, -11, 28, 8, 2).fill(0x2d3f55)
  vanG.circle(-11, 9, 5).fill(0x222222).circle(11, 9, 5).fill(0x222222)
  van.addChild(vanG)
  const vanCount = txt('', { fontSize: 16, fontWeight: '800', fill: 0xffffff, stroke: { color: 0x000000, width: 3 } })
  vanCount.anchor.set(0.5, 1)
  vanCount.position.set(0, -16)
  van.addChild(vanCount)
  world.addChild(van)

  // bulles de récolte
  const bubbles = new Container()
  world.addChild(bubbles)
  const floaters = new Container()
  world.addChild(floaters)
  function makeBubble(id: BuildingId, x: number, y: number) {
    const c = new Container()
    const g = new Graphics()
    const t = txt('', { fontSize: 22, fontWeight: '800', fill: 0x3a2a00 })
    t.anchor.set(0.5)
    c.addChild(g, t)
    c.position.set(x, y)
    c.eventMode = 'static'
    c.cursor = 'pointer'
    c.on('pointertap', (e) => {
      e.stopPropagation()
      const n = engine.collect(id)
      if (n > 0) floatText(`+${n.toLocaleString('fr-FR')} €`, x, y - 20)
    })
    bubbles.addChild(c)
    return { c, g, t, id }
  }
  const bubbleCaisse = makeBubble('caisse', SPOTS.caisse.x, SPOTS.caisse.y - 78)
  const bubbleCafe = makeBubble('cafe', SPOTS.cafe.x, SPOTS.cafe.y - 76)
  const managerBadges: Record<string, Text> = {}
  for (const [id, p] of [['caisse', SPOTS.caisse], ['cafe', SPOTS.cafe]] as const) {
    const b = txt('Gérant ✓', { fontSize: 17, fontWeight: '700', fill: 0xffffff, stroke: { color: 0x2f6b3a, width: 4 } })
    b.anchor.set(0.5)
    b.position.set(p.x, p.y - 62)
    b.visible = false
    world.addChild(b)
    managerBadges[id] = b
  }

  const floatList: { t: Text; life: number }[] = []
  function floatText(text: string, x: number, y: number) {
    const t = txt(text, { fontSize: 28, fontWeight: '800', fill: 0xfff3b0, stroke: { color: 0x3a2a00, width: 5 } })
    t.anchor.set(0.5)
    t.position.set(x, y)
    floaters.addChild(t)
    floatList.push({ t, life: 1.2 })
  }

  // nuit (fin de journée)
  const night = new Graphics()
  night.rect(-3000, -3000, WORLD_W + 6000, 6000).fill(0x0b1630)
  night.alpha = 0
  night.eventMode = 'none'
  world.addChild(night)

  // ---------- Redessin des pistes et pastilles ----------
  let drawnVersion = -1
  function drawPistes() {
    const s = engine.state
    pistesG.clear()
    signs.removeChildren().forEach((c) => c.destroy())
    slotsLayer.removeChildren().forEach((c) => c.destroy())
    for (const def of PISTES) {
      const st = s.pistes[def.id]
      const pts = flat(def.path)
      if (st.open) {
        pistesG.poly(pts, false).stroke({ width: 20, color: LEVEL_COLOR[def.level], alpha: 0.9, join: 'round', cap: 'round' })
        pistesG.poly(pts, false).stroke({ width: 12, color: 0xb07a48, join: 'round', cap: 'round' })
      } else {
        pistesG.poly(pts, false).stroke({ width: 12, color: 0xffffff, alpha: 0.35, join: 'round', cap: 'round' })
      }
      // panneau en haut de piste
      const top = pointAt(def.path, 70)
      const sign = new Container()
      const sg = new Graphics()
      const label = st.open ? def.name : `${def.name} · ${def.unlockCost.toLocaleString('fr-FR')} €`
      const t = txt(label, { fontSize: 17, fontWeight: '700', fill: 0xffffff })
      t.anchor.set(0.5)
      const w = t.width + 18
      sg.roundRect(-w / 2, -14, w, 28, 8).fill(st.open ? LEVEL_COLOR[def.level] : 0x555555)
      sign.addChild(sg, t)
      const offset = def.id === 'myrtilles' ? -70 : def.id === 'foret' ? 75 : 0
      sign.position.set(top.x + offset, top.y - 6 + (def.id === 'lac' ? 40 : 0))
      sign.eventMode = 'static'
      sign.cursor = 'pointer'
      sign.on('pointertap', (e) => { e.stopPropagation(); engine.select({ type: 'piste', pisteId: def.id }) })
      signs.addChild(sign)

      if (!st.open) continue
      const len = pathLength(def.path)
      def.slots.forEach((frac, i) => {
        const p = pointAt(def.path, len * frac)
        const c = new Container()
        c.position.set(p.x, p.y)
        const g = new Graphics()
        const el = st.slots[i]
        if (el) drawElement(g, el)
        else {
          g.circle(0, 0, 15).fill({ color: 0xffffff, alpha: 0.95 }).stroke({ width: 3, color: LEVEL_COLOR[def.level] })
          g.rect(-2, -8, 4, 16).fill(LEVEL_COLOR[def.level])
          g.rect(-8, -2, 16, 4).fill(LEVEL_COLOR[def.level])
        }
        c.addChild(g)
        c.eventMode = 'static'
        c.cursor = 'pointer'
        c.hitArea = { contains: (x: number, y: number) => x * x + y * y < 26 * 26 }
        c.on('pointertap', (e) => {
          e.stopPropagation()
          if (el) {
            engine.showToast(`${elementById(el).name} (+${elementById(el).fun} de fun)`)
            return
          }
          const gp = c.toGlobal({ x: 0, y: 0 })
          engine.select({ type: 'slot', pisteId: def.id, slot: i, sx: gp.x, sy: gp.y })
        })
        slotsLayer.addChild(c)
      })
    }
    drawnVersion = engine.structVersion
  }

  function drawElement(g: Graphics, id: string) {
    switch (id) {
      case 'virage':
        g.arc(0, 0, 13, Math.PI * 0.9, Math.PI * 2.1).stroke({ width: 7, color: 0x8a5a32 })
        break
      case 'bosses':
        for (let i = -1; i <= 1; i++) g.ellipse(i * 10, 0, 6, 5).fill(0x8a5a32)
        break
      case 'passerelle':
        g.rect(-16, -5, 32, 10).fill(0xc79a5b)
        for (let i = -12; i <= 12; i += 6) g.rect(i, -5, 2, 10).fill(0x8a5a32)
        break
      case 'table':
        g.poly([-16, 6, -8, -8, 8, -8, 16, 6]).fill(0x8a5a32)
        g.rect(-8, -10, 16, 3).fill(0x6b4423)
        break
    }
  }


  // ---------- Mise en page ----------
  function layout() {
    const W = app.screen.width, H = app.screen.height
    const scale = Math.min(W / WORLD_W, H / WORLD_H)
    world.scale.set(scale)
    world.position.set((W - WORLD_W * scale) / 2, (H - WORLD_H * scale) / 2)
  }
  layout()
  app.renderer.on('resize', layout)

  // ---------- Boucle ----------
  app.ticker.add((ticker) => {
    const dt = ticker.deltaMS / 1000
    engine.update(dt)
    const s = engine.state
    if (drawnVersion !== engine.structVersion) drawPistes()

    // riders
    let n = 0
    for (const r of s.riders) {
      if (r.phase === 'inNavette') continue
      let sp = pool[n]
      if (!sp) {
        sp = new Sprite(riderTex)
        sp.anchor.set(0.5)
        riderLayer.addChild(sp)
        pool.push(sp)
      }
      sp.visible = true
      sp.tint = r.color
      sp.position.set(r.x, r.y)
      sp.scale.set(r.phase === 'riding' ? 1.5 : 1.1)
      n++
    }
    for (let i = n; i < pool.length; i++) pool[i].visible = false

    // navette
    const p = pointAt(ROAD, s.navette.dist)
    const ahead = pointAt(ROAD, s.navette.dist + (s.navette.phase === 'down' ? -6 : 6))
    van.position.set(p.x, p.y - 8)
    vanG.scale.x = ahead.x < p.x ? -1 : 1
    vanCount.text = s.navette.passengers.length ? `${s.navette.passengers.length}/${upgradeValue(s, 'navette', 'places')}` : ''

    // bulles
    for (const b of [bubbleCaisse, bubbleCafe]) {
      const bs = s.buildings[b.id]
      const cap = b.id === 'caisse' ? upgradeValue(s, 'caisse', 'coffre') : upgradeValue(s, 'cafe', 'caisse')
      const amount = Math.floor(bs.pending)
      b.c.visible = !bs.manager && amount > 0
      if (b.c.visible) {
        const full = amount >= cap
        const label = `${amount.toLocaleString('fr-FR')} €`
        if (b.t.text !== label) b.t.text = label
        const w = Math.max(64, b.t.width + 26)
        b.g.clear()
        b.g.roundRect(-w / 2, -20, w, 40, 20).fill(full ? 0xff7b5c : 0xffd23f).stroke({ width: 3, color: 0xffffff })
        b.g.poly([-8, 18, 8, 18, 0, 30]).fill(full ? 0xff7b5c : 0xffd23f)
        const bounce = Math.sin(performance.now() / 250) * 3
        b.c.y = (b.id === 'caisse' ? SPOTS.caisse.y - 78 : SPOTS.cafe.y - 76) + bounce
      }
      managerBadges[b.id].visible = bs.manager
    }

    for (let i = floatList.length - 1; i >= 0; i--) {
      const f = floatList[i]
      f.life -= dt
      f.t.y -= 40 * dt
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


