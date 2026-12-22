// Le nom du parc : choisi avec le peintre du panneau, ou écrit par le joueur dans le menu.
import { WORLD_ID, type WorldId } from '../data'
import type { GameState } from '../state'
import type { Dilemma } from './dilemmas'
import { cleanName } from './state'

const IDEAS: Record<WorldId, [name: string, text: string][]> = {
  alpes: [
    ['Les Mille Virages', 'Le peintre en a compté neuf cent douze. Il dit que tu as de la marge.'],
    ['La Marmotte Pressée', 'Une marmotte est venue lire le panneau. Elle est repartie très lentement.'],
    ['Pic et Pédale', 'Le maire a ri. Puis il a demandé qu’on lui explique.'],
  ],
  canyon: [
    ['Le Coyote Casqué', 'Un coyote a hurlé au moment du dernier coup de pinceau. On l’a pris pour un oui.'],
    ['Poussière et Gloire', 'La peinture n’était pas sèche. La poussière est arrivée la première.'],
    ['Le Dernier Cactus', 'Il en reste au moins quatre cents. Personne n’a osé le dire au peintre.'],
  ],
  ile: [
    ['Lave et Lagon', 'Le peintre a voulu goûter les deux. Il recommande le lagon.'],
    ['Le Guidon des Tropiques', 'Un perroquet répète déjà le nom à tous les passants, avec l’accent.'],
    ['La Noix de Coco', 'Un fruit est tombé sur le panneau, juste après la signature.'],
  ],
}

export const NAME_DILEMMA: Dilemma = {
  id: 'enseigne', title: 'Le panneau d’entrée est vide', img: 'histoires/panneau', level: 2, once: true,
  text: 'Le peintre a fini la couche de fond et attend, pinceau levé. Les riders disent « le parc », le facteur dit « là-haut ». Il est temps de lui donner un nom.',
  choices: [
    ...IDEAS[WORLD_ID].map(([name, text]) => ({ label: `« ${name} »`, text, out: { name, rep: 1 } })),
    { label: 'L’écrire moi-même', text: 'Le peintre te tend le pinceau et recule d’un pas. Le nom du parc s’écrit dans le Menu, en haut.', out: { rep: 1 } },
  ],
}

export function setParkName(s: GameState, raw: string) {
  const name = cleanName(raw)
  if (name === s.content.parkName) return
  s.content.parkName = name
  if (name) s.content.counters['nom-jour'] = s.totalDays
}

/** Le peintre passe une fois, dès le niveau 2, sans attendre le hasard. */
export function schedulePainter(s: GameState, level: number) {
  const c = s.content
  if (level < 2 || s.totalDays < 3 || c.flags.peintre || c.seen.enseigne !== undefined || c.dilemma === 'enseigne' || c.dilemmaNext === 'enseigne') return
  c.flags.peintre = true
  c.followUps.push({ id: 'enseigne', day: s.totalDays + 1 })
}
