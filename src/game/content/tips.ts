// Les modes d'emploi : utiles les premières fois, agaçants ensuite.
import type { GameState } from '../state'

export const TIP_MAX = 3
const key = (id: string) => 'conseil:' + id
/** Vrai les premières fois seulement, et compte chaque fois. */
export function tip(s: GameState, id: string, max = TIP_MAX): boolean {
  const c = s.content.counters, n = Number.isFinite(c[key(id)]) ? c[key(id)] : 0
  if (n >= max) return false
  c[key(id)] = n + 1
  return true
}
