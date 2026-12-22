// Outils communs aux tests : hasard reproductible, stockage simulé, joueur automatique.
import { BUILDINGS, CONSTRUCTIBLES, ELEMENTS, LOTS, PISTES, REVENUE_BUILDINGS } from './data'
import { claimDaily } from './daily'
import { activeObjectives, claim } from './objectives'
import * as sim from './sim'
import type { GameState } from './state'

/** Générateur mulberry32 : même graine, même partie. */
export function seeded(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function fakeStorage(init: Record<string, string> = {}) {
  const m = new Map(Object.entries(init))
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, String(v)),
    removeItem: (k: string) => void m.delete(k),
  }
}

/** Avance jusqu'au début du jour suivant. */
export function runDay(s: GameState, each?: () => void, dt = 0.1) {
  const day = s.totalDays
  for (let i = 0; s.totalDays === day; i++) {
    if (i > 100_000) throw new Error(`Journée ${day} jamais terminée`)
    sim.tick(s, dt)
    if (each && i % 200 === 0) each()
  }
}

/** Un joueur attentif : récolte, réclame ses récompenses, achète le moins cher et économise pour ouvrir ses pistes. */
export function playerTurn(s: GameState) {
  for (const b of REVENUE_BUILDINGS) sim.collect(s, b)
  claimDaily(s)
  for (const o of activeObjectives(s)) claim(s, o.id)
  const level = sim.parkLevel(s)
  const options: { cost: number; buy: () => sim.Result }[] = []
  for (const p of PISTES) {
    const st = s.pistes[p.id]
    if (!st.open) {
      if (level >= p.parkLevel) options.push({ cost: p.unlockCost / 4, buy: () => sim.unlockPiste(s, p.id) })
      continue
    }
    if (st.cond < 55) options.push({ cost: sim.repairCost(s, p.id), buy: () => sim.repairPiste(s, p.id) })
    const fits = ELEMENTS.filter((e) => e.levels.includes(p.level))
    st.slots.forEach((x, i) => {
      const e = fits[i % fits.length]
      if (!x) options.push({ cost: e.cost, buy: () => sim.buyElement(s, p.id, i, e.id) })
    })
  }
  for (const l of LOTS) if (!s.lots[l.id].owned && level >= l.level) options.push({ cost: l.price, buy: () => sim.buyLot(s, l.id) })
  const free = LOTS.find((l) => s.lots[l.id].owned && !s.lots[l.id].building)
  if (free) for (const b of CONSTRUCTIBLES) if (!sim.lotOf(s, b.id) && level >= b.build.level) options.push({ cost: b.build.cost, buy: () => sim.construct(s, free.id, b.id) })
  for (const b of Object.values(BUILDINGS)) {
    if (!sim.lotOf(s, b.id)) continue
    if (b.managerCost && !s.buildings[b.id].manager) options.push({ cost: b.managerCost, buy: () => sim.hireManager(s, b.id) })
    for (const u of b.upgrades) {
      const cost = u.costs[s.buildings[b.id].levels[u.id]]
      if (cost) options.push({ cost, buy: () => sim.buyUpgrade(s, b.id, u.id) })
    }
  }
  options.sort((a, b) => a.cost - b.cost)
  for (const o of options) if (!o.buy().ok) break
}
