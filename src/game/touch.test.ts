import { describe, expect, it } from 'vitest'
import { gap, nearest } from './touch'

const t = (x: number, y: number, w: number, h: number) => ({ x, y, w, h, act: () => {} })

describe('toucher la carte', () => {
  it('compte la distance en pixels d’écran, donc accepte le même écart à tous les zooms', () => {
    const slot = t(100, 100, 11, 11)
    expect(gap(slot, 105, 100, 1)).toBe(0)
    expect(gap(slot, 131, 100, 1)).toBeCloseTo(20)
    expect(gap(slot, 131, 100, 0.5)).toBeCloseTo(10)
  })
  it('choisit la cible la plus proche, ou rien si le doigt est loin', () => {
    const a = t(0, 0, 10, 10), b = t(60, 0, 10, 10)
    expect(nearest([a, b], 25, 0, 1, 24)).toBe(a)
    expect(nearest([a, b], 38, 0, 1, 24)).toBe(b)
    expect(nearest([a, b], 0, 90, 1, 24)).toBeNull()
  })
  it('départage deux cibles sous le doigt par leur centre', () => {
    const big = t(0, 0, 60, 30), small = t(30, 0, 40, 30)
    expect(nearest([big, small], 28, 0, 1, 24)).toBe(small)
  })
})
