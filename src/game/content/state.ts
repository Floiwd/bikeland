// État du contenu (histoires, décisions, trophées…), rangé dans un seul champ de la sauvegarde.

import type { Review } from './guestbook'
import type { Championship } from './races'
import type { Issue } from './gazette'
import type { YearPage } from './yearbook'
import type { RaceRecord } from './records'
import { SOUVENIR_DEMAND, souvenirCount } from './souvenirs'

/** Effet temporaire d'une décision ou d'une histoire. */
export interface TimedEffect {
  label: string
  demand?: number // % d'affluence
  sat?: number // points de satisfaction à l'arrivée
  until: number // dernier jour actif (totalDays)
}
export interface JournalEntry { day: number; year: number; title: string; text: string; img?: string }

export interface ContentState {
  dilemma: string | null // décision en attente de réponse
  dilemmaAt: number // heure prévue aujourd'hui (minutes), 0 = aucune
  dilemmaNext: string | null // décision prévue aujourd'hui
  parkName: string | null // nom choisi par le joueur
  pisteNames: Record<string, string> // pistes rebaptisées par le joueur
  lastDilemma: number // jour de la dernière décision
  seen: Record<string, number> // jour de la dernière apparition, par identifiant
  followUps: { id: string; day: number }[] // suites programmées
  flags: Record<string, true>
  stories: Record<string, number> // chapitres terminés, par rider star
  effects: TimedEffect[]
  journal: JournalEntry[]
  counters: Record<string, number>
  championship: Championship
  records: Record<string, RaceRecord> // meilleure marque, par format et par piste
  album: Record<string, true> // éléments, bâtiments et combos déjà vus
  albumClaimed: Record<string, number> // récompenses prises, par page
  yearbook: YearPage[] // livre du parc : une page par saison, la plus récente d'abord
  gazette: Issue[] // journal local, la dernière édition d'abord
  guestbook: Review[] // livre d'or, du plus récent au plus ancien
}

export const newContent = (): ContentState => ({
  dilemma: null, dilemmaAt: 0, dilemmaNext: null, parkName: null, pisteNames: {}, lastDilemma: 0,
  seen: {}, followUps: [], flags: {}, stories: {}, effects: [], journal: [], counters: {},
  championship: { points: {}, results: [], palmares: [], sponsored: null },
  guestbook: [], gazette: [], yearbook: [], album: {}, albumClaimed: {}, records: {},
})

export const NAME_MAX = 24
/** Nom écrit par le joueur : une seule ligne, sans guillemets (le jeu les ajoute), assez court pour le panneau. */
export const cleanName = (raw: string): string | null =>
  [...raw.replace(/[\p{C}«»"<>]/gu, ' ').replace(/\s+/g, ' ').trim()].slice(0, NAME_MAX).join('').trim() || null

/** Fusion prudente avec une sauvegarde plus ancienne ou abîmée. */
export function mergeContent(data: unknown): ContentState {
  const base = newContent()
  if (!data || typeof data !== 'object' || Array.isArray(data)) return base
  const out = base as unknown as Record<string, unknown>
  for (const [k, b] of Object.entries(newContent())) {
    const v = (data as Record<string, unknown>)[k]
    if (v === undefined) continue
    if (b === null) { if (v === null || typeof v === 'string') out[k] = v }
    else if (Array.isArray(b)) { if (Array.isArray(v)) out[k] = v.filter((x) => x && typeof x === 'object') }
    else if (typeof b === 'number') { if (typeof v === 'number' && Number.isFinite(v)) out[k] = v }
    else if (v && typeof v === 'object' && !Array.isArray(v)) out[k] = v
  }
  if (base.parkName) base.parkName = cleanName(base.parkName)
  for (const [k, v] of Object.entries(base.pisteNames)) {
    const name = typeof v === 'string' ? cleanName(v) : null
    if (name) base.pisteNames[k] = name
    else delete base.pisteNames[k]
  }
  base.championship = { ...newContent().championship, ...base.championship }
  for (const [k, r] of Object.entries(base.records)) if (!r || typeof r !== 'object' || !Number.isFinite(r.value) || typeof r.name !== 'string' || !Number.isFinite(r.year)) delete base.records[k]
  for (const p of base.yearbook) if (p.name !== undefined && typeof p.name !== 'string') delete p.name
  for (const p of base.yearbook) if (p.margin !== undefined && typeof p.margin !== 'string') delete p.margin
  base.yearbook = base.yearbook.filter((p) => [p.title, p.text, p.img].every((x) => typeof x === 'string') && [p.park, p.year, p.days, p.riders, p.revenue, p.races].every(Number.isFinite))
  for (const p of base.yearbook) if (p.awards && !(Array.isArray(p.awards) && p.awards.every((a) => a && [a.prize, a.winner, a.word].every((x) => typeof x === 'string')))) delete p.awards
  base.gazette = base.gazette.filter((g) => [g.title, g.lead, g.img, g.story, g.saga, g.ad, g.tip].every((x) => typeof x === 'string') && [g.no, g.day].every(Number.isFinite))
  return base
}

type WithContent = { content: ContentState; totalDays: number }
const active = (s: WithContent) => s.content.effects.filter((e) => e.until >= s.totalDays)
export const activeEffects = active
export const STORY_LENGTH = 4
export const AMBASSADOR_DEMAND = 3 // % d'affluence permanent par star devenue ambassadrice
export const ambassadors = (s: WithContent) => Object.values(s.content.stories).filter((n) => n >= STORY_LENGTH).length
export const CHRONICLE_KEY = 'chronique'
export const CHRONICLE_LENGTH = 6
export const CHRONICLE_DEMAND = 6 // % d'affluence permanent par chronique terminée
const chroniclesDone = (s: WithContent) => Math.floor((s.content.counters[CHRONICLE_KEY] ?? 0) / CHRONICLE_LENGTH)
export const contentDemand = (s: WithContent) =>
  active(s).reduce((m, e) => m * (1 + (e.demand ?? 0) / 100), 1) * (1 + (ambassadors(s) * AMBASSADOR_DEMAND + chroniclesDone(s) * CHRONICLE_DEMAND + souvenirCount(s) * SOUVENIR_DEMAND) / 100)
export const contentSat = (s: WithContent) => active(s).reduce((n, e) => n + (e.sat ?? 0), 0)

export const JOURNAL_MAX = 40
/** Une parole recopiée au journal : avec ses guillemets, et le nom de qui l'a dite si le titre ne le donne pas. */
export const spoken = (text: string, who = '') => `« ${text.replace(/«\s*/g, '“').replace(/\s*»/g, '”')} »${who && ` ${who}.`}`
export function addJournal(s: WithContent & { year: number }, title: string, text: string, img?: string) {
  s.content.journal = [{ day: s.totalDays, year: s.year, title, text, img }, ...s.content.journal].slice(0, JOURNAL_MAX)
}
export const count = (s: WithContent, key: string, n = 1) => { s.content.counters[key] = (s.content.counters[key] ?? 0) + n }

/** Après une saison, on sait où est l'onglet Vie : les annonces qui reviennent toutes les semaines ne le redisent plus. */
export const knowsWay = (s: { totalDays: number }) => s.totalDays > 28
