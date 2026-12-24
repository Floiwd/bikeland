import { describe, expect, it } from 'vitest'
import { tagScale, visibleTags } from './tags'

describe('écriteaux de la carte', () => {
  it('se lisent à 11 px au zoom de départ, sans grossir quand on est près', () => {
    expect(12 * 0.55 * tagScale(0.55)).toBeCloseTo(11)
    expect(tagScale(2)).toBe(1)
    expect(tagScale(0.1)).toBeLessThanOrEqual(2.2)
  })
  it('efface le moins important quand deux se touchent', () => {
    const name = { x: 0, y: 0, w: 60, top: 0, bottom: 14, rank: 1 }
    const locked = { x: 70, y: 5, w: 60, top: -7, bottom: 7, rank: 3 }
    expect(visibleTags([locked, name], 1).size).toBe(2)
    expect([...visibleTags([locked, name], 1.6)]).toEqual([name])
  })
})
