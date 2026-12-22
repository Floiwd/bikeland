import { describe, expect, it } from 'vitest'
import { EVENTS, MONTHS, PISTES, WEATHER } from '../data'
import { deserialize, newGame, serialize } from '../state'
import * as sim from '../sim'
import { DILEMMAS, choiceCost, dilemmaById, outcomeChips, planDilemma, resolveDilemma, tickDilemma } from './dilemmas'
import { eventPossible, rollEvent } from './index'
import { STORY_LENGTH, activeEffects, ambassadors, contentDemand } from './state'
import { STORIES, currentChapter, finishChapter, isAmbassador } from './stories'
import { STARS } from '../events'

const files = new Set(Object.keys(import.meta.glob('/public/art/**/*.png')))
const exists = (k: string) => files.has(img(k))
const img = (k: string) => `/public/art/${k.startsWith('ico-') ? 'ui/' : ''}${k}.png`

describe('événements du jour', () => {
  it('identifiants uniques et icônes présentes', () => {
    expect(new Set(EVENTS.map((e) => e.id)).size).toBe(EVENTS.length)
    for (const e of EVENTS) if (e.icon) expect(exists('ico-' + e.icon), e.icon).toBe(true)
  })
  it('chaque mois et chaque météo a au moins trois événements possibles dès le niveau 1', () => {
    const s = newGame()
    for (let m = 0; m < MONTHS.length; m++) for (const w of Object.keys(WEATHER)) {
      s.day = 1 + m * 4
      s.weather = w as typeof s.weather
      expect(EVENTS.filter((e) => eventPossible(s, e)).length).toBeGreaterThanOrEqual(3)
    }
  })
  it('un même événement ne revient pas avant six jours', () => {
    const s = newGame()
    const last: Record<string, number> = {}
    for (s.totalDays = 1; s.totalDays < 400; s.totalDays++) {
      const id = rollEvent(s)
      if (!id) continue
      if (last[id]) expect(s.totalDays - last[id]).toBeGreaterThanOrEqual(6)
      last[id] = s.totalDays
    }
    expect(Object.keys(last).length).toBeGreaterThan(5)
  })
})

describe('décisions', () => {
  it('données valides : images, suites existantes, un choix gratuit ou bon marché', () => {
    expect(new Set(DILEMMAS.map((d) => d.id)).size).toBe(DILEMMAS.length)
    for (const d of DILEMMAS) {
      expect(exists(d.img), d.img).toBe(true)
      expect(d.choices.length).toBeGreaterThanOrEqual(2)
      expect(Math.min(...d.choices.map((c) => c.cost ?? 0)), d.id).toBeLessThanOrEqual(0.05)
      for (const c of d.choices) for (const o of [c.out, c.risk?.out]) if (o?.then) expect(dilemmaById(o.then[0]), o.then[0]).toBeTruthy()
    }
    const linked = new Set(DILEMMAS.flatMap((d) => d.choices.flatMap((c) => [c.out.then?.[0], c.risk?.out.then?.[0]])))
    for (const d of DILEMMAS) if (d.followUp) expect(linked.has(d.id), d.id).toBe(true)
  })
  it('chaque issue s’applique sans casser l’état', () => {
    for (const d of DILEMMAS) d.choices.forEach((c, i) => {
      for (const rnd of [0, 0.999]) {
        const s = newGame()
        s.money = 1e6
        s.content.dilemma = d.id
        const cost = choiceCost(s, c)
        const r = resolveDilemma(s, i, rnd)!
        expect(r.cost).toBe(cost)
        expect(Number.isFinite(s.money)).toBe(true)
        expect(s.reputation).toBeLessThanOrEqual(100)
        expect(s.content.dilemma).toBeNull()
        expect(s.content.journal).toHaveLength(1)
        outcomeChips(s, r.out)
      }
    })
  })
  it('refuse un choix trop cher, et la suite arrive le jour prévu', () => {
    const s = newGame()
    s.money = 0
    s.content.dilemma = 'agriculteur'
    expect(resolveDilemma(s, 0)).toBeNull()
    expect(s.content.dilemma).toBe('agriculteur')
    s.money = 5000
    resolveDilemma(s, 0)
    s.totalDays += 5
    planDilemma(s)
    expect(s.content.dilemmaNext).toBe('agriculteur2')
    s.time = s.content.dilemmaAt
    tickDilemma(s)
    expect(s.content.dilemma).toBe('agriculteur2')
  })
  it('un effet augmente l’affluence puis se termine', () => {
    const s = newGame()
    s.reputation = 70
    const before = sim.expectedRiders(s)
    s.content.effects.push({ label: 'test', demand: 50, until: s.totalDays + 1 })
    expect(sim.expectedRiders(s)).toBeGreaterThan(before * 1.4)
    s.totalDays += 2
    expect(activeEffects(s)).toHaveLength(0)
    expect(sim.expectedRiders(s)).toBe(before)
  })
})

describe('compatibilité des sauvegardes', () => {
  it('une ancienne partie sans contenu se charge, une partie récente garde le sien', () => {
    const old = JSON.parse(serialize(newGame()))
    delete old.content
    expect(deserialize(JSON.stringify(old))!.content.journal).toEqual([])
    old.content = { journal: 'abîmé', flags: null, lastDilemma: 'x' }
    expect(deserialize(JSON.stringify(old))!.content).toEqual(newGame().content)
    const s = newGame()
    s.content.dilemma = 'chien'
    s.content.flags.mascotte = true
    expect(deserialize(serialize(s))!.content).toEqual(s.content)
  })
})

describe('histoires des stars', () => {
  it('chaque star a quatre chapitres mesurables, tous réalisables dans un parc complet', () => {
    expect(Object.keys(STORIES).sort()).toEqual(STARS.map((x) => x.id).sort())
    const s = newGame()
    for (const id of Object.keys(STORIES)) {
      expect(STORIES[id]).toHaveLength(STORY_LENGTH)
      expect(currentChapter(s, id)).toBeUndefined() // pas encore venue
      for (const c of STORIES[id]) { const [a, b] = c.progress(s); expect(b).toBeGreaterThan(0); expect(a).toBeLessThanOrEqual(b) }
    }
    for (const p of PISTES) {
      const st = s.pistes[p.id]
      st.open = true; st.lit = true
      st.slots = st.slots.map((_, i) => ({ verte: ['virage', 'bosses'], bleue: ['bosses', 'table', 'virage', 'northshore'], rouge: ['northshore', 'rockgarden', 'drop', 'wallride', 'drop'], noire: ['northshore', 'rockgarden', 'drop', 'gap', 'wallride'] })[p.level][i % (p.level === 'verte' ? 2 : p.level === 'bleue' ? 4 : 5)])
    }
    const lots = Object.values(s.lots).filter((l) => !l.building)
    ;(['cafe', 'snack', 'atelier', 'secours', 'ecole', 'pumptrack', 'lavage', 'toilettes', 'piquenique', 'location', 'bureau'] as const).forEach((b, i) => {
      lots[i].building = b
      for (const u of Object.keys(s.buildings[b].levels)) s.buildings[b].levels[u] = 3
    })
    s.content.counters.races = 3
    s.lastDay = { ...s.today, riders: 400, satisfaction: 95 }
    for (const id of Object.keys(STORIES)) {
      s.stars[id] = { visits: 1 }
      for (let k = 0; k < STORY_LENGTH; k++) expect(finishChapter(s, id, id), `${id} chapitre ${k + 1}`).toBeTruthy()
      expect(isAmbassador(s, id)).toBe(true)
      expect(finishChapter(s, id, id)).toBeNull()
    }
    expect(ambassadors(s)).toBe(6)
    s.content.effects = []
    expect(contentDemand(s)).toBeCloseTo(1.18)
  })
})
