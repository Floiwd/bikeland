// « Le coup de feu » : une fois par jour au snack, trois clients passent commande. On écoute, on retient, on sert.
import { WORLD_ID } from '../data'
import { isBuilt } from '../sim'
import type { GameState } from '../state'
import { worth } from './crafts'
import { EATERS, hangNapkin, type Eater } from './eaters'
import { ordersServed } from './ordersServed'
import { keepNote } from './played'
import { count } from './state'
export { ordersServed }

/** Trois variantes proches par assortiment : c'est là que la mémoire travaille. `local` : la spécialité de chaque montagne. */
type Trio = [string, string, string]
export const COUNTER: { ask: string; sets: Trio[]; local?: Record<string, Trio> }[] = [
  {
    ask: 'Le plat',
    sets: [
      ['un burger simple', 'un burger sans oignons', 'un burger double fromage'],
      ['une omelette', 'une salade', 'une salade sans tomates'],
      ['un croque-monsieur', 'un croque-madame', 'un croque-monsieur bien grillé'],
      ['des pâtes au beurre', 'des pâtes à la tomate', 'des pâtes à la tomate sans fromage'],
      ['un sandwich au poulet', 'un sandwich au thon', 'un sandwich au poulet sans salade'],
    ],
    local: {
      alpes: ['une tartiflette', 'une tartiflette sans lardons', 'une tartiflette avec du rab de fromage'],
      canyon: ['un chili doux', 'un chili piquant', 'un chili sans haricots'],
      ile: ['un poisson grillé', 'un poisson grillé au citron', 'un poisson grillé sans la tête'],
    },
  },
  { ask: 'À côté', sets: [['des petites frites', 'des grandes frites', 'des frites sans sel'], ['du riz', 'des haricots verts', 'des haricots verts sans ail'], ['du pain', 'du pain grillé', 'du pain sans croûte']] },
  {
    ask: 'La boisson',
    sets: [['une limonade', 'une limonade sans glaçons', 'un sirop de menthe'], ['un café', 'un café avec deux sucres', 'un café au lait'], ['une eau plate', 'une eau qui pique', 'une eau avec une rondelle de citron']],
    local: {
      alpes: ['un chocolat chaud', 'un chocolat chaud avec chantilly', 'un chocolat froid'],
      canyon: ['un thé glacé', 'un thé glacé à la pêche', 'un thé glacé sans sucre'],
      ile: ['un jus de mangue', 'un jus de coco', 'un jus de mangue avec un petit parasol'],
    },
  },
  { ask: 'La sauce', sets: [['de la moutarde', 'du ketchup', 'du ketchup avec de la moutarde'], ['de la mayonnaise', 'une sauce à l’ail', 'une sauce à l’ail, mais sans ail'], ['une sauce piquante', 'une sauce très piquante', 'une sauce au poivre']] },
  { ask: 'Le dessert', sets: [['une gaufre au sucre', 'une gaufre au chocolat', 'une compote'], ['une crêpe au citron', 'une crêpe au miel', 'une crêpe nature'], ['une glace à la vanille', 'une glace à la fraise', 'une glace à deux boules']] },
  { ask: 'Le petit plus', sets: [['deux serviettes', 'une paille', 'une gamelle d’eau pour le chien'], ['un couteau', 'une petite cuillère', 'une fourchette de rechange'], ['un sac pour emporter', 'une boîte pour emporter', 'une bougie d’anniversaire']] },
]
/** Ceux qui se ravisent : la commande dit d'abord autre chose, puis se corrige. */
export const CHANGES = ['Ah non, attendez ! Plutôt', 'Pardon, je change d’avis :', 'Et puis non, finalement', 'Ma mère me regarde. Bon, alors']
export const ORDERS_A_DAY = 3
export const ORDER_SIZES = [3, 4, 5]
export const ORDER_GEMS = [0, 0, 1, 3]
export const SERVICE: string[][] = [
  ['Tu as servi trois surprises. Certains appellent cela de la grande cuisine.', 'On a tout remangé en cuisine. Merci pour nous.'],
  ['Un client sur trois. Le carnet existe, tu sais. Il est là, avec un crayon.', 'Un sur trois. Les deux autres ont découvert de nouveaux goûts.'],
  ['Deux sur trois, et aucune frite au sol. Tu peux garder le torchon.', 'Deux sur trois ! Le troisième reviendra, ne serait-ce que pour manger.'],
  ['Trois sur trois, sans rien écrire. Je t’ai fait un badge. Il sent la frite.', 'Sans faute. Demain, tu apprends à retourner les steaks sans regarder.', 'Trois sur trois. Même moi, je note. Ne le dis à personne.'],
]
const DAY = 'coup-de-feu-jour'
const today = (s: GameState) => Math.abs(Math.floor(s.totalDays))
export const ordersOpen = (s: GameState) => isBuilt(s, 'snack')
export const ordersDone = (s: GameState) => s.content.counters[DAY] === s.totalDays
const dice = (n: number, size: number) => { const x = Math.sin(n * 78.233) * 43758.5453; return Math.min(size - 1, Math.floor((x - Math.floor(x)) * size)) }

export interface Order { eater: Eater; lines: { ask: string; items: string[]; right: number }[]; text: string }
/** Les trois commandes du jour, toujours les mêmes pour un même jour : trois, quatre, puis cinq choses à retenir. Trois jours sur quatre, l'un des clients se ravise. */
export function orders(s: GameState, hard = false): Order[] {
  const day = today(s)
  return ORDER_SIZES.map((normal, i) => {
    const size = normal + (hard ? 1 : 0)
    const eater = EATERS[(day * ORDERS_A_DAY + i) % EATERS.length], rest = [1, 2, 3, 4, 5], from = dice(day * 11 + i * 5, rest.length)
    const picked = [0, ...Array.from({ length: size - 1 }, (_, k) => rest[(from + k) % rest.length]).sort((a, b) => a - b)]
    const lines = picked.map((c, k) => {
      const { ask, sets, local } = COUNTER[c], all = local?.[WORLD_ID] ? [...sets, local[WORLD_ID]] : sets
      return { ask, items: all[(day + i * 2 + c) % all.length], right: dice(day * 101 + i * 37 + k * 7 + 2, 3) }
    })
    const said = lines.map((l) => l.items[l.right])
    let more = ''
    if (hard ? day % 3 !== i : day % 4 === i + 1) { // un client trois jours sur quatre ; deux par jour en version corsée
      const k = dice(day * 17 + i * 13 + 3, size), l = lines[k]
      said[k] = l.items[(l.right + 1 + dice(day * 23 + i * 19 + 5, 2)) % 3]
      more = ` ${CHANGES[(Math.floor(day / 4) + (hard ? i : 0)) % CHANGES.length]} ${l.items[l.right]}.`
    }
    return { eater, lines, text: `Je voudrais ${said.slice(0, -1).join(', ')} et ${said[size - 1]}.${more}` }
  })
}
export const orderRight = (o: Order, picks: number[]) => o.lines.every((l, k) => picks[k] === l.right)
export function finishOrders(s: GameState, run: Order[], picks: number[][], hard = false): { good: number; gems: number; text: string; napkins: number } | null {
  if (!ordersOpen(s) || ordersDone(s) || run.length !== ORDERS_A_DAY || run.some((o, i) => picks[i]?.length !== o.lines.length)) return null
  const good = run.filter((o, i) => orderRight(o, picks[i])).length, gems = ORDER_GEMS[good]
  const napkins = run.filter((o, i) => orderRight(o, picks[i]) && hangNapkin(s, o.eater)).length
  s.content.counters[DAY] = s.totalDays
  s.content.counters.commandes = ordersServed(s) + worth(good, hard)
  keepNote(s, 'snack', good)
  if (good === ORDERS_A_DAY) count(s, 'coup-de-feu-parfait')
  s.gems += gems
  return { good, gems, napkins, text: SERVICE[good][today(s) % SERVICE[good].length] }
}
