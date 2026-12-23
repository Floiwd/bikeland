// Les pistes dont le parc est fier : stars, livre d'or et gazette en parlent à tour de rôle, pour que la meilleure ne prenne pas toute la place.
import { PISTES } from '../data'
import type { GameState } from '../state'
import { pisteFun } from '../sim'

const WORTH_A_WORD = 0.4 // une piste mérite qu'on en parle dès cette part du plaisir de la meilleure
export const PLEASANT = 30 // en dessous, personne n'en ferait l'éloge

/** Les bonnes pistes ouvertes ; tant qu'aucune n'est plaisante, celles qui s'en approchent. */
export function goodTrails(s: GameState) {
  const open = PISTES.filter((p) => s.pistes[p.id].open)
  const top = open.reduce((a, p) => Math.max(a, pisteFun(s, p.id)), 0)
  return open.filter((p) => pisteFun(s, p.id) >= Math.max(top * WORTH_A_WORD, top < PLEASANT ? 0 : PLEASANT))
}
