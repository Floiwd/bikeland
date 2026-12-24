import { describe, expect, it } from 'vitest'
import { BUILDINGS, LEVEL_XP, levelOf } from './data'
import { buyGemPerk, offlineMaxSeconds, applyPrestige, buyTalent, canPrestige, claimTrophy, prestigeStars, revenueMult, trophyTier } from './progress'
import { MAIN_OBJECTIVES, OBJECTIVES, activeObjectives, isSide } from './objectives'
import { GRACE, dealsWith, offerLine, PARTNERS } from './content/partners'
import { CONTRACTS, CONTRACT_DAYS, type ContractKind, contractProgress, rollContracts, settleContract, signContract } from './contracts'
import { acceptBooking } from './bookings'
import { topWoes } from './woes'
import * as sim from './sim'
import { deserialize, newGame, serialize } from './state'

const rich = () => {
  const s = newGame()
  s.money = 1e9
  s.xp = LEVEL_XP[20]
  s.stats.revenue = s.prestige.runRevenue = 5e6
  return s
}

describe('progression longue', () => {
  it('chaque amélioration a autant de niveaux que de coûts, toujours plus chers et jamais moins bons', () => {
    for (const b of Object.values(BUILDINGS)) for (const u of b.upgrades) {
      expect(u.values.length, b.id + u.id).toBe(u.costs.length + 1)
      for (let i = 1; i < u.costs.length; i++) expect(u.costs[i], b.id + u.id).toBeGreaterThan(u.costs[i - 1])
      const dir = Math.sign(u.values[1] - u.values[0])
      for (let i = 1; i < u.values.length; i++) expect((u.values[i] - u.values[i - 1]) * dir, `${b.id}.${u.id} niveau ${i}`).toBeGreaterThanOrEqual(0)
    }
    for (let i = 1; i < LEVEL_XP.length; i++) expect(LEVEL_XP[i]).toBeGreaterThan(LEVEL_XP[i - 1])
  })

  it('une partie d’avant le label garde tout et compte ses recettes pour le premier label', () => {
    const old = JSON.parse(serialize(newGame()))
    delete old.prestige; delete old.trophies; delete old.stats.races
    for (const p of Object.values(old.pistes) as Record<string, unknown>[]) delete p.lv
    for (const b of Object.values(old.buildings) as Record<string, unknown>[]) delete b.mlv
    old.stats.revenue = 6e6
    old.xp = LEVEL_XP[15]
    old.buildings.cafe.levels = { places: 3, qualite: 3, caisse: 3 }
    old.buildings.cafe.manager = true
    old.pistes.lac.slots[0] = 'table'
    const s = deserialize(JSON.stringify(old))!
    expect(s.pistes.lac.lv).toEqual([0, 0, 0, 0])
    expect(s.buildings.cafe).toMatchObject({ manager: true, mlv: 0, levels: { places: 3 } })
    expect(sim.pisteFun(s, 'lac')).toBe(12)
    expect(s.stats.races).toBe(0)
    expect(canPrestige(s).ok).toBe(true)
    expect(prestigeStars(s)).toBe(10)
  })

  it('nouveau parc : remise à zéro, étoiles gagnées, le reste est gardé', () => {
    const s = rich()
    s.gems = 42
    s.buildings.caisse.manager = true
    s.trophies.riders = 2
    s.objectives.cafe = 'claimed'
    const gain = prestigeStars(s)
    expect(applyPrestige(s, newGame()).ok).toBe(true)
    expect(s).toMatchObject({ gems: 42, xp: 0, money: 1500, trophies: { riders: 2 }, objectives: { cafe: 'claimed' } })
    expect(s.prestige).toMatchObject({ count: 1, stars: gain, runRevenue: 0, bestLevel: 21 })
    expect(s.buildings.caisse.manager).toBe(false)
    expect(canPrestige(s).ok).toBe(false)
    const r = deserialize(serialize(s))!
    expect(r.prestige).toEqual(s.prestige)
    expect(levelOf(r.xp)).toBe(1)
  })

  it('talents : ils coûtent des étoiles et agissent', () => {
    const s = rich()
    expect(buyTalent(s, 'partenaires').ok).toBe(false)
    s.prestige.stars = 100
    s.buildings.caisse.manager = s.buildings.caisse.manager = true
    s.pistes.lac.slots[0] = 'table'
    s.pistes.lac.lv[0] = 3
    for (const id of ['partenaires', 'fonds', 'equipe', 'traces'] as const) expect(buyTalent(s, id).ok).toBe(true)
    expect(s.prestige.stars).toBe(100 - 1 - 1 - 3 - 12)
    expect(revenueMult(s)).toBeCloseTo(1.15)
    applyPrestige(s, newGame())
    expect(s.money).toBe(6500)
    expect(s.buildings.caisse.manager).toBe(true)
    expect(s.pistes.lac).toMatchObject({ slots: ['table', null, null, null], lv: [3, 0, 0, 0] })
  })

  it('éléments : renforcer augmente le fun, remplacer remet le renfort à zéro', () => {
    const s = rich()
    sim.buyElement(s, 'lac', 0, 'table')
    const f = sim.pisteFun(s, 'lac')
    expect(sim.upgradeElement(s, 'lac', 0).ok).toBe(true)
    expect(sim.pisteFun(s, 'lac')).toBeGreaterThan(f)
    expect(sim.buyElement(s, 'lac', 0, 'table').ok).toBe(false)
    expect(sim.buyElement(s, 'lac', 0, 'northshore').ok).toBe(true)
    expect(s.pistes.lac.lv[0]).toBe(0)
    expect(sim.upgradeElement(s, 'lac', 1).ok).toBe(false)
  })

  it('gérant formé et trophée : plus de recettes', () => {
    const s = rich()
    expect(sim.trainManager(s, 'caisse').ok).toBe(false)
    sim.hireManager(s, 'caisse')
    expect(sim.trainManager(s, 'caisse').ok).toBe(true)
    expect(revenueMult(s, 'caisse')).toBeCloseTo(1.06)
    expect(revenueMult(s, 'cafe')).toBe(1)
    s.stats.riders = 600
    const g = s.gems
    expect(claimTrophy(s, 'riders').ok).toBe(true)
    expect(claimTrophy(s, 'riders').ok).toBe(false)
    expect([s.gems - g, trophyTier(s, 'riders')]).toEqual([5, 1])
  })

  it('grande affluence : autant de recettes et de riders comptés, sans surcharger l’écran', () => {
    const s = rich()
    for (const id of ['myrtilles', 'lac'] as const) s.pistes[id].slots.forEach((_, i) => { sim.buyElement(s, id, i, id === 'lac' ? 'northshore' : 'virage'); for (let k = 0; k < 8; k++) sim.upgradeElement(s, id, i) })
    for (let k = 0; k < 10; k++) { sim.buyUpgrade(s, 'caisse', 'guichets'); sim.buyUpgrade(s, 'navette', 'places'); sim.buyUpgrade(s, 'navette', 'vitesse') }
    s.prestige.talents.renom = 50
    s.reputation = 100
    const expected = sim.expectedRiders(s)
    expect(expected).toBeGreaterThan(1000)
    let peak = 0
    while (s.day === 1) { sim.tick(s, 0.1); peak = Math.max(peak, s.riders.length) }
    expect(peak).toBeLessThanOrEqual(240)
    expect(s.lastDay!.riders).toBeGreaterThan(1000) // bien plus que ce que l'écran peut afficher
    expect(s.lastDay!.satisfaction).toBeLessThanOrEqual(100)
  })

  it('réservation : le groupe vient le lendemain, paie son prix et donne un résultat', () => {
    const s = rich()
    s.bookings.offers = [{ id: 7, type: 'club', size: 30, price: 20, minSat: 5, day: 2, left: 0, seen: 0, satSum: 0 }]
    expect(acceptBooking(s, 7).ok).toBe(true)
    expect(acceptBooking(s, 7).ok).toBe(false)
    const xp = s.gems
    while (s.day < 3) { sim.tick(s, 0.1); if (s.time > 9.6 * 60 && s.day === 2 && s.riders.length && s.dayOver <= 0 && !s.stats.groups) expect(s.bookings.accepted[0]).toMatchObject({ arrived: true }) }
    expect(s.stats.groups).toBe(1)
    expect(s.gems).toBeGreaterThanOrEqual(xp + 2)
    expect(s.bookings.accepted).toHaveLength(0)
  })

  it('mécontentements : la cause principale ressort', () => {
    const s = newGame()
    s.autoPrice = false
    s.price = s.priceHalf = 25
    while (s.day === 1) sim.tick(s, 0.1)
    expect(topWoes(s.lastDay!, 9).map((w) => w.key)).toContain('prix')
    expect(topWoes(s.lastDay!, 9).every((w) => w.label !== 'Divers')).toBe(true)
  })

  it('ranger un bâtiment en pleine journée : emplacement libre, améliorations gardées, riders jamais bloqués', () => {
    const s = rich()
    for (const [lot, b] of [['l-sud-est', 'cafe'], ['l-centre', 'location']] as const) {
      sim.buyLot(s, lot)
      sim.construct(s, lot, b)
      s.lots[lot].buildLeft = 0
    }
    sim.buyUpgrade(s, 'cafe', 'places')
    while (s.time < 12 * 60) sim.tick(s, 0.1)
    expect(sim.storeBuilding(s, 'caisse').ok).toBe(false)
    expect(sim.storeBuilding(s, 'cafe').ok).toBe(true)
    expect(sim.storeBuilding(s, 'location').ok).toBe(true)
    expect(s.lots['l-sud-est'].building).toBeNull()
    expect(s.riders.some((r) => ['toService', 'atService', 'toLocation', 'atLocation'].includes(r.phase))).toBe(false)
    while (s.day === 1) sim.tick(s, 0.1)
    expect(sim.construct(s, 'l-centre', 'cafe').ok).toBe(true)
    expect(s.buildings.cafe.levels.places).toBe(1)
  })

  it('avantages en gemmes : payés, bornés, gardés dans un nouveau parc et après rechargement', () => {
    const s = rich()
    s.gems = 39
    expect(buyGemPerk(s, 'horsligne').ok).toBe(false)
    s.gems = 1e5
    for (let i = 0; i < 8; i++) expect(buyGemPerk(s, 'horsligne').ok).toBe(true)
    expect(buyGemPerk(s, 'horsligne').ok).toBe(false)
    expect(s.gems).toBe(1e5 - (8 * 40 + 30 * 28))
    expect(offlineMaxSeconds(s)).toBe(24 * 3600)
    buyGemPerk(s, 'sponsor')
    expect(revenueMult(s)).toBeCloseTo(1.05)
    applyPrestige(s, newGame())
    expect(deserialize(serialize(s))!.gemPerks).toEqual({ horsligne: 8, sponsor: 1 })
  })

  it('gains hors ligne : une ancienne partie part de sa dernière journée, puis la moyenne lisse', () => {
    const old = JSON.parse(serialize(newGame()))
    Object.assign(old.buildings.caisse, { manager: true, lastDayRevenue: 1000 })
    delete old.buildings.caisse.avgRevenue
    const s = deserialize(JSON.stringify(old))!
    const before = sim.offlineGains(s, 8 * 3600)
    expect(before).toBeGreaterThan(0)
    s.buildings.caisse.lastDayRevenue = 0 // journée d'orage
    expect(sim.offlineGains(s, 8 * 3600)).toBe(before)
  })

  it('contrat : signé, suivi, payé une seule fois, ou clos sans pénalité', () => {
    const s = rich()
    s.history = [{ day: 1, revenue: 10000, riders: 100, sat: 80 }]
    rollContracts(s)
    expect(s.contract.offers).toHaveLength(3)
    s.contract.offers = [{ kind: 'groupes', target: 2, money: 5000, gems: 40 }]
    expect(signContract(s, 'groupes').ok).toBe(true)
    expect(signContract(s, 'groupes').ok).toBe(false)
    const money = s.money
    s.stats.groups += 1
    settleContract(s)
    expect([s.money, contractProgress(s)]).toEqual([money, 1])
    s.stats.groups += 1
    settleContract(s)
    settleContract(s)
    expect(s).toMatchObject({ money: money + 5000, contract: { active: null }, stats: { contracts: 1 }, prestige: { stars: 1 } })
    s.contract.offers = [{ kind: 'courses', target: 4, money: 5000, gems: 40 }]
    signContract(s, 'courses')
    s.totalDays += 9
    settleContract(s)
    expect(s).toMatchObject({ money: money + 5000, contract: { active: null }, stats: { contracts: 1 } })
  })
  it('contrat tout près du but : deux jours de plus, une seule fois', () => {
    for (const x of Object.values(GRACE)) { expect(x.length, x).toBeLessThanOrEqual(170); expect(x).not.toMatch(/['"%]/) }
    const s = rich()
    s.contract.offers = [{ kind: 'groupes', target: 4, money: 5000, gems: 40 }]
    signContract(s, 'groupes')
    s.stats.groups += 3
    s.totalDays += CONTRACT_DAYS - 1
    settleContract(s)
    expect(s.contract.active).toMatchObject({ longer: true })
    expect(s.news.at(-1)!.text).toContain('3 sur 4')
    s.totalDays++
    settleContract(s)
    expect(s.contract.active).not.toBeNull()
    const again = structuredClone(s)
    s.totalDays++
    settleContract(s)
    expect([s.contract.active, s.stats.contracts]).toEqual([null, 0])
    again.stats.groups++ // le dernier groupe arrive pendant la prolongation
    settleContract(again)
    expect([again.contract.active, again.stats.contracts]).toEqual([null, 1])
  })
  it('contrat des sentiers : ne compte que les soirs où toutes les pistes ouvertes sont en état', () => {
    const s = rich()
    s.contract.offers = [{ kind: 'sentiers', target: 2, money: 1000, gems: 1 }]
    signContract(s, 'sentiers')
    s.lastDay = { ...s.today, riders: 50, satisfaction: 10 }
    const open = Object.values(s.pistes).filter((p) => p.open)
    expect(open.length).toBeGreaterThan(0)
    open.forEach((p) => (p.cond = 90))
    settleContract(s)
    open[0].cond = 40
    settleContract(s)
    expect(contractProgress(s)).toBe(1)
    open[0].cond = 90
    settleContract(s)
    expect(s.contract.active).toBeNull()
    expect(dealsWith(s, 'sentiers')).toBe(1)
    expect(s.news.at(-1)!.text).toContain(PARTNERS.sentiers.wins[0])
  })
  it('chaque contrat a son partenaire, et sa relation avance avec les réussites', () => {
    const s = newGame()
    for (const k of Object.keys(CONTRACTS) as ContractKind[]) {
      const p = PARTNERS[k]
      expect(new Set([...p.offers, ...p.wins, p.ahead, p.behind, p.miss, p.note]).size, k).toBe(11)
      const said = [0, 1, 3, 6].map((n) => { s.content.counters['contrat:' + k] = n; return offerLine(s, k) })
      expect(said).toEqual(p.offers)
    }
    s.content.counters['contrat:riders'] = NaN
    expect(dealsWith(s, 'riders')).toBe(0)
  })
  it('contrat abîmé dans une sauvegarde : ignoré', () => {
    const d = JSON.parse(serialize(newGame()))
    d.contract = { offers: 'x', active: { kind: 'inconnu' } }
    expect(deserialize(JSON.stringify(d))!.contract).toEqual({ offers: [], active: null })
  })

  it('vente en ligne : la caisse est évitée, la commission est prélevée', () => {
    const s = newGame()
    expect(sim.setOnline(s, 3).ok).toBe(false) // pas avant le niveau requis
    const day = (online: number, offPeak: boolean) => {
      const p = rich()
      p.flow = { online, offPeak }
      let wait = 0
      while (p.day < 2) { sim.tick(p, 0.1); wait = Math.max(wait, p.caisseQueue.length) }
      return { wait, perRider: p.lastDay!.forfaits / p.lastDay!.riders }
    }
    const none = day(0, false), web = day(3, false), off = day(0, true)
    expect(web.wait).toBeLessThan(none.wait)
    expect(web.perRider).toBeLessThan(none.perRider)
    expect(off.perRider).toBeLessThan(none.perRider)
    const d = JSON.parse(serialize(s))
    d.flow = { online: 9, offPeak: 'oui' }
    expect(deserialize(JSON.stringify(d))!.flow).toEqual({ online: 0, offPeak: false })
    delete d.flow
    expect(deserialize(JSON.stringify(d))!.flow).toEqual({ online: 0, offPeak: false })
  })

  it('ignorer les histoires et les collections ne bloque jamais les objectifs de gestion', () => {
    const s = newGame()
    for (const o of OBJECTIVES) if (!isSide(o)) {
      expect(activeObjectives(s).some((x) => !isSide(x))).toBe(true)
      s.objectives[o.id] = 'claimed'
    }
    expect(activeObjectives(s).every(isSide)).toBe(true)
    for (const id of MAIN_OBJECTIVES) if (!id.startsWith('w-')) expect(OBJECTIVES.some((o) => o.id === id), id).toBe(true)
  })
  it('un objectif à côté réussi passe devant, même loin dans la liste', () => {
    const s = newGame()
    s.content.counters.chronique = 999
    expect(activeObjectives(s).map((o) => o.id)).toContain('chronique1')
  })
  it('plus aucun terrain libre : les constructions ne cachent pas les autres objectifs', () => {
    const s = newGame()
    for (const l of Object.values(s.lots)) { l.owned = true; l.building ??= 'cafe' }
    for (const o of OBJECTIVES.slice(0, OBJECTIVES.findIndex((x) => x.id === 'solaire'))) s.objectives[o.id] = 'claimed'
    const ids = activeObjectives(s).map((o) => o.id)
    expect(ids).toHaveLength(3)
    for (const id of ['solaire', 'ebike', 'enfants', 'spa']) expect(ids).not.toContain(id)
  })

  it('un parc célèbre est attendu au tournant, un petit parc non', () => {
    const at = (level: number) => { const s = newGame(); s.xp = LEVEL_XP[level - 1]; expect(sim.parkLevel(s)).toBe(level); return s }
    for (const l of [1, 4, sim.FAME_LEVEL - 1]) {
      expect(sim.pickiness(at(l), 'file:caisse')).toBe(1)
      expect(sim.expectations(at(l))).toBeCloseTo(l * 0.4)
    }
    for (let l = sim.FAME_LEVEL; l < 60; l++) {
      expect(sim.expectations(at(l + 1))).toBeGreaterThanOrEqual(sim.expectations(at(l)))
      expect(sim.pickiness(at(l), 'file:caisse')).toBeGreaterThan(1)
      expect(sim.pickiness(at(l), 'file:caisse')).toBeLessThanOrEqual(1.5)
      // ce que le joueur ne peut pas éviter garde le même poids
      expect(sim.pickiness(at(l), 'meteo')).toBe(1)
      expect(sim.pickiness(at(l), 'prix')).toBe(1)
    }
    expect(sim.expectations(at(60))).toBeLessThanOrEqual(27)
  })
})
