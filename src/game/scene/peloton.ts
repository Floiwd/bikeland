// Le peloton de la finale : qui descend, dans quel ordre et à quelle allure.
import { LIVE_END, LIVE_START, LIVE_STEPS } from '../content/raceLive'

export const RUNS = 2
const SIZE = 6 // coureurs dans le peloton
export const GAP = 25 // écart entre deux coureurs, le long du tracé
export const LINE = 40 // l'arche d'arrivée est à cette distance du bas de la piste
const PACE = 0.84 // part de la manche au bout de laquelle le premier passe la ligne
const SPRINT = 0.68 // moment de la dernière manche où l'ordre d'arrivée se joue

/** Les coureurs montrés : tous ceux qui mènent ou montent sur le podium, puis ceux que le joueur suit, puis les suivants. */
export function cast(orders: string[][], mine: string[]): string[] {
  const names = new Set<string>()
  const final = orders[orders.length - 1]
  for (const n of [...final.slice(0, 3), ...orders.map((o) => o[0]), ...mine, ...final]) if (names.size < SIZE) names.add(n)
  return [...names]
}
/** Où en est la finale : la manche (0 ou 1), son avancement (0..1) et le classement à montrer. */
export function moment(time: number): { run: number; u: number; order: number } {
  const t = Math.max(0, Math.min(0.9999, (time - LIVE_START) / (LIVE_END - LIVE_START)))
  const run = Math.floor(t * RUNS), u = t * RUNS - run
  return { run, u, order: run === RUNS - 1 && u > SPRINT ? LIVE_STEPS : Math.floor(t * LIVE_STEPS) }
}
/** Distance du premier depuis le départ. */
export const leadAt = (u: number, len: number) => (u / PACE) * (len - LINE)
