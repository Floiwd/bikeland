// Posé là : un jour sur deux, quelque chose attend au bord d'une piste. Personne ne sait comment c'est arrivé ; on le touche pour le ramasser.
import type { GameState } from '../state'
import { PISTES, levelOf, pointDirAt, pathLength, type Pt } from '../data'
import { addJournal } from './state'

export interface Surprise { id: string; name: string; size?: number; found: string; after: string }
/** Une nouvelle surprise va à la fin, avec son image dans art/surprises/. */
export const SURPRISES: Surprise[] = [
  { id: 'tronc', name: 'Un sapin couché', found: 'Il est tombé cette nuit, sans prévenir et sans bruit. Le chef d’équipe le regarde comme un collègue parti trop tôt.', after: 'Il est devenu trois bancs, un porte-vélos et une cuillère en bois.' },
  { id: 'brebis', name: 'Une brebis décidée', found: 'Elle ne s’est pas perdue. Elle a choisi ce virage, elle le trouve bien, et elle attend tes arguments.', after: 'Il a fallu une carotte, une chanson et des excuses. Elle revient jeudi.' },
  { id: 'piano', name: 'Un piano droit', size: 1.15, found: 'Un piano. Debout, accordé, avec son tabouret. À douze cents mètres d’altitude.', after: 'Josiane en jouait très bien. Personne n’a pensé à lui demander pourquoi « jouait ».' },
  { id: 'nain', name: 'Un nain de jardin', size: 0.8, found: 'Il tient une petite carte et il a l’air de savoir où il va. C’est plus que la moitié des visiteurs.', after: 'M. Bouvier est venu le reconnaître. Le nain, lui, n’a rien dit.' },
  { id: 'matelas', name: 'Un matelas à rayures', found: 'Posé exactement à la réception du saut. Trois débutants jurent qu’ils n’y sont pour rien.', after: 'L’équipe voulait le jeter. Il est dans la salle de pause, et la pause dure plus longtemps.' },
  { id: 'parasol', name: 'Un parasol et sa serviette', size: 1.1, found: 'La serviette est encore tiède. Quelqu’un a bronzé au bord d’une piste, à contresens de toute logique.', after: 'Son propriétaire a demandé s’il pouvait garder la place pour l’année prochaine.' },
  { id: 'valise', name: 'Une valise pleine', size: 0.9, found: 'Trois pulls, un maillot de bain, un seul palme. Un voyage dont on ne saura jamais tout.', after: 'Elle appartenait à un monsieur qui cherchait la gare. Il a loué un vélo et il est resté une semaine.' },
  { id: 'chariot', name: 'Un chariot de supermarché', found: 'Le supermarché le plus proche est à quatorze kilomètres. En montée. Il lui manque une roue, on comprend pourquoi.', after: 'Une fois réparé, il tire toujours à gauche. Il prend donc très bien les virages relevés.' },
  { id: 'cerfvolant', name: 'Un cerf-volant emmêlé', size: 0.9, found: 'Il a fait le tour de la montagne avant de se poser ici. Au bout du fil, il n’y a plus personne.', after: 'Une petite fille est venue le chercher. Elle a salué tout le monde, et surtout le vent.' },
  { id: 'canard', name: 'Un très gros canard', size: 0.95, found: 'Il est en plastique, il est jaune et il fait la taille d’un moniteur. Il regarde la pente avec confiance.', after: 'Il flotte maintenant au-dessus de la caisse. Les files d’attente sourient un peu plus.' },
  { id: 'epouvantail', name: 'Un épouvantail casqué', size: 1.15, found: 'Il porte un casque bien attaché et montre deux directions à la fois. Quatre riders l’ont remercié.', after: 'On l’a engagé à la signalisation. Il n’a jamais été en retard.' },
  { id: 'fauteuil', name: 'Un fauteuil avec un chat', found: 'Le café est froid, le chat est chaud. Aucun des deux ne souhaite bouger.', after: 'Le fauteuil est rentré. Le chat aussi, mais dans l’ordre inverse et quand il l’a décidé.' },
]
export const FOUND_GEMS = 3 // première fois
export const MORE_GEMS = 1
export const SURPRISE_LEVEL = 3
export const SURPRISE_HOUR = 10 * 60
const K = 'surprise:'

const num = (s: GameState, key: string) => { const v = s.content.counters[K + key]; return Number.isFinite(v) ? v : 0 }
export const found = (s: GameState, id: string) => num(s, id) > 0
export const surprisesFound = (s: GameState) => SURPRISES.filter((x) => found(s, x.id)).length
const dice = (n: number) => { const x = Math.sin(n * 57.119 + 11.3) * 19341.1317; return x - Math.floor(x) }

/** La surprise du moment et l'endroit : sur le bas-côté, entre deux aménagements d'une piste ouverte. Fixe toute la journée. */
export function surprise(s: GameState): { item: Surprise; piste: string; spot: Pt } | null {
  if (levelOf(s.xp) < SURPRISE_LEVEL || s.totalDays % 2 === 0 || s.time < SURPRISE_HOUR || num(s, 'jour') === s.totalDays) return null
  const open = PISTES.filter((p) => s.pistes[p.id].open)
  const fresh = SURPRISES.filter((x) => !found(s, x.id))
  const list = fresh.length ? fresh : SURPRISES
  const p = open[Math.floor(dice(s.totalDays) * open.length)]
  if (!p) return null
  const i = Math.floor(dice(s.totalDays + 300) * (p.slots.length - 1))
  const at = pointDirAt(p.path, pathLength(p.path) * (p.slots[i] + p.slots[i + 1]) / 2)
  const side = dice(s.totalDays + 600) < 0.5 ? 1 : -1
  return { item: list[Math.floor(dice(s.totalDays + 900) * list.length)], piste: p.name, spot: { x: at.x - at.dy * SIDE * side, y: at.y + at.dx * SIDE * side } }
}
const SIDE = 13 // du milieu de la piste au bas-côté

/** À dix heures, un rider signale l'objet. */
export function announceSurprise(s: GameState) {
  const now = surprise(s)
  if (!now || num(s, 'annonce') === s.totalDays) return
  s.content.counters[K + 'annonce'] = s.totalDays
  s.news.push({ title: 'Il y a quelque chose sur la piste', text: `Un rider signale un objet au bord de « ${now.piste} ». Il refuse d’en dire plus. Cherche sur la carte et touche l’objet.`, img: 'histoires/carnet', minor: true })
}
export function pickSurprise(s: GameState, x: number, y: number, reach: number): { item: Surprise; first: boolean; gems: number } | null {
  const now = surprise(s)
  if (!now || s.dayOver > 0 || Math.hypot(now.spot.x - x, now.spot.y - 12 - y) > Math.max(reach, 20)) return null
  const { item } = now, first = !found(s, item.id), gems = first ? FOUND_GEMS : MORE_GEMS
  s.content.counters[K + 'jour'] = s.totalDays
  s.content.counters[K + item.id] = num(s, item.id) + 1
  s.gems += gems
  if (first) addJournal(s, `Posé là : ${item.name.charAt(0).toLowerCase()}${item.name.slice(1)}`, `${item.found} ${item.after}`, 'surprises/' + item.id)
  return { item, first, gems }
}
