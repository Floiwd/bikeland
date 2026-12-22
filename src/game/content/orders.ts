// « Le coup de feu » : une fois par jour au snack, trois clients passent commande. On écoute, on retient, on sert.
import { WORLD_ID } from '../data'
import { isBuilt } from '../sim'
import type { GameState } from '../state'
import { worth } from './crafts'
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
  { who: 'Un arbitre', hello: 'Je serai juste, mais ferme.', happy: 'Il lève un carton vert. Personne ne savait qu’il existait.', sorry: 'Carton jaune. Il le range et termine son assiette.' },
  { who: 'Des jumelles', hello: 'On commande ensemble. On mange séparément.', happy: 'Elles disent merci en même temps. C’est très joli et un peu inquiétant.', sorry: 'Chacune accuse l’autre d’avoir parlé trop vite.' },
  { who: 'Un pêcheur', hello: 'Rien ne mordait. Alors c’est moi qui mords.', happy: 'Il écarte les mains pour raconter la taille de l’assiette.', sorry: 'Il dit que l’assiette qui s’est échappée était bien plus grosse.' },
  { who: 'Une randonneuse', hello: 'Quatre heures de marche. J’ai pensé à cette commande tout du long.', happy: 'Elle ferme les yeux. Personne n’ose débarrasser.', sorry: 'Elle mange tout, puis repart vérifier ses notes.' },
  { who: 'Un comptable en vacances', hello: 'Je ne compte plus rien, c’est promis.', happy: 'Il a compté les bouchées. Le total est juste.', sorry: 'Il signale un écart d’inventaire dans son assiette.' },
  { who: 'Un papa avec bébé', hello: 'Je parle tout bas, il dort. Tendez l’oreille.', happy: 'Le bébé dort toujours. Le papa aussi, maintenant.', sorry: 'Il dit que ça ira. À ce stade, tout lui va.' },
  { who: 'Une actrice', hello: 'Je la fais avec émotion ou sans ?', happy: 'Elle salue la salle. La salle salue la cuisine.', sorry: 'Elle joue la déception. On a tous eu la gorge serrée.' },
  { who: 'Un débutant tout sale', hello: 'Je suis tombé neuf fois, j’ai droit à un repas.', happy: 'Il dit que c’est la meilleure descente de sa journée.', sorry: 'Dixième chute du jour, mais celle-là est pour toi.' },
  { who: 'Une dame au chapeau', hello: 'Mon chapeau et moi avons un petit creux.', happy: 'Elle incline son chapeau. C’est son pourboire le plus élevé.', sorry: 'Le chapeau s’est affaissé. Elle, non : elle a de la tenue.' },
  { who: 'Un mécano en pause', hello: 'J’ai les mains noires, ne me faites pas signer.', happy: 'Il serre la boulonnerie de sa chaise pour remercier.', sorry: 'Il écoute l’assiette, et dit que le problème vient de plus loin.' },
  { who: 'Une classe entière', hello: 'On a voté. C’était serré.', happy: 'Vingt-deux mercis. Le vingt-troisième demande où sont les toilettes.', sorry: 'Ils revotent. L’erreur gagne avec douze voix.' },
  { who: 'Un magicien', hello: 'Pensez à une commande. Non, pas celle-là.', happy: 'L’assiette est vide d’un coup. Il ne donnera pas le secret.', sorry: 'Il fait disparaître l’erreur. Dans sa bouche.' },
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
export function finishOrders(s: GameState, run: Order[], picks: number[][], hard = false): { good: number; gems: number; text: string } | null {
  if (!ordersOpen(s) || ordersDone(s) || run.length !== ORDERS_A_DAY || run.some((o, i) => picks[i]?.length !== o.lines.length)) return null
  const good = run.filter((o, i) => orderRight(o, picks[i])).length, gems = ORDER_GEMS[good]
  s.content.counters[DAY] = s.totalDays
  s.content.counters.commandes = ordersServed(s) + worth(good, hard)
  keepNote(s, 'snack', good)
  if (good === ORDERS_A_DAY) count(s, 'coup-de-feu-parfait')
  s.gems += gems
  return { good, gems, text: SERVICE[good][today(s) % SERVICE[good].length] }
}
