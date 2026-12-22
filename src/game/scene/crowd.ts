// Public au bord des pistes : spectateurs les jours de course, passionnés près des plus beaux sauts.
import { Container, Sprite, type Texture } from 'pixi.js'
import { PISTES, pathLength, pointDirAt } from '../data'
import type { GameState } from '../state'
import { podiumSpot, raceDay } from './ceremony'
import type { Frames } from './atlas'
import type { Particles } from './particles'
import { LAKE } from './wildlife'

const FANS = ['public1', 'public2', 'public3', 'public4', 'photographe']
const JUMPS = ['table', 'stepdown', 'drop', 'gap', 'wallride', 'hip', 'rampe', 'quarter', 'arete', 'tremplin']
const hash = (n: number) => { const x = Math.sin(n * 91.7) * 43758.5453; return x - Math.floor(x) }

export class Crowd {
  private fans: { c: Container; body: Sprite; seed: number; hype: number; still: boolean }[] = []
  private lastFan = -1
  constructor(private depth: Container, private frames: Frames, private shadowTex: Texture, private fx: Particles) {}

  private add(x: number, y: number, seed: number, facing: number) {
    let k = Math.floor(hash(seed) * FANS.length)
    if (k === this.lastFan) k = (k + 1) % FANS.length // jamais deux jumeaux côte à côte
    this.lastFan = k
    const key = FANS[k]
    const c = new Container()
    c.eventMode = 'none'
    const shadow = new Sprite(this.shadowTex)
    shadow.anchor.set(0.5)
    shadow.scale.set(0.2)
    shadow.x = 2
    const body = new Sprite(this.frames[key])
    body.anchor.copyFrom(this.frames[key].defaultAnchor!)
    body.scale.set(0.24 * facing, 0.24)
    c.addChild(shadow, body)
    c.position.set(x, y)
    c.zIndex = y
    this.depth.addChild(c)
    this.fans.push({ c, body, seed, hype: 0, still: key === 'photographe' })
  }

  rebuild(s: GameState) {
    for (const f of this.fans.splice(0)) f.c.destroy({ children: true, context: true })
    if (raceDay(s)) this.audience(s)
    for (const p of PISTES) {
      const st = s.pistes[p.id]
      if (!st.open) continue
      const len = pathLength(p.path)
      const race = raceDay(s) && s.competition!.pisteId === p.id
      const at = (d: number, side: number, off: number, seed: number) => {
        const q = pointDirAt(p.path, d)
        const x = q.x - q.dy * off * side, y = q.y + q.dx * off * side
        if (LAKE && ((x - LAKE.x) / (LAKE.rx + 12)) ** 2 + ((y - LAKE.y) / (LAKE.ry + 14)) ** 2 < 1) return // pas les pieds dans l'eau
        this.add(x, y, seed, -q.dy * side > 0 ? 1 : -1)
      }
      if (race) for (let i = 0; i < 34; i++) at(len * 0.2 + ((len * 0.78) / 34) * i, i % 2 ? 1 : -1, 17 + hash(i) * 9, i)
      else p.slots.forEach((frac, i) => {
        if (!JUMPS.includes(st.slots[i] ?? '')) return
        const seed = i * 7 + p.id.length * 31
        for (let n = 0; n < 1 + Math.floor(hash(seed) * 2); n++) at(len * frac + 14 + n * 17, hash(seed + 5) < 0.5 ? 1 : -1, 19 + n * 3, seed + n)
      })
    }
  }

  /** Groupe devant le podium, les jours de course. */
  private audience(s: GameState) {
    const p = podiumSpot(s)
    for (let i = 0; i < 7; i++) this.add(p.x - 42 + i * 13, p.y + 24 + hash(i + 3) * 12, i + 50, i < 4 ? -1 : 1)
  }

  /** racers : le peloton de la finale ; le public se lève à son passage et les flashs partent. */
  update(dt: number, now: number, open: boolean, racers: { x: number; y: number }[]) {
    for (const f of this.fans) {
      f.c.visible = open
      let near = 0
      for (const r of racers) near = Math.max(near, 1.6 - Math.hypot(r.x - f.c.x, r.y - f.c.y) / 45)
      f.hype += (Math.min(1, near) - f.hype) * Math.min(1, dt * (near > f.hype ? 7 : 1.6))
      if (f.still) {
        if (open && f.hype > 0.6 && Math.random() < dt * 2.2) this.fx.emit('eclat', f.c.x, f.c.y - 17, { vx: 0, vy: 0, life: 0.22, size: 1.2 })
        continue
      }
      const w = now * 6 + f.seed * 3
      const calm = Math.max(0, Math.sin(w)) * (Math.sin(now * 0.7 + f.seed) > 0.2 ? 3 : 0.6)
      f.body.y = -calm * (1 - f.hype) - Math.abs(Math.sin(now * 8 + f.seed)) * 7 * f.hype
      f.body.rotation = Math.sin(w * 0.5) * 0.04
    }
  }
}
