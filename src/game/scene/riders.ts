// Riders animés : poses selon la direction et le terrain, sauts, chutes, marche à pied, émotions.
import { Container, Sprite, type Texture } from 'pixi.js'
import { LIFTS, PISTES, ROAD, pathLength, pointAt, type BuildingId } from '../data'
import type { Engine } from '../engine'
import type { Rider } from '../state'
import { CRASH_TIME, isBuilt } from '../sim'
import { waves } from '../content/groupPhoto'
import { isAsking } from '../content/askers'
import { isRegular } from '../content/regulars'
import { hasStory } from '../content/excuses'
import { sfx } from '../../ui/audio'
import type { ViewRect } from './sky'
import { lotOf } from '../sim'
import { groupSpot } from '../queue'
import type { Frames } from './atlas'
import { bendsOf, lineOf, near, rideAt, sample, tangent, type Bends, type Line } from './lines'
import { HUB, Pals } from './pals'
import type { Particles } from './particles'

const SCALE = 0.25
const TRICKS = ['salto', 'vrille', 'whip', 'superman', 'sansmains']
const CHARS = ['rider1', 'rider2', 'rider3', 'rider4', 'rider5', 'rider6'] // les tenues de l'inspecteur (content/guide.ts) suivent cet ordre
/** Places assises, depuis le point au sol du bâtiment (unités du monde). */
const SEATS: Partial<Record<string, [number, number][]>> = {
  cafe: [[-16, 9], [9, 9], [20, 5], [40, 5], [49, -11], [69, -10]],
  snack: [[-42, 6], [-20, 8], [8, 2], [29, 3], [50, -4], [70, -4]],
}
const ON_FOOT = new Set<Rider['phase']>(['toCaisse', 'queueCaisse', 'atCaisse', 'toService', 'atService', 'toLocation', 'atLocation'])

interface View {
  c: Container; body: Sprite; shadow: Sprite; brolly: Sprite; open: number
  id: number; char: string; pose: string
  x: number; y: number; vx: number; vy: number
  dir: number; tilt: number; alpha: number; h: number
  step: number; dust: number; air: boolean; lean: number; joy: number
  phase: Rider['phase'] | ''; fell: boolean; call: number
  /** descente : distance lissée, écart restant à rattraper, placement latéral, ressort des suspensions, demi-tour en cours */
  d: number; ex: number; ey: number; side: number; sq: number; sv: number; flip: number; spin: number; slip: number; path: unknown; piste: string
}
interface Trail { x: number; y: number; h: number; fly: number; tx: number; ty: number; climb: number; line?: Line; d: number; turn: number; z: number }
interface Emote { sp: Sprite; life: number }

const hash = (n: number) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x) }

export class RidersLayer {
  readonly emotes = new Container()
  /** partie visible du monde et proximité de la caméra (0..1), pour doser les sons */
  view: ViewRect = { x: 0, y: 0, w: 0, h: 0 }
  near = 0
  private views = new Map<number, View>()
  private free: View[] = []
  spots: Record<string, Line[]> = {}
  private lens: Record<string, number> = {}
  private bends: Record<string, Bends> = {}
  private onTrail = new Map<string, View[]>()
  private emoteList: Emote[] = []
  private emoteFree: Emote[] = []
  private seen = new Set<number>()
  private helpers = new Map<number, Sprite>()

  constructor(
    private engine: Engine,
    private depth: Container,
    private frames: Frames,
    private tex: Record<string, Texture>,
    private shadowTex: Texture,
    private fx: Particles,
  ) {
    this.emotes.eventMode = 'none'
    this.pals = new Pals(depth, frames, shadowTex, CHARS)
  }
  private pals: Pals
  /** peloton de la finale : tant qu'il est en piste, les coureurs du matin lui laissent la place */
  racers: Rider[] = []

  /** À appeler quand les pistes changent : repère les aménagements le long de chaque tracé. */
  rebuild() {
    this.spots = {}
    for (const p of PISTES) {
      const len = this.lens[p.id] ??= pathLength(p.path)
      this.bends[p.id] ??= bendsOf(p.path, len)
      this.spots[p.id] = p.slots.flatMap((frac, i) => {
        const el = this.engine.state.pistes[p.id].slots[i]
        return (el && lineOf(el, i, p.path, len * frac)) || []
      })
    }
  }

  private viewOf(r: Rider): View {
    let v = this.views.get(r.id)
    if (v) return v
    v = this.free.pop()
    if (!v) {
      const c = new Container()
      c.eventMode = 'none'
      const shadow = new Sprite(this.shadowTex)
      shadow.anchor.set(0.5)
      const body = new Sprite()
      const brolly = new Sprite()
      brolly.visible = false
      c.addChild(shadow, body, brolly)
      this.depth.addChild(c)
      v = { c, body, shadow, brolly } as unknown as View
    }
    const skin = r.skin && this.frames[`${r.skin}-roule1`] ? r.skin : CHARS[r.id % CHARS.length]
    Object.assign(v, {
      id: r.id, char: skin, pose: '', x: r.x, y: r.y, vx: 0, vy: 0, dir: 1, tilt: 0, alpha: 0, h: 0,
      step: hash(r.id) * 10, dust: 0, air: false, lean: 0, joy: 0, phase: '', fell: false, call: 0,
      d: 0, ex: 0, ey: 0, side: 0, sq: 0, sv: 0, flip: 0, spin: 0, slip: 0, open: 0, path: null, piste: '',
    } satisfies Partial<View>)
    const canopy = this.frames[`parapluie${1 + Math.floor(hash(r.id * 11 + 5) * 8)}`]
    v.brolly.texture = canopy
    v.brolly.anchor.copyFrom(canopy.defaultAnchor!)
    v.brolly.visible = false
    v.c.visible = true
    this.views.set(r.id, v)
    return v
  }

  private setPose(v: View, pose: string) {
    if (v.pose === pose) return
    v.pose = pose
    const t = this.frames[`${v.char}-${pose}`]
    v.body.texture = t
    v.body.anchor.copyFrom(t.defaultAnchor!)
  }

  private seats = new Map<number, { b: string; n: number }>()
  private terraces: Partial<Record<string, { x: number; y: number }>> = {}
  /** Place assise d'un client du café ou du snack ; rien si tout est pris (il reste debout). */
  private seatOf(r: Rider) {
    const b = r.phase === 'atService' ? r.service : undefined
    const at = b && this.terraces[b]
    if (!b || !at) { this.seats.delete(r.id); return null }
    let n = this.seats.get(r.id)?.n
    if (n === undefined) {
      const used = new Set([...this.seats.values()].filter((x) => x.b === b).map((x) => x.n))
      n = SEATS[b]!.findIndex((_, i) => !used.has(i))
      if (n < 0) return null
      this.seats.set(r.id, { b, n })
    }
    const [dx, dy] = SEATS[b]![n]
    return { x: at.x + dx, y: at.y + dy, dir: n % 2 ? 1 : -1, z: at.y + 1 + n * 0.1 }
  }
  private sit(v: View) {
    if (v.pose === 'assis') return
    v.pose = 'assis'
    const f = this.frames[`assis${1 + (v.id % 4)}`]
    v.body.texture = f
    v.body.anchor.copyFrom(f.defaultAnchor!)
  }

  private emote(key: string, x: number, y: number) {
    if (this.emoteList.length > 24) return
    let e = this.emoteFree.pop()
    if (!e) {
      e = { sp: new Sprite(), life: 0 }
      e.sp.anchor.set(0.5)
      this.emotes.addChild(e.sp)
    }
    e.sp.texture = this.tex[key] ?? this.frames[key]
    e.sp.position.set(x, y - 30)
    e.sp.visible = true
    e.life = 1.3
    this.emoteList.push(e)
  }

  /** Réactions quand le rider change d'étape. */
  private onPhase(r: Rider, v: View, prev: View['phase']) {
    if (!prev) return
    if (prev === 'riding' && r.phase !== 'riding') {
      this.emote(r.sat >= 70 ? 'ico-sat-bon' : r.sat >= 45 ? 'ico-sat-moyen' : 'ico-sat-mauvais', v.x, v.y)
      if (r.sat >= 75 && !v.fell) v.joy = 1.4
    } else if (prev === 'atCaisse') this.emote('ico-argent', v.x, v.y)
    else if (prev === 'atService' && hash(r.id + r.needs.length) < 0.6) this.emote('coeur', v.x, v.y)
    if (r.phase === 'riding') v.fell = false
  }

  update(dt: number, now: number, wet: boolean) {
    const s = this.engine.state
    const k = 1 - Math.exp(-dt * 18)
    const seen = this.seen
    seen.clear()
    this.pals.begin()
    for (const id in this.spots) for (const l of this.spots[id]) l.load = 0
    for (const l of this.onTrail.values()) l.length = 0
    for (const v of this.views.values()) if (v.path && v.phase === 'riding') {
      const id = v.piste
      let l = this.onTrail.get(id)
      if (!l) this.onTrail.set(id, l = [])
      l.push(v)
    }
    for (const b in SEATS) this.terraces[b] = lotOf(s, b as BuildingId)
    for (const list of [s.riders, this.racers]) for (const r of list) {
      if (r.pro && this.racers.length) continue
      if (r.phase === 'inNavette' || r.phase === 'gone' || (r.phase === 'inLift' && r.pisteId === 'rouge')) continue
      seen.add(r.id)
      const v = this.viewOf(r)
      if (v.phase !== r.phase) { this.onPhase(r, v, v.phase); v.phase = r.phase }
      // gros saut (embarquement, changement de lieu) : on recale sans glisser à travers la carte
      if (Math.hypot(r.x - v.x, r.y - v.y) > 60) { v.x = r.x; v.y = r.y; v.vx = v.vy = 0 }
      const seat = this.seatOf(r)
      const gx = seat ? seat.x : r.x, gy = seat ? seat.y : r.y, kk = seat ? 1 - Math.exp(-dt * 5) : k
      let nx = v.x + (gx - v.x) * kk, ny = v.y + (gy - v.y) * kk
      const go = r.phase === 'riding' ? this.trail(r, v, dt, k) : undefined
      if (go) { nx = go.x; ny = go.y }
      else v.path = null
      const inv = 1 / Math.max(dt, 1e-3), kv = Math.min(1, dt * 10)
      v.vx += ((nx - v.x) * inv - v.vx) * kv
      v.vy += ((ny - v.y) * inv - v.vy) * kv
      v.x = nx; v.y = ny
      const speed = Math.hypot(v.vx, v.vy)
      const moving = speed > 5
      if (moving && !go && Math.abs(v.vx) > speed * 0.18) v.dir = v.vx > 0 ? -1 : 1 // les images regardent à gauche
      v.step += Math.min(speed, 160) * dt
      if (v.joy > 0) v.joy -= dt

      let h = 0, tilt = 0, shadow = 1, turn = 1
      v.spin = 0
      if (go) {
        if (r.down) {
          if (!v.fell) { v.fell = true; v.air = false; this.crash(v, wet) }
          const up = r.down < 1
          this.setPose(v, !up ? 'chute' : r.down > 0.42 ? 'releve' : 'enselle')
          h = go.h
          // passage par-dessus le guidon, puis un petit rebond
          const t = CRASH_TIME - r.down
          if (t < 0.45) { h += Math.sin((t / 0.45) * Math.PI) * 11; v.spin = -v.dir * Math.PI * 2 * ease(t / 0.45) }
          else if (t < 0.65) h += Math.sin(((t - 0.45) / 0.2) * Math.PI) * 2.5
          this.helper(r.id, v, r.down)
        } else ({ h, tilt, shadow, turn } = this.ride(r, v, go, dt, now, wet))
        // un rider tombé a quelque chose à raconter : son visage revient au-dessus de lui jusqu'à ce qu'on le touche
        if (r.fell && hasStory(s, r) && (v.call -= dt) <= 0) { v.call = 1.1; this.emote('ico-sat-mauvais', v.x, v.y) }
      } else if (ON_FOOT.has(r.phase) || (r.phase === 'toParking' && r.rents)) {
        if (moving) {
          const up = v.vy < -speed * 0.25
          this.setPose(v, (up ? 'monte' : 'marche') + (Math.floor(v.step / 7) % 2 ? '1' : '2'))
          h = Math.abs(Math.sin((v.step / 7) * Math.PI)) * 1
        } else {
          const chat = r.phase === 'queueCaisse' ? groupSpot(r.tx, r.ty) : undefined
          if (seat) this.sit(v)
          else this.setPose(v, r.phase === 'queueCaisse' ? this.waiting(v, r, !!chat, wet) : 'debout')
          h = seat ? 0 : Math.max(0, Math.sin(now * 1.6 + r.id)) * 0.4 // respiration
          if (seat) v.dir = seat.dir
          else if (chat) {
            v.dir = chat.dir
            // chacun parle à son tour : celui qui raconte s'anime
            if (v.pose !== 'parterre' && hash(r.id + Math.floor(now / 2.5 + hash(r.id) * 4) * 17) < 0.3) h = Math.abs(Math.sin(now * 7 + r.id)) * 1.6
          }
          else if (r.phase !== 'queueCaisse' || hash(r.id) < 0.25) v.dir = hash(r.id * 3 + Math.floor(now / 5 + hash(r.id) * 5)) < 0.5 ? 1 : -1
        }
      } else if (r.phase === 'inLift') {
        this.setPose(v, 'dos')
      } else if (moving) {
        this.setPose(v, this.facing(v, speed, Math.floor(v.step / 10) % 2 ? 'roule1' : 'roule2'))
      } else {
        this.setPose(v, v.joy > 0 ? 'victoire' : 'roule1')
        if (v.joy > 0) h = Math.abs(Math.sin(now * 9)) * 2
      }

      if (r.book && !r.fell && waves(s, r) && (v.call -= dt) <= 0) { v.call = 1.1; this.emote('ico-sat-bon', v.x, v.y) } // le groupe attend sa photo
      if (r.asks && !r.fell && isAsking(s, r) && (v.call -= dt) <= 0) { v.call = 1.1; this.emote('ico-sat-moyen', v.x, v.y) } // il cherche quelqu’un du parc
      if (r.regular && !r.fell && isRegular(s, r) && (v.call -= dt) <= 0) { v.call = 1.1; this.emote('coeur', v.x, v.y) } // l’habitué du jour se repère de loin

      v.h += (h - v.h) * (go ? 1 : Math.min(1, dt * 16))
      v.tilt += (tilt - v.tilt) * Math.min(1, dt * 8)
      const fadeOut = r.phase === 'toParking' ? Math.min(1, Math.max(0, (r.pathLen - r.dist) / 25)) : 1
      v.alpha += (fadeOut - v.alpha) * Math.min(1, dt * 5)
      // suspensions : le vélo s'écrase à la réception, puis rebondit
      v.sv += (-v.sq * 260 - v.sv * 17) * Math.min(dt, 0.03)
      v.sq += v.sv * Math.min(dt, 0.03)
      v.body.scale.set(v.dir * turn * SCALE * (1 + v.sq * 0.5), SCALE * (1 - v.sq))
      v.body.rotation = v.tilt + v.spin
      v.body.position.set(-HUB * Math.sin(v.spin), -v.h - HUB * (1 - Math.cos(v.spin)))
      // le soleil est en haut à gauche : l'ombre s'éloigne en bas à droite quand le rider décolle
      v.shadow.position.set(1.5 + v.h * 0.45, v.h * 0.3)
      this.umbrella(v, wet && !seat && r.phase !== 'inLift' && (ON_FOOT.has(r.phase) || (r.phase === 'toParking' && r.rents)), dt, now)
      const sh = (ON_FOOT.has(r.phase) ? 0.2 : 0.34) * shadow * (1 - Math.min(0.45, v.h / 60))
      v.shadow.scale.set(sh)
      v.c.position.set(v.x, v.y)
      v.c.alpha = v.alpha
      v.c.zIndex = seat ? Math.max(v.y, seat.z) : go ? Math.max(v.y, go.z) : v.y
      if (r.phase === 'riding' && (r.n ?? 1) > 1) this.pals.follow({ id: r.id, dist: v.d, n: r.n!, x: v.x, y: v.y, h: v.h, dir: v.dir * turn, tilt: v.tilt, spin: v.spin, pose: v.pose, scale: SCALE })
    }
    this.pals.end(dt)
    for (const id of this.seats.keys()) if (!seen.has(id)) this.seats.delete(id)
    for (const [id, v] of this.views) {
      if (seen.has(id)) continue
      this.views.delete(id)
      this.dropHelper(id)
      const to = v.phase === 'queueNavette' ? 'van' : v.phase === 'queueLift' ? 'lift' : null
      if (to && this.boarding.length < 40) this.boarding.push({ v, to, wait: this.boarding.length * 0.07, t: 0, x: v.x, y: v.y })
      else this.release(v)
    }
    this.board(dt)
    for (const id of this.helpers.keys()) {
      const h = this.helpers.get(id)!
      h.alpha -= dt * 1.5
      if (h.alpha <= 0) this.dropHelper(id)
    }
    this.updateEmotes(dt)
  }

  private boarding: { v: View; to: 'van' | 'lift'; wait: number; t: number; x: number; y: number }[] = []
  private release(v: View) { v.c.visible = false; this.free.push(v) }
  /** Embarquement : chacun à son tour, on roule jusqu'à la navette ou au siège avant de disparaître. */
  private board(dt: number) {
    for (let i = this.boarding.length - 1; i >= 0; i--) {
      const b = this.boarding[i], v = b.v
      if ((b.wait -= dt) > 0) continue
      b.t += dt / 0.45
      if (b.t >= 1) { this.boarding.splice(i, 1); this.release(v); continue }
      const to = b.to === 'van' ? pointAt(ROAD, this.engine.state.navette.dist) : LIFTS.telesiege.bottom, k = ease(b.t)
      v.x = b.x + (to.x - b.x) * k; v.y = b.y + (to.y - b.y) * k
      v.c.position.set(v.x, v.y - Math.sin(b.t * Math.PI) * 4)
      v.c.zIndex = v.y
      v.c.alpha = v.alpha * Math.min(1, (1 - b.t) * 3)
      this.setPose(v, Math.floor(b.t * 6) % 2 ? 'roule1' : 'roule2')
      v.body.scale.set((to.x > b.x ? -1 : 1) * SCALE, SCALE)
    }
  }

  /** Bulle au-dessus d'un coureur de la finale. */
  show(key: string, at: { x: number; y: number }) { this.emote(key, at.x, at.y) }
  /** Son entendu seulement si l'endroit est à l'écran, plus fort de près. */
  hear(kind: 'cheer' | 'bell', at: { x: number; y: number }, vol: number) {
    if (this.inView(at)) sfx(kind, vol * (0.25 + this.near * 0.75))
  }

  private inView(v: { x: number; y: number }) {
    const q = this.view
    return v.x > q.x && v.x < q.x + q.w && v.y > q.y && v.y < q.y + q.h
  }
  sound(kind: 'jump' | 'land' | 'crash', v: { x: number; y: number }) {
    if (this.near > 0.15 && this.inView(v)) sfx(kind, this.near)
  }
  countInView() {
    let riding = 0, people = 0
    for (const v of this.views.values()) if (this.inView(v)) { if (v.phase === 'riding') riding++; else people++ }
    return { riding, people }
  }

  /** Parcourt les riders en descente (lampes frontales). */
  forEachRiding(cb: (x: number, y: number, dir: number) => void) {
    for (const v of this.views.values()) if (v.phase === 'riding') cb(v.x, v.y - v.h, v.dir)
  }

  /** Riders assis sur le télésiège, regroupés par siège (t : avancement 0..1). */
  liftGroups(): { t: number; n: number }[] {
    const out: { t: number; n: number }[] = []
    for (const r of this.engine.state.riders) {
      if (r.phase !== 'inLift' || r.pisteId !== 'rouge') continue
      const t = r.dist / r.pathLen
      const g = out.find((x) => Math.abs(x.t - t) < 0.004)
      if (g) g.n++
      else out.push({ t, n: 1 })
    }
    return out
  }

  private facing(v: View, speed: number, front: string) {
    if (v.vy < -speed * 0.2) return 'dos'
    if (v.vy > 0 && Math.abs(v.vx) < speed * 0.3) return 'face'
    return front
  }

  /** Où passe ce rider : sa file, la bonne trajectoire dans les virages, l'écart pour doubler, la ligne des aménagements. */
  private trail(r: Rider, v: View, dt: number, k: number): Trail {
    const id = r.pisteId!, len = this.lens[id], first = v.path !== r.path
    if (first || Math.abs(r.dist - v.d) > 60) { v.d = r.dist; v.side = v.slip = 0 }
    else v.d += (r.dist - v.d) * k
    // les tracés finissent tous en bas de la piste : on compte depuis l'arrivée
    v.slip += ((r.down ? 10 : 0) - v.slip) * Math.min(1, dt * (r.down ? 6 : 1.5)) // une chute se finit en glissade
    const at = Math.min(r.pathLen, v.d + v.slip), d = len - (r.pathLen - at)
    const line = this.spots[id].find((l) => near(l, d))
    if (line?.tip && d > line.from - 6 && d < line.to && line.load >= 0) line.load = d < line.tip ? -1 : 1 // celui qui monte passe avant celui qui descend
    const on = line && rideAt(line, r.path, d, r.kind === 'confirme' ? 1 : 0.7)
    const grid = r.id < 0 && r.dist <= 0 // coureurs de la finale, côte à côte sur la ligne de départ
    const edge = grid ? 1 : Math.max(0, Math.min(1, v.d / 30, (r.pathLen - v.d) / 30))
    let want = sample(this.bends[id].side, d) * Math.min(1, r.cur / 60)
    if (!r.down) {
      // deux vélos trop proches : chacun s'écarte de son côté, celui qui double prend l'extérieur
      for (const o of this.onTrail.get(id) ?? []) {
        const gap = Math.abs(o.d - v.d)
        if (o !== v && gap < 20) want += (o.id < v.id ? 1 : -1) * 6 * (1 - gap / 20)
      }
    }
    v.side += (Math.max(-7, Math.min(7, want)) - v.side) * Math.min(1, dt * 4)
    const lat = (grid ? r.lane * 2.2 : Math.max(-8, Math.min(8, r.lane * 0.7 + v.side))) * edge * (1 - (on?.on ?? 0))
    const p = pointAt(r.path, at), t = tangent(r.path, Math.max(0, at))
    let x = p.x - t.y * lat + (on?.ox ?? 0), y = p.y + t.x * lat + (on?.oy ?? 0)
    if (v.d < 30 && !grid) {
      // en haut, chacun attend son tour un peu en retrait au lieu de s'empiler sur la ligne
      const back = Math.max(0, -v.d) * 0.7, wide = (hash(r.id * 3 + r.runsLeft) - 0.5) * 56 * ease(Math.min(1, (30 - v.d) / 50))
      x -= t.x * back + t.y * wide
      y -= t.y * back * 0.6 - t.x * wide * 0.6
    }
    if (first) { v.ex = v.x - x; v.ey = v.y - y; v.path = r.path; v.piste = id }
    const fade = Math.exp(-dt * 8)
    v.ex *= fade; v.ey *= fade
    // direction et pente du terrain, un peu en avant et en arrière des roues
    let tx = t.x, ty = t.y, climb = 0
    if (line && on) {
      const A = rideAt(line, r.path, d - 2.5, 1), B = rideAt(line, r.path, d + 2.5, 1)
      tx = t.x * 5 + B.ox - A.ox; ty = t.y * 5 + B.oy - A.oy
      climb = (B.h - A.h) / 5
      const l = Math.hypot(tx, ty) || 1
      tx /= l; ty /= l
    }
    return { x: x + v.ex, y: y + v.ey, h: on?.h ?? 0, fly: on?.fly ?? -1, tx, ty, climb, line, d, turn: sample(this.bends[id].turn, d), z: line && on!.on > 0.5 && line.type !== 'tunnel' ? line.z : -1e9 }
  }

  private ride(r: Rider, v: View, go: Trail, dt: number, now: number, wet: boolean) {
    const { line, d, tx, ty } = go, speed = r.cur
    let h = go.h, tilt = 0, shadow = 1, turn = 1
    // demi-tour : le vélo passe de face (ou de dos) avant de changer de côté
    const side = tx > 0 ? -1 : 1 // les images regardent à gauche
    if (v.flip > 0) v.flip -= dt
    else if (side !== v.dir && Math.abs(tx) > 0.2) { v.dir = side; v.flip = 0.16 }
    const across = v.flip > 0 || Math.abs(tx) < 0.24
    let pose = ty < -0.25 ? 'dos' : across && ty > 0 ? 'face' : speed < 45 && Math.floor(v.step / 12) % 2 ? 'roule2' : 'roule1'
    if (pose.startsWith('roule')) {
      // le vélo suit la pente : nez levé dans la montée, plongeant dans la descente
      const slope = Math.atan2(ty - go.climb, Math.max(0.35, Math.abs(tx)))
      tilt = -v.dir * Math.max(-0.6, Math.min(0.5, (slope - 0.5) * (line ? 0.75 : 0.4)))
      const hard = Math.abs(go.turn) * Math.min(1.3, speed / 70)
      if (!line && hard > 0.5) {
        // virage serré : on couche le vélo et la roue arrière dérape
        pose = go.turn * v.dir > 0 ? 'penche' : 'bas'
        if (pose === 'penche') tilt *= 0.3
        if (Math.random() < dt * 14) this.fx.emit(wet ? 'boue' : 'poussiere3', v.x + v.dir * 5, v.y, { vx: v.dir * 14, vy: -9, size: 0.8 })
      }
    }
    // en bas, les plus à l'aise s'arrêtent d'un grand dérapage
    if (!line && r.kind === 'confirme' && r.id > 0 && r.pathLen - v.d < 24 && hash(r.id + r.runsLeft * 5) < 0.6) {
      pose = 'penche'
      tilt = 0
      if (Math.random() < dt * 30) this.fx.emit(wet ? 'boue' : 'poussiere2', v.x + v.dir * 7, v.y, { vx: v.dir * 20, vy: -10, size: 0.8 })
    }
    const air = go.fly >= 0 && go.fly < 1
    if (line?.type === 'jump') {
      if (d > line.up - 11 && d < line.up - 3) pose = 'bas' // on comprime avant de pousser
      else if (d > line.down) { pose = 'bas'; tilt *= 0.5 }
      if (air) {
        const u = go.fly, luck = hash(r.id * 7 + line.i + r.runsLeft * 13)
        pose = 'saut'
        shadow = 0.9
        if (line.trick && r.kind === 'confirme' && luck < 0.6 && u > 0.12 && u < 0.86) {
          const what = this.trick(v.char, luck / 0.6, line.air), t = ease((u - 0.12) / 0.74)
          if (what === 'salto') { v.spin = v.dir * Math.PI * 2 * t; pose = 'bas'; tilt = 0 }
          else if (what === 'vrille') {
            const q = Math.min(3, Math.floor(t * 4 + 0.5) % 4)
            pose = ['bas', 'face', 'bas', 'dos'][q]
            if (q === 2) { turn = -1; tilt = -tilt }
            else if (q !== 0) tilt = 0
          } else if (u > 0.2 && u < 0.78) pose = what
        }
      }
    } else if (line && d >= line.from && d <= line.to) {
      if (line.type === 'berm') { pose = 'penche'; tilt *= 0.35 }
      else if (line.type === 'tunnel') { pose = 'bas'; tilt = 0 } // on baisse la tête dans le tronc ou sous l'eau
      else if (line.type === 'bump') {
        if (go.climb < -0.1) pose = 'bas'
        v.sq += Math.min(0, go.climb) * dt * 1.2 // les bras et les jambes avalent les bosses
      }
      if (line.splash && Math.random() < dt60(speed)) this.fx.emit('eau', v.x + (Math.random() - 0.5) * 8, v.y, { vx: v.dir * 10, vy: -16, size: 0.8 })
    }
    if (!v.air && air) { this.sound('jump', v); v.sv = -2.2 }
    if (v.air && !air) { this.land(v, wet); v.sv = 4.2 }
    v.air = air
    if (!air && !h) {
      h = Math.abs(Math.sin(now * 13 + r.id)) * 0.7 // petites irrégularités du chemin
      if (speed > 40 && v.d > 0) {
        v.dust += dt60(speed)
        if (v.dust > 1) {
          v.dust = 0
          if (wet) this.fx.emit('boue', v.x + v.dir * 5, v.y, { vx: v.dir * 8, vy: -12, size: 0.6 })
          else this.fx.emit(Math.random() < 0.6 ? 'poussiere1' : 'poussiere3', v.x + v.dir * 6, v.y - 1, { vx: v.dir * 6 })
        }
      }
    }
    this.setPose(v, pose)
    return { h, tilt, shadow, turn }
  }

  /** Parapluie ouvert au-dessus des gens à pied : chacun réagit à son rythme, quelques-uns préfèrent se mouiller. */
  private umbrella(v: View, rain: boolean, dt: number, now: number) {
    const own = hash(v.id * 13 + 1)
    v.open += ((rain && own < 0.8 ? 1 : 0) - v.open) * Math.min(1, dt * (1.2 + own * 5))
    v.brolly.visible = v.open > 0.04
    if (!v.brolly.visible) return
    const k = Math.min(1, v.open * 1.1)
    v.brolly.scale.set(SCALE * k * (0.35 + 0.65 * k), SCALE * (1.25 - 0.25 * k) * Math.min(1, v.open * 4))
    v.brolly.position.set(-v.dir * 3, -v.h - 18.5)
    v.brolly.rotation = -v.dir * 0.1 + Math.sin(now * 1.7 + v.id) * 0.04
  }

  /** Pose d'attente : dans un groupe, certains s'assoient quand le sol est sec ; ailleurs, on regarde son téléphone. */
  private waiting(v: View, r: Rider, chat: boolean, wet: boolean) {
    const mood = hash(r.id * 5 + 2)
    const pose = chat && !wet && mood < 0.4 ? 'parterre' : mood > (chat ? 0.65 : 0.75) ? 'attend' : 'debout'
    return this.frames[`${v.char}-${pose}`] ? pose : 'debout'
  }

  /** Figure choisie pour ce saut ; salto arrière et vrille à 360° se font avec le vélo entier, il faut de la hauteur pour un salto. */
  private trick(char: string, luck: number, h: number) {
    const t = TRICKS[Math.floor(luck * TRICKS.length)]
    if (t === 'vrille' || (t === 'salto' && h >= 11)) return t
    return t === 'salto' || !this.frames[`${char}-${t}`] ? 'whip' : t
  }

  private land(v: View, wet: boolean) {
    this.sound('land', v)
    this.fx.emit(wet ? 'boue' : 'poussiere2', v.x, v.y + 1, { vy: -4 })
    if (!wet) this.fx.emit('terre', v.x + v.dir * 3, v.y + 1, { vx: v.dir * 8, vy: -14, size: 0.7 })
  }

  private crash(v: View, wet: boolean) {
    this.sound('crash', v)
    for (let i = 0; i < 3; i++) this.fx.emit(wet ? 'boue' : 'poussiere2', v.x + (i - 1) * 7, v.y + 1, { size: 0.8, life: 0.6 })
    this.fx.emit('terre', v.x, v.y, { vy: -20, size: 1.3 })
  }

  /** Avec un poste de secours, un secouriste rejoint le rider tombé. */
  private helper(id: number, v: View, down: number) {
    if (down > 1.9 || !isBuilt(this.engine.state, 'secours')) return
    let h = this.helpers.get(id)
    if (!h) {
      const t = this.frames.secouriste
      h = new Sprite(t)
      h.anchor.copyFrom(t.defaultAnchor!)
      h.scale.set(SCALE)
      h.alpha = 0
      this.depth.addChild(h)
      this.helpers.set(id, h)
    }
    h.alpha = Math.min(1, h.alpha + 0.12)
    h.position.set(v.x + 14 + down * 6, v.y - 3 + down * 3)
    h.zIndex = h.y
  }
  private dropHelper(id: number) {
    const h = this.helpers.get(id)
    if (h) { h.destroy(); this.helpers.delete(id) }
  }

  private updateEmotes(dt: number) {
    for (let i = this.emoteList.length - 1; i >= 0; i--) {
      const e = this.emoteList[i]
      e.life -= dt
      if (e.life <= 0) {
        e.sp.visible = false
        this.emoteFree.push(e)
        this.emoteList.splice(i, 1)
        continue
      }
      const t = 1.3 - e.life
      // apparition élastique, puis montée et disparition
      const pop = t < 0.25 ? 1 + Math.sin((t / 0.25) * Math.PI) * 0.35 - (1 - t / 0.25) : 1
      e.sp.width = e.sp.height = Math.max(0.1, 15 * pop)
      e.sp.y -= dt * 9
      e.sp.alpha = Math.min(1, e.life / 0.4)
    }
  }
}
const ease = (t: number) => t * t * (3 - 2 * t)
const dt60 = (speed: number) => speed * 0.0035
