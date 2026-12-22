// « La table bancale », à l'aire de pique-nique : tout le monde a posé quelque chose, il faut le même poids des deux côtés.
// Lu par l'album : ne rien importer de la simulation. Une nouvelle inscription va à la fin de CARVED.
import type { GameState } from '../state'
import { addJournal } from './state'

export const TILT_REST = 3 // jours entre deux tables
export const TILT_GEMS = 2
export const DISHES: { img: string; name: string }[] = [
  { img: 'objets/sandwich', name: 'sandwich' }, { img: 'objets/gateau', name: 'gâteau' }, { img: 'souvenirs/tomme', name: 'fromage' }, { img: 'souvenirs/chocolat', name: 'chocolat' },
  { img: 'souvenirs/panier', name: 'panier' }, { img: 'objets/coco', name: 'noix de coco' }, { img: 'souvenirs/lanterne', name: 'lanterne' }, { img: 'objets/accordeon', name: 'accordéon' },
  { img: 'objets/nain', name: 'nain de jardin' }, { img: 'souvenirs/casque', name: 'casque' },
]
export interface Carving { words: string; img: string; tale: string }
/** Ce qui est gravé sous le plateau : on ne le voit qu'une fois la table à plat, en ramassant sa serviette. */
export const CARVED: Carving[] = [
  { words: '« Ana, Luc, Zoé, Tom »', img: 'souvenirs/marteau', tale: 'La famille de la table trois. Le « Tom » est gravé plus haut, plus petit, et avec beaucoup plus de soin.' },
  { words: '« Ici, j’ai dit oui »', img: 'souvenirs/alliance', tale: 'Et juste en dessous, d’une autre main : « Ici, j’ai avalé de travers. »' },
  { words: '« Table à ne pas caler »', img: 'souvenirs/pelle', tale: 'Signé Suzette. Elle dit que les gens qui se penchent finissent par se parler.' },
  { words: '« 14 – 13 »', img: 'souvenirs/compteur', tale: 'Le score d’une partie de cartes. Le perdant a ajouté « tricheur ». Le gagnant a ajouté « oui ».' },
  { words: '« Je reviens dans dix ans »', img: 'objets/montre', tale: 'Une date est notée à côté. Suzette l’a mise dans son agenda. Elle prévoit une salade.' },
  { words: '« Pardon pour la mayonnaise »', img: 'objets/chemise', tale: 'On ignore tout de l’affaire. La tache, elle, est toujours là, au bout du banc.' },
  { words: '« Mamie a gagné la descente »', img: 'souvenirs/couronne', tale: 'Trois petites croix en guise de témoins. Aucune n’a plus de sept ans.' },
  { words: '« Reste un peu »', img: 'souvenirs/banc', tale: 'Personne ne sait qui parle à qui. Tous ceux qui l’ont lu sont restés un peu.' },
  { words: '« J. a mangé le dernier »', img: 'objets/gateau', tale: 'Il y a neuf prénoms en J dans le livre d’or. Ils se regardent de travers depuis.' },
  { words: '« Premier jour sans lui »', img: 'souvenirs/lettre', tale: 'Et dessous, un an plus tard : « Il aurait aimé la vue. J’ai repris du fromage pour deux. »' },
  { words: '« Bon appétit »', img: 'objets/sandwich', tale: 'Gravé à l’envers, pour être lu par quelqu’un qui serait couché dessous. Il y a donc un habitué.' },
  { words: '« Suzette, à demain »', img: 'souvenirs/panier', tale: 'Vingt-trois écritures différentes. Elle fait semblant de ne pas avoir vu. Elle ponce autour.' },
]
const K = 'bancale-'
const num = (s: GameState, k: string) => { const v = s.content.counters[K + k]; return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0 }
export const tablesSet = (s: GameState) => num(s, 'nb')
export const picnicHere = (s: GameState) => Object.values(s.lots).some((l) => l.building === 'piquenique' && l.buildLeft <= 0)
export const tiltWait = (s: GameState) => { const d = s.content.counters[K + 'jour']; return Number.isFinite(d) ? Math.max(0, Math.min(TILT_REST, d + TILT_REST - s.totalDays)) : 0 }

export interface Load { dish: number; kilos: number }
export const weigh = (load: Load[], right: number[]) => load.reduce((n, x, i) => n + (right.includes(i) ? x.kilos : -x.kilos), 0)
/** Les façons d'équilibrer ; le premier objet reste à gauche, pour ne pas compter deux fois le même partage. */
export function balances(load: Load[]): number[][] {
  const out: number[][] = []
  for (let mask = 0; mask < 1 << load.length; mask += 2) {
    const right = load.flatMap((_, i) => (mask & (1 << i) ? [i] : []))
    if (weigh(load, right) === 0) out.push(right)
  }
  return out
}
let last: { n: number; load: Load[] } | null = null
/** La table du jour : six objets, puis sept, puis huit, et un seul partage qui tienne. */
export function loadNow(s: GameState): Load[] {
  const n = tablesSet(s), size = n < 4 ? 6 : n < 8 ? 7 : 8
  if (last?.n === n) return last.load
  let seed = n * 7919 + 29
  const roll = (max: number) => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return (seed >>> 8) % max }
  let load: Load[] = []
  for (let turn = 0; turn < 3000; turn++) {
    const dishes = DISHES.map((_, i) => i), kilos = Array.from({ length: size < 8 ? 12 : 19 }, (_, i) => i + 1)
    load = Array.from({ length: size }, () => ({ dish: dishes.splice(roll(dishes.length), 1)[0], kilos: kilos.splice(roll(kilos.length), 1)[0] }))
    if (balances(load).length === 1) break
  }
  last = { n, load }
  return load
}
export interface Level { gems: number; carved: Carving | null }
export function setTable(s: GameState, right: number[]): Level | null {
  if (!picnicHere(s) || tiltWait(s) > 0 || new Set(right).size !== right.length || weigh(loadNow(s), right) !== 0) return null
  const n = tablesSet(s), carved = CARVED[n] ?? null
  s.content.counters[K + 'nb'] = n + 1
  s.content.counters[K + 'jour'] = s.totalDays
  s.gems += TILT_GEMS
  if (carved) addJournal(s, `Gravé sous la table : ${carved.words}`, carved.tale, 'piquenique')
  return { gems: TILT_GEMS, carved }
}
