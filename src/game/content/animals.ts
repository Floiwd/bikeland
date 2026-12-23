// Le carnet nature : chaque jour, un animal sauvage se montre quelque part sur la carte. On le trouve, on le touche, il est photographié.
import { WORLD_ID, levelOf, type WorldId } from '../data'
import type { GameState } from '../state'
import { addJournal } from './state'
import { ANIMAL_TALES, TALE_GEMS, TALE_PHOTOS } from './animalTales'
import { HEAD_START } from './returning'

/** Une nouvelle espèce va à la fin de sa liste : la sauvegarde garde un numéro. */
export interface Animal { id: string; name: string; photo: string; rain?: boolean; size?: number } // rain : ne sort que les jours de pluie ou d'orage ; size : taille sur la carte (1 par défaut)
export interface Spot { x: number; y: number; hint: string }
export const FAUNA: Record<WorldId, { animals: Animal[]; spots: Spot[] }> = {
  alpes: {
    animals: [
      { id: 'bouquetin', name: 'Le bouquetin', photo: 'Il a regardé la piste noire, puis il est passé tout droit. Sans vélo.' },
      { id: 'chamois', name: 'Le chamois', photo: 'Il s’est tenu bien droit. On sent qu’il a l’habitude des photos de famille.' },
      { id: 'lievre', name: 'Le lièvre', photo: 'Sur la photo suivante, il n’y a plus que de l’herbe.' },
      { id: 'renard', name: 'Le renard', photo: 'Assis, poli, attentif. Il attendait l’heure de fermeture du snack.' },
      { id: 'tetras', name: 'Le grand tétras', photo: 'Il a ouvert sa queue en éventail, puis il a exigé qu’on recule. On a reculé.' },
      { id: 'hermine', name: 'L’hermine', size: 0.85, photo: 'Debout sur ses pattes arrière, elle contrôlait les forfaits.' },
      { id: 'blaireau', name: 'Le blaireau', photo: 'Il n’est pas grognon. C’est son visage.' },
      { id: 'salamandre', name: 'La salamandre', size: 0.75, rain: true, photo: 'Tout le monde court s’abriter. Elle, elle part en promenade.' },
      { id: 'marmotte', name: 'La marmotte', size: 0.9, photo: 'Elle a sifflé trois fois : une fois pour le danger, deux fois pour le style.' },
      { id: 'aigle', name: 'L’aigle royal', size: 1.1, photo: 'Il s’est posé pour souffler. Il a demandé, d’un regard, que cela reste entre nous.' },
      { id: 'ecureuil', name: 'L’écureuil', size: 0.75, photo: 'Il cache ses pommes de pin sous la piste rouge. Trois sapins poussent déjà au mauvais endroit.' },
      { id: 'lynx', name: 'Le lynx', size: 1.1, photo: 'Les gardes le cherchent depuis onze ans. Il était assis à côté du panneau « Ouvrez l’œil ».' },
    ],
    spots: [
      { x: 215, y: 60, hint: 'juste sous le sommet' },
      { x: -150, y: 480, hint: 'dans l’alpage, tout à l’ouest' },
      { x: 180, y: 320, hint: 'à l’ouest du lac, dans l’herbe' },
      { x: 135, y: 670, hint: 'dans la clairière, à l’ouest des pistes' },
      { x: 860, y: 560, hint: 'sur le versant est' },
      { x: 225, y: 840, hint: 'au-dessus de la caisse' },
      { x: 225, y: 1385, hint: 'près de la route du village' },
      { x: -275, y: 950, hint: 'dans le grand pré du sud-ouest' },
      { x: 880, y: 200, hint: 'dans les hauts pâturages, à l’est' },
    ],
  },
  canyon: {
    animals: [
      { id: 'coyote', name: 'Le coyote', photo: 'Il a hurlé une note très juste. La navette a répondu.' },
      { id: 'grandes-oreilles', name: 'Le lièvre à grandes oreilles', photo: 'Il a entendu le photographe arriver. La veille.' },
      { id: 'geocoucou', name: 'Le géocoucou', photo: 'Meilleur temps de la journée sur la verte. Il a refusé la médaille.' },
      { id: 'tortue', name: 'La tortue du désert', photo: 'La photo est nette. C’est la seule de l’album.' },
      { id: 'lezard', name: 'Le lézard à collier', size: 0.8, photo: 'Il fait ses pompes au soleil. Quarante et une, puis il a perdu le compte.' },
      { id: 'tatou', name: 'Le tatou', photo: 'Protection intégrale, dos compris. Les moniteurs l’ont donné en exemple.' },
      { id: 'mouflon', name: 'Le mouflon du désert', photo: 'Il habite la falaise depuis toujours. Il trouve que le parc a bien arrangé le bas.' },
      { id: 'crapaud', name: 'Le crapaud du désert', size: 0.75, rain: true, photo: 'Il dormait sous le sable depuis dix mois. Il a l’air très satisfait de sa sieste.' },
      { id: 'moufette', name: 'La moufette', size: 0.9, photo: 'Prise au zoom, de très loin, par quelqu’un de très prudent. La photo sent quand même un peu.' },
      { id: 'condor', name: 'Le condor', size: 1.15, photo: 'Il suivait un débutant depuis le matin. Le débutant va très bien. Le condor est un peu déçu.' },
      { id: 'chien-prairie', name: 'Le chien de prairie', size: 0.8, photo: 'Il surveille l’entrée du terrier. Derrière lui, deux cents cousins demandent qui c’était.' },
      { id: 'puma', name: 'Le puma', size: 1.1, photo: 'Il ne nous a pas quittés des yeux. Nous non plus. Personne n’a cligné, et tout le monde est reparti à reculons.' },
    ],
    spots: [
      { x: 285, y: -115, hint: 'tout en haut de la mesa' },
      { x: 280, y: 228, hint: 'entre les deux premières pistes, en haut' },
      { x: 65, y: 330, hint: 'sur les dalles rouges, à l’ouest' },
      { x: -125, y: 550, hint: 'dans le lit de la rivière à sec' },
      { x: 825, y: 380, hint: 'dans les broussailles de l’est' },
      { x: 325, y: 700, hint: 'sur les terrasses, au milieu des pistes' },
      { x: 275, y: 1280, hint: 'derrière le parking' },
      { x: 225, y: 1430, hint: 'près du vieux ranch' },
      { x: 925, y: 1030, hint: 'au bord du ruisseau de l’est' },
    ],
  },
  ile: {
    animals: [
      { id: 'iguane', name: 'L’iguane', photo: 'Il a levé le menton. Il ne posait pas, il jugeait.' },
      { id: 'ara', name: 'L’ara', photo: 'Il a dit « attention, rocher ». Il n’y avait pas de rocher. Il a ri.' },
      { id: 'crabe', name: 'Le crabe des cocotiers', photo: 'Il a gardé le cache de l’objectif. On n’a pas insisté.' },
      { id: 'gecko', name: 'Le gecko', size: 0.75, photo: 'Il regardait le plafond. Dehors.' },
      { id: 'mangouste', name: 'La mangouste', photo: 'Elle surveille le départ des pistes. Personne ne l’a embauchée, elle est très bien.' },
      { id: 'aigrette', name: 'L’aigrette', photo: 'Sur une patte depuis ce matin. Le moniteur de pumptrack prend des notes.' },
      { id: 'marcassin', name: 'Le marcassin', photo: 'Il est passé au trot, très en retard, sans dire pour quoi.' },
      { id: 'grenouille', name: 'La grenouille orange', size: 0.65, rain: true, photo: 'Grande comme un pouce. On l’entend depuis la caisse.' },
      { id: 'paresseux', name: 'Le paresseux', photo: 'Il a commencé la piste verte mardi. Il est ravi. Il pense finir pour les vacances.' },
      { id: 'toucan', name: 'Le toucan', photo: 'Il a fallu reculer deux fois pour faire entrer le bec dans la photo.' },
      { id: 'roussette', name: 'La roussette', size: 0.9, photo: 'Enroulée dans ses ailes comme dans un peignoir. Elle travaille de nuit, merci de parler moins fort.' },
      { id: 'bernard', name: 'Le bernard-l’ermite', size: 0.75, photo: 'Il visitait une coquille plus grande. Trois pièces, vue sur mer. Il réfléchit.' },
    ],
    spots: [
      { x: 325, y: 15, hint: 'au bord du cratère' },
      { x: 495, y: 880, hint: 'en haut de la prairie, vers l’est' },
      { x: 95, y: 880, hint: 'en haut de la prairie, vers l’ouest' },
      { x: 85, y: 1150, hint: 'sur la petite plage de l’ouest' },
      { x: 630, y: 1240, hint: 'sur la crique, à l’est du parc' },
      { x: 525, y: 1430, hint: 'sur la grande plage du sud' },
      { x: 825, y: 580, hint: 'sur le plateau de l’est' },
      { x: 130, y: 1390, hint: 'dans l’herbe, à côté du village' },
      { x: 345, y: 1450, hint: 'au bout de la plage du village' },
    ],
  },
}
const { animals: ANIMALS_HERE, spots: SPOTS } = FAUNA[WORLD_ID]
export const ANIMALS = ANIMALS_HERE
export const PHOTO_GEMS = 3 // première photo d'une espèce
export const AGAIN_GEMS = 1
export const FAUNA_LEVEL = 2

const num = (s: GameState, key: string) => {
  const v = s.content.counters[key]
  return Number.isFinite(v) ? v : 0
}
export const photos = (s: GameState, id: string) => num(s, 'animal:' + id)
export const species = (s: GameState) => ANIMALS.filter((a) => photos(s, a.id) > 0)
/** Son histoire est complète : quatre photos différentes. */
export const taleDone = (s: GameState, id: string) => photos(s, id) >= TALE_PHOTOS
export const talesDone = (s: GameState) => ANIMALS.filter((a) => taleDone(s, a.id)).length
/** La légende de la énième photo ; après la quatrième, on reprend depuis la première. */
export const caption = (a: Animal, n: number) => [a.photo, ...ANIMAL_TALES[a.id]][(n - 1) % TALE_PHOTOS]
const dice = (n: number) => { const x = Math.sin((n + HEAD_START * 500) * 91.713 + 4.7) * 24634.6345; return x - Math.floor(x) }

/** L'animal du jour et sa cachette : les mêmes toute la journée, une espèce encore inconnue d'abord. Rien une fois la photo prise. */
export function sighting(s: GameState): { animal: Animal; spot: Spot } | null {
  if (levelOf(s.xp) < FAUNA_LEVEL || num(s, 'animal-jour') === s.totalDays) return null
  const wet = s.weather === 'pluie' || s.weather === 'orage'
  const pool = ANIMALS.filter((a) => wet || !a.rain)
  const fresh = pool.filter((a) => !photos(s, a.id))
  // tout est trouvé : d'abord ceux dont l'histoire avance le moins
  const least = Math.min(TALE_PHOTOS, ...pool.map((a) => photos(s, a.id)))
  const next = fresh.length ? fresh : least < TALE_PHOTOS ? pool.filter((a) => photos(s, a.id) === least) : pool
  const list = next.some((a) => a.rain) && !next.every((a) => taleDone(s, a.id)) ? next.filter((a) => a.rain) : next
  return { animal: list[Math.floor(dice(s.totalDays) * list.length)], spot: SPOTS[Math.floor(dice(s.totalDays + 500) * SPOTS.length)] }
}
/** Le premier matin où un animal se montre, on explique le jeu, une seule fois. */
export function announceAnimal(s: GameState) {
  const now = sighting(s)
  if (!now || num(s, 'animal-annonce')) return
  s.content.counters['animal-annonce'] = 1
  s.news.push({ title: 'Un animal sauvage au parc', text: `On l’a aperçu ${now.spot.hint}. Cherche sur la carte et touche l’animal pour le photographier. Il en vient un chaque jour.`, img: 'animaux/' + now.animal.id, hint: true })
}
/** L'animal photographié aujourd'hui, pour le carnet. */
export const photoToday = (s: GameState) => (num(s, 'animal-jour') === s.totalDays ? ANIMALS[num(s, 'animal-dernier')] ?? null : null)

/** Un doigt se pose sur la carte : photo si l'animal du jour est dessous. */
export function snapAnimal(s: GameState, x: number, y: number, reach: number): { animal: Animal; first: boolean; last: boolean; text: string; gems: number } | null {
  const now = sighting(s)
  if (!now || Math.hypot(now.spot.x - x, now.spot.y - 14 - y) > Math.max(reach, 20)) return null
  const { animal } = now
  const first = !photos(s, animal.id)
  const nth = photos(s, animal.id) + 1, last = nth === TALE_PHOTOS, text = caption(animal, nth)
  const gems = first ? PHOTO_GEMS : last ? TALE_GEMS : AGAIN_GEMS
  s.content.counters['animal-jour'] = s.totalDays
  s.content.counters['animal-dernier'] = ANIMALS.indexOf(animal)
  s.content.counters['animal:' + animal.id] = nth
  s.gems += gems
  if (first) addJournal(s, `Photographié : ${animal.name.toLowerCase()}`, animal.photo, 'animaux/' + animal.id)
  if (last) addJournal(s, `Son histoire en quatre photos : ${animal.name.toLowerCase()}`, text, 'animaux/' + animal.id)
  return { animal, first, last, text, gems }
}
