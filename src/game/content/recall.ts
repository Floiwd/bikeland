// Ce qui s'est passé avant : une suite arrive parfois un mois après, quand on a tout oublié.
import type { GameState } from '../state'
import { DILEMMAS, dilemmaById, type Outcome } from './dilemmas'

const KEY = 'choix:' // rang du choix × 2, plus 1 si le risque a mal tourné
const leadsTo = (o: Outcome | undefined, id: string) => o?.then?.[0] === id
/** On ne garde que les choix qui ont une suite : les autres ne seront jamais rappelés. */
export function noteChoice(s: GameState, id: string, choice: number, risked: boolean, out: Outcome) {
  if (out.then) s.content.counters[KEY + id] = choice * 2 + (risked ? 1 : 0)
}

export interface Recall { title: string; days: number; episode: number; label?: string; text?: string }
/** L'épisode précédent de cette décision, ou rien si elle commence une histoire. */
export function recall(s: GameState, id: string): Recall | null {
  const seen = s.content.seen
  const before = (x: string, met: string[]) => DILEMMAS
    .filter((d) => seen[d.id] !== undefined && !met.includes(d.id) && d.choices.some((c) => leadsTo(c.out, x) || leadsTo(c.risk?.out, x)))
    .sort((a, b) => seen[b.id] - seen[a.id])[0]
  const last = before(id, [id])
  if (!last) return null
  const met = [id]
  for (let d: typeof last | undefined = last; d; d = before(d.id, met)) met.push(d.id)
  const base = { title: last.title, days: Math.max(0, s.totalDays - seen[last.id]), episode: met.length }
  const code = s.content.counters[KEY + last.id]
  const c = code === undefined ? undefined : dilemmaById(last.id)?.choices[Math.floor(code / 2)]
  return c ? { ...base, label: c.label, text: (code % 2 && c.risk ? c.risk : c).text } : base
}
export const agoLabel = (days: number) => (days < 1 ? 'Aujourd’hui' : days === 1 ? 'Hier' : `Il y a ${days} jours`)
/** Au-delà, la suite est une surprise : on ne la promet pas. */
export const toBeContinued = (o: Outcome) => !!o.then && o.then[1] <= 10
