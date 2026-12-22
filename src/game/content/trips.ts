// Le minibus du club : trois riders du parc partent rouler ailleurs quelques jours, avec le bagage qu'on leur a choisi, et reviennent avec une histoire.
import { levelOf } from '../data'
import type { GameState } from '../state'
import { addJournal } from './state'
import { BACK } from './tripsAgain'

export type Bag = 'pluie' | 'vivres' | 'outils' | 'lampes'
export const BAGS: { id: Bag; label: string }[] = [
  { id: 'pluie', label: 'Vêtements chauds et de pluie' },
  { id: 'vivres', label: 'Provisions à partager' },
  { id: 'outils', label: 'Grosse caisse à outils' },
  { id: 'lampes', label: 'Lampes et piles de rechange' },
]
export interface Trip { id: string; name: string; days: number; hint: string; bag: Bag; good: string; bad: string }
/** La sauvegarde garde un numéro : une nouvelle destination va à la fin, avec son image dans art/voyages/. */
export const TRIPS: Trip[] = [
  { id: 'vosges', name: 'Les Vosges', days: 2, bag: 'vivres', hint: 'Là-bas, on ne refuse jamais une tarte, mais on n’arrive pas les mains vides.', good: 'Ils ont apporté le fromage, on leur a donné la tarte aux myrtilles. Ils ont roulé avec les dents bleues, et un village entier leur a fait signe.', bad: 'Ils sont arrivés les mains vides au goûter du village. On leur a servi la plus petite part, en silence.' },
  { id: 'ardeche', name: 'Les gorges de l’Ardèche', days: 2, bag: 'outils', hint: 'Le calcaire coupe les pneus comme du beurre. Le garage le plus proche est fermé depuis 1987.', good: 'Quatre crevaisons, quatre réparations, dont une pour un kayakiste. Personne n’a compris, mais il était ravi.', bad: 'Première descente, première crevaison. Ils ont admiré l’arche de pierre à pied, en poussant. Elle est très belle à pied.' },
  { id: 'ligurie', name: 'La côte ligure', days: 2, bag: 'outils', hint: 'Mille mètres de descente d’un trait, jusqu’à la mer. Les freins en parlent encore.', good: 'Plaquettes changées au sommet, glace mangée en bas, neuf fois de suite. Matteo Bruni les a reconnus et il a payé la dixième.', bad: 'Les freins ont chanté jusqu’à la plage. Le dernier s’est arrêté dans l’eau, au milieu d’un cours de natation.' },
  { id: 'foretnoire', name: 'La Forêt-Noire', days: 3, bag: 'lampes', hint: 'Les sapins sont si serrés qu’à quinze heures, il est déjà vingt heures.', good: 'Ils ont roulé dans le noir en plein après-midi. Un coucou géant a sonné : ils ont tous dit pardon.', bad: 'Ils ont tourné deux heures autour du même arbre. Le coucou sonnait à chaque passage. Il se moquait, c’est certain.' },
  { id: 'ecosse', name: 'Les Highlands', days: 3, bag: 'pluie', hint: 'Le bulletin annonce « un peu humide ». Le présentateur portait une bouée.', good: 'Bien au sec, ils ont roulé trois jours avec les moutons. L’un d’eux connaissait un raccourci. Un mouton, pas un rider.', bad: 'Leurs chaussettes sèchent encore dans la salle de pause. Elles ont un accent.' },
  { id: 'dolomites', name: 'Les Dolomites', days: 3, bag: 'vivres', hint: 'Les refuges sont magnifiques, très hauts, et pleins depuis février.', good: 'Pique-nique devant des sommets roses. Un gardien de refuge est sorti voir ce qui sentait si bon. Il est resté dîner.', bad: 'Ils ont regardé le coucher de soleil le plus beau du monde en partageant une barre de céréales en trois.' },
  { id: 'mine', name: 'La mine sous la montagne', days: 3, bag: 'lampes', hint: 'Cinq kilomètres de galeries. La vue est, comment dire, sombre.', good: 'Cinq kilomètres sous terre, sans pluie, sans vent, sans moustique. Ils ont crié leur prénom : la montagne l’a répété toute la journée.', bad: 'La lampe s’est éteinte au milieu. Ils sont sortis en se tenant par le sac, en chantant, une main sur le wagonnet.' },
  { id: 'islande', name: 'L’Islande', days: 4, bag: 'pluie', hint: 'Quatre saisons par jour, parfois toutes à la fois, avec du vent dedans.', good: 'Neige, soleil, pluie, soleil : ils avaient tout prévu. Ils ont fini dans une source chaude, avec leurs casques.', bad: 'Le vent a emporté un bonnet, un gant et presque le plus léger des trois. Ils ont vécu deux jours dans la source chaude.' },
  { id: 'atlas', name: 'Le Haut Atlas', days: 4, bag: 'vivres', hint: 'Votre hôte prépare le thé. La politesse veut qu’on apporte le dessert.', good: 'Ils ont offert la confiture de Mme Perrin. On leur a offert du thé, un tapis pour s’asseoir et les conseils d’un âne nommé Capitaine.', bad: 'Ils ont bu onze thés et ils n’avaient rien à offrir. Ils ont chanté. On leur a resservi du thé, pour que ça s’arrête.' },
  { id: 'himalaya', name: 'L’Himalaya', days: 5, bag: 'pluie', hint: 'À quatre mille mètres, même le soleil porte un manteau.', good: 'Bien couverts, ils ont traversé le pont suspendu derrière un yak. Le yak avait la priorité. Le yak a toujours la priorité.', bad: 'Ils ont acheté trois bonnets, trois écharpes et trois paires de gants à la même grand-mère. Elle a fermé pour la saison.' },
  { id: 'quebec', name: 'Le Québec en automne', days: 4, bag: 'lampes', hint: 'Les érables sont en feu, mais le soleil se couche avant le souper.', good: 'Ils sont rentrés de nuit, lampes allumées, dans les feuilles rouges. Un orignal les a suivis poliment jusqu’à la cabane à sucre.', bad: 'La nuit est tombée d’un coup. Ils ont suivi une odeur de sirop pendant une heure. Très bonne méthode, cela dit.' },
  { id: 'sequoias', name: 'La forêt des géants', days: 5, bag: 'outils', hint: 'Deux jours d’avion pour les vélos, en pièces détachées, dans des cartons mélangés.', good: 'Vélos remontés en une heure, tout est à sa place. Ils ont roulé entre des arbres si hauts qu’ils n’en ont pas vu la fin.', bad: 'Il restait une pièce après le remontage. Ils ont roulé quand même. Un kiwi l’a gardée.' },
]
export const TRIP_LEVEL = 5
export const TRIP_REST = 1 // jours entre un retour et le départ suivant
export const FIRST_TRIP_GEMS = 3
export const GOOD_BAG_GEMS = 4
export const BAD_BAG_GEMS = 1
export const TRIP_DEMAND: [number, number] = [6, 2]
export const RETURN_VISIT = 4 // jours entre un voyage réussi et la visite de retour
const K = 'voyage:'

const num = (s: GameState, k: string) => { const v = s.content.counters[K + k]; return Number.isFinite(v) ? Math.floor(v) : 0 }
/** 0 : jamais vu, 1 : visité, 2 : visité avec le bon bagage. */
export const tripRank = (s: GameState, id: string) => Math.max(0, Math.min(2, num(s, 'vu-' + id)))
export const tripsSeen = (s: GameState) => TRIPS.filter((t) => tripRank(s, t.id) > 0).length
export const tripsOpen = (s: GameState) => levelOf(s.xp) >= TRIP_LEVEL || num(s, 'departs') > 0

/** Ce qui attend le minibus cette fois : la première histoire jusqu'à sa réussite, puis une fois sur deux celle du retour. */
const goesBack = (s: GameState, id: string) => tripRank(s, id) === 2 && num(s, 'fois-' + id) % 2 === 0
const told = (trip: Trip, back: boolean): Trip => (back ? { ...trip, ...BACK[trip.id] } : trip)

/** Le voyage en cours, avec le nombre de jours avant le retour. */
export function away(s: GameState): { trip: Trip; left: number } | null {
  const trip = TRIPS[num(s, 'no') - 1]
  return trip ? { trip: told(trip, num(s, 'version') === 1), left: Math.max(1, Math.min(trip.days, num(s, 'retour') - s.totalDays)) } : null
}
/** Jours de repos restants avant de pouvoir repartir. */
export const resting = (s: GameState) => Math.max(0, Math.min(TRIP_REST, num(s, 'repos') - s.totalDays))
export const readyToGo = (s: GameState) => tripsOpen(s) && !away(s) && resting(s) === 0
/** Trois destinations : les jamais vues d'abord, puis celles où le bagage était mauvais. */
export function offers(s: GameState): Trip[] {
  const n = num(s, 'departs')
  const spin = TRIPS.map((_, i) => TRIPS[(i * 5 + n) % TRIPS.length])
  return spin.map((t, i) => ({ t, i, r: tripRank(s, t.id) })).sort((a, b) => a.r - b.r || a.t.days - b.t.days || a.i - b.i).slice(0, 3).map((x) => told(x.t, goesBack(s, x.t.id)))
}
export function sendBus(s: GameState, id: string, bag: Bag): boolean {
  const trip = offers(s).find((t) => t.id === id), b = BAGS.findIndex((x) => x.id === bag)
  if (!trip || b < 0 || !readyToGo(s)) return false
  Object.assign(s.content.counters, { [K + 'no']: TRIPS.findIndex((t) => t.id === id) + 1, [K + 'bagage']: b, [K + 'version']: goesBack(s, id) ? 1 : 0, [K + 'retour']: s.totalDays + trip.days, [K + 'departs']: num(s, 'departs') + 1 })
  return true
}
/** Chaque matin : le minibus rentre-t-il aujourd'hui ? */
export function tickTrips(s: GameState) {
  const c = s.content.counters
  if (tripsOpen(s) && !num(s, 'annonce')) {
    c[K + 'annonce'] = 1
    s.news.push({ title: 'Le minibus du club', text: 'Trois riders du parc veulent rouler ailleurs, et revenir raconter. Choisis leur destination et leur bagage dans Gestion, onglet Vie.', img: 'voyages/vosges', hint: true })
  }
  const known = TRIPS[num(s, 'no') - 1], back = num(s, 'version') === 1, trip = known && told(known, back) // l'histoire choisie au départ : un voyage en cours ne change pas de bagage
  if (!trip || (num(s, 'retour') > s.totalDays && num(s, 'retour') - s.totalDays <= trip.days)) return
  const good = BAGS[num(s, 'bagage')]?.id === trip.bag, rank = tripRank(s, trip.id)
  const gems = (good ? GOOD_BAG_GEMS : BAD_BAG_GEMS) + (rank ? 0 : FIRST_TRIP_GEMS)
  c[K + 'no'] = 0
  c[K + 'repos'] = s.totalDays + TRIP_REST
  c[K + 'dernier'] = TRIPS.indexOf(known) + 1
  c[K + 'encore'] = back ? 1 : 0
  if (rank === 2) c[K + 'fois-' + trip.id] = num(s, 'fois-' + trip.id) + 1
  c[K + 'reussi'] = good ? 1 : 0
  c[K + 'vu-' + trip.id] = Math.max(rank, good ? 2 : 1)
  s.gems += gems
  if (good && rank < 2) s.content.followUps.push({ id: 'visite-' + trip.id, day: s.totalDays + RETURN_VISIT }) // quelqu'un de là-bas vient nous voir (tripDilemmas.ts)
  if (good) s.content.effects.push({ label: `Le récit du voyage : ${trip.name}`, demand: TRIP_DEMAND[0], until: s.totalDays + TRIP_DEMAND[1] })
  const text = good ? trip.good : trip.bad
  s.news.push({ title: `Le minibus est rentré : ${trip.name}`, text: `${text} +${gems} gemmes${good ? `, +${TRIP_DEMAND[0]} % d’affluence pendant ${TRIP_DEMAND[1]} jours` : ''}.`.replace('+1 gemmes', '+1 gemme'), img: 'voyages/' + trip.id })
  addJournal(s, `Voyage du club : ${trip.name}`, text, 'voyages/' + trip.id)
}
/** Le dernier voyage raconté. */
export const lastTrip = (s: GameState) => { const trip = TRIPS[num(s, 'dernier') - 1]; return trip ? { trip: told(trip, num(s, 'encore') === 1), good: num(s, 'reussi') === 1 } : null }
