// Qui vient aujourd'hui ? Une star qui sort d'ici laisse la place aux autres : on ne « revient » pas le surlendemain.
import { STARS } from '../events'
import type { GameState } from '../state'

/** Jours avant qu'une même star puisse repasser. */
export const STAR_REST = 7
export function pickStar(s: GameState, rnd: () => number = Math.random): string {
  const away = STARS.filter((x) => s.totalDays - (s.stars[x.id]?.day ?? -99) >= STAR_REST)
  const list = away.length ? away : STARS
  // une fois sur deux, la place est gardée pour quelqu'un qui n'est jamais venu
  const fresh = list.filter((x) => !s.stars[x.id]?.visits)
  const from = fresh.length && rnd() < 0.5 ? fresh : list
  return from[Math.floor(rnd() * from.length)].id
}
