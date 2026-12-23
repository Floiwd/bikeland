// « Le grand rangement » : tous les trois jours, au parc enfants, le coffre à jouets se renverse. On retrouve huit objets avant le goûter,
// les quatre premiers par leur nom, les quatre suivants par une devinette de Marius.
import { isBuilt } from '../sim'
import type { GameState } from '../state'
import { ALL_ITEMS } from './lostfound'
import { HEAD_START } from './returning'
import { tellToys } from './toys'

export const COLS = 5, ROWS = 6 // les objets étalés sur l'herbe
export const ASKED = 8
export const NAMED = 4 // demandés par leur nom ; les autres par une devinette
export const TIDY_TIME = 60 // secondes avant le goûter
export const SLIP = 3 // secondes perdues par erreur
export const TIDY_REST = 3 // jours entre deux séances

/** Ce que Marius dit au lieu du nom. Tout objet trouvé doit avoir sa devinette. */
export const TOY_CLUES: Record<string, string> = {
  chaussette: 'Il y en avait deux. Il y en a toujours eu deux.', dentier: 'Il mord, mais il n’a pas de chien.', cle: 'Elle ouvre une porte. Laquelle, mystère.',
  lunettes: 'On y voit très bien, d’un côté.', nain: 'Il a une barbe et il ne bouge pas quand on joue à chat.', ourson: 'Le seul qui n’enlève jamais son casque.',
  sandwich: 'Quelqu’un a croqué dedans. Pas moi. Pas cette fois.', moumoute: 'Ça ressemble à un animal, et pourtant ça se coiffe.', talkie: 'On parle dedans, et ça répond « crrr ».',
  flute: 'Six trous devant, et les parents se bouchent les oreilles.', cactus: 'Celui-là, on le range avec des gants.', noeud: 'Il vole au cou des gens très chics.',
  masque: 'Pour regarder les poissons dans les yeux.', canard: 'Il est jaune et il habite dans le bain.', carte: 'Roulée, ficelée, avec une croix rouge.',
  chausson: 'Tout doux, tout rose, pour un seul pied.', montre: 'Elle donne l’heure, au bout d’une chaîne.', rouleau: 'Il aplatit la pâte. Et les bosses, une fois.',
  gateau: 'Vite, il faut souffler dessus !', escarpin: 'Très haut derrière, très rouge partout.', rape: 'Il y a du fromage à côté. Il ne va pas rester entier.',
  accordeon: 'Il respire, et ça fait danser les mamies.', moufle: 'Pour une main qui a froid, avec une ficelle.', coucou: 'À chaque heure, quelqu’un sort de la maison.',
  botte: 'Elle a un éperon et elle attend son cow-boy.', harmonica: 'On joue du blues en soufflant dans son étui, presque.', etoile: 'Quand je la porte, c’est moi le shérif.',
  lasso: 'Pour attraper une vache, ou un petit frère.', ukulele: 'Une guitare qui n’a pas fini sa soupe.', palme: 'Pour marcher comme un canard et nager comme un poisson.',
  coco: 'On la boit avec un parasol.', chemise: 'Elle est en vacances, même pliée.',
}

const dice = (n: number) => { const x = Math.sin((n + HEAD_START * 500) * 57.31 + 2.9) * 31415.9265; return x - Math.floor(x) }
/** Mélange qui ne dépend que de `seed`. */
const shuffle = <T,>(list: readonly T[], seed: number) => list.map((x, i) => ({ x, k: dice(seed + i * 1.37) })).sort((a, b) => a.k - b.k).map((o) => o.x)
export interface Toy { id: string; name: string; x: number; y: number; turn: number; z: number } // x, y : le milieu, de 0 à 1 ; turn : degrés
export interface Mess { toys: Toy[]; asked: { id: string; say: string }[] }
/** Ce qui traîne dans l'herbe ce jour-là, et ce que Marius demande, dans l'ordre. */
export function mess(day: number): Mess {
  const items = shuffle(ALL_ITEMS, day * 7 + 1).slice(0, COLS * ROWS), seat = shuffle(items.map((_, i) => i), day * 7 + 3)
  const toys = items.map((it, i) => {
    const at = seat[i], r = (k: number) => dice(day * 13 + i * 5 + k) - 0.5
    return { id: it.id, name: it.name, x: (at % COLS + 0.5 + r(1) * 0.34) / COLS, y: (Math.floor(at / COLS) + 0.5 + r(2) * 0.34) / ROWS, turn: Math.round(r(3) * 110), z: Math.round(dice(day + i * 3) * 30) }
  })
  return { toys, asked: shuffle(items, day * 7 + 5).slice(0, ASKED).map((it, i) => ({ id: it.id, say: i < NAMED ? it.name : TOY_CLUES[it.id] })) }
}
export const tidyGems = (found: number) => (found >= ASKED ? 4 : found >= 6 ? 2 : found >= 4 ? 1 : 0)

const num = (s: GameState, k: string) => { const v = s.content.counters['rangement-' + k]; return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0 }
const today = (s: GameState) => Math.abs(Math.floor(s.totalDays))
export const tidyOpen = (s: GameState) => isBuilt(s, 'parcenfants')
/** Jours avant le prochain coffre renversé, 0 si c'est aujourd'hui. */
export const tidyWait = (s: GameState) => { const last = num(s, 'jour'); return last ? Math.max(0, Math.min(TIDY_REST, last - 1 + TIDY_REST - today(s))) : 0 }
export const tidyCount = (s: GameState) => num(s, 'objets')
/** Le plus de secondes gardées en rangeant tout ; 0 si ce n'est jamais arrivé. */
export const tidyBest = (s: GameState) => Math.min(TIDY_TIME, num(s, 'record'))

/** Ce que Marius dit à la fin : presque rien, la moitié, presque tout, tout. */
export const TIDIED: string[][] = [
  ['On a tout poussé sous le toboggan. Personne ne regarde sous le toboggan.', 'Le coffre est resté vide. Un petit s’est couché dedans, il dit que c’est mieux.', 'Le goûter a gagné. Il gagne souvent.'],
  ['La moitié est rangée. L’autre moitié a été déclarée « décor ».', 'Pas mal ! Il reste un chemin pour marcher, avec de grands pas.', 'On a fermé le coffre en s’asseyant dessus. À onze.'],
  ['Presque tout ! Les enfants ont demandé si tu pouvais venir dans leur chambre.', 'Il ne manque presque rien. Le presque m’a fait mal au pied.', 'On voit l’herbe. Je l’avais oubliée, elle est jolie.'],
  ['Tout est rangé. Ils ont renversé le coffre pour vérifier.', 'Tout, avant le goûter ! Ils t’ont élu ministre. Le président, c’est moi.', 'Tout rangé ! Il y a eu un grand silence. J’ai eu un peu peur.'],
]
export interface TidyEnd { found: number; gems: number; record: boolean; text: string; tales: number } // tales : les nouvelles explications des enfants
/** `left` : secondes restantes si tout est rangé. */
export function finishTidy(s: GameState, found: number, left: number): TidyEnd | null {
  if (!tidyOpen(s) || tidyWait(s)) return null
  const n = Math.max(0, Math.min(ASKED, Math.floor(found))), all = n === ASKED, spare = all ? Math.max(1, Math.min(TIDY_TIME, Math.floor(left))) : 0
  const gems = tidyGems(n), record = spare > tidyBest(s), c = s.content.counters, lines = TIDIED[all ? 3 : n >= 6 ? 2 : n >= 4 ? 1 : 0]
  c['rangement-jour'] = today(s) + 1
  c['rangement-objets'] = tidyCount(s) + n
  if (record) c['rangement-record'] = spare
  s.gems += gems
  const tales = tellToys(s, mess(today(s)).asked.slice(0, n).map((a) => a.id))
  return { found: n, gems, record, tales, text: lines[Math.floor(today(s) / TIDY_REST) % lines.length] }
}
