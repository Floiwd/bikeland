// Garde-fous : parties abîmées ou d'une autre version, exploits d'économie, longues parties, retour d'arrière-plan.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { DARE_WON } from './content/headlines'
import { BUILDINGS, PISTES } from './data'
import * as sim from './sim'
import { deserialize, newGame, serialize, type GameState } from './state'
import { fakeStorage, playerTurn, runDay, seeded } from './testing'

beforeEach(() => { vi.spyOn(Math, 'random').mockImplementation(seeded(42)) })
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); vi.useRealTimers(); vi.resetModules() })

function checkSane(s: GameState) {
  for (const k of ['money', 'gems', 'xp', 'reputation', 'time', 'price', 'priceHalf'] as const) expect(Number.isFinite(s[k]), k).toBe(true)
  expect(s.reputation).toBeGreaterThanOrEqual(0)
  expect(s.reputation).toBeLessThanOrEqual(100)
  for (const [id, b] of Object.entries(s.buildings)) {
    expect(Number.isFinite(b.pending) && b.pending >= 0, id).toBe(true)
    expect(Number.isFinite(b.lastDayRevenue), id).toBe(true)
  }
  for (const r of s.riders) expect(Number.isFinite(r.x) && Number.isFinite(r.y) && Number.isFinite(r.sat), r.phase).toBe(true)
}

describe('partie accélérée', () => {
  it('un joueur attentif progresse sur 15 jours sans blocage ni valeur invalide', () => {
    const s = newGame()
    const levels: number[] = []
    for (let d = 0; d < 15; d++) {
      runDay(s, () => { playerTurn(s); checkSane(s) })
      levels.push(sim.parkLevel(s))
    }
    expect(levels[14]).toBeGreaterThan(levels[0])
    expect(s.lastDay!.riders).toBeGreaterThan(50)
  }, 120_000)

  it('sans aucun achat, le parc ne fait jamais faillite', () => {
    const s = newGame()
    for (let d = 0; d < 28; d++) runDay(s, () => sim.collect(s, 'caisse'))
    expect(s.money).toBeGreaterThan(1500)
    expect(s.year).toBe(2)
  }, 60_000)
})

describe('autres montagnes', () => {
  for (const world of ['canyon', 'ile']) it(`${world} : une partie progresse, se sauvegarde et se recharge`, async () => {
    vi.stubGlobal('localStorage', fakeStorage({ 'bikeland-world': world }))
    vi.resetModules()
    const state = await import('./state')
    const tools = await import('./testing')
    const { parkLevel } = await import('./sim')
    let s = state.newGame()
    for (let d = 0; d < 10; d++) {
      tools.runDay(s, () => { tools.playerTurn(s); checkSane(s) })
      const pistes = JSON.stringify(s.pistes)
      s = state.deserialize(state.serialize(s))!
      expect(JSON.stringify(s.pistes)).toBe(pistes)
    }
    expect(Object.keys(s.pistes)).toEqual(['t1', 't2', 't3'])
    expect(s.pistes.t2.open).toBe(true)
    expect(parkLevel(s)).toBeGreaterThan(4)
  }, 120_000)
})

// Les autres montagnes n'ont que trois pistes, avec d'autres identifiants : tout récit rangé par piste doit les connaître.
describe('récits des pistes hors des Alpes', () => {
  for (const world of ['canyon', 'ile']) it(world, async () => {
    vi.stubGlobal('localStorage', fakeStorage({ 'bikeland-world': world }))
    vi.resetModules()
    const s = (await import('./state')).newGame()
    const { PISTES } = await import('./data')
    const { openTrail } = await import('./content/openings')
    const { lightUp, nightView } = await import('./content/lights')
    const legends = (await import('./content/legends')).LEGENDS[world as 'ile']
    for (const p of PISTES) {
      expect(openTrail(s, p.id), p.id).toBe(p.unlockCost > 0)
      expect(lightUp(s, p.id), p.id).toBe(true)
      expect(nightView(p.id)).not.toBe('')
      expect(legends[p.id].length).toBeGreaterThan(0)
    }
  })
})

describe('exploits de prix', () => {
  const earn = (price?: [number, number]) => {
    const s = newGame()
    if (price) { s.autoPrice = false; [s.price, s.priceHalf] = price }
    for (let d = 0; d < 8; d++) runDay(s, () => sim.collect(s, 'caisse'))
    return s.stats.revenue
  }
  it('un tarif absurde ne bat jamais le tarif automatique', () => {
    const auto = earn()
    const fair = newGame()
    expect(earn([400, 300])).toBeLessThan(auto)
    expect(earn([sim.fairPrice(fair), 300])).toBeLessThan(auto * 1.1)
    expect(earn([5, 3])).toBeLessThan(auto * 1.1)
  }, 60_000)
  it('la recette théorique baisse quand le prix s’envole', () => {
    for (let r = 2.5; r < 30; r += 0.5) expect((r + 0.5) * sim.demandAtPrice(r + 0.5)).toBeLessThan(r * sim.demandAtPrice(r))
  })
})

describe('défi du jour', () => {
  it('un défi validé à la fermeture est payé même si on ne touche rien', () => {
    const s = newGame()
    s.daily = { id: 'pistes', target: 1, claimed: false, done: false, day: 1 }
    const gems = s.gems
    runDay(s)
    expect(s.gems).toBe(gems + 4)
    expect(s.news.some((n) => DARE_WON.includes(n.title))).toBe(true)
    expect(s.daily!.day).toBe(2)
  })
})

describe('rechargement', () => {
  it('recharger en pleine journée ne fait pas chuter la satisfaction du jour', () => {
    let s = newGame()
    while (s.time < 13 * 60) sim.tick(s, 0.1)
    s = deserialize(serialize(s))!
    runDay(s)
    expect(s.lastDay!.satisfaction).toBeGreaterThan(40)
  })

  it('contenu inconnu ou abîmé : la partie se charge et tourne', () => {
    const d = JSON.parse(serialize(newGame()))
    const p = PISTES[0].id
    d.version = 3
    d.pistes[p].slots = ['element-du-futur', 'virage']
    d.pistes[p].cond = null
    d.lots['l-sud-est'] = { owned: true, building: 'batiment-du-futur', buildLeft: 0 }
    d.lots['l-centre'] = { owned: true, building: 'cafe', buildLeft: 'x' }
    d.lots['l-ouest'] = { owned: true, building: 'cafe', buildLeft: 0 }
    d.buildings.caisse.levels.guichets = 99
    d.buildings.caisse.pending = null
    d.buildings.batimentInconnu = { levels: {} }
    d.competition = { pisteId: 'inconnue', day: 2, tier: 0 }
    const s = deserialize(JSON.stringify(d))!
    expect(s.pistes[p].slots).toEqual([null, 'virage', null, null])
    expect(s.lots['l-sud-est'].building).toBeNull()
    expect(Object.values(s.lots).filter((l) => l.building === 'cafe')).toHaveLength(1)
    expect(s.buildings.caisse.levels.guichets).toBe(BUILDINGS.caisse.upgrades[0].costs.length)
    runDay(s)
    checkSane(s)
  })

  it('recharger pendant la visite d’une star ne fait pas perdre son avis', () => {
    let s = newGame()
    s.starToday = 'star1'
    while (s.time < 11.5 * 60) sim.tick(s, 0.1)
    expect(s.riders.some((r) => r.star)).toBe(true)
    s = deserialize(serialize(s))!
    runDay(s)
    expect(s.stars.star1.visits).toBe(1)
    expect(s.stars.star1.review).toBeTruthy()
    s = deserialize(serialize(s))!
    expect(s.stars.star1.visits).toBe(1)
    expect(s.stars.star1.day).toBe(1) // visite terminée : elle ne revient pas
  })

  it('la visite abîmée d’une star est oubliée, les autres restent', () => {
    const d = JSON.parse(serialize(newGame()))
    d.stars = { star1: null, star2: { visits: 2 }, star3: { visits: 'x' } }
    expect(deserialize(JSON.stringify(d))!.stars).toEqual({ star2: { visits: 2 }, star3: { visits: 0 } })
  })
  it('n’importe quel champ abîmé ou absent : la partie se charge et la journée se termine', () => {
    const played = newGame()
    played.money = 1e6
    played.xp = 1e5
    for (let d = 0; d < 6; d++) runDay(played, () => playerTurn(played))
    const json = serialize(played)
    const paths: string[][] = []
    const walk = (o: Record<string, unknown>, at: string[]) => {
      for (const [k, v] of Object.entries(o)) {
        paths.push([...at, k])
        // deux entrées suffisent pour une liste
        if (v && typeof v === 'object') walk((Array.isArray(v) ? v.slice(0, 2) : v) as Record<string, unknown>, [...at, k])
      }
    }
    walk(JSON.parse(json), [])
    const broken: string[] = []
    for (const path of paths) for (const value of [null, 'x', -5, undefined]) {
      if (path[0] === 'version') continue
      const d = JSON.parse(json)
      const parent = path.slice(0, -1).reduce((o, k) => o[k], d)
      parent[path.at(-1)!] = value // undefined : champ absent du JSON
      try {
        const s = deserialize(JSON.stringify(d))!
        if (s.day < 1) continue // copie refusée par validate (save.ts)
        const day = s.totalDays
        for (let i = 0; i < 20; i++) sim.tick(s, 0.1)
        s.time = 25 * 60 // fermeture, puis lendemain
        for (let i = 0; i < 80 && s.totalDays === day; i++) {
          s.dayOver = Math.min(s.dayOver, 0.1)
          sim.tick(s, 0.1)
        }
        expect(s.totalDays).toBe(day + 1)
        checkSane(s)
      } catch (err) { broken.push(`${path.join('.')} = ${value} : ${(err as Error).message}`) }
    }
    expect(broken).toEqual([])
  }, 120_000)

  it('importer une sauvegarde complète garde les pistes des autres montagnes', async () => {
    vi.stubGlobal('localStorage', fakeStorage({ 'bikeland-world': 'canyon' }))
    vi.resetModules()
    const canyon = await import('./state')
    const other = canyon.newGame()
    other.pistes.t2.open = true
    const json = canyon.serialize(other)

    const reload = vi.fn()
    const store = fakeStorage({ 'bikeland-save-canyon': json })
    vi.stubGlobal('localStorage', store)
    vi.stubGlobal('location', { reload })
    vi.resetModules()
    const save = await import('./save')
    const alpes = (await import('./state')).newGame()
    const plan = await save.parseImport(JSON.stringify(save.buildBackup(alpes)))
    await save.applyImport(plan!, alpes)
    expect(reload).toHaveBeenCalled()
    expect(JSON.parse(store.getItem('bikeland-save-canyon')!).pistes.t2.open).toBe(true)
  })

  it('préparation interrompue : la copie locale est quand même chargée', async () => {
    const s = newGame()
    s.money = 7777
    vi.stubGlobal('localStorage', fakeStorage({ 'bikeland-save-v1': serialize(s) }))
    vi.resetModules()
    const save = await import('./save')
    expect(save.takePreloaded().state!.money).toBe(7777)
  })
})

describe('erreur en pleine partie', () => {
  it('la simulation repart sans perdre la progression', async () => {
    vi.stubGlobal('localStorage', fakeStorage())
    vi.stubGlobal('document', { addEventListener: () => {}, hidden: false })
    vi.stubGlobal('window', {})
    vi.spyOn(console, 'error').mockImplementation(() => {})
    vi.resetModules()
    const { Engine } = await import('./engine')
    const e = new Engine()
    e.state.money = 5432
    e.state.riders = [{ phase: 'queueCaisse' }, null] as never
    e.update(0.05)
    expect(e.state.riders).toEqual([])
    const t = e.state.time
    e.update(0.05)
    expect(e.state.time).toBeGreaterThan(t)
    expect(e.state.money).toBe(5432)
  })
})

describe('retour d’arrière-plan', () => {
  it('les gérants sont payés une seule fois quand l’appli revient sans être rechargée', async () => {
    vi.useFakeTimers()
    vi.stubGlobal('localStorage', fakeStorage())
    vi.stubGlobal('document', { addEventListener: () => {}, hidden: false })
    vi.stubGlobal('window', {})
    vi.resetModules()
    const { Engine } = await import('./engine')
    const e = new Engine()
    e.state.buildings.caisse.manager = true
    e.state.buildings.caisse.lastDayRevenue = 1000
    const before = e.state.money
    e.pageHidden()
    vi.advanceTimersByTime(2 * 3600_000)
    e.pageVisible()
    e.pageVisible()
    expect(e.state.money).toBe(before + 1500)
    expect(e.welcome!.gain).toBe(1500)
    e.pageHidden()
    vi.advanceTimersByTime(10_000)
    e.pageVisible()
    expect(e.state.money).toBe(before + 1500)
  })

  it('une partie avancée dans un autre onglet n’est pas écrasée', async () => {
    vi.useFakeTimers()
    const store = fakeStorage()
    const reload = vi.fn()
    vi.stubGlobal('localStorage', store)
    vi.stubGlobal('location', { reload })
    vi.stubGlobal('document', { addEventListener: () => {}, hidden: false })
    vi.stubGlobal('window', {})
    vi.resetModules()
    const { Engine } = await import('./engine')
    const e = new Engine()
    e.pageHidden()
    vi.advanceTimersByTime(60_000)
    const other = newGame()
    other.money = 9999
    store.setItem('bikeland-save-v1', serialize(other))
    e.pageVisible()
    e.save()
    expect(reload).toHaveBeenCalledOnce()
    expect(JSON.parse(store.getItem('bikeland-save-v1')!).money).toBe(9999)
  })
})
