// « Le coup de feu » : une fois par jour au snack, trois clients passent commande. On écoute, on retient, on sert.
import { isBuilt } from '../sim'
import type { GameState } from '../state'
import { ordersServed } from './ordersServed'
import { keepNote } from './played'
import { count } from './state'
export { ordersServed }

/** Trois variantes proches par rayon : c'est là que la mémoire travaille. */
export const COUNTER: { ask: string; items: [string, string, string] }[] = [
  { ask: 'Le plat', items: ['un burger simple', 'un burger sans oignons', 'un burger double fromage'] },
  { ask: 'Les frites', items: ['des petites frites', 'des grandes frites', 'des frites sans sel'] },
  { ask: 'La boisson', items: ['une limonade', 'une limonade sans glaçons', 'un sirop de menthe'] },
  { ask: 'La sauce', items: ['de la moutarde', 'du ketchup', 'du ketchup avec de la moutarde'] },
  { ask: 'Le dessert', items: ['une gaufre au sucre', 'une gaufre au chocolat', 'une compote'] },
  { ask: 'Le plat', items: ['une omelette', 'une salade', 'une salade sans tomates'] },
  { ask: 'Le petit plus', items: ['deux serviettes', 'une paille', 'une gamelle d’eau pour le chien'] },
]
/** Qui commande, comment, et ce qui se passe ensuite. */
export interface Eater { who: string; hello: string; happy: string; sorry: string }
export const EATERS: Eater[] = [
  { who: 'Un rider pressé', hello: 'Vite, ma descente refroidit !', happy: 'Il mange en roulant. On ne l’encourage pas, on l’admire.', sorry: 'Il mange quand même. Il dira partout que c’était une surprise.' },
  { who: 'Une petite fille', hello: 'C’est moi qui commande, papa paie.', happy: 'Elle laisse un pourboire : un caillou, son plus beau.', sorry: 'Elle regarde l’assiette, puis toi. Le silence est très long.' },
  { who: 'Un monsieur précis', hello: 'Je vais parler lentement, notez bien.', happy: 'Il vérifie tout et hoche la tête une fois. C’est son maximum.', sorry: 'Il sort un petit carnet. Il y écrit ton nom.' },
  { who: 'Une cavalière du dimanche', hello: 'Mon cheval est un vélo, mais il a faim aussi.', happy: 'Elle caresse son guidon et lui garde une frite.', sorry: 'Elle échange avec la table voisine. Tout le monde y gagne, sauf toi.' },
  { who: 'Un ado affamé', hello: 'J’ai mangé il y a une heure. C’est loin.', happy: 'Fini avant que tu aies rendu la monnaie.', sorry: 'Il n’a rien remarqué. Il a mangé aussi le papier.' },
  { who: 'Une grand-mère', hello: 'Rien de compliqué, mon petit. Alors…', happy: 'Elle te pince la joue. Tu es désormais de la famille.', sorry: 'Elle dit que c’est parfait. Elle ment très bien.' },
  { who: 'Un couple indécis', hello: 'On prend pareil. Non. Si. Bon.', happy: 'Ils partagent tout et regrettent chacun le choix de l’autre.', sorry: 'Ils pensent que c’est l’autre qui s’est trompé. Tu ne dis rien.' },
  { who: 'Un livreur perdu', hello: 'Je devais livrer ici, et maintenant j’ai faim.', happy: 'Il repart sans livrer. Il reviendra demain, exprès.', sorry: 'Il connaît bien les erreurs de commande. Il compatit.' },
  { who: 'Une monitrice', hello: 'J’ai six élèves dehors et quatre minutes dedans.', happy: 'Trois minutes cinquante. Les élèves ont applaudi.', sorry: 'Elle en fait une leçon : « Voyez, tout le monde peut tomber. »' },
  { who: 'Un musicien', hello: 'Je commande en do majeur.', happy: 'Il joue du couvert sur la table. Bis général.', sorry: 'Fausse note. Il l’a gardée, elle va bien avec le refrain.' },
  { who: 'Une championne en tenue', hello: 'Mon entraîneur ne doit rien savoir.', happy: 'Son entraîneur commande la même chose, à la table d’à côté.', sorry: 'Elle y voit un signe et prend une pomme.' },
  { who: 'Un photographe', hello: 'Il faut que ce soit bon, et surtout beau.', happy: 'Quarante photos. La nourriture est froide, mais célèbre.', sorry: 'Il photographie l’erreur. Elle est très bien cadrée.' },
]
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
/** Les trois commandes du jour, toujours les mêmes pour un même jour : trois, quatre, puis cinq choses à retenir. */
export function orders(s: GameState): Order[] {
  const day = today(s)
  return ORDER_SIZES.map((size, i) => {
    const eater = EATERS[(day * ORDERS_A_DAY + i) % EATERS.length], main = (day + i) % 2 ? 0 : 5
    const rest = [1, 2, 3, 4, 6], from = dice(day * 11 + i * 5, rest.length)
    const picked = [main, ...Array.from({ length: size - 1 }, (_, k) => rest[(from + k) % rest.length]).sort((a, b) => a - b)]
    const lines = picked.map((c, k) => ({ ...COUNTER[c], right: dice(day * 101 + i * 37 + k * 7 + 2, 3) }))
    const said = lines.map((l) => l.items[l.right])
    return { eater, lines, text: `Je voudrais ${said.slice(0, -1).join(', ')} et ${said[said.length - 1]}.` }
  })
}
export const orderRight = (o: Order, picks: number[]) => o.lines.every((l, k) => picks[k] === l.right)
export function finishOrders(s: GameState, run: Order[], picks: number[][]): { good: number; gems: number; text: string } | null {
  if (!ordersOpen(s) || ordersDone(s) || run.length !== ORDERS_A_DAY || run.some((o, i) => picks[i]?.length !== o.lines.length)) return null
  const good = run.filter((o, i) => orderRight(o, picks[i])).length, gems = ORDER_GEMS[good]
  s.content.counters[DAY] = s.totalDays
  s.content.counters.commandes = ordersServed(s) + good
  keepNote(s, 'snack', good)
  if (good === ORDERS_A_DAY) count(s, 'coup-de-feu-parfait')
  s.gems += gems
  return { good, gems, text: SERVICE[good][today(s) % SERVICE[good].length] }
}
