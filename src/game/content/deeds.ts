// Un exploit accompli amène sa décision, une seule fois, un ou deux jours plus tard.
import type { GameState } from '../state'
import { ENDS_OF, newsId, newsReady } from './aftermath'
import { species } from './animals'
import { autographs } from './autographs'
import { learned } from './dog'
import { duelWins } from './duel'
import { MARGAUX_AFTER } from './margauxDilemmas'
import { LOST_ITEMS, isFound } from './lostfound'

const guide = (s: GameState, key: string) => { const v = s.content.counters['guide:' + key]; return Number.isFinite(v) ? v : 0 }
export const DEEDS: { id: string; done: (s: GameState) => boolean }[] = [
  { id: 'exploit-moustache', done: (s) => guide(s, 'trouve') > 0 },
  { id: 'exploit-plaque', done: (s) => guide(s, 'record') >= 2 },
  { id: 'exploit-cuisine', done: (s) => guide(s, 'record') >= 3 },
  { id: 'exploit-photographe', done: (s) => species(s).length >= 4 },
  { id: 'exploit-reserve', done: (s) => species(s).length >= 8 },
  { id: 'exploit-mur', done: (s) => autographs(s).length >= 9 },
  { id: 'exploit-encheres', done: (s) => LOST_ITEMS.filter((x) => isFound(s, x.id)).length >= 10 },
  { id: 'exploit-concours', done: (s) => learned(s).length >= 5 },
  { id: 'exploit-treve', done: (s) => duelWins(s) >= 4 },
  ...Object.entries(MARGAUX_AFTER).map(([id, n]) => ({ id, done: (s: GameState) => (s.content.counters['margaux:numero'] ?? 0) >= n })),
  ...Object.keys(ENDS_OF).map((first) => ({ id: newsId(first), done: (s: GameState) => newsReady(s, first) })),
]
/** Chaque matin, au plus un exploit : la décision est réservée, et ne le sera plus jamais ensuite. */
export function scheduleDeeds(s: GameState) {
  const c = s.content
  if (c.followUps.some((f) => DEEDS.some((x) => x.id === f.id))) return
  const d = DEEDS.find((x) => c.seen[x.id] === undefined && !c.flags[x.id] && x.done(s))
  if (!d) return
  c.flags[d.id] = true
  c.followUps.push({ id: d.id, day: s.totalDays + 1 })
}
