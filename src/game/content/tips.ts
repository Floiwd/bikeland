// Les modes d'emploi : utiles les premières fois, agaçants ensuite.
import { WORLD_ID } from '../data'
import type { GameState } from '../state'
import { TIPS_FAR } from './tipsHere'

export const TIP_MAX = 3
/** Deux découvertes par matin : au-delà, on n'en lit plus aucune. */
export const MORNING_HINTS = 2
export const roomForHint = (s: GameState) => s.news.filter((n) => n?.hint).length < MORNING_HINTS
const key = (id: string) => 'conseil:' + id
/** Vrai les premières fois seulement, et compte chaque fois. */
export function tip(s: GameState, id: string, max = TIP_MAX): boolean {
  const c = s.content.counters, n = Number.isFinite(c[key(id)]) ? c[key(id)] : 0
  if (n >= max) return false
  c[key(id)] = n + 1
  return true
}
/** Chaque rappel d'un même geste a ses mots : relire la même annonce trois matins de suite donne envie de ne plus rien lire. `{x}` : une piste, un nom. Ceux du canyon et de l'île sont dans tipsHere.ts. */
export const TIP_WORDS: Record<string, [title: string, text: string][]> = {
  objet: [
    ['Un objet au bord du chemin', 'Un rider signale quelque chose au bord de la piste, sur « {x} ». Il refuse d’en dire plus. Cherche sur la carte et touche l’objet.'],
    ['Qui a laissé ça là ?', 'Encore un objet, sur « {x} ». Personne n’y a touché : on garde ce plaisir pour toi. Il attend sur la carte.'],
    ['Ça brille, ou ça dépasse', 'Deux riders ont freiné sur « {x} » et se disputent : une casserole, ou un casque ? Touche l’objet sur la carte, et tranche.'],
  ],
  descente: [
    ['Et si tu descendais ?', 'Ton vélo t’attend au départ. Dans Pistes, ouvre la fiche « {x} » et touche « Rouler ».'],
    ['Ton vélo a pris la poussière', 'L’équipe se demande si tu sais en faire. Dans Pistes, la fiche « {x} » a un bouton « Rouler ».'],
    ['On t’a gardé la première trace', 'Un coup de râteau, et il ne manque plus que toi. Fiche « {x} », bouton « Rouler », et on ne dira rien si tu tombes.'],
  ],
  roue: [
    ['La pente est à toi', 'Une minute de descente, sans pédaler, autant de fois que tu veux : Gestion, onglet Vie, « Roue libre ».'],
    ['Pas de pédales, pas d’excuses', 'Un doigt suffit : on appuie dans les descentes, on lâche dans les montées. « Roue libre », dans Gestion, onglet Vie.'],
    ['Une minute devant toi ?', 'C’est exactement ce que dure une « Roue libre ». Elle t’attend dans Gestion, onglet Vie.'],
  ],
  question: [
    ['Quelqu’un cherche son chemin', 'Un visiteur hésite, un visage perplexe au-dessus de la tête. Touche-le sur la carte pour le renseigner.'],
    ['Encore un plan tenu à l’envers', 'Un visage perplexe flotte au-dessus d’un visiteur. Touche-le sur la carte : il a une question, tu as la réponse.'],
    ['On te cherche des yeux', 'Un visiteur n’ose pas demander. Repère le visage perplexe sur la carte et touche-le, il n’attend que ça.'],
  ],
  coureurs: [
    ['Les coureurs repèrent la piste', 'Touche-les sur la carte pour faire connaissance avant le départ.'],
    ['Des champions dans la file', 'Les coureurs sont arrivés tôt. Touche-les sur la carte : chacun a un mot à te dire.'],
    ['Avant la course, ils ont le temps', 'Après, ils seront essoufflés. Touche les coureurs sur la carte pour récolter leurs autographes.'],
  ],
  photo: [
    ['Une photo de groupe ?', 'Dans une heure environ, le groupe fera signe sur la carte, un visage souriant au-dessus de la tête. Touche-le pour prendre la photo.'],
    ['Quelqu’un pour tenir l’appareil', 'Le groupe voudra une photo d’ici une heure. Guette le visage souriant sur la carte et touche-le.'],
    ['Ils ont tous mis un maillot propre', 'C’est pour la photo de groupe. Dans une heure, un visage souriant apparaîtra au-dessus d’eux : touche-le vite, avant la boue.'],
  ],
}
/** Les mots du rappel qui vient d'être compté par `tip`. */
export function tipWords(s: GameState, id: string, x = ''): { title: string; text: string } {
  const list = (WORLD_ID === 'alpes' ? undefined : TIPS_FAR[WORLD_ID][id]) ?? TIP_WORDS[id], n = s.content.counters[key(id)]
  const [title, text] = list[(Math.max(1, Number.isFinite(n) ? n : 1) - 1) % list.length]
  return { title, text: text.replace('{x}', x) }
}
