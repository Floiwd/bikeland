import { expect, it } from 'vitest'
import '../sim'
import { LOTS, PISTES, pathLength, pointAt } from '../data'
import { puddleSpots } from './puddles'

it('les flaques évitent les terrains et les aménagements', () => {
  const spots = puddleSpots()
  expect(spots.length).toBeGreaterThan(8)
  const features = PISTES.flatMap((p) => p.slots.map((f) => pointAt(p.path, pathLength(p.path) * f)))
  const plaza = spots.filter((q) => !PISTES.some((p) => { for (let d = 0; d < pathLength(p.path); d += 4) { const o = pointAt(p.path, d); if (Math.hypot(o.x - q.x, o.y - q.y) < 8) return true } return false }))
  expect(plaza.length).toBeGreaterThan(2)
  for (const q of plaza) expect(LOTS.some((l) => Math.abs(l.x - q.x) / 78 + Math.abs(l.y - q.y) / 46 < 1)).toBe(false)
  for (const q of spots) if (!plaza.includes(q)) expect(features.some((f) => Math.hypot(f.x - q.x, f.y - q.y) < 15)).toBe(false)
})
