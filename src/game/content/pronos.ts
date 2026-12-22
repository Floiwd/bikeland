// Le pronostic du comptoir : avant chaque course, le joueur et Papi Roger désignent chacun leur vainqueur. C'est gratuit.
import type { Style } from '../data'
import type { GameState } from '../state'
import { FORMATS, PROS, formatOf, type Pro } from './races'
import { count } from './state'
import { TEAM, parkTeam } from './team'
import { STARS } from '../events'

export const PRONO_FIELD = 6 // coureurs proposés
export const PRONO_WIN = [3, 3, 5, 5, 8, 8] // gemmes pour le bon vainqueur, du favori à l'outsider
export const PRONO_PODIUM = 1
/** Tous les noms possibles, dans un ordre fixe : la sauvegarde ne garde qu'un numéro. */
const NAMES = [...PROS.map((p) => p.name), ...STARS.filter((x) => TEAM[x.id]).map((x) => x.name)]

const num = (s: GameState, key: string) => {
  const v = s.content.counters['prono:' + key]
  return Number.isFinite(v) ? v : 0
}
const level = (p: Pro, format?: string) => {
  const w = formatOf(format).weights
  return (Object.keys(w) as Style[]).reduce((n, k) => n + p.skill[k] * w[k], 0)
}
/** Les coureurs les plus attendus pour ce format, du favori à l'outsider. */
export const favourites = (s: GameState, format?: string): Pro[] =>
  [...PROS, ...parkTeam(s)].sort((a, b) => level(b, format) - level(a, format)).slice(0, PRONO_FIELD)

const race = (s: GameState) => (s.competition && !s.competition.done ? s.competition : null)
export const myProno = (s: GameState): string | null => (race(s) && num(s, 'jour') === race(s)!.day ? NAMES[num(s, 'choix')] ?? null : null)
/** Roger a son idée depuis hier soir : elle ne change pas quand on rouvre l'écran, et il se méfie du grand favori. */
export function rogerProno(s: GameState): string | null {
  const c = race(s)
  if (!c) return null
  const f = favourites(s, c.format)
  return f[1 + ((c.day * 7 + FORMATS.findIndex((x) => x.id === formatOf(c.format).id) * 3) % (f.length - 1))].name
}
/** Une fois la finale partie, on ne change plus d'avis : le classement se voit en direct. */
export const pronoClosed = (s: GameState) => s.content.counters['direct:jour'] === s.totalDays && race(s)?.day === s.totalDays
export function setProno(s: GameState, name: string): boolean {
  const c = race(s), i = NAMES.indexOf(name)
  if (!c || pronoClosed(s) || i < 0 || !favourites(s, c.format).some((p) => p.name === name)) return false
  s.content.counters['prono:jour'] = c.day
  s.content.counters['prono:choix'] = i
  return true
}
export const pronoScore = (s: GameState) => ({ me: num(s, 'moi'), roger: num(s, 'roger'), wins: num(s, 'gagnes') })

const TAUNTS = {
  me: ['Roger prétend qu’il avait dit ton coureur. Marcel secoue la tête.', 'Roger demande à revoir la course au ralenti, puis à l’envers.', 'Roger paie le café. Il précise que c’est exceptionnel.', 'Roger accuse le vent, la lune et le revêtement.'],
  roger: ['Roger n’a rien dit. Il a simplement remis son maillot de 1974.', 'Roger a levé le poing si fort que son café est parti avec.', 'Roger te tapote l’épaule. « Ça viendra, avec les rhumatismes. »', 'Roger raconte déjà sa victoire à la file de la caisse.'],
  even: ['Même avis tous les deux. Roger trouve cela très inquiétant.'],
}
/** À l'arrivée : gemmes si le pronostic est bon, et un point à celui dont le coureur finit devant. À appeler avant de clore la course. */
export function settleProno(s: GameState, order: Pro[]): { title: string; text: string } | null {
  const mine = myProno(s), his = rogerProno(s)
  if (!mine || !his) return null
  const place = (name: string) => order.findIndex((p) => p.name === name) + 1 || order.length + 1
  const at = place(mine), other = place(his)
  const rank = favourites(s, s.competition!.format).findIndex((p) => p.name === mine)
  const gems = at === 1 ? PRONO_WIN[rank] ?? PRONO_WIN[0] : at <= 3 ? PRONO_PODIUM : 0
  s.gems += gems
  if (at === 1) count(s, 'prono:gagnes')
  const who = at < other ? 'me' : at > other ? 'roger' : 'even'
  if (who !== 'even') count(s, who === 'me' ? 'prono:moi' : 'prono:roger')
  const line = TAUNTS[who][s.totalDays % TAUNTS[who].length]
  const score = pronoScore(s)
  const nth = (n: number) => (n === 1 ? '1re place' : `${n}e place`)
  return {
    title: at === 1 ? 'Pronostic parfait !' : who === 'me' ? 'Tu bats Roger au pronostic' : who === 'roger' ? 'Roger avait raison' : 'Même pronostic que Roger',
    text: `${mine} : ${nth(at)}.${who === 'even' ? '' : ` ${his}, choix de Roger : ${nth(other)}.`} ${line}${gems ? ` +${gems} gemme${gems > 1 ? 's' : ''}.` : ''} Score : toi ${score.me}, Roger ${score.roger}.`,
  }
}
