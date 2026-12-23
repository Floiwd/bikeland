// Ce qui s'est passé avant : une suite arrive parfois un mois après, quand on a tout oublié.
import { ENDS_OF, newsId } from './aftermath'
import type { GameState } from '../state'
import { DILEMMAS, dilemmaById, type Dilemma, type Outcome } from './dilemmas'
import type { JournalEntry } from './state'

const KEY = 'choix:' // rang du choix × 2, plus 1 si le risque a mal tourné
const leadsTo = (o: Outcome | undefined, id: string) => o?.then?.[0] === id
/** On ne garde que les choix des histoires à épisodes : les autres ne seront jamais rappelés. */
export function noteChoice(s: GameState, id: string, choice: number, risked: boolean, out: Outcome) {
  if (out.then || dilemmaById(id)?.followUp) s.content.counters[KEY + id] = choice * 2 + (risked ? 1 : 0)
}

/** Ce que le joueur a choisi, et ce qui s'est passé ; rien pour une partie plus ancienne que ce rappel. */
export function choiceMade(s: GameState, id: string): { label: string; text: string; out: Outcome } | undefined {
  const code = s.content.counters[KEY + id]
  const c = code === undefined ? undefined : dilemmaById(id)?.choices[Math.floor(code / 2)]
  return c && { label: c.label, ...(code % 2 && c.risk ? { text: c.risk.text, out: c.risk.out } : { text: c.text, out: c.out }) }
}

/** La décision que raconte une ligne du journal : le journal ne garde que la fin, illisible sans la question. Rien si la ligne parle d'autre chose. */
export function decisionTold(j: Pick<JournalEntry, 'title' | 'text'>): { id: string; asked: string; label: string } | null {
  const same = (d: Dilemma) => d.choices.find((c) => c.text === j.text || c.risk?.text === j.text)
  const d = DILEMMAS.find((x) => x.title === j.title && same(x))
  return d ? { id: d.id, asked: d.text, label: same(d)!.label } : null
}

export interface Recall { title: string; days: number; episode: number; tale?: string; label?: string; text?: string }
/** L'épisode précédent de cette décision, ou rien si elle commence une histoire. `tale` : la grande histoire dont elle donne des nouvelles. */
export function recall(s: GameState, id: string): Recall | null {
  const seen = s.content.seen
  const before = (x: string, met: string[]) => DILEMMAS
    .filter((d) => seen[d.id] !== undefined && !met.includes(d.id) && d.choices.some((c) => leadsTo(c.out, x) || leadsTo(c.risk?.out, x)))
    .sort((a, b) => seen[b.id] - seen[a.id])[0]
  const ends = Object.entries(ENDS_OF).find(([first]) => newsId(first) === id)
  const last = ends ? ends[1].filter((x) => seen[x] !== undefined).map((x) => dilemmaById(x)!)[0] : before(id, [id])
  if (!last) return null
  const met = [id]
  for (let d: typeof last | undefined = last; d; d = before(d.id, met)) met.push(d.id)
  const base = { title: last.title, days: Math.max(0, s.totalDays - seen[last.id]), episode: met.length, tale: ends?.[0] }
  const made = choiceMade(s, last.id)
  return made ? { ...base, label: made.label, text: made.text } : base
}
export const agoLabel = (days: number) => (days < 1 ? 'Aujourd’hui' : days === 1 ? 'Hier' : `Il y a ${days} jours`)
/** Au-delà, la suite est une surprise : on ne la promet pas. */
export const toBeContinued = (o: Outcome) => !!o.then && o.then[1] <= 10
