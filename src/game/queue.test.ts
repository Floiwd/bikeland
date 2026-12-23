import { describe, expect, it } from 'vitest'
import { LOTS } from './data'
import { GROUP_SPOTS, LINE, LINE_SPOTS, groupSpot, seatQueue } from './queue'

const people = (n: number) => Array.from({ length: n }, (_, id) => ({ id, tx: 0, ty: 0 }))

describe('attente à la caisse', () => {
  it('fait la queue dans l’ordre, puis forme des groupes hors des terrains', () => {
    expect(GROUP_SPOTS.length).toBeGreaterThan(30)
    const q = people(LINE + 20)
    seatQueue(q)
    expect([q[0].tx, q[0].ty]).toEqual([LINE_SPOTS[0].x, LINE_SPOTS[0].y])
    expect(new Set(q.map((r) => `${r.tx},${r.ty}`)).size).toBe(q.length)
    for (const r of q.slice(LINE)) expect(groupSpot(r.tx, r.ty)).toBeDefined()
    for (const g of GROUP_SPOTS) expect(LOTS.every((l) => Math.abs(l.x - g.x) / 60 + Math.abs(l.y - g.y) / 34 >= 1)).toBe(true)
  })
  it('laisse chacun dans son groupe quand la file avance', () => {
    const q = people(LINE + 12)
    seatQueue(q)
    const before = q.slice(LINE + 3).map((r) => [r.tx, r.ty])
    q.splice(0, 3)
    seatQueue(q)
    expect(q.slice(LINE).map((r) => [r.tx, r.ty])).toEqual(before)
  })
  it('accepte une foule plus grande que la place', () => {
    const q = people(LINE + GROUP_SPOTS.length + 40)
    seatQueue(q)
    for (const r of q) expect(Number.isFinite(r.tx + r.ty)).toBe(true)
  })
})
