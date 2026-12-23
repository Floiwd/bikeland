import { expect, it } from 'vitest'
import { activeObjectives, claimAll, claimable, isDone, OBJECTIVES } from './objectives'
import { claimAllTrophies, trophiesReady, trophyCount } from './progress'
import { newGame } from './state'

it('« Tout prendre » paie exactement ce que paierait chaque bouton, une seule fois', () => {
  const s = newGame()
  s.money = 0
  s.gems = 0
  s.stats.riders = 5000
  s.stats.revenue = 500000
  expect(claimable(s)).toBeGreaterThan(0)
  const r = claimAll(s)
  const paid = OBJECTIVES.filter((o) => s.objectives[o.id] === 'claimed')
  expect(r).toEqual({ n: paid.length, money: paid.reduce((a, o) => a + o.money, 0), gems: paid.reduce((a, o) => a + o.gems, 0) })
  expect([s.money, s.gems]).toEqual([r.money, r.gems])
  expect(activeObjectives(s).some((o) => isDone(s, o))).toBe(false)
  expect(claimAll(s).n).toBe(0)

  const t = claimAllTrophies(s)
  expect(t.n).toBeGreaterThan(1)
  expect(trophyCount(s)).toBe(t.n)
  expect(s.gems).toBe(r.gems + t.gems)
  expect(trophiesReady(s)).toBe(0)
})
