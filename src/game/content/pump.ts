// « En rythme » : une fois par jour au pumptrack, un élève enchaîne trois tours, et on lui crie de pousser dans chaque creux.
// La vraie technique : on se fait léger sur la bosse, on pousse sur le vélo en arrivant dans le creux, et on avance sans pédaler.
import { isBuilt } from '../sim'
import type { GameState } from '../state'
import { worth } from './crafts'
import { keepNote } from './played'
import { pumpLaps } from './pumpLaps'
import { addStreak, type StreakNews } from './pumpStreak'
import { count } from './state'
export { pumpLaps }

export const LAPS = 3
export const BUMPS = 6 // creux par tour
export const LAP_NEED = 5 // creux réussis pour qu'un tour compte
export const HOLLOWS = LAPS * BUMPS
/** Secondes d'un creux au suivant au premier tour, et l'écart toléré, en part de bosse. */
export const PACE = 1.15
export const PACE_HARD = 0.86
export const REACH = 0.18
export const REACH_HARD = 0.15
export const FASTER = 0.08 // chaque tour va un peu plus vite
export const PUMP_GEMS = [0, 0, 1, 3]
export const FROM = -1 // la piste commence avant le premier creux, le temps de prendre le rythme
export const TO = HOLLOWS + 0.7

/** Le tour où l'on se trouve, de 0 à 2. Les creux portent les numéros 1 à 18. */
export const lapAt = (x: number) => Math.min(LAPS - 1, Math.max(0, Math.floor((x - 0.5) / BUMPS)))
/** Bosses parcourues par seconde à cet endroit. */
export const speedAt = (x: number, hard: boolean) => (1 + FASTER * lapAt(x)) / (hard ? PACE_HARD : PACE)
/** La hauteur de la piste, de 0 dans un creux à 1 en haut d'une bosse. */
export const heightAt = (x: number) => (1 - Math.cos(2 * Math.PI * x)) / 2
export type Push = 'bien' | 'tot' | 'tard'
/** Ce que vaut un « Pousse ! » crié à l'endroit `x`, et pour quel creux ; rien avant le départ ou après l'arrivée. */
export function push(x: number, hard: boolean): { n: number; say: Push } | null {
  const n = Math.round(x), gap = x - n
  if (n < 1 || n > HOLLOWS) return null
  return { n, say: Math.abs(gap) <= (hard ? REACH_HARD : REACH) ? 'bien' : gap < 0 ? 'tot' : 'tard' }
}
/** Tours réussis, d'après les creux réussis (numéros 1 à 18). */
export const goodLaps = (hits: number[]) => Array.from({ length: LAPS }, (_, lap) => new Set(hits.filter((n) => Math.ceil(n / BUMPS) === lap + 1)).size >= LAP_NEED)

const today = (s: GameState) => Math.abs(Math.floor(s.totalDays))
const DAY = 'pump-jour'
export const pumpOpen = (s: GameState) => isBuilt(s, 'pumptrack')
export const pumpDone = (s: GameState) => s.content.counters[DAY] === s.totalDays
/** L'élève du jour, avec ce qu'il ou elle dit au départ. */
export const PUMPERS = [
  { id: 'suzon', name: 'Suzon', hello: 'Mon frère dit qu’il faut pédaler. Mon frère n’a pas tout compris.' },
  { id: 'bastien', name: 'Bastien', hello: 'J’ai une réunion dans vingt minutes. J’ai mis la cravate, ça gagne du temps.' },
  { id: 'fanny', name: 'Fanny', hello: 'Dis-moi quand. Moi, je ferme les yeux. Je plaisante. Presque.' },
  { id: 'aldebert', name: 'Aldebert', hello: 'Sans pédaler, dites-vous ? Mon arrière-grand-père aurait appelé cela de la sorcellerie.' },
  { id: 'honorine', name: 'Honorine', hello: 'Vas-y fort, je n’entends que d’une oreille. L’autre est très bonne.' },
]
export const pumper = (s: GameState) => PUMPERS[today(s) % PUMPERS.length]
/** Ce que Lino dit à la fin, selon le nombre de tours réussis. */
export const PUMPED: string[][] = [
  ['Aucun tour en rythme. Les bosses ont gagné, elles ont l’habitude.', 'Écoute les pneus : quand le bruit descend, tu pousses. Demain, ça viendra.', 'Zéro. J’ai balayé derrière vous, il y avait des soupirs partout.'],
  ['Un tour en rythme. Les deux autres avaient leur propre musique.', 'Un sur trois. C’est comme le balai : au début, on en met partout.', 'Un tour qui coule, deux qui toussent. On progresse.'],
  ['Deux tours sans un coup de pédale. J’ai posé mon balai pour regarder.', 'Deux sur trois. Au troisième, on s’est mis à réfléchir. Il ne faut jamais.', 'Deux tours en rythme ! Le hérisson est sorti voir.'],
  ['Trois tours sans pédaler. On a dû l’arrêter, ça ne freinait plus.', 'Trois sur trois. J’ai balayé, puis j’ai applaudi, puis j’ai rebalayé.', 'Tout en rythme ! Même les gradins montaient et descendaient.'],
]
export function finishPump(s: GameState, hits: number[], hard = false): { good: number; gems: number; text: string; streak: StreakNews } | null {
  if (!pumpOpen(s) || pumpDone(s)) return null
  const good = goodLaps(hits).filter(Boolean).length, gems = PUMP_GEMS[good]
  s.content.counters[DAY] = s.totalDays
  s.content.counters['tours-pompes'] = pumpLaps(s) + worth(good, hard)
  keepNote(s, 'pumptrack', good)
  if (good === LAPS) count(s, 'pump-parfait')
  s.gems += gems
  return { good, gems, text: PUMPED[good][today(s) % PUMPED[good].length], streak: addStreak(s, hits, HOLLOWS) }
}
