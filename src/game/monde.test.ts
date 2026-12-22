import { afterEach, describe, expect, it, vi } from 'vitest'

afterEach(() => { vi.unstubAllGlobals(); vi.resetModules() })

describe('trophées sur chaque montagne', () => {
  it.each(['alpes', 'canyon', 'ile'])('%s : tous les paliers du Shaper sont atteignables', async (world) => {
    vi.resetModules()
    vi.stubGlobal('localStorage', { getItem: (k: string) => (k === 'bikeland-world' ? world : null), setItem() {}, removeItem() {} })
    const { PISTES, WORLD_ID } = await import('./data')
    const { ELEMENT_MAX, TROPHIES } = await import('./progress')
    expect(WORLD_ID).toBe(world)
    const most = PISTES.reduce((a, p) => a + p.slots.length, 0) * (1 + ELEMENT_MAX)
    const tiers = TROPHIES.find((t) => t.id === 'elements')!.tiers
    expect(Math.max(...tiers)).toBeLessThanOrEqual(most)
    expect([...tiers].sort((a, b) => a - b)).toEqual(tiers)
  })
})
