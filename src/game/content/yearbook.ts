// Le livre du parc : une page à la fin de chaque saison, et une dernière quand on transmet le parc.
import { giveAwards, type Award } from './awards'
import type { GameState } from '../state'
import type { JournalEntry } from './state'

export interface YearPage {
  title: string
  text: string
  img: string
  park: number // 1 pour le premier parc
  year: number
  days: number
  riders: number
  revenue: number
  races: number
  name?: string // nom du parc à ce moment-là
  awards?: Award[] // Casques d'or (absents des pages écrites avant)
}
const KEEP = 60

/** Compteurs cumulés du jeu (jours : ceux qui sont finis) : une page raconte leur progression depuis la page précédente. */
const totals = (s: GameState) => {
  const c = s.content.counters
  return { days: s.totalDays - 1, riders: s.stats.riders, revenue: Math.round(s.stats.revenue), races: c.races ?? 0, decisions: c.decisions ?? 0, records: c.records ?? 0, wins: c['equipe-victoires'] ?? 0 }
}
type Totals = ReturnType<typeof totals>
const mark = (k: string) => 'page-' + k

function titleOf(d: Totals, before?: YearPage): string {
  if (d.wins > 0) return 'La saison de l’équipe'
  if (d.records > 0) return 'La saison des records'
  // à durée égale, sinon une saison raccourcie semblerait toujours moins bonne
  if (before && before.riders > 0 && d.days > 0 && before.days > 0 && d.riders / d.days >= (1.8 * before.riders) / before.days) return 'La saison où tout a grandi'
  if (d.races >= 4) return 'La saison des dossards'
  if (d.decisions >= 12) return 'La saison où il a fallu trancher'
  if (!before) return 'Là où tout a commencé'
  return 'Une saison de plus, et pas une de trop'
}
const plural = (n: number, one: string, many: string) => `${n.toLocaleString('fr-FR')} ${n > 1 ? many : one}`

/** Le moment à retenir : de préférence une histoire illustrée de la période. */
function highlight(s: GameState, since: number): JournalEntry | undefined {
  const list = s.content.journal.filter((j) => j.day > since + 1) // le matin de la page précédente est déjà raconté
  return list.find((j) => j.img?.startsWith('histoires/')) ?? list.find((j) => j.img?.startsWith('portraits/')) ?? list[0]
}

/** Écrit la page et repart de zéro pour la suivante. `handover` : le parc est transmis. */
export function writePage(s: GameState, handover = false): YearPage | null {
  const c = s.content.counters
  const now = totals(s)
  const since = c[mark('days')] ?? 0
  const d = Object.fromEntries(Object.entries(now).map(([k, v]) => [k, Math.max(0, v - (c[mark(k)] ?? 0))])) as Totals
  for (const [k, v] of Object.entries(now)) c[mark(k)] = v
  if (d.days < 1) return null
  const moment = highlight(s, since)
  const facts = [
    plural(d.riders, 'visiteur', 'visiteurs'),
    ...(d.races ? [plural(d.races, 'course', 'courses')] : []),
    ...(d.decisions ? [plural(d.decisions, 'décision', 'décisions')] : []),
  ]
  const last = facts.pop()!
  const text = `${plural(d.days, 'jour', 'jours')}, ${facts.length ? facts.join(', ') + ' et ' : ''}${last}.${moment ? ` On retiendra « ${moment.title} ».` : ''}${handover ? ' Puis tu as confié les clés à l’équipe, et regardé une dernière fois la première piste.' : ''}`
  const page: YearPage = {
    title: handover ? 'Le jour où tu as transmis les clés' : titleOf(d, s.content.yearbook[0]), text, img: moment?.img ?? 'ico-calendrier',
    park: s.prestige.count + 1, year: s.year, days: d.days, riders: d.riders, revenue: d.revenue, races: d.races, awards: giveAwards(s),
    ...(s.content.parkName ? { name: s.content.parkName } : {}),
  }
  s.content.yearbook = [page, ...s.content.yearbook].slice(0, KEEP)
  return page
}
