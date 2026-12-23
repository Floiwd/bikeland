// Le soin des pistes : une piste très fréquentée finit la journée usée, même réparée le matin. On juge donc aussi le geste, pas seulement l'état du soir.
import { PISTES } from '../data'
import type { GameState } from '../state'

const CARED = 'soin:'
const at = (id: string) => PISTES.findIndex((p) => p.id === id)
export function noteCare(s: GameState, id: string) {
  if (at(id) >= 0) s.content.counters[CARED + at(id)] = s.totalDays
}
/** Réparée aujourd'hui, ou depuis `ago` jours. */
export const caredFor = (s: GameState, id: string, ago = 0) => {
  const day = s.content.counters[CARED + at(id)]
  return Number.isFinite(day) && s.totalDays - day <= ago && day <= s.totalDays
}
/** En bon état, ou réparée dans la journée. */
export const tended = (s: GameState, id: string, min: number) => s.pistes[id].cond >= min || caredFor(s, id)
