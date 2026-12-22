// « Sous la boue » : une fois par jour au lavage, trois paquets de boue, un seau d'eau chacun. On frotte, on reconnaît.
import { WORLD_ID } from '../data'
import { isBuilt } from '../sim'
import type { GameState } from '../state'
import { ALL_ITEMS, type LostItem } from './lostfound'
import { worth } from './crafts'
import { mudWashed } from './mudWashed'
import { keepNote } from './played'
import { count } from './state'
export { mudWashed }

/** Pour chaque objet : deux objets qui lui ressemblent quand on n'en voit qu'un bout, et le mot de Colette une fois rincé. */
export const MUD: Record<string, { like: [string, string]; said: string }> = {
  chaussette: { like: ['ourson', 'nain'], said: 'Bleue, et propre pour la première fois de l’année. L’autre va être jalouse.' },
  dentier: { like: ['chausson', 'gateau'], said: 'Je l’ai brossé deux minutes. C’est la durée recommandée.' },
  cle: { like: ['montre', 'etoile'], said: 'L’étiquette est redevenue lisible. Il est écrit « ne pas perdre ».' },
  lunettes: { like: ['montre', 'cle'], said: 'Un seul verre à essuyer. Le travail bien fait, à moitié.' },
  nain: { like: ['escarpin', 'ourson'], said: 'Je lui ai savonné la barbe. Il n’a pas bronché, mais j’ai bien vu.' },
  ourson: { like: ['moumoute', 'coco'], said: 'Séchage à plat, sinon il boude d’une oreille.' },
  sandwich: { like: ['rape', 'gateau'], said: 'Propre, mais plus très croustillant. Je déconseille.' },
  moumoute: { like: ['ourson', 'coco'], said: 'Shampoing, soin, séchage. Elle a plus de volume que moi.' },
  talkie: { like: ['noeud', 'masque'], said: 'Il a fait « blop », puis « allô ». On a eu peur tous les deux.' },
  flute: { like: ['rouleau', 'ukulele'], said: 'J’ai soufflé dedans pour la vider. J’ai joué deux notes. Fausses.' },
  cactus: { like: ['chemise', 'canard'], said: 'J’ai frotté avec une fourchette. Une très longue fourchette.' },
  noeud: { like: ['talkie', 'masque'], said: 'Lavé, repassé, renoué. Il ne manque que l’occasion.' },
  masque: { like: ['talkie', 'chaussette'], said: 'Laver un masque de plongée, c’est lui faire visiter son bureau.' },
  canard: { like: ['palme', 'rape'], said: 'Te voilà, toi ! Il est de l’équipe. Il teste la profondeur des flaques.' },
  carte: { like: ['sandwich', 'flute'], said: 'L’encre a tenu. La croix rouge, elle, a bougé un peu.' },
  chausson: { like: ['dentier', 'moufle'], said: 'Trois rinçages pour retrouver le rose. Il valait la peine.' },
  montre: { like: ['lunettes', 'etoile'], said: 'Étanche, finalement. Elle a même pris deux minutes d’avance.' },
  rouleau: { like: ['flute', 'ukulele'], said: 'Je l’ai essayé sur ma pâte à tarte. La boue, c’était mieux avant le rinçage.' },
  gateau: { like: ['dentier', 'sandwich'], said: 'La bougie est restée allumée sous la boue. Je ne cherche plus à comprendre.' },
  escarpin: { like: ['accordeon', 'nain'], said: 'On voit son reflet dedans. J’ai le mien, et il a de l’allure.' },
  rape: { like: ['canard', 'gateau'], said: 'Les trous de la râpe, un par un, au cure-dent. Ne me parle plus.' },
  accordeon: { like: ['escarpin', 'harmonica'], said: 'Il a rejeté un demi-litre d’eau, en musique.' },
  moufle: { like: ['chausson', 'escarpin'], said: 'Lavage à froid. Sinon, elle va au nain.' },
  coucou: { like: ['rouleau', 'ukulele'], said: 'Le coucou est sorti, m’a regardée, et a fermé sa porte.' },
  botte: { like: ['harmonica', 'lasso'], said: 'J’ai vidé la botte. Il y avait un caillou, du sable et une histoire.' },
  harmonica: { like: ['botte', 'accordeon'], said: 'Quand le vent passe dedans, il joue tout seul. Mieux que mon cousin.' },
  etoile: { like: ['montre', 'cle'], said: 'Elle brille. J’ai arrêté une éponge, pour essayer.' },
  lasso: { like: ['botte', 'coucou'], said: 'Seize mètres de corde à rincer. J’ai fini attachée.' },
  ukulele: { like: ['rouleau', 'coucou'], said: 'Il est accordé en « flaque ». Ça lui passera au soleil.' },
  palme: { like: ['canard', 'rape'], said: 'Elle était déjà faite pour l’eau. On s’est comprises tout de suite.' },
  coco: { like: ['ourson', 'moumoute'], said: 'Je l’ai rincée, puis j’ai fini la paille. Il ne faut rien gâcher.' },
  chemise: { like: ['cactus', 'chaussette'], said: 'Les fleurs ont repris des couleurs. J’ai failli les arroser encore.' },
}
/** Ce que Colette dit quand on s'est trompé. */
export const MUD_WRONG = ['Avec la boue, tout le monde se ressemble. C’est même son grand talent.', 'Raté, mais très bien frotté. Ça compte, chez nous.', 'Je l’ai cru aussi, une seconde. Puis j’ai mis mes lunettes.']
export const LUMPS_A_DAY = 3
export const MUD_GEMS = [0, 0, 1, 3]
/** L'eau du seau : la longueur que l'éponge peut frotter, en largeurs de paquet, et la largeur de l'éponge. */
export const WATER = 1.1
export const WATER_HARD = 0.62
export const SPONGE = 0.17

const today = (s: GameState) => Math.abs(Math.floor(s.totalDays))
const DAY = 'boue-jour'
const dice = (n: number, size: number) => { const x = Math.sin(n * 78.233) * 43758.5453; return Math.min(size - 1, Math.floor((x - Math.floor(x)) * size)) }
const item = (id: string) => ALL_ITEMS.find((x) => x.id === id)!
export const mudOpen = (s: GameState) => isBuilt(s, 'lavage')
export const mudDone = (s: GameState) => s.content.counters[DAY] === s.totalDays
export interface Lump { item: LostItem; options: LostItem[]; right: number }
/** Trois objets par jour, chacun parmi ses deux sosies ; toute la réserve passe avant qu'un objet revienne. */
export function lumps(s: GameState): Lump[] {
  const list = ALL_ITEMS.filter((x) => !x.world || x.world === WORLD_ID)
  return Array.from({ length: LUMPS_A_DAY }, (_, k) => {
    const n = today(s) * LUMPS_A_DAY + k, it = list[(n * 7) % list.length], right = dice(n * 3 + 1, 3)
    const options = MUD[it.id].like.map(item)
    options.splice(right, 0, it)
    return { item: it, options, right }
  })
}
export const WASHED: string[][] = [
  ['Rien reconnu, mais trois objets propres. Pour moi, c’est une bonne journée.', 'Zéro. L’éponge, elle, a tout compris. Demande-lui, la prochaine fois.'],
  ['Un sur trois. Frotte moins vite et regarde plus longtemps.', 'Un seul. La boue mène deux à un, mais je connais son point faible.'],
  ['Deux sur trois, et tu n’as pas mouillé tes chaussures. Presque pas.', 'Deux sur trois. Tu commences à lire dans la boue, comme moi dans le café.'],
  ['Trois sur trois ! Turbo l’escargot a applaudi. Lentement, mais il a applaudi.', 'Tout reconnu. Je te prête mon éponge personnelle. C’est un honneur.', 'Trois sur trois, et de l’eau au fond du seau. Ce métier t’attendait.'],
]
export function finishMud(s: GameState, run: Lump[], picks: number[], hard = false): { good: number; gems: number; text: string } | null {
  if (!mudOpen(s) || mudDone(s) || run.length !== LUMPS_A_DAY || picks.length !== run.length) return null
  const good = run.filter((l, i) => picks[i] === l.right).length, gems = MUD_GEMS[good]
  s.content.counters[DAY] = s.totalDays
  s.content.counters['objets-laves'] = mudWashed(s) + worth(good, hard)
  keepNote(s, 'lavage', good)
  if (good === LUMPS_A_DAY) count(s, 'boue-parfaite')
  s.gems += gems
  return { good, gems, text: WASHED[good][today(s) % WASHED[good].length] }
}
