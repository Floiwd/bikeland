// Flaques : la pluie les remplit peu à peu, le beau temps les sèche, et les vélos qui les traversent éclaboussent.
import { Sprite, type Container } from 'pixi.js'
import { PISTES, SPOTS, pathLength, pointDirAt, type Pt } from '../data'
import { free } from '../queue'
import type { Frames } from './atlas'
import type { Particles } from './particles'
import type { RidersLayer } from './riders'

const FILL = 22, DRY = 55 // secondes pour se remplir, pour sécher
const hash = (n: number) => { const x = Math.sin(n * 91.7) * 43758.5453; return x - Math.floor(x) }

/** Endroits où l'eau s'accumule : creux des pistes, loin des aménagements, et place devant la caisse. */
export function puddleSpots(): (Pt & { size: number })[] {
  const out: (Pt & { size: number })[] = []
  PISTES.forEach((p, n) => {
    const len = pathLength(p.path)
    for (let i = 0; i < 5; i++) {
      const d = len * (0.08 + i * 0.19 + hash(n * 10 + i) * 0.1)
      if (p.slots.some((f) => Math.abs(f * len - d) < 55)) continue
      const q = pointDirAt(p.path, d), side = (hash(n * 10 + i + 50) - 0.5) * 8
      out.push({ x: q.x - q.dy * side, y: q.y + q.dx * side, size: 0.09 + hash(i + n * 7) * 0.04 })
    }
  })
  const { x, y } = SPOTS.caisseFront
  const plaza: Pt[] = []
  for (let i = 0; i < 400 && plaza.length < 7; i++) {
    const q = { x: x - 40 + hash(i + 300) * 300, y: y - 80 + hash(i + 900) * 180 }
    if ([-24, 0, 24].every((dx) => free(q.x + dx, q.y)) && [-14, 14].every((dy) => free(q.x, q.y + dy)) && !plaza.some((o) => Math.hypot(o.x - q.x, (o.y - q.y) * 1.5) < 60)) plaza.push(q)
  }
  return out.concat(plaza.map((q, i) => ({ ...q, size: 0.14 + hash(i + 70) * 0.08 })))
}

export class Puddles {
  /** eau au sol, de 0 (sec) à 1 (détrempé) */
  level = -1
  private list: { sp: Sprite; x: number; y: number; size: number; late: number; next: number }[]
  private time = 0

  constructor(layer: Container, frames: Frames, private fx: Particles) {
    this.list = puddleSpots().map((q, i) => {
      const sp = new Sprite(frames[`flaque${1 + (i % 4)}`])
      sp.anchor.set(0.5)
      sp.position.set(q.x, q.y)
      sp.tint = 0xe2d8c8
      sp.visible = false
      layer.addChild(sp)
      return { sp, ...q, late: hash(i + 20) * 0.4, next: 0 }
    })
  }

  update(dt: number, wet: boolean, riders: RidersLayer) {
    if (this.level < 0) this.level = wet ? 1 : 0 // partie rouverte sous la pluie
    this.time += dt
    this.level = Math.max(0, Math.min(1, this.level + (wet ? dt / FILL : -dt / DRY)))
    for (const p of this.list) {
      const k = Math.max(0, Math.min(1, (this.level - p.late) / 0.6))
      p.sp.visible = k > 0
      if (!k) continue
      p.sp.alpha = Math.min(1, k * 2) * 0.85
      const s = p.size * 1.6 * (0.45 + 0.55 * k)
      p.sp.scale.set(s, s)
    }
    if (this.level < 0.3) return
    riders.forEachRiding((x, y) => {
      for (const p of this.list) {
        if (!p.sp.visible || p.next > this.time || Math.abs(p.x - x) > 12 || Math.abs(p.y - y) > 7) continue
        p.next = this.time + 0.12
        for (const side of [-1, 1]) this.fx.emit('eau', x + side * 4, y, { vx: side * 22, vy: -24, size: 0.9 })
      }
    })
  }
}
