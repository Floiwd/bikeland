// Riders animés : poses selon la direction et le terrain, sauts, chutes, marche à pied, émotions.
import { Container, Sprite, type Texture } from 'pixi.js'
import { PISTES, pathLength, type BuildingId } from '../data'
import type { Engine } from '../engine'
import type { Rider } from '../state'
import { isBuilt } from '../sim'
import { waves } from '../content/groupPhoto'
import { isAsking } from '../content/askers'
import { isRegular } from '../content/regulars'
import { hasStory } from '../content/excuses'
import { sfx } from '../../ui/audio'
import type { ViewRect } from './sky'
import { lotOf } from '../sim'
import { groupSpot } from '../queue'
import type { Frames } from './atlas'
import { Pals } from './pals'
import type { Particles } from './particles'

const SCALE = 0.25
const TRICKS = ['whip', 'sansmains', 'superman', 'salto']
const CHARS = ['rider1', 'rider2', 'rider3', 'rider4', 'rider5', 'rider6'] // les tenues de l'inspecteur (content/guide.ts) suivent cet ordre
/** Places assises, depuis le point au sol du bâtiment (unités du monde). */
const SEATS: Partial<Record<string, [number, number][]>> = {
  cafe: [[-16, 9], [9, 9], [20, 5], [40, 5], [49, -11], [69, -10]],
  snack: [[-42, 6], [-20, 8], [8, 2], [29, 3], [50, -4], [70, -4]],
}
const ON_FOOT = new Set<Rider['phase']>(['toCaisse', 'queueCaisse', 'atCaisse', 'toService', 'atService', 'toLocation', 'atLocation'])

/** Comportement sur chaque aménagement : hauteur du saut, demi-longueur de la zone (unités du monde). */
type Feature = { type: 'jump' | 'berm' | 'bump' | 'wood' | 'roll' | 'tunnel'; h: number; half: number; trick?: boolean; deck?: number; splash?: boolean }
const FEATURES: Record<string, Feature> = {
  table: { type: 'jump', h: 17, half: 30, trick: true },
  stepdown: { type: 'jump', h: 6, half: 30, deck: 20 },
  drop: { type: 'jump', h: 6, half: 30, trick: true, deck: 19 },
  gap: { type: 'jump', h: 25, half: 36, trick: true },
  virage: { type: 'berm', h: 3, half: 24 },
  wallride: { type: 'berm', h: 11, half: 24 },
  bosses: { type: 'bump', h: 7, half: 23 },
  rockgarden: { type: 'bump', h: 4, half: 22 },
  passerelle: { type: 'wood', h: 10, half: 23 },
  northshore: { type: 'wood', h: 14, half: 24 },
  gue: { type: 'bump', h: 3, half: 22, splash: true },
  baleine: { type: 'roll', h: 10, half: 24 },
  racines: { type: 'bump', h: 3, half: 20 },
  tunnel: { type: 'tunnel', h: 0, half: 24 },
  bascule: { type: 'roll', h: 11, half: 24 },
  hip: { type: 'jump', h: 18, half: 30, trick: true },
  escalier: { type: 'bump', h: 4, half: 24 },
  spirale: { type: 'wood', h: 17, half: 24 },
  rampe: { type: 'jump', h: 9, half: 34, trick: true, deck: 24 },
  rondin: { type: 'wood', h: 9, half: 24 },
  bol: { type: 'berm', h: 2, half: 24 },
  quarter: { type: 'jump', h: 8, half: 32, trick: true, deck: 20 },
  dalle: { type: 'roll', h: 12, half: 24 },
  pont: { type: 'wood', h: 8, half: 24 },
  arete: { type: 'jump', h: 22, half: 32, trick: true },
  tremplin: { type: 'jump', h: 10, half: 26 },
  toboggan: { type: 'berm', h: 4, half: 24 },
  cascade: { type: 'tunnel', h: 0, half: 22, splash: true },
}
interface Spot extends Feature { rem: number; i: number }

interface View {
  c: Container; body: Sprite; shadow: Sprite; seat: Sprite | null
  id: number; char: string; pose: string
  x: number; y: number; vx: number; vy: number
  dir: number; tilt: number; alpha: number; h: number
  step: number; dust: number; air: boolean; lean: number; joy: number
  phase: Rider['phase'] | ''; fell: boolean; call: number
}
interface Emote { sp: Sprite; life: number }

const hash = (n: number) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x) }

export class RidersLayer {
  readonly emotes = new Container()
  /** partie visible du monde et proximité de la caméra (0..1), pour doser les sons */
  view: ViewRect = { x: 0, y: 0, w: 0, h: 0 }
  near = 0
  private views = new Map<number, View>()
  private free: View[] = []
  spots: Record<string, Spot[]> = {}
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
      const len = pathLength(p.path)
      this.spots[p.id] = p.slots.flatMap((frac, i) => {
        const el = this.engine.state.pistes[p.id].slots[i]
        const f = el ? FEATURES[el] : undefined
        return f ? [{ ...f, rem: len * (1 - frac) - (f.type === 'jump' ? 8 : 0), i }] : []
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
      c.addChild(shadow, body)
      this.depth.addChild(c)
      v = { c, body, shadow, seat: null } as unknown as View
    }
    const skin = r.skin && this.frames[`${r.skin}-roule1`] ? r.skin : CHARS[r.id % CHARS.length]
    Object.assign(v, {
      id: r.id, char: skin, pose: '', x: r.x, y: r.y, vx: 0, vy: 0, dir: 1, tilt: 0, alpha: 0, h: 0,
      step: hash(r.id) * 10, dust: 0, air: false, lean: 0, joy: 0, phase: '', fell: false, call: 0,
    } satisfies Partial<View>)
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
      const nx = v.x + (gx - v.x) * kk, ny = v.y + (gy - v.y) * kk
      const inv = 1 / Math.max(dt, 1e-3), kv = Math.min(1, dt * 10)
      v.vx += ((nx - v.x) * inv - v.vx) * kv
      v.vy += ((ny - v.y) * inv - v.vy) * kv
      v.x = nx; v.y = ny
      const speed = Math.hypot(v.vx, v.vy)
      const moving = speed > 5
      if (moving && Math.abs(v.vx) > speed * 0.18) v.dir = v.vx > 0 ? -1 : 1 // les images regardent à gauche
      v.step += Math.min(speed, 160) * dt
      if (v.joy > 0) v.joy -= dt

      let h = 0, tilt = 0, shadow = 1
      if (r.phase === 'riding') {
        if (r.down) {
          if (!v.fell) { v.fell = true; v.air = false; this.crash(v, wet) }
          this.setPose(v, 'chute')
          this.helper(r.id, v, r.down)
        } else ({ h, tilt, shadow } = this.ride(r, v, speed, now, wet))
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
          else this.setPose(v, r.phase === 'queueCaisse' ? this.waiting(v, r, !!chat) : 'debout')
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

      v.h += (h - v.h) * (v.air ? 1 : Math.min(1, dt * 16))
      v.tilt += (tilt - v.tilt) * Math.min(1, dt * 8)
      const fadeOut = r.phase === 'toParking' ? Math.min(1, Math.max(0, (r.pathLen - r.dist) / 25)) : 1
      v.alpha += (fadeOut - v.alpha) * Math.min(1, dt * 5)
      v.body.scale.set(v.dir * SCALE, SCALE)
      v.body.rotation = v.tilt
      v.body.y = -v.h
      // le soleil est en haut à gauche : l'ombre s'éloigne en bas à droite quand le rider décolle
      v.shadow.position.set(1.5 + v.h * 0.45, v.h * 0.3)
      const sh = (ON_FOOT.has(r.phase) ? 0.2 : 0.34) * shadow * (1 - Math.min(0.45, v.h / 60))
      v.shadow.scale.set(sh)
      v.c.position.set(v.x, v.y)
      v.c.alpha = v.alpha
      v.c.zIndex = seat ? Math.max(v.y, seat.z) : v.y
      if (r.phase === 'riding' && (r.n ?? 1) > 1) this.pals.follow({ id: r.id, dist: r.dist, n: r.n!, x: v.x, y: v.y, h: v.h, dir: v.dir, tilt: v.tilt, pose: v.pose, scale: SCALE })
    }
    this.pals.end(dt)
    for (const id of this.seats.keys()) if (!seen.has(id)) this.seats.delete(id)
    for (const [id, v] of this.views) {
      if (seen.has(id)) continue
      v.c.visible = false
      this.views.delete(id)
      this.dropHelper(id)
      this.free.push(v)
    }
    for (const id of this.helpers.keys()) {
      const h = this.helpers.get(id)!
      h.alpha -= dt * 1.5
      if (h.alpha <= 0) this.dropHelper(id)
    }
    this.updateEmotes(dt)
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
  private sound(kind: 'jump' | 'land' | 'crash', v: View) {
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

  private ride(r: Rider, v: View, speed: number, now: number, wet: boolean) {
    let h = 0, tilt = 0, shadow = 1
    let pose = this.facing(v, speed, r.cur < 45 && Math.floor(v.step / 12) % 2 ? 'roule2' : 'roule1')
    if (pose === 'roule1' && speed > 5) {
      // le vélo suit la pente du tracé
      const slope = Math.atan2(v.vy, Math.abs(v.vx) + 1e-3)
      tilt = -v.dir * Math.max(-0.22, Math.min(0.22, (slope - 0.5) * 0.35))
    }
    const rem = r.pathLen - r.dist
    let air = false
    const spots = this.spots[r.pisteId!] ?? []
    for (const f of spots) {
      const u = (f.rem + f.half - rem) / (2 * f.half) // 0 à l'entrée, 1 à la sortie
      if (u < -0.35 || u > 1.35) continue
      if (f.type === 'jump') {
        if (u < 0 || u > 1) { pose = 'bas'; tilt = 0; break } // compression avant, réception après
        const power = r.kind === 'confirme' ? 1 : 0.7
        if (f.deck) {
          // on roule sur la plateforme, puis on s'élance dans le vide
          const edge = 0.5
          if (u < edge) { h = f.deck * Math.min(1, u / 0.2); break }
          const q = (u - edge) / (1 - edge)
          h = f.deck * (1 - q * q) + 4 * q * (1 - q) * f.h * power
        } else h = 4 * u * (1 - u) * f.h * power
        air = true
        tilt = v.dir * (0.16 - u * 0.4) // le nez monte puis plonge
        const luck = hash(r.id * 7 + f.i + r.runsLeft * 13)
        const from = f.deck ? 0.6 : 0.22
        pose = 'saut'
        if (f.trick && r.kind === 'confirme' && luck < 0.55 && u > from && u < 0.8) {
          pose = this.trick(v.char, luck / 0.55, f.h)
          // salto : le vélo passe par-dessus la tête, puis revient
          if (pose === 'salto') tilt = v.dir * (0.9 - ((u - from) / (0.8 - from)) * 1.8)
        }
        shadow = 0.9
      } else if (u >= 0 && u <= 1) {
        const ease = Math.sin(Math.min(1, u * 3.4, (1 - u) * 3.4) * (Math.PI / 2))
        if (f.type === 'berm') { pose = 'penche'; tilt = 0; h = f.h * ease }
        else if (f.type === 'wood') h = f.h * ease
        else if (f.type === 'roll') h = f.h * Math.sin(u * Math.PI)
        else if (f.type === 'tunnel') { pose = 'bas'; tilt = 0 } // on baisse la tête dans le tronc ou sous l'eau
        else {
          const wave = Math.sin(u * Math.PI * 6)
          h = Math.max(0, wave) * f.h
          if (wave < 0) pose = 'bas'
        }
        if (f.splash && Math.random() < dt60(speed)) this.fx.emit('eau', v.x + (Math.random() - 0.5) * 8, v.y, { vx: v.dir * 10, vy: -16, size: 0.8 })
      }
      break
    }
    if (!v.air && air) this.sound('jump', v)
    if (v.air && !air) this.land(v, wet)
    v.air = air
    if (!air && !h) {
      h = Math.abs(Math.sin(now * 13 + r.id)) * 0.7 // petites irrégularités du chemin
      if (speed > 40) {
        v.dust += dt60(speed)
        if (v.dust > 1) {
          v.dust = 0
          if (wet) this.fx.emit('boue', v.x + v.dir * 5, v.y, { vx: v.dir * 8, vy: -12, size: 0.6 })
          else this.fx.emit(Math.random() < 0.6 ? 'poussiere1' : 'poussiere3', v.x + v.dir * 6, v.y - 1, { vx: v.dir * 6 })
        }
      }
    }
    this.setPose(v, pose)
    return { h, tilt, shadow }
  }

  /** Pose d'attente : dans un groupe, certains s'assoient ; ailleurs, on regarde son téléphone. */
  private waiting(v: View, r: Rider, chat: boolean) {
    const mood = hash(r.id * 5 + 2)
    const pose = chat && mood < 0.4 ? 'parterre' : mood > (chat ? 0.65 : 0.75) ? 'attend' : 'debout'
    return this.frames[`${v.char}-${pose}`] ? pose : 'debout'
  }

  /** Figure choisie pour ce saut ; il faut de la hauteur pour un salto. */
  private trick(char: string, luck: number, h: number) {
    const t = TRICKS[Math.floor(luck * TRICKS.length)]
    return (t === 'salto' && h < 16) || !this.frames[`${char}-${t}`] ? 'whip' : t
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
const dt60 = (speed: number) => speed * 0.0035
