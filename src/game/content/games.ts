// « À toi de jouer » : les petites activités du jour, réunies pour n'en oublier aucune.
import { PISTES, WORLD_ID } from '../data'
import type { GameState } from '../state'
import { canDescend, cleanOn, descent, descentDone, descents } from './descent'
import { ordersDone, ordersOpen } from './orders'
import { mudDone, mudOpen } from './mud'
import { photosDone, photosOpen } from './photos'
import { pumpDone, pumpOpen, pumper } from './pump'
import { repairsDone, repairsOpen } from './repairs'
import { timelineDone, timelineOpen } from './timeline'
import { rivalToday } from './rivals'

export interface Game { id: 'descente' | 'atelier' | 'snack' | 'secours' | 'photo' | 'lavage' | 'musee' | 'pumptrack'; img: string; name: string; text: string; go: string; done: boolean; piste?: string }

/** Le virage peint a des sapins au bord : ailleurs que dans les Alpes, le virage relevé du jeu suffit. */
export const DESCENT_IMG = WORLD_ID === 'alpes' ? 'jeux/descente' : 'virage'

/** La piste proposée : celle où il reste le plus à prouver, puis la plus longue. */
export function nextTrail(s: GameState): string | null {
  const list = PISTES.filter((p) => canDescend(s, p.id))
  return list.sort((a, b) => cleanOn(s, a.id) - cleanOn(s, b.id) || descent(s, b.id).length - descent(s, a.id).length)[0]?.id ?? null
}
export function gamesToday(s: GameState): Game[] {
  const out: Game[] = [], piste = nextTrail(s), rival = rivalToday(s)
  if (piste || (descentDone(s) && descents(s))) {
    const name = PISTES.find((p) => p.id === piste)?.name
    out.push({ id: 'descente', img: rival && piste ? 'coureurs/' + rival.id : DESCENT_IMG, name: 'Ta descente', text: rival && piste ? `${rival.name} te défie au chrono, sur « ${name} » ou ailleurs.` : `Un indice, trois allures, un chrono, sur « ${name} » ou ailleurs.`, go: 'Rouler', done: !piste, piste: piste ?? undefined })
  }
  if (repairsOpen(s)) out.push({ id: 'atelier', img: 'jeux/atelier', name: 'Le diagnostic', text: 'Trois vélos font du bruit. Trouve la panne.', go: 'Écouter', done: repairsDone(s) })
  if (ordersOpen(s)) out.push({ id: 'snack', img: 'jeux/snack', name: 'Le coup de feu', text: 'Trois clients ont faim, et tu n’as pas de carnet.', go: 'Servir', done: ordersDone(s) })
  if (repairsOpen(s, 'secours')) out.push({ id: 'secours', img: 'jeux/secours', name: 'Le bon geste', text: 'Trois blessés à la porte. Que fais-tu ?', go: 'Soigner', done: repairsDone(s, 'secours') })
  if (photosOpen(s)) out.push({ id: 'photo', img: 'jeux/photo', name: 'La bonne photo', text: 'Irma décrit, tu cherches, tu cadres.', go: 'Cadrer', done: photosDone(s) })
  if (mudOpen(s)) out.push({ id: 'lavage', img: 'jeux/lavage', name: 'Sous la boue', text: 'Trois paquets de boue, un seau. Qu’y a-t-il dedans ?', go: 'Frotter', done: mudDone(s) })
  if (timelineOpen(s)) out.push({ id: 'musee', img: 'jeux/musee', name: 'La frise', text: 'Trois vraies dates du vélo à remettre dans l’ordre.', go: 'Ranger', done: timelineDone(s) })
  if (pumpOpen(s)) out.push({ id: 'pumptrack', img: 'jeux/pumptrack', name: 'En rythme', text: `Trois tours sans pédaler. ${pumper(s).name} attend ton signal.`, go: 'Guider', done: pumpDone(s) })
  return out
}
/** Quand tout est joué : un mot, qui change chaque jour. */
const REST = [
  'Tout est joué. Tu as les mains sales, le sourire propre et une excuse pour t’asseoir.',
  'Plus rien à faire de tes mains. Mets-les dans tes poches, elles l’ont mérité.',
  'Journée complète. Même ton ombre demande une pause.',
  'Tu as roulé, serré, servi. On t’a vu partout. Certains pensent que vous êtes plusieurs.',
  'C’est fini pour aujourd’hui. Demain, d’autres bruits, d’autres faims, d’autres virages.',
]
export const gamesRest = (s: GameState) => REST[Math.abs(s.totalDays) % REST.length]
