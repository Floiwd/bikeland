// La tournée du patron : un tampon par activité réussie sans faute. La carte pleine raconte ce que l'équipe prépare en cachette.
import type { GameState } from '../state'
import { DAWN } from './dawnRides'
import { DESCENT_IMG, gamesToday, type Game } from './games'
import { addJournal } from './state'

export const TOUR_MIN = 4 // activités ouvertes avant de recevoir une carte
export const TOUR_GEMS = 5
export const TOUR_LAST_GEMS = 20
export interface TourChapter { title: string; img: string; text: string }
/** Un chapitre par carte pleine, dans l'ordre. */
export const TOUR: TourChapter[] = [
  { title: 'Une bâche au fond de la réserve', img: 'histoires/inventaire', text: 'Tu cherchais un seau. Derrière les cartons, il y a une bâche, et sous la bâche, une forme. L’équipe est arrivée en courant. « C’est une table », ont dit deux personnes. « Une chaise », a dit la troisième.' },
  { title: 'Le carnet oublié', img: 'histoires/carnet', text: 'Un carnet traîne près de la machine à café. Des mesures, des flèches, et une note soulignée : « Longueur des bras de la direction ? » Quelqu’un l’a repris sans un mot, en marchant à reculons.' },
  { title: 'Un mètre ruban', img: 'histoires/mecanos', text: 'L’atelier t’a demandé de tendre les bras, « pour un sondage ». Puis de t’asseoir sur un tabouret, « pour le même sondage ». Tu as eu droit à un merci très professionnel et à un biscuit.' },
  { title: 'La boîte à sous', img: 'snack', text: 'Au snack, un bocal porte l’étiquette « Cornichons ». Il est plein de pièces. Il a fait « gling » quand tu es passé, et tout le monde s’est mis à tousser en même temps.' },
  { title: 'Une couleur qui sèche', img: 'atelier', text: 'Trois personnes ont le même vert sur les doigts. La première a repeint un volet. La deuxième, un volet aussi. Il n’y a pas de volets au parc.' },
  { title: 'La nuit, une lampe', img: 'histoires/passeport', text: 'De la lumière dans l’atelier, à onze heures du soir. Tu as frappé. La lumière s’est éteinte. Une voix a dit : « Il n’y a personne. » Tu as souhaité bonne nuit à personne, qui a répondu.' },
  { title: 'Répétition générale', img: 'photo', text: 'Toute l’équipe s’entraînait à crier « Surprise ! » derrière le studio. Tu as attendu qu’ils aient fini pour arriver, en sifflant très fort. Ils ont été formidables. Personne ne t’a vu.' },
  { title: 'Sous la bâche', img: 'histoires/mecanos', text: 'C’était un vélo. Un vieux cadre sauvé de la benne, redressé, repeint, monté pièce par pièce par tous ceux que tu as aidés cette saison. Ton nom est sur le tube, de travers. Ils ont crié « Surprise ! » beaucoup trop tôt. Tu as pleuré un peu trop tard. Demain, tu roules dessus.' },
]
/** Après l'histoire, chaque carte pleine a encore son mot. */
export const TOUR_AFTER = [
  'Carte pleine. L’équipe a ajouté un autocollant sur ton vélo. Il ne reste plus beaucoup de cadre visible.',
  'Carte pleine. On t’a offert une sonnette. Elle fait le bruit d’un canard, et personne ne s’excuse.',
  'Carte pleine. Quelqu’un a graissé ta chaîne pendant que tu servais. Tu ne sauras jamais qui, mais il a chanté.',
  'Carte pleine. Ton vélo a reçu sa propre place de parking, avec un panneau et une petite plante.',
  'Carte pleine. L’équipe t’a applaudi à la pause. Puis elle a repris un café, pour s’en remettre.',
]
const K = 'tournee:'
const num = (s: GameState, k: string) => { const v = s.content.counters[K + k]; return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0 }
export const toursDone = (s: GameState) => num(s, 'cartes')
const TALE = [...TOUR, ...DAWN]
export const tourRead = (s: GameState) => TALE.slice(0, toursDone(s))
/** Le nombre de chapitres annoncé : les sorties de l'aube restent une surprise jusqu'à ce que la bâche soit levée. */
export const tourTotal = (s: GameState) => toursDone(s) < TOUR.length ? TOUR.length : TALE.length
export interface TourCard { slots: { id: Game['id']; name: string; img: string; on: boolean }[]; left: number }
/** La carte en cours : une case par activité ouverte au parc aujourd'hui. */
export function tourCard(s: GameState): TourCard | null {
  const list = gamesToday(s)
  if (list.length < TOUR_MIN) return null
  const slots = list.map((g) => ({ id: g.id, name: g.name, img: g.id === 'descente' ? DESCENT_IMG : g.img, on: num(s, g.id) > 0 }))
  return { slots, left: slots.filter((x) => !x.on).length }
}
/** À la fin d'une activité : le tampon si tout était juste, et la surprise quand la carte est pleine. */
export function stampTour(s: GameState, id: Game['id'], perfect: boolean): 'tampon' | 'pleine' | null {
  const card = tourCard(s), slot = card?.slots.find((x) => x.id === id)
  if (!card || !slot || slot.on || !perfect) return null
  s.content.counters[K + id] = 1
  if (card.left > 1) return 'tampon'
  for (const x of card.slots) s.content.counters[K + x.id] = 0
  const n = toursDone(s), chapter = TALE[n], dawn = n >= TOUR.length, gems = n === TOUR.length - 1 || n === TALE.length - 1 ? TOUR_LAST_GEMS : TOUR_GEMS
  s.content.counters[K + 'cartes'] = n + 1
  s.gems += gems
  if (chapter) addJournal(s, chapter.title, chapter.text, chapter.img)
  s.news.push({ title: chapter ? 'Carte de tournée pleine !' : 'Encore une carte pleine !', text: `${chapter ? `${dawn ? 'Le vélo t’attend, avant l’ouverture.' : 'L’équipe prépare quelque chose.'} Lis « ${chapter.title} » dans Gestion, onglet Vie.` : TOUR_AFTER[(n - TALE.length) % TOUR_AFTER.length]} +${gems} gemmes.`, img: 'histoires/passeport' })
  return 'pleine'
}
