// Un achat refusé : le jeu dit où trouver ce qui manque s'il le sait, sinon Maurice ou un gérant s'en mêle.
import { dailyGems } from '../daily'
import { REVENUE_BUILDINGS } from '../data'
import { activeObjectives, isDone } from '../objectives'
import type { GameState } from '../state'
import { ROUND_GEMS, rounds, roundsPaid } from './rounds'

export const NO_MONEY = 'Pas assez d’argent'
export const NO_GEMS = 'Pas assez de gemmes'
const MONEY_WORDS = [
  'Maurice a recompté. Deux fois, par gentillesse.',
  'La caisse fait un bruit creux, très poli.',
  'Même en retournant les coussins du bureau.',
  'Le menuisier accepte les gâteaux, mais pas en acompte.',
  'Quelques forfaits de plus, et c’est à toi.',
  'Maurice te prête un trombone. C’est tout ce qu’il a.',
  'Le devis reste épinglé au mur. Il t’attend.',
]
const GEM_WORDS = [
  'Les objectifs, l’album et la carte en cachent.',
  'Touche les riders qui ont un signe au-dessus de la tête.',
  'Une course gagnée, un bon mot, un trésor : elles arrivent vite.',
  'On a regardé sous le tapis. Il y avait un autre tapis.',
]
const eur = (n: number) => Math.floor(n).toLocaleString('fr-FR') + ' €'
let turn = -1

/** Ce qui attend vraiment dans la partie, à portée de doigt. */
export function whereToFind(s: GameState, gems: boolean): string | null {
  if (gems) {
    if (s.daily?.done && !s.daily.claimed && dailyGems(s)) return `Le défi du jour est réussi : ${dailyGems(s)} gemmes t’attendent.`
    if (activeObjectives(s).some((o) => o.gems > 0 && isDone(s, o))) return 'Un objectif réussi attend sa récompense.'
    if (!roundsPaid(s) && rounds(s).length > 1) return `Le tour du parc en rapporte ${ROUND_GEMS} aujourd’hui.`
    return null
  }
  const waiting = REVENUE_BUILDINGS.reduce((n, b) => n + (s.buildings[b]?.pending || 0), 0)
  if (waiting >= 10) return `${eur(waiting)} t’attendent dans les bulles jaunes.`
  return activeObjectives(s).some((o) => o.money > 0 && isDone(s, o)) ? 'Un objectif réussi attend sa récompense.' : null
}
/** Le refus reste en tête de phrase ; l'aide passe une fois sur deux, pour laisser parler les gens. */
export function refusal(s: GameState, reason: string): string {
  if (reason !== NO_MONEY && reason !== NO_GEMS) return reason
  const gems = reason === NO_GEMS, words = gems ? GEM_WORDS : MONEY_WORDS
  turn++
  const help = turn % 2 ? null : whereToFind(s, gems)
  return `${reason}. ${help ?? words[(turn >> 1) % words.length]}`
}
export const REFUSAL_WORDS = [...MONEY_WORDS, ...GEM_WORDS]
