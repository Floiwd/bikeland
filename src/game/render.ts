// Affichage PixiJS : fond peint, bâtiments et riders en sprites isométriques, tri en profondeur.
import { parkingGlance } from './content/glances'
import { Application, Container, Graphics, Rectangle, Sprite, Text, Texture, type TextStyleOptions } from 'pixi.js'
import art from './art.json'
import { BG_FILE, BUILDINGS, ELEMENTS, FRICHES, LIFTS, REVENUE_BUILDINGS, LOTS, MAP, type LiftId, PISTES, ROAD, WORLD_H, WORLD_ID, WORLD_W, elementById, pathLength, pointAt, pointDirAt, type BuildingId } from './data'
import { loadImage, loadTextures } from './assets'
import { nearest, type TouchTarget } from './touch'
import { elementFile, isLocalHouse, spriteArt } from './houseArt'
import { Camera } from './camera'
import { loadAtlas } from './scene/atlas'
import { SOIL } from './scene/soil'
import { BuildingLife, glowsOf, placeAt } from './scene/life'
import { Ceremony, PODIUM_SCALE, podiumSpot, raceDay } from './scene/ceremony'
import { Particles } from './scene/particles'
import { ELEMENT_SCALE, anchorOf, naturalDir } from './scene/lines'
import { Puddles } from './scene/puddles'
import { Seesaws } from './scene/seesaw'
import { RidersLayer } from './scene/riders'
import { setScene, sfx } from '../ui/audio'
import { Juice } from './scene/juice'
import { Crowd } from './scene/crowd'
import { Speaker } from './scene/speaker'
import { Finale } from './scene/finale'
import { Seasons } from './scene/seasons'
import { Quality } from './scene/quality'
import { Sky } from './scene/sky'
import { Traffic } from './scene/traffic'
import { HolidayTree } from './scene/noel'
import { Sighting } from './scene/sighting'
import { createTags, tagScale } from './scene/tags'
import { SurpriseView } from './scene/surprise'
import { Wildlife } from './scene/wildlife'
import type { Engine } from './engine'
import { capOf, competToday, isBuilt, lotOf, parkLevel, tick, upgradeValue } from './sim'

const LEVEL_COLOR = { verte: 0x2e9e4f, bleue: 0x2f6fd6, rouge: 0xd8342c, noire: 0x1b1b1b }
const FONT = 'Fredoka, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
const txt = (text: string, style: TextStyleOptions) => new Text({ text, resolution: 3, style: { fontFamily: FONT, ...style } })
const flat = (pts: { x: number; y: number }[]) => pts.flatMap((p) => [p.x, p.y])

type SpriteKey = keyof typeof art.sprites
const ART_SCALE = 0.5 // sprites dessinés à l'échelle du fond (×2)
const FREE_LOT = 'terrain libre' // masqué sur les photos
const CABLE_H = 38 // hauteur du câble du télésiège
const CABLE_GAP = 11 // écart entre câble montant et descendant
const SEAT_SCALE = 0.19
/** bois et eau : pas de teinte du sol */
const OWN_COLOR = new Set(['wallride', 'northshore', 'gue', 'spirale', 'rampe', 'rondin', 'quarter', 'dalle', 'pont', 'tremplin', 'cascade'])
const BUILDING_SCALE = 0.72 // bâtiments un peu agrandis : le village a de la place

/** Ombre douce au sol, étirée vers le bas à droite comme sur la planche de style. */
function softEllipse(): Texture {
  const cv = document.createElement('canvas')
  cv.width = 96; cv.height = 48
  const g = cv.getContext('2d')!
  g.scale(1, 0.5)
  const gr = g.createRadialGradient(48, 48, 4, 48, 48, 46)
  gr.addColorStop(0, 'rgba(14,22,14,0.62)')
  gr.addColorStop(0.5, 'rgba(14,22,14,0.4)')
  gr.addColorStop(1, 'rgba(14,22,14,0)')
  g.fillStyle = gr
  g.fillRect(0, 0, 96, 96)
  return Texture.from(cv)
}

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
  // remplacés par l'atlas animé
  const SKIP = /^((rider|pro|star)\d|minibus|siege|virage|bosses|passerelle|table|stepdown|rockgarden|drop|wallride|gap|northshore)$/
  const base = import.meta.env.BASE_URL + 'art/'
  const DRY = WORLD_ID === 'canyon' ? ELEMENTS.map((el) => el.id) : [] // aménagements aux bords secs
  const files: Record<string, string> = { background: base + BG_FILE }
  for (const k of Object.keys(art.sprites)) if (!SKIP.test(k)) files[k] = base + spriteArt(k).file
  files.solaire = base + (isLocalHouse('solaire') ? `batiments/solaire-mat-${WORLD_ID}.png` : 'solaire-mat.png') // les pales tournent à part
  for (const [id, f] of Object.entries(FRICHES)) files['friche-' + id] = base + f.file
  for (const p of PISTES) if (p.overlay) files['ov-' + p.id] = base + p.overlay.file
  for (const k of ['ico-sat-bon', 'ico-sat-moyen', 'ico-sat-mauvais', 'ico-argent', 'ico-trophee-or']) files[k] = `${base}ui/${k}.png`
  // la barre de chargement compte aussi l'atlas des animations, sinon elle finit avant lui
  let texPart = 0, atlasPart = 0
  const progress = () => onProgress?.(texPart * 0.7 + atlasPart * 0.3)
  const [tex, frames, dry] = await Promise.all([
    loadTextures(files, ['background'], (p) => { texPart = p; progress() }),
    loadAtlas(base, (p) => { atlasPart = p; progress() }),
    Promise.all(DRY.map((id) => loadImage(base + (id === 'bascule' ? 'amenagements/bascule-socle-canyon.png' : elementFile(id)), { autoGenerateMipmaps: true }).catch(() => null))),
  ])
  // une image manquante laisse celle de l'atlas ; mipmaps, comme l'atlas : net quand on dézoome
  dry.forEach((t, i) => { const key = 'el-' + DRY[i]; if (t) frames[key] = new Texture({ source: t.source, defaultAnchor: frames[key].defaultAnchor }) })
  parent.appendChild(app.canvas)

  const world = new Container()
  app.stage.addChild(world)

  /** Sprite posé au sol : ancre au pied (ou au centre de la dalle si footCenter). */
  function placed(key: SpriteKey, x: number, y: number, scale = ART_SCALE, useFoot = true) {
    const def = spriteArt(key)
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
  // accès de test (développement seulement) : état du jeu et caméra
  if (import.meta.env.DEV) Object.assign(window, { __bk: { sky: () => sky, engine, cam, world, app, tick, spots: () => riders.spots, riders: () => riders } })
  // barre de boutons et objectif en cours, ou bandeau de la chasse au trésor : la carte remonte assez pour toucher le dernier terrain
  const BAR = 150, HUNT_BAR = 250
  // sous le bord de la carte, son reflet prolonge la forêt derrière la barre
  const below = new Sprite(tex.background)
  below.width = MAP.w
  below.height = MAP.h
  below.scale.y *= -1
  below.position.set(MAP.x, MAP.y + MAP.h * 2)
  below.eventMode = 'none'
  cam.insetBottom = BAR
  /** tap qui ignore la fin d'un glissement de caméra */
  const onTap = (obj: Container, fn: () => void) => {
    obj.eventMode = 'static'
    obj.cursor = 'pointer'
    obj.on('pointertap', (e) => {
      e.stopPropagation()
      if (cam.dragged) return
      // une pastille de piste à moitié cachée par un bâtiment passe devant lui
      const at = world.toLocal(e.global)
      const small = nearest(dots(), at.x, at.y, world.scale.x, 6)
      if (small) small.act()
      else fn()
    })
  }
  /** Petites cibles : bulles de recette et places libres des pistes. */
  function dots(): TouchTarget[] {
    const out: TouchTarget[] = []
    if (!bubbles.visible) return out // pendant la chasse au trésor, tout est caché
    for (const b of bubbleList) if (b.c.visible) out.push({ x: b.c.x, y: b.c.y, w: 24 * b.c.scale.x, h: 14 * b.c.scale.x, act: () => collectAt(b) })
    for (const c of [...slotsLayer.children, ...slotsTop.children]) {
      const { pisteId, slot } = slotOf.get(c)!
      out.push({ x: c.x, y: c.y, w: 12, h: 12, act: () => {
        const gp = c.toGlobal({ x: 0, y: 0 })
        engine.select({ type: 'slot', pisteId, slot, sx: gp.x, sy: gp.y })
      } })
    }
    return out
  }
  /** Terrains et panneaux de piste : le doigt peut tomber un peu à côté. */
  function plates(): TouchTarget[] {
    const out: TouchTarget[] = []
    for (const def of LOTS) {
      const b = engine.state.lots[def.id].building
      if (b === 'parking') continue
      const done = b && engine.state.lots[def.id].buildLeft <= 0
      if (!b && !bubbles.visible) continue
      out.push({ x: def.x, y: def.y, w: 60, h: 30, act: () => engine.select(done ? { type: 'building', id: b } : { type: 'lot', lotId: def.id }) })
    }
    for (const def of PISTES) {
      const st = engine.state.pistes[def.id]
      if (!st.open) continue
      const len = pathLength(def.path)
      st.slots.forEach((el, slot) => {
        if (!el) return
        const p = pointDirAt(def.path, len * def.slots[slot])
        out.push({ x: p.x, y: p.y, w: 26, h: 16, act: () => engine.select({ type: 'slot', pisteId: def.id, slot, sx: 0, sy: 0 }) })
      })
    }
    signs.children.forEach((c, i) => c.visible && out.push({ x: c.x, y: c.y, w: c.width / 2, h: 12 * c.scale.y, act: () => engine.select({ type: 'piste', pisteId: PISTES[i].id }) }))
    return out
  }
  bg.on('pointertap', (e) => {
    if (cam.dragged) return
    const at = world.toLocal(e.global)
    if (!engine.selection && engine.digAt(at.x, at.y)) return
    const z = world.scale.x
    const under = nearest(dots(), at.x, at.y, z, 6)
    if (under) { under.act(); return }
    // 22 px d'écran autour du doigt : assez pour attraper un rider qui roule, sans gêner la carte
    if (!engine.selection && engine.snapAnimal(at.x, at.y, 26 / z)) return
    if (!engine.selection && engine.pickSurprise(at.x, at.y, 26 / z)) return
    if (!engine.selection && tree.hit(at.x, at.y)) { engine.openGift(); return }
    const dot = nearest(dots(), at.x, at.y, z, 14)
    if (dot) { dot.act(); return }
    if (!engine.selection && engine.greetRider(at.x, at.y, 22 / z)) return
    const close = nearest([...dots(), ...plates()], at.x, at.y, z, 20)
    if (close) { close.act(); return }
    if (!engine.selection && engine.touchLandmark(at.x, at.y)) return
    engine.select(null)
    cam.tap(e.global.x, e.global.y, (e.nativeEvent as Event).timeStamp)
  })
  engine.camera = cam
  world.addChild(below, bg)

  const overlay = new Graphics()
  world.addChild(overlay)
  const puddleLayer = new Container()
  world.addChild(puddleLayer)
  const signs = new Container()
  const slotsLayer = new Container()
  world.addChild(slotsLayer)
  // (calques des remontées ajoutés plus bas)

  // couche triée en profondeur (bâtiments, éléments, riders, navette)
  const depth = new Container()
  depth.sortableChildren = true
  world.addChild(depth)
  // places qu'un bâtiment cacherait : dessinées par-dessus
  const slotsTop = new Container()
  world.addChild(slotsTop)
  const slotOf = new WeakMap<Container, { pisteId: string; slot: number }>()
  const liftsSlot = new Container()
  world.addChild(liftsSlot)

  // ---------- Emplacements et bâtiments (redessinés quand on achète ou construit) ----------
  const lotViews: Container[] = []
  const lotBodies: Record<string, Sprite> = {}
  const chantierBars: { g: Graphics; lotId: string; total: number }[] = []
  const tags = createTags()
  function drawLots() {
    tags.clear('lots')
    for (const c of lotViews.splice(0)) c.destroy({ children: true, context: true })
    labels.removeChildren().forEach((c) => c.destroy({ children: true, context: true }))
    for (const g of windowGlows.splice(0)) g.destroy()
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
        tags.add('lots', { x: def.x, y: def.y + 8, w: t.width, top: 0, bottom: t.height, rank: 1, scale: (k) => t.scale.set(k), show: (on) => { t.visible = on } })
        const bar = new Graphics()
        c.addChild(bar)
        chantierBars.push({ g: bar, lotId: def.id, total: BUILDINGS[st.building as BuildingId].build!.time })
        onTap(c, () => engine.select({ type: 'lot', lotId: def.id }))
      } else if (st.building) {
        const key = st.building as SpriteKey
        // fenêtres éclairées à la tombée de la nuit
        for (const [dx, dy, w, h, color] of glowsOf(st.building)) {
          const g = new Sprite(glowTex)
          g.anchor.set(0.5)
          g.position.set(def.x + dx, def.y + dy)
          g.width = w; g.height = h
          g.alpha = 0.6
          if (color) g.tint = color
          g.blendMode = 'add'
          glowLayer.addChild(g)
          windowGlows.push(g)
        }
        const label = new Container()
        label.position.set(def.x, def.y)
        label.eventMode = 'none'
        labels.addChild(label)
        const body = placed(key, 0, 0, BUILDING_SCALE)
        c.addChild(body)
        lotBodies[def.id] = body
        const name = st.building === 'parking' ? '' : BUILDINGS[st.building].name
        if (name) {
          const t = txt(name, { fontSize: 12, fontWeight: '700', fill: 0xffffff, stroke: { color: 0x1d2b1f, width: 3 } })
          t.anchor.set(0.5, 0)
          t.position.set(0, 8)
          label.addChild(t)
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
          label.addChild(badge)
          const m = new Graphics()
          if (bs.manager) {
            m.star(0, 0, 5, 9, 4).fill(0xffd23f).stroke({ color: 0x6b3d00, width: 2 })
            m.position.set(t.width / 2 + 13, 8 + t.height / 2)
            label.addChild(m)
          }
          // sans la place d'écrire le nom, la pastille de niveau reste seule, centrée
          const side = badge.x
          label.y += 8
          for (const x of label.children) x.y -= 8
          tags.add('lots', { x: def.x, y: label.y, w: t.width + 54, top: 0, bottom: t.height, rank: 2, scale: (k) => label.scale.set(k), show: (on) => { t.visible = m.visible = on; badge.x = on ? side : 0 } })
        }
        const b = st.building
        onTap(c, () => (b === 'parking' ? engine.showToast(parkingGlance()) : engine.select({ type: 'building', id: b })))
      } else {
        // dalle libre : losange + panneau en bois
        const g = new Graphics()
        const w = 62, h = 32
        c.label = FREE_LOT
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
        tags.add('lots', { x: def.x, y: def.y, w: t.width, top: -t.height / 2, bottom: t.height / 2, rank: locked ? 4 : 1, scale: (k) => t.scale.set(k), show: (on) => { t.visible = on } })
        c.hitArea = { contains: (x: number, y: number) => Math.abs(x) / w + Math.abs(y) / h <= 1.1 }
        onTap(c, () => engine.select({ type: 'lot', lotId: def.id }))
        c.zIndex = def.y - 40 // reste sous les riders qui passent
      }
      depth.addChild(c)
      lotViews.push(c)
    }
  }

  // ---------- Riders et particules ----------
  const shadowTex = softEllipse()
  const fx = new Particles(frames)
  const riders = new RidersLayer(engine, depth, frames, tex, shadowTex, fx)
  const seesaws = new Seesaws(frames, riders, fx)
  const puddles = new Puddles(puddleLayer, frames, fx)
  frames.piece = new Texture({ source: tex['ico-argent'].source, defaultAnchor: { x: 0.5, y: 0.5 } })
  const juice = new Juice(fx)
  let juiceState = engine.state
  const crowd = new Crowd(depth, frames, shadowTex, fx)
  const ceremony = new Ceremony(depth, frames, fx)
  const speaker = new Speaker(depth, frames, shadowTex)
  const finale = new Finale(riders, fx)
  riders.racers = finale.riders
  const life = new BuildingLife(depth, frames, shadowTex, fx)
  const sky = new Sky(frames, fx)
  const wildlife = new Wildlife(frames, depth, shadowTex, fx, BUILDING_SCALE)
  const animal = new Sighting(depth, shadowTex, fx)
  const tree = new HolidayTree(depth, shadowTex, fx)
  const surprise = new SurpriseView(depth, shadowTex, fx)
  const traffic = new Traffic(depth, frames, shadowTex)
  const seasons = new Seasons(depth, frames, fx)
  world.addChildAt(seasons.ground, world.getChildIndex(overlay))
  world.addChildAt(sky.shadows, world.getChildIndex(overlay))
  // la lumière du jour teinte la scène, puis viennent les halos, les étiquettes et les bulles
  const glowLayer = new Container()
  glowLayer.eventMode = 'none'
  const labels = new Container()
  world.addChild(fx.layer, wildlife.air, sky.tint, glowLayer, signs, labels, riders.emotes)
  app.stage.addChild(sky.screen)

  // ---------- Navette ----------
  const van = new Container()
  const VAN_SCALE = 0.31
  const vanShadow = new Sprite(shadowTex)
  vanShadow.anchor.set(0.5)
  vanShadow.position.set(4, 1)
  vanShadow.width = 58; vanShadow.height = 26
  const vanSp = new Sprite()
  const vanPose = (k: string) => { vanSp.texture = frames[k]; vanSp.anchor.copyFrom(frames[k].defaultAnchor!) }
  vanPose('navette-dos')
  vanSp.scale.set(VAN_SCALE)
  let vanDust = 0
  van.addChild(vanShadow)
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
  function collectAt({ c, id }: { c: Container; id: BuildingId }) {
    const n = engine.collect(id)
    if (n > 0) fx.coins(c.x, c.y, Math.min(14, 5 + Math.floor(Math.log10(n) * 2)))
    if (n > 0) floatText(`+${n.toLocaleString('fr-FR')} €`, c.x, c.y - 16)
  }
  function makeBubble(id: BuildingId, x: number, y: number) {
    const c = new Container()
    const g = new Graphics()
    const t = txt('', { fontSize: 15, fontWeight: '800', fill: 0x3a2a00 })
    t.anchor.set(0.5)
    c.addChild(g, t)
    c.position.set(x, y)
    onTap(c, () => collectAt({ c, id }))
    bubbles.addChild(c)
    return { c, g, t, id, y }
  }
  const bubbleList = REVENUE_BUILDINGS.map((id) => makeBubble(id, 0, 0))
  const BUBBLE_H: Record<string, number> = { caisse: 112, cafe: 128, location: 112, snack: 120, atelier: 118, boutique: 124, hebergement: 135 }

  const floatList: { t: Text; life: number }[] = []
  function floatText(text: string, x: number, y: number) {
    const t = txt(text, { fontSize: 20, fontWeight: '800', fill: 0xfff3b0, stroke: { color: 0x3a2a00, width: 4 } })
    t.anchor.set(0.5)
    t.position.set(x, y)
    floaters.addChild(t)
    floatList.push({ t, life: 1.2 })
  }

  const drone = placed('drone' as SpriteKey, 0, 0, ART_SCALE * 0.8, false)
  drone.visible = false
  drone.eventMode = 'none'
  let droneT = 0
  // halos des lampadaires, par-dessus la nuit, en mode additif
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
  const headlamps: Sprite[] = []
  const windowGlows: Sprite[] = []

  // ---------- Pistes : voiles, panneaux, pastilles, éléments ----------
  const elementSprites: Sprite[] = []
  const overlaySprites: Sprite[] = []
  let drawnVersion = -1
  let drawnRace = false
  function drawPistes() {
    const s = engine.state
    overlay.clear()
    signs.removeChildren().forEach((c) => c.destroy({ children: true, context: true }))
    for (const layer of [slotsLayer, slotsTop]) layer.removeChildren().forEach((c) => c.destroy({ children: true, context: true }))
    for (const sp of elementSprites.splice(0)) sp.destroy()

    for (const sp of overlaySprites.splice(0)) sp.destroy()
    for (const sp of lampSprites.splice(0)) sp.destroy()
    for (const g of glowLayer.children.filter((c) => !headlamps.includes(c as Sprite) && !windowGlows.includes(c as Sprite))) g.destroy()
    // décor de course le jour d'une compétition
    if (raceDay(s)) {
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
      const pod = podiumSpot(s)
      add('podium', pod.x, pod.y, PODIUM_SCALE)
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
    tags.clear('signs')
    const placedSlots: Record<string, string> = {}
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
        sp.tint = seasons.tint
        sp.position.set(f.x, f.y)
        sp.width = f.w
        sp.height = f.h
        world.addChildAt(sp, world.getChildIndex(overlay))
        overlaySprites.push(sp)
      }
      // les pistes partent toutes du même replat : panneaux en escalier pour ne jamais se recouvrir
      const topY = def.overlay ? def.path[0].y + 60 : Math.min(...PISTES.filter((p) => !p.overlay).map((p) => p.path[0].y)) + 32 + 46 * PISTES.indexOf(def)
      const top = def.path.find((q) => q.y >= topY) ?? def.path[0]
      const sign = new Container()
      const sg = new Graphics()
      const label = st.open ? def.name : `${def.name} · ${def.unlockCost.toLocaleString('fr-FR')} €`
      const t = txt(label, { fontSize: 12, fontWeight: '700', fill: 0xffffff })
      t.anchor.set(0.5)
      const w = t.width + 14
      sg.roundRect(-w / 2, -11, w, 22, 7).fill(st.open ? LEVEL_COLOR[def.level] : 0x444444).stroke({ width: 2, color: 0xffffff })
      sign.addChild(sg, t)
      sign.position.set(top.x, top.y)
      onTap(sign, () => engine.select({ type: 'piste', pisteId: def.id }))
      signs.addChild(sign)
      tags.add('signs', { x: sign.x, y: sign.y, w: w + 4, top: -12, bottom: 12, rank: st.open ? 0 : 3, scale: (k) => sign.scale.set(k), show: (on) => { sign.visible = on } })

      if (!st.open) continue
      const len = pathLength(def.path)
      def.slots.forEach((frac, i) => {
        const p = pointDirAt(def.path, len * frac)
        const el = st.slots[i]
        if (el) {
          // version de l'atlas si elle existe, sinon l'image d'origine ramenée à la même largeur
          const f = frames['el-' + el]
          const sp = f ? new Sprite(f) : placed(el as SpriteKey, p.x, p.y)
          const foot = anchorOf(el)
          if (f && foot) sp.anchor.set(foot[0] / f.width, foot[1] / f.height) // les roues passent au milieu de l'aménagement
          else if (f) sp.anchor.copyFrom(f.defaultAnchor!)
          const size = f ? ELEMENT_SCALE : (200 * ELEMENT_SCALE) / sp.texture.width
          sp.position.set(p.x, p.y)
          // l'aménagement est tourné dans le sens de la descente
          const natural = naturalDir(el)
          sp.scale.set(size * (p.dx * natural < 0 ? -1 : 1), size)
          if (!OWN_COLOR.has(el) && !DRY.includes(el)) sp.tint = SOIL.element
          sp.zIndex = el === 'tunnel' || el === 'cascade' ? p.y + 5 : p.y - 26 // les riders passent par-dessus, sauf dans le tronc et derrière l'eau
          onTap(sp, () => engine.select({ type: 'slot', pisteId: def.id, slot: i, sx: 0, sy: 0 }))
          depth.addChild(sp)
          elementSprites.push(sp)
          if (el === 'bascule' && f) elementSprites.push(seesaws.add(depth, `${def.id}-${i}`, def.id, i, p, sp))
          placedSlots[`${def.id}-${i}`] = el
          if (juice.isNew(`${def.id}-${i}`, el)) juice.pop(sp, 50)
          return
        }
        const c = new Container()
        c.position.set(p.x, p.y)
        const g = new Graphics()
        g.circle(0, 0, 11).fill({ color: 0xffffff, alpha: 0.95 }).stroke({ width: 2.5, color: LEVEL_COLOR[def.level] })
        g.rect(-1.5, -6, 3, 12).fill(LEVEL_COLOR[def.level])
        g.rect(-6, -1.5, 12, 3).fill(LEVEL_COLOR[def.level])
        c.addChild(g)
        // le toucher passe par dots() : même tolérance au doigt à tous les zooms
        slotOf.set(c, { pisteId: def.id, slot: i })
        const hides = (o: { x: number; y: number }) => Math.abs(o.x - p.x) < 62 && o.y > p.y - 14 && o.y - p.y < 100
        const covered = LOTS.some((l) => s.lots[l.id].building && hides(l)) || Object.values(LIFTS).some((l) => hides(l.bottom) || hides(l.top))
        ;(covered ? slotsTop : slotsLayer).addChild(c)
      })
    }
    juice.rememberSlots(placedSlots)
    drawLifts()
    riders.rebuild()
    crowd.rebuild(s)
    ceremony.rebuild(s)
    speaker.rebuild(s)
    life.rebuild(s)
    drawnVersion = engine.structVersion
  }

  // ---------- Remontées : gares, câble, pylônes, sièges qui défilent ----------
  const liftLayer = new Container()
  const seatLayer = new Container()
  liftsSlot.addChild(liftLayer, seatLayer)
  const liftSeats: { sp: Sprite; id: LiftId; k: number; up: boolean; len: number }[] = []
  /** sièges occupés : un par groupe de riders embarqués ensemble */
  const fullSeats: Sprite[] = []
  function hang(key: string) {
    const sp = new Sprite(frames[key])
    sp.anchor.copyFrom(frames[key].defaultAnchor!)
    sp.scale.set(SEAT_SCALE)
    seatLayer.addChild(sp)
    return sp
  }
  function drawLifts() {
    liftLayer.removeChildren().forEach((c) => c.destroy({ children: true, context: true }))
    for (const sp of liftSeats.splice(0)) sp.sp.destroy()
    const s = engine.state
    for (const id of Object.keys(LIFTS) as LiftId[]) {
      const L = LIFTS[id]
      const piste = PISTES.find((p) => p.lift === id)
      if (!piste) continue
      const open = s.pistes[piste.id].open
      if (!open) continue // rien de construit tant que la piste est fermée
      const a = open ? 1 : 0.45
      const cable = new Graphics()
      for (const side of id === 'telesiege' ? [CABLE_GAP, -CABLE_GAP] : [0]) {
        const y = id === 'telesiege' ? CABLE_H : 30
        cable.moveTo(L.bottom.x + side, L.bottom.y - y).lineTo(L.top.x + side, L.top.y - y).stroke({ width: 0.9, color: 0x2a2a2a, alpha: 0.75 * a })
      }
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
        // un siège sur deux monte, l'autre redescend à vide
        const count = Math.floor(len / 64)
        for (let k = 0; k < count * 2; k++) {
          const sp = hang('siege0')
          if (k >= count) sp.scale.x *= -1
          liftSeats.push({ sp, id, k: ((k % count) + (k < count ? 0 : 0.5)) / count, up: k < count, len })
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
    cam.resize(W, H, first, { x: WORLD_W / 2, y: WORLD_H / 2 - 70, zoom })
    first = false
  }
  layout()
  app.renderer.on('resize', layout)

  engine.photo = () => {
    const hidden = [bubbles, floaters, slotsLayer, slotsTop, labels, ...lotViews.filter((c) => c.label === FREE_LOT)].filter((c) => c.visible)
    for (const c of hidden) c.visible = false
    try {
      const z = world.scale.x, w = app.screen.width / z, h = app.screen.height / z
      return app.renderer.extract.canvas({ target: world, frame: new Rectangle(-world.x / z, -world.y / z, w, h), resolution: Math.min(4, 1100 / w) }) as HTMLCanvasElement
    } finally { for (const c of hidden) c.visible = true }
  }
  engine.toScreen = (x, y) => ({ x: world.x + x * cam.zoom, y: world.y + y * cam.zoom })

  let lastFocus = 0
  let liftT = 0
  let soundT = 0
  sky.onThunder = () => sfx('thunder')
  // ---------- Boucle ----------
  // Une erreur d'affichage arrêterait la boucle de Pixi, donc toute la partie : on la signale et on continue.
  const reported = new Set<string>()
  const safely = (draw: () => void) => {
    try { draw() } catch (err) {
      const text = String(err)
      if (!reported.has(text)) { reported.add(text); console.error(err) }
    }
  }
  const sharpest = app.renderer.resolution
  const quality = new Quality((k) => app.renderer.resize(parent.clientWidth, parent.clientHeight, Math.max(1, sharpest * k)))
  app.ticker.add((ticker) => safely(() => {
    const dt = ticker.deltaMS / 1000
    quality.frame(ticker.elapsedMS)
    engine.update(dt)
    const s = engine.state
    if (drawnVersion !== engine.structVersion || drawnRace !== competToday(s)) {
      drawnRace = competToday(s)
      drawnVersion = engine.structVersion // même si un dessin échoue, on ne recommence pas à chaque image
      if (juiceState !== s) { juiceState = s; juice.forget() }
      safely(drawPistes); safely(drawLots)
      juice.buildings(s, (id) => lotBodies[id])
    }

    if (engine.focus && engine.focus.id !== lastFocus) { lastFocus = engine.focus.id; cam.flyTo(engine.focus.x, engine.focus.y) }
    cam.setInset(engine.hunting ? HUNT_BAR : BAR)
    finale.update(engine.paused ? 0 : dt, s)
    // entre deux manches, la caméra attend à l'arrivée ; elle lâche si le joueur touche la carte
    if (engine.chasing) engine.chasing = finale.live && (!finale.leader || cam.chase(finale.leader.x, finale.leader.y, ticker.deltaMS))
    cam.update(ticker.deltaMS)
    const now = performance.now() / 1000
    const wet = s.weather === 'pluie' || s.weather === 'orage'
    riders.update(dt, now, wet)
    seesaws.update(engine.paused ? 0 : dt)
    puddles.update(engine.paused ? 0 : dt, wet, riders)
    fx.update(dt)
    juice.update(dt)
    const z = world.scale.x
    const view = { x: -world.x / z, y: -world.y / z, w: app.screen.width / z, h: app.screen.height / z }
    sky.update(dt, s, view, app.screen.width, app.screen.height)
    if (seasons.update(dt, now, s, view)) for (const sp of [bg, ...overlaySprites]) sp.tint = seasons.tint
    wildlife.update(dt, now, s, view, sky.night)
    animal.update(dt, now, s)
    surprise.update(dt, s)
    tree.update(dt, s)
    crowd.update(dt, now, s.dayOver <= 0, finale.riders)
    ceremony.update(dt, now, s.dayOver <= 0)
    speaker.update(dt, now, s.dayOver <= 0, finale.live, finale.crossing || ceremony.partying)
    life.wind = sky.wind
    traffic.update(engine.paused ? 0 : dt, s, s.dayOver <= 0)
    life.update(engine.paused ? 0 : dt, s.dayOver <= 0, view, sky.night)
    tags.update(z)
    riders.view = view
    riders.near = Math.max(0, Math.min(1, (z - 0.6) / 1.8))
    if ((soundT += dt) > 0.3) {
      soundT = 0
      setScene({ weather: s.weather, hour: s.time / 60, near: riders.near, ...placeAt(s, view, s.dayOver <= 0 && !engine.paused, sky.night, engine.paused ? null : traffic.nearest(view.x + view.w / 2, view.y + view.h / 2)), race: competToday(s) && s.dayOver <= 0, ...(engine.paused ? { riding: 0, people: 0 } : riders.countInView()) })
    }

    // sièges du télésiège : boucle montante
    if (liftSeats.length) {
      const L = LIFTS.telesiege, len = liftSeats[0].len
      const at = (sp: Sprite, t: number, side: number) => {
        sp.position.set(L.bottom.x + (L.top.x - L.bottom.x) * t + side, L.bottom.y - CABLE_H + (L.top.y - L.bottom.y) * t)
        sp.rotation = Math.sin(now * 1.3 + t * 20) * 0.03 // léger balancement
        sp.alpha = Math.min(1, t * 25, (1 - t) * 25)
      }
      if (!engine.paused) liftT = (liftT + (dt * engine.speed * upgradeValue(s, 'telesiege', 'vitesse') * 0.6) / len) % 1
      const groups = riders.liftGroups()
      while (fullSeats.length < groups.length) fullSeats.push(hang('siege2'))
      fullSeats.forEach((sp, i) => {
        const g = groups[i]
        sp.visible = !!g
        if (!g) return
        sp.texture = frames[g.n > 2 ? 'siege4' : 'siege2']
        at(sp, g.t, CABLE_GAP)
      })
      for (const st of liftSeats) {
        const t = (st.k + liftT) % 1
        at(st.sp, st.up ? t : 1 - t, st.up ? CABLE_GAP : -CABLE_GAP)
        st.sp.visible = !st.up || !groups.some((g) => Math.abs(g.t - t) * len < 22)
      }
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
    const down = s.navette.phase === 'down'
    const ahead = pointAt(ROAD, s.navette.dist + (down ? -14 : 14))
    const moving = s.navette.phase !== 'loading'
    vanSp.y = moving ? -Math.abs(Math.sin(now * 9)) * 0.6 : 0
    van.position.set(p.x, p.y + 4)
    van.zIndex = p.y + 4
    const dx = ahead.x - p.x, dy = ahead.y - p.y
    if (moving) {
      const steep = Math.abs(dx) < Math.abs(dy) * 0.35
      vanPose(dy > 0.5 ? 'navette-face' : steep ? 'navette-haut' : 'navette-dos')
      if (Math.abs(dx) > 1.5) vanSp.scale.x = dx > 0 ? -VAN_SCALE : VAN_SCALE
      vanDust += dt * 7
      if (vanDust > 1 && !engine.paused) {
        vanDust = 0
        fx.emit(wet ? 'boue' : 'poussiere3', p.x - Math.sign(dx) * 14, p.y + (dy < 0 ? 12 : -4), { size: wet ? 1 : 1.3, vy: -4 })
      }
    }
    vanCount.text = s.navette.passengers.length ? `${s.navette.passengers.length}/${upgradeValue(s, 'navette', 'places')}` : ''

    // bulles : montant lisible même de loin
    const bubbleK = tagScale(z, 15)
    for (const b of bubbleList) {
      b.c.scale.set(bubbleK)
      const bs = s.buildings[b.id]
      const lot = lotOf(s, b.id)
      const cap = capOf(s, b.id)
      const amount = Math.floor(bs.pending)
      if (lot) {
        b.c.x = lot.x
        b.y = lot.y - (BUBBLE_H[b.id] ?? 122)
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
    glowLayer.alpha = Math.min(0.9, sky.night * 1.1)
    glowLayer.visible = glowLayer.alpha > 0.02
    // lampes frontales des riders en nocturne
    let lamp = 0
    if (glowLayer.visible) riders.forEachRiding((x, y, dir) => {
      let g = headlamps[lamp++]
      if (!g) {
        g = new Sprite(glowTex)
        g.anchor.set(0.5)
        g.blendMode = 'add'
        g.width = 46; g.height = 22
        glowLayer.addChild(g)
        headlamps.push(g)
      }
      g.visible = true
      g.position.set(x - dir * 15, y + 4)
    })
    for (; lamp < headlamps.length; lamp++) headlamps[lamp].visible = false
  }))

  return () => {
    cam.destroy()
    app.destroy(true, { children: true })
  }
}
