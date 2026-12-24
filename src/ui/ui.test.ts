import { describe, expect, it, vi } from 'vitest'
import { newGame, type Rider } from '../game/state'
import { earners, missingNeeds, queues, whereabouts } from './flow'
import { buyElement, capOf, collect, fullTills, undoElement, upgradeElement } from '../game/sim'
import { eur } from './money'
import { BUILDINGS, LOTS } from '../game/data'
import { upgradeIcon } from './upgradeIcon'
import { ALL_OBJECTIVES } from '../game/objectives'
import { DAILIES } from '../game/daily'
import { AT_BUILDING, AT_TAB, dailyGoal, goalOf, nextSlot, nextStep, nextUpgrade, placeFor, RECAP_GOAL, unlockGoal, withinReach, woeGoal } from './goal'
import { suits } from '../game/spots'
import { swipeDir } from './common/swipe'
import { unlocksBetween } from './unlocks'
import { lastTold, remember, setBigNews, showsBig } from './announce'
import { fakeStorage } from '../game/testing'

const plain = (s: string) => s.replace(/\s/g, ' ')
const rider = (id: number, p: Partial<Rider>): Rider => ({
  id, kind: 'debutant', phase: 'toCaisse', x: 0, y: 0, path: [], pathLen: 0, dist: 0, speed: 0, timer: 0, runsLeft: 1,
  needs: [], rents: false, half: false, sat: 70, lane: 0, cur: 0, tx: 0, ty: 0, ...p,
})

describe('montants', () => {
  it('reste exact sous le million et passe en format court au-delà', () => {
    expect(plain(eur(0))).toBe('0 €')
    expect(plain(eur(999_999.9))).toBe('999 999 €')
    expect(plain(eur(1_000_000))).toBe('1 M€')
    expect(plain(eur(12_480_000))).toBe('12,48 M€')
    expect(plain(eur(3_400_000_000))).toBe('3,4 Md€')
  })
  it("n'affiche jamais plus que la somme réelle", () => {
    expect(plain(eur(1_999_999))).toBe('1,99 M€')
  })
})

describe('flux des riders', () => {
  it("mesure l'attente réelle à la caisse", () => {
    const s = newGame()
    s.riders = [1, 2, 3, 4, 5, 6].map((id) => rider(id, { phase: 'queueCaisse', timer: id * 2 }))
    s.caisseQueue = s.riders.map((r) => r.id)
    const c = queues(s)[0]
    expect(c.waiting).toBe(6)
    expect(c.wait).toBe(7)
    expect(c.load).toBeCloseTo(1.5) // un seul guichet : saturé
  })
  it('signale un besoin sans bâtiment, mais plus dès que le chantier est lancé', () => {
    const s = newGame()
    s.riders = [rider(1, { needs: ['pause', 'pause'] }), rider(2, { needs: ['pause'] })]
    expect(missingNeeds(s)).toMatchObject([{ building: 'cafe', count: 2 }])
    s.lots['l-centre'] = { owned: true, building: 'cafe', buildLeft: 10 }
    expect(missingNeeds(s)).toEqual([])
  })
  it('range chaque rider dans une seule étape', () => {
    const s = newGame()
    s.riders = (['toCaisse', 'atCaisse', 'inNavette', 'riding', 'atService', 'toParking'] as const).map((phase, id) => rider(id, { phase }))
    expect(whereabouts(s)).toEqual({ arrivent: 1, attendent: 1, montent: 1, roulent: 1, services: 1, repartent: 1 })
  })
})

describe('niveaux', () => {
  it('annonce les nouveautés du niveau gagné, sans répéter les anciennes', () => {
    const two = unlocksBetween(1, 2).map((u) => u.key), three = unlocksBetween(2, 3).map((u) => u.key)
    expect(two.length).toBeGreaterThan(0)
    expect(three.filter((k) => k !== 'lots' && two.includes(k))).toEqual([])
    // plusieurs niveaux d'un coup : tout est annoncé en une fois
    expect(unlocksBetween(1, 3).filter((u) => u.key !== 'lots').length).toBe([...two, ...three].filter((k) => k !== 'lots').length)
  })
})

describe('glisser entre les onglets', () => {
  it('distingue un glissement de côté du défilement et du geste retour', () => {
    expect(swipeDir(200, -90, 10, 200, 390)).toBe(1)
    expect(swipeDir(200, 90, -10, 200, 390)).toBe(-1)
    expect(swipeDir(200, -90, 80, 200, 390)).toBe(0) // surtout vertical
    expect(swipeDir(200, -30, 0, 200, 390)).toBe(0) // trop court
    expect(swipeDir(200, -90, 0, 900, 390)).toBe(0) // trop lent
    expect(swipeDir(8, 120, 0, 200, 390)).toBe(0) // parti du bord : retour iOS
  })
})

describe('images des améliorations', () => {
  it("montre ce que rapporte chaque amélioration, avec une image qui existe", () => {
    const files = Object.keys(import.meta.glob('../../public/art/ui/ico-*.png'))
    const all = Object.values(BUILDINGS).flatMap((b) => b.upgrades)
    for (const u of all) expect(files).toContain(`../../public/art/ui/ico-${upgradeIcon(u)}.png`)
    const of = (id: 'caisse' | 'cafe' | 'navette', i: number) => upgradeIcon(BUILDINGS[id].upgrades[i])
    expect([of('caisse', 0), of('caisse', 1), of('caisse', 2)]).toEqual(['personnel', 'cadenas', 'sat-bon'])
    expect([of('cafe', 0), of('cafe', 1), of('navette', 1)]).toEqual(['riders', 'argent', 'chrono'])
  })
})

describe('aller à un objectif', () => {
  const s = newGame()
  it('ne vise que des objectifs qui existent, et en guide la plupart au début', () => {
    const ids = ALL_OBJECTIVES.map((o) => o.id)
    for (const id of [...Object.keys(AT_BUILDING), ...Object.keys(AT_TAB)]) expect(ids).toContain(id)
    for (const o of ALL_OBJECTIVES.slice(0, 9)) expect(goalOf(s, o.id), o.id).not.toBeNull()
  })
  it('suit la partie : place libre, terrain à bâtir, puis bâtiment', () => {
    expect(goalOf(s, 'amenager1')).toMatchObject({ to: 'slot', slot: 0 })
    const sale = goalOf(s, 'cafe')! // aucun terrain libre : le moins cher à vendre, café déjà choisi
    expect(sale).toMatchObject({ to: 'lot', want: 'cafe' })
    const free = (sale as { id: string }).id
    expect(s.lots[free].owned).toBe(false)
    expect(LOTS.find((l) => l.id === free)!.price).toBe(Math.min(...LOTS.filter((l) => !s.lots[l.id].owned && l.level <= 1).map((l) => l.price)))
    s.lots[free].owned = true
    expect(goalOf(s, 'cafe')).toEqual({ to: 'lot', id: free, want: 'cafe' })
    s.lots[free].building = 'cafe'
    expect(goalOf(s, 'cafe')).toEqual({ to: 'building', id: 'cafe' })
    expect(goalOf(s, 'niveau2')).toBeNull()
  })
  it('préfère un terrain dont l’atout convient au bâtiment, à vendre comme déjà acheté', () => {
    const g = newGame()
    g.xp = 1e6 // tous les terrains sont débloqués
    const lot = () => (placeFor(g, 'spa') as { id: string }).id
    const best = LOTS.filter((l) => !l.initial && suits('spa', l.id)).sort((a, b) => a.price - b.price)[0].id
    expect(lot()).toBe(best)
    const bad = LOTS.find((l) => !l.initial && !suits('spa', l.id))!.id
    g.lots[bad].owned = true
    expect(lot()).toBe(bad) // un terrain libre suffit, pas besoin d'en racheter un
    g.lots[best].owned = true
    expect(lot()).toBe(best)
  })
  it('propose la place libre suivante, tant qu’il en reste et que le joueur peut payer', () => {
    const g = newGame()
    const p = g.pistes.vert ? 'vert' : Object.keys(g.pistes).find((k) => g.pistes[k].open)!
    const { slots } = g.pistes[p]
    g.money = 5000
    slots[1] = 'virage'
    expect(nextSlot(g, p, 1)).toEqual({ slot: 2, left: slots.length - 1 })
    expect(nextSlot(g, p, slots.length - 1)).toMatchObject({ slot: 0 })
    g.money = 0
    expect(nextSlot(g, p, 1)).toBeNull()
    g.money = 5000
    slots.fill('virage')
    expect(nextSlot(g, p, 1)).toBeNull()
  })
  it('annonce la prochaine amélioration la moins chère, et rien au maximum', () => {
    const g = newGame()
    const ups = BUILDINGS.caisse.upgrades
    expect(nextUpgrade(g, 'caisse')).toBe(Math.min(...ups.map((u) => u.costs[0])))
    for (const u of ups) g.buildings.caisse.levels[u.id] = u.costs.length
    expect(nextUpgrade(g, 'caisse')).toBeNull()
  })
  it('propose le gérant dès qu’on peut le payer, sinon l’amélioration la moins chère, puis plus rien', () => {
    const g = newGame()
    const { upgrades, managerCost } = BUILDINGS.caisse
    g.money = managerCost! - 1
    expect(nextStep(g, 'caisse')).toEqual({ upgrade: expect.any(String), cost: Math.min(...upgrades.map((u) => u.costs[0])) })
    g.money = managerCost!
    expect(nextStep(g, 'caisse')).toEqual({ cost: managerCost })
    g.buildings.caisse.manager = true
    // le coffre ne sert plus avec un gérant : il passe après tout le reste
    expect(nextStep(g, 'caisse')?.upgrade).not.toBe('coffre')
    for (const u of upgrades) if (u.id !== 'coffre') g.buildings.caisse.levels[u.id] = u.costs.length
    expect(nextStep(g, 'caisse')?.upgrade).toBe('coffre')
    for (const u of upgrades) g.buildings.caisse.levels[u.id] = u.costs.length
    expect(nextStep(g, 'caisse')).toBeNull()
  })
  it('mène à un endroit réel pour chaque nouveauté de niveau, sauf le nouveau parc', () => {
    const g = newGame()
    g.xp = 1e9
    const all = unlocksBetween(1, 99)
    expect(all.length).toBeGreaterThan(20)
    for (const u of all) {
      const to = unlockGoal(g, u)
      if (u.key === 'parc') { expect(to).toBeNull(); continue }
      expect(to, u.key).toBeTruthy()
      if (to!.to === 'slot') expect(g.pistes[to!.pisteId].slots[to!.slot]).toBeNull()
    }
    expect(RECAP_GOAL.course).toMatchObject({ tab: 'courses' })
  })
  it('compte les bâtiments dont la suite est payable', () => {
    const g = newGame()
    g.money = 0
    expect(withinReach(g)).toBe(0)
    g.money = 1e7
    expect(withinReach(g)).toBeGreaterThan(0)
  })
  it('règle chaque reproche du bilan, sauf la météo et un bâtiment encore verrouillé', () => {
    const g = newGame()
    expect(woeGoal(g, 'file:caisse')).toEqual({ to: 'building', id: 'caisse' })
    expect(woeGoal(g, 'manque:cafe')).toMatchObject({ to: 'lot', want: 'cafe' })
    expect(woeGoal(g, 'manque:hebergement')).toBeNull()
    expect(woeGoal(g, 'prix')).toEqual({ to: 'gestion', tab: 'forfaits' })
    expect(woeGoal(g, 'ennui')).toMatchObject({ to: 'slot' })
    expect(woeGoal(g, 'chute')).toMatchObject({ to: 'piste' })
    expect(woeGoal(g, 'meteo')).toBeNull()
  })
})

describe('textes', () => {
  it("n'affiche pas le code de l'espace insécable à la place de l'espace", () => {
    const files = import.meta.glob(['../ui/**/*.{ts,tsx}', '../game/**/*.ts', '!./**/*.test.ts', '!../**/*.test.ts'], { eager: true, query: '?raw', import: 'default' }) as Record<string, string>
    expect(Object.keys(files).length).toBeGreaterThan(40)
    expect(Object.keys(files).filter((f) => /(^|[^u])00A0/i.test(files[f]))).toEqual([])
  })
})

describe('argent', () => {
  it('ne compte comme pleins que les coffres sans gérant, presque remplis', () => {
    const s = newGame()
    expect(fullTills(s)).toEqual([])
    s.buildings.caisse.pending = 3
    expect(fullTills(s)).toEqual([])
    expect(fullTills(s, 0)).toEqual(['caisse'])
    s.buildings.caisse.pending = capOf(s, 'caisse')
    expect(fullTills(s)).toEqual(['caisse'])
    const before = s.money
    collect(s, 'caisse')
    expect(s.money).toBeGreaterThan(before)
    expect(fullTills(s, 0)).toEqual([])
    s.buildings.caisse.pending = capOf(s, 'caisse')
    s.buildings.caisse.manager = true
    expect(fullTills(s, 0)).toEqual([])
  })
  it('classe les bâtiments du plus au moins rentable, sur la même journée', () => {
    const s = newGame()
    LOTS.filter((l) => !s.lots[l.id].building).slice(0, 2).forEach((l, i) => Object.assign(s.lots[l.id], { owned: true, building: (['cafe', 'snack'] as const)[i], buildLeft: 0 }))
    s.buildings.caisse.todayRevenue = 50
    s.buildings.cafe.todayRevenue = 80
    s.buildings.snack.lastDayRevenue = 500
    expect(earners(s).map((x) => x.id)).toEqual(['cafe', 'caisse'])
  })
})

describe('défi du jour', () => {
  it('mène quelque part, sauf quand il se joue sur la carte', () => {
    const s = newGame()
    const onMap = DAILIES.filter((d) => !dailyGoal(s, d.id)).map((d) => d.id)
    expect(onMap).toEqual(['coffres', 'histoire', 'bonjour', 'cliche', 'trouvaille', 'habitue'])
  })
  it('vise la piste ouverte la plus usée', () => {
    const s = newGame()
    const [a, b] = Object.keys(s.pistes)
    Object.assign(s.pistes[a], { open: true, cond: 80 })
    Object.assign(s.pistes[b], { open: true, cond: 40 })
    expect(dailyGoal(s, 'pistes')).toEqual({ to: 'piste', id: b })
  })
})

describe('annuler une pose', () => {
  const setup = () => {
    const s = newGame()
    const id = Object.keys(s.pistes)[0]
    s.pistes[id].open = true
    s.money = 100_000
    return { s, id }
  }
  it("rend le prix et remet l'élément d'avant avec son renfort", () => {
    const { s, id } = setup()
    buyElement(s, id, 0, 'virage')
    upgradeElement(s, id, 0)
    const money = s.money
    expect(buyElement(s, id, 0, 'bosses').ok).toBe(true)
    expect(undoElement(s, id, 0, { el: 'bosses', prev: 'virage', lv: 1 })).toBeGreaterThan(0)
    expect([s.money, s.pistes[id].slots[0], s.pistes[id].lv[0]]).toEqual([money, 'virage', 1])
  })
  it("ne rend rien deux fois, ni après un renfort", () => {
    const { s, id } = setup()
    const u = { el: 'virage', prev: null, lv: 0 }
    buyElement(s, id, 0, 'virage')
    upgradeElement(s, id, 0)
    expect(undoElement(s, id, 0, u)).toBe(0)
    buyElement(s, id, 1, 'virage')
    expect(undoElement(s, id, 1, u)).toBeGreaterThan(0)
    expect(undoElement(s, id, 1, u)).toBe(0)
  })
})

describe('annonces', () => {
  it('ne montre en grand que ce qui apprend ou demande quelque chose, sauf réglage contraire', () => {
    vi.stubGlobal('localStorage', fakeStorage())
    expect(showsBig({ text: 'Le centième cherchait des lacets.' })).toBe(false)
    expect(showsBig({ text: 'Un geste.', hint: true })).toBe(true)
    expect(showsBig({ text: 'Touche l’arbre sur la carte.' })).toBe(true)
    expect(showsBig({ text: 'À lire : Gestion, onglet Vie.' })).toBe(true)
    setBigNews(true)
    expect(showsBig({ text: 'Le centième cherchait des lacets.' })).toBe(true)
    vi.unstubAllGlobals()
  })
  it('garde les dernières annonces, la plus récente d’abord, sans doublon', () => {
    for (let i = 0; i < 30; i++) remember({ id: i, title: `n° ${i}`, text: '' })
    remember({ id: 99, title: 'n° 25', text: '' })
    expect(lastTold()).toHaveLength(20)
    expect(lastTold()[0]).toMatchObject({ id: 99, title: 'n° 25' })
    expect(lastTold().filter((n) => n.title === 'n° 25')).toHaveLength(1)
  })
})
