import { describe, expect, it } from 'vitest'
import '../sim'
import { ELEMENTS, PISTES, pathLength, pointAt } from '../data'
import atlas from '../atlas.json'
import { SHAPES, anchorOf, bendsOf, lineOf, near, rideAt, sample } from './lines'

const frames = (atlas as unknown as { anim: Record<string, number[]> }).anim

describe('lignes des aménagements', () => {
  it('chaque aménagement a sa ligne, dans son image', () => {
    for (const e of ELEMENTS) {
      expect(SHAPES[e.id], e.id).toBeDefined()
      const [, , w, h] = frames[`el-${e.id}`]
      for (const [x, y] of SHAPES[e.id].pts) expect(x >= 0 && x <= w && y >= 0 && y <= h, `${e.id} ${x},${y}`).toBe(true)
      expect(anchorOf(e.id)).not.toBeNull()
    }
  })

  it('le vélo ne se téléporte jamais, et retrouve le tracé après', () => {
    for (const p of PISTES) {
      const len = pathLength(p.path)
      for (const frac of p.slots) for (const el in SHAPES) for (const power of [0.7, 1]) {
        const l = lineOf(el, 0, p.path, len * frac)!
        let last: { x: number; y: number } | undefined
        for (let d = l.from - 60; d < l.to + 80; d += 0.5) {
          const q = pointAt(p.path, d), r = near(l, d) ? rideAt(l, p.path, d, power) : { ox: 0, oy: 0, h: 0 }
          const at = { x: q.x + r.ox, y: q.y + r.oy - r.h }
          expect(r.h, `${el} sous terre`).toBeGreaterThan(-0.01)
          if (last) expect(Math.hypot(at.x - last.x, at.y - last.y), `${p.id} ${el} à ${(d - l.from).toFixed(1)}`).toBeLessThan(3)
          last = at
        }
      }
    }
  })

  it('on décolle au bout du tremplin et on retombe après', () => {
    for (const el in SHAPES) {
      const l = lineOf(el, 0, PISTES[0].path, 300)!
      if (l.type !== 'jump') continue
      expect(rideAt(l, PISTES[0].path, l.up - 1, 1).fly, el).toBe(-1)
      expect(rideAt(l, PISTES[0].path, l.up + 2, 1).fly, el).toBeGreaterThan(0)
      expect(rideAt(l, PISTES[0].path, l.down, 1).h, el).toBeCloseTo(0)
      expect(l.down, el).toBeGreaterThan(l.to)
    }
  })

  it('dans les virages, on reste sur le chemin', () => {
    for (const p of PISTES) {
      const len = pathLength(p.path), b = bendsOf(p.path, len)
      for (let d = 0; d <= len; d += 7) expect(Math.abs(sample(b.side, d)), p.id).toBeLessThanOrEqual(5)
    }
  })
})
