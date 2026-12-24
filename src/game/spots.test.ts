import { describe, expect, it } from 'vitest'
import { BUILDINGS, CONSTRUCTIBLES, WORLDS, type BuildingId } from './data'
import * as sim from './sim'
import { runDay } from './testing'
import { deserialize, newGame, serialize } from './state'
import { FOR_SALE, LIKES, SPOT_BONUS, promise, spotMult, suits, traitOf } from './spots'
import { prestigeStars } from './progress'

const park = (lots: Record<string, BuildingId>) => {
  const s = newGame()
  s.money = 1e7
  for (const [id, b] of Object.entries(lots)) s.lots[id] = { owned: true, building: b, buildLeft: 0 }
  return s
}

describe('atouts des terrains', () => {
  it('chaque terrain de chaque montagne a un atout, et chaque bâtiment un endroit qui lui va', () => {
    for (const w of WORLDS) {
      const traits = FOR_SALE.map((l) => traitOf(l, w.id))
      expect(traits.every(Boolean), w.id).toBe(true)
      for (const b of CONSTRUCTIBLES) expect(LIKES[b.id]?.some((t) => traits.includes(t)), `${b.id} sur ${w.id}`).toBe(true)
    }
  })

  it('un bâtiment bien placé rapporte 40 % de plus, ailleurs il ne perd rien', () => {
    const good = park({ 'l-centre': 'boutique' }), other = park({ 'l-sud': 'boutique' })
    expect(suits('boutique', 'l-centre')).toBe(true)
    expect(spotMult(good, 'boutique')).toBeCloseTo(1 + SPOT_BONUS)
    expect(spotMult(other, 'boutique')).toBe(1)
    expect(promise(good, 'boutique', 'l-centre', 100).money).toBeCloseTo(promise(good, 'boutique', 'l-sud', 100).money * 1.4)
  })

  it('déménager échange deux bâtiments en pleine journée, sans rien perdre ni bloquer personne', () => {
    const s = park({ 'l-centre': 'cafe', 'l-sud': 'location' })
    sim.buyUpgrade(s, 'cafe', 'places')
    while (s.time < 12 * 60) sim.tick(s, 0.1)
    expect(sim.moveBuilding(s, 'cafe', 'l-sud').ok).toBe(true)
    expect([s.lots['l-centre'].building, s.lots['l-sud'].building]).toEqual(['location', 'cafe'])
    expect(s.buildings.cafe.levels.places).toBe(1)
    expect(sim.moveBuilding(s, 'cafe', 'l-ouest').ok).toBe(false) // pas acheté
    expect(sim.moveBuilding(s, 'cafe', 'l-caisse').ok).toBe(false)
    s.lots['l-ouest'].owned = true
    expect(sim.moveBuilding(s, 'cafe', 'l-ouest').ok).toBe(true)
    expect(s.lots['l-sud'].building).toBeNull()
    runDay(s)
    expect(s.lastDay!.visits).toBe(s.lastDay!.riders)
  })

  it('l’hôtel suit l’affluence du parc', () => {
    const night = (riders: number) => {
      const s = park({ 'l-sud': 'hebergement' })
      s.time = sim.closeMin(s) - 0.01
      s.today.riders = riders
      runDay(s)
      return s.buildings.hebergement.lastDayRevenue
    }
    expect(night(1000)).toBeGreaterThan(night(100) * 8)
  })

  it('les services pèsent au moins un tiers de la recette dans un parc équipé', () => {
    const s = park({ 'l-centre': 'cafe', 'l-sud-est': 'snack', 'l-ouest': 'atelier', 'l-est': 'location', 'l-sud': 'hebergement', 'l-sud-ouest': 'boutique' })
    for (const b of Object.keys(BUILDINGS) as BuildingId[]) if (BUILDINGS[b].managerCost) s.buildings[b].manager = true
    runDay(s)
    const h = s.lastDay!
    expect(h.services / (h.services + h.forfaits)).toBeGreaterThan(1 / 3)
  })

  it('une partie en cours garde ses étoiles avec le nouveau barème, et la conversion n’a lieu qu’une fois', () => {
    const old = JSON.parse(serialize(newGame()))
    delete old.prestige.unit
    old.prestige.runRevenue = 6.1e6 // 10 étoiles à l'ancien barème
    const s = deserialize(JSON.stringify(old))!
    expect(prestigeStars(s)).toBe(10)
    expect(deserialize(serialize(s))!.prestige.runRevenue).toBeCloseTo(s.prestige.runRevenue)
  })
})
