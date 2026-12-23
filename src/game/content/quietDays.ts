// Les jours où rien n'est annoncé, le parc vit quand même : un petit instant dans l'après-midi, sans rien à faire ni à gagner.
import { WORLD_ID, type WorldId } from '../data'
import type { GameState } from '../state'
import { HEAD_START } from './returning'
import { count } from './state'

export interface Instant { title: string; text: string; img: string }
export const QUIET_HOUR = 15
export const QUIET_FROM = 5 // les premiers jours ont déjà leurs moments
const TOLD = 'annonce-jour', NTH = 'calme:fois'

export const INSTANTS: Instant[] = [
  { title: 'Un après-midi tranquille', img: 'gerants/caisse', text: 'Maurice a rangé les crayons par taille, puis par couleur, puis comme avant. Il dit que c’était mieux avant.' },
  { title: 'Rien à signaler', img: 'histoires/pageblanche', text: 'L’équipe a ouvert le carnet pour noter ce qui s’est passé aujourd’hui. Elle a écrit la date, et un petit soleil.' },
  { title: 'Une sieste contagieuse', img: 'histoires/sieste', text: 'Quelqu’un s’est endormi sur une chaise. Puis son voisin. À trois heures, la rangée entière ronflait en canon.' },
  { title: 'Le bruit des roues', img: 'histoires/virage', text: 'Pendant une minute, personne n’a parlé. On entendait seulement les roues libres. Quelqu’un a dit « chut » alors que tout le monde se taisait déjà.' },
  { title: 'Un dessin à la craie', img: 'histoires/craie', text: 'Une petite a dessiné une piste sur le parking. Les voitures la contournent. Deux adultes ont demandé s’ils pouvaient essayer.' },
  { title: 'Quarante et une minutes', img: 'histoires/mecanos', text: 'Un mécano a cherché une vis pendant quarante et une minutes. Elle était dans sa main. L’équipe a voté le silence.' },
  { title: 'Les histoires des anciens', img: 'histoires/terrasse', text: 'Au banc, on raconte la même chute depuis trois ans. Aujourd’hui, elle a gagné un mètre et un oiseau.' },
  { title: 'Un gant sur un piquet', img: 'histoires/gants', text: 'Il attend son propriétaire en levant le pouce. Les riders le saluent en passant. Certains lui répondent.' },
  { title: 'La file des timides', img: 'histoires/attente', text: 'Deux personnes ont insisté pour se laisser passer. « Après vous. » « Je vous en prie. » La navette est partie sans elles.' },
  { title: 'Une première fois', img: 'histoires/debutantes', text: 'Quelqu’un vient de lâcher les freins pour la première fois. Personne n’a rien vu. Le sourire, lui, se voit du parking.' },
  { title: 'Une partie de cartes', img: 'histoires/partiecartes', text: 'La direction est invitée à jouer. Elle a perdu trois fois, et la troisième, elle avait le droit de regarder les cartes des autres.' },
  { title: 'Le café de trois heures', img: 'histoires/cafetiere', text: 'Un café, puis un deuxième pour parler du premier. L’après-midi est passé là, entre deux tasses, sans déranger personne.' },
  { title: 'Un pneu, une plante', img: 'histoires/pneuplante', text: 'Dans un vieux pneu derrière l’atelier, quelque chose a poussé. Personne n’a rien semé. Tout le monde l’arrose en cachette.' },
  { title: 'Deux frères', img: 'histoires/freres', text: 'Ils se disputent à chaque montée et se réconcilient à chaque descente. À la caisse, on a cessé de prendre parti.' },
  { title: 'La photo floue', img: 'histoires/photochute', text: 'Un père a pris cent photos de sa fille. Une seule est réussie : celle où elle se moque de lui.' },
  { title: 'Un mot sous la porte', img: 'histoires/petitmot', text: '« Merci pour aujourd’hui. » Pas de nom, pas d’adresse. Il ne s’est pourtant rien passé, aujourd’hui.' },
  { title: 'Le chien et l’ombre', img: 'histoires/chien', text: 'Le chien du parc suit le soleil d’un bout à l’autre du paillasson. Il a presque fini.' },
  { title: 'Tout est à sa place', img: 'histoires/inventaire', text: 'Le râteau est au râteau, la pelle est à la pelle. On a cherché ce qui manquait. C’était cela, le bruit bizarre : rien.' },
]
export const HERE: Record<WorldId, Instant[]> = {
  alpes: [
    { title: 'La montagne s’étire', img: 'histoires/marmottes', text: 'Une marmotte s’est assise au bord de la piste et a compté les riders. Elle s’est trompée. Elle a recommencé.' },
    { title: 'Un nuage passe', img: 'histoires/aube', text: 'Il a fait le tour du sommet, il a hésité, puis il est allé pleuvoir chez Mega Ride.' },
    { title: 'La cloche du pré', img: 'histoires/vache', text: 'Une vache a suivi des yeux les vélos pendant une heure, de gauche à droite. On lui a trouvé l’air d’une arbitre.' },
  ],
  canyon: [
    { title: 'L’heure de l’ombre', img: 'histoires/ombre', text: 'Le grand rocher a posé son ombre sur le parking. Tout le monde a déplacé sa chaise, d’un mètre, toutes les dix minutes.' },
    { title: 'Un buisson a fait la queue', img: 'histoires/buissoncaisse', text: 'Il a roulé jusqu’à la caisse, il a attendu un moment, puis il est reparti. Personne n’a su quel tarif lui faire.' },
    { title: 'Le lézard du panneau', img: 'histoires/lezard', text: 'Il fait des pompes sur le panneau de départ. Les riders comptent à voix haute. Son record est à vingt-six.' },
  ],
  ile: [
    { title: 'La marée est à l’heure', img: 'histoires/alizes', text: 'Elle est montée, elle est redescendue. La doyenne l’a notée huit sur dix, pour le style.' },
    { title: 'Un crabe a pris le raccourci', img: 'histoires/crabes', text: 'Il a coupé le virage, de côté, sans freiner. Trois riders ont essayé de faire pareil. Le crabe avait raison.' },
    { title: 'La sieste des pirogues', img: 'histoires/siestepirogue', text: 'Les six rameurs dorment à l’ombre, dans l’ordre des places. Le troisième rame encore un peu.' },
  ],
}
export const instants = () => INSTANTS.flatMap((x, i) => (i % 6 === 2 ? [x, HERE[WORLD_ID][Math.floor(i / 6)]] : [x]))

/** Le moteur le dit à chaque annonce affichée. */
export const noteTold = (s: GameState) => { s.content.counters[TOLD] = s.totalDays }
export function quietMoment(s: GameState) {
  const c = s.content
  if (s.time < QUIET_HOUR * 60 || s.time >= (QUIET_HOUR + 1) * 60 || s.totalDays < QUIET_FROM) return
  if (c.counters[TOLD] === s.totalDays || c.lastDilemma === s.totalDays || c.dilemma || c.dilemmaNext || s.starToday || s.event || s.news.length) return
  const list = instants(), n = Math.max(0, Math.floor(c.counters[NTH] ?? 0) || 0)
  s.news.push({ ...list[(n + HEAD_START * 8) % list.length], minor: true })
  count(s, NTH)
  noteTold(s)
}
