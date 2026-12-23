// Records : chaque course donne un chrono (ou une note en slopestyle), et le meilleur de chaque piste reste affiché.
import { PISTES, type Level, type Style } from '../data'
import type { GameState } from '../state'
import { addJournal, count } from './state'
import { courseFit, formatOf, type FormatId, type Pro } from './races'
import { teamRider } from './team'

export interface RaceRecord { value: number; name: string; year: number }
export const RECORD_GEMS = 3
/** Les juges notent sur 100 : plus c'est haut, mieux c'est. Partout ailleurs, on compte les secondes. */
const judged = (format: FormatId) => format === 'slopestyle'

const BASE: Record<Level, number> = { verte: 265, bleue: 228, rouge: 204, noire: 187 } // secondes, du départ à l'arrivée
const PACE: Partial<Record<FormatId, number>> = { enduro: 1.9, xc: 2.6, relais: 3.4, fourcross: 0.38, nocturne: 0.55, classique: 1.35, eliminatoire: 0.45, epoque: 1.7, duo: 1.25, gadoue: 1.8, chaudfroid: 1.15, refrain: 0.95 }

/** Résultat du vainqueur : la piste, ses qualités, l'affiche de la course et un peu de forme du jour. */
export function winningMark(s: GameState, pisteId: string, format: string | undefined, winner: Pro, tier: number, rnd: () => number = Math.random): number {
  const f = formatOf(format)
  const fit = courseFit(s, pisteId, f.id)
  const skill = (Object.keys(f.weights) as Style[]).reduce((a, k) => a + winner.skill[k] * f.weights[k], 0) / 100
  const luck = rnd() * 2 - 1
  if (judged(f.id)) return Math.round(Math.min(99.9, 52 + fit * 22 + skill * 18 + tier * 2 + luck * 4) * 10) / 10
  const level = PISTES.find((p) => p.id === pisteId)!.level
  const cond = s.pistes[pisteId].cond / 100
  const k = 1.16 - fit * 0.1 - skill * 0.08 - cond * 0.05 - tier * 0.01 + luck * 0.018
  return Math.round(BASE[level] * (PACE[f.id] ?? 1) * k * 10) / 10
}

export function markLabel(format: string, v: number): string {
  const n = (x: number, pad: number) => x.toFixed(1).replace('.', ',').padStart(pad, '0')
  if (judged(format as FormatId)) return `${n(v, 0)} / 100`
  const t = Math.round(v * 10)
  return `${Math.floor(t / 600)} min ${n((t % 600) / 10, 4)} s`
}

const key = (pisteId: string, format: FormatId) => `${format}:${pisteId}`
/** Compare à la meilleure marque de la piste. Renvoie la phrase à ajouter au résultat de la course. */
export function noteRecord(s: GameState, pisteId: string, format: string | undefined, winner: Pro, value: number): string {
  const f = formatOf(format).id
  const all = s.content.records
  const old = all[key(pisteId, f)]
  const label = markLabel(f, value)
  const what = judged(f) ? 'Note' : 'Chrono'
  if (old && (judged(f) ? value <= old.value : value >= old.value)) return `${what} : ${label} (record : ${markLabel(f, old.value)}, ${old.name}).`
  all[key(pisteId, f)] = { value, name: winner.name, year: s.year }
  if (!old) return `${what} : ${label}, première référence de la piste.`
  s.gems += RECORD_GEMS
  count(s, 'records')
  const piste = PISTES.find((p) => p.id === pisteId)!.name
  const star = teamRider(winner.name)
  addJournal(s, `Record battu : ${piste}`, `${winner.name} signe ${label} (${formatOf(f).name}). L’ancienne marque, ${markLabel(f, old.value)}, appartenait à ${old.name === winner.name ? 'la même personne' : old.name}.`, star ? 'portraits/' + star.id : 'ico-trophee-or')
  return `Record battu : ${label}, contre ${markLabel(f, old.value)} ! +${RECORD_GEMS} gemmes.`
}

/** Tous les records de la montagne, piste par piste. */
export const recordBoard = (s: GameState) => PISTES.map((p) => ({
  piste: p,
  marks: Object.entries(s.content.records).filter(([k]) => k.endsWith(':' + p.id)).map(([k, r]) => ({ format: k.split(':')[0], ...r })),
})).filter((x) => x.marks.length)
