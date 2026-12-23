// « Les rendez-vous » : ce qui se joue tous les trois jours, réuni dans l'onglet Vie avec le jour de la prochaine fois.
import type { GameState } from '../state'
import { encoreOpen, encoreWait, onStage } from './encore'
import { leapOpen, leapWait, leaper } from './leap'
import { courier, parcelOpen, parcelWait } from './parcel'
import { skyOpen, skyWait } from './sky'
import { tidyOpen, tidyWait } from './tidy'

export interface Outing { id: 'ciel' | 'saut' | 'rappel' | 'rangement' | 'colis'; img: string; name: string; text: string; go: string; wait: number }
/** Les rendez-vous ouverts, ceux du jour d'abord. */
export function outings(s: GameState): Outing[] {
  const out: Outing[] = []
  if (leapOpen(s)) out.push({ id: 'saut', img: 'jeux/saut', name: 'Le grand saut', text: `Le coussin est gonflé, ${leaper(s).name} aussi.`, go: 'Sauter', wait: leapWait(s) })
  if (encoreOpen(s)) out.push({ id: 'rappel', img: 'jeux/rappel', name: 'Le rappel', text: `Sur scène : ${onStage(s).name}. Il manque quelqu’un.`, go: 'Jouer', wait: encoreWait(s) })
  if (tidyOpen(s)) out.push({ id: 'rangement', img: 'jeux/rangement', name: 'Le grand rangement', text: 'Le coffre à jouets s’est renversé, tout seul.', go: 'Ranger', wait: tidyWait(s) })
  if (parcelOpen(s)) out.push({ id: 'colis', img: 'jeux/colis', name: 'Le colis volant', text: `Cinq colis, un câble, et ${courier(s).name} dessus.`, go: 'Livrer', wait: parcelWait(s) })
  if (skyOpen(s)) out.push({ id: 'ciel', img: 'jeux/ciel', name: 'La séance du ciel', text: 'Une constellation se cache parmi les étoiles.', go: 'Chercher', wait: skyWait(s) })
  return out.sort((a, b) => a.wait - b.wait)
}
export const inDays = (n: number) => (n === 1 ? 'demain' : `dans ${n} jours`)
