// Le coup de Mega Ride : une fois par duel, une rumeur trahit son plan. La bonne riposte le retourne contre lui.
import type { GameState } from '../state'
import { duel, friendly, type Duel } from './duel'
import { ADVICE, FRIEND_GEMS } from './friendly'

/** `rumour` : l'indice ; `answer` : la riposte qui déjoue ce plan ; `win` : ce qui se passe si on la choisit ; `plan` : le plan révélé si on s'est trompé. */
export interface Ploy { rumour: string; answer: string; win: string; plan: string }
/** Trois plans par terrain de duel, dans l'ordre de DUEL_KINDS (la foule, le sourire, la caisse, les petits plaisirs, le grand jour). Les trois ripostes proposées sont celles du terrain. */
export const PLOYS: Ploy[][] = [
  [
    { rumour: 'Son équipe a commandé quarante pots de peinture et des flèches. Beaucoup de flèches.', answer: 'Poster Marcel au rond-point', plan: 'de fausses flèches au rond-point, toutes vers son parking', win: 'Marcel a retourné chaque flèche. Le directeur a suivi les siennes et a passé l’après-midi chez toi.' },
    { rumour: 'On l’a vu à la gare routière, un gâteau dans chaque main, très aimable avec les chauffeurs.', answer: 'Offrir le café aux chauffeurs', plan: 'des gâteaux aux chauffeurs de car pour qu’ils s’arrêtent chez lui', win: 'Le café chaud a battu le gâteau sec. Les cars s’arrêtent chez toi, et les chauffeurs font la bleue.' },
    { rumour: 'Il répète un discours devant sa glace et demande à tout le monde si son profil passe bien à l’antenne.', answer: 'Appeler la radio avant lui', plan: 'un long passage à la radio locale, un samedi matin', win: 'Quand il a pris le micro, l’animatrice parlait déjà de ta descente du matin. Elle a continué.' },
  ],
  [
    { rumour: 'Il a acheté mille ballons et une bouteille d’hélium. Sa voix est montée de deux octaves.', answer: 'Sortir la fanfare du village', plan: 'un ballon pour chaque visiteur', win: 'La fanfare a joué, les ballons se sont envolés. Il paraît que l’un d’eux a passé la frontière.' },
    { rumour: 'Ses employés s’entraînent à dire « Bonjour, votre journée est formidable » sans cligner des yeux.', answer: 'Retenir le prénom des habitués', plan: 'des sourires obligatoires, minutés par un chef', win: 'Chez lui, on récite. Chez toi, Maurice a retenu cent douze prénoms et celui d’un furet.' },
    { rumour: 'Un camion de matelas est entré chez lui ce matin. Un très gros camion.', answer: 'Installer des hamacs sous les arbres', plan: 'des chaises longues à réserver, avec supplément', win: 'Tes hamacs sont gratuits et pleins. Les siens ont un compteur. On y dort mal, au prix de la minute.' },
  ],
  [
    { rumour: 'L’imprimeur du village n’a plus d’encre rouge. Quelqu’un a tout pris pour écrire « -50 % ».', answer: 'Afficher des prix ronds et honnêtes', plan: 'des prix barrés, après les avoir doublés la veille', win: 'Un enfant de neuf ans a fait le calcul devant sa caisse. Tout haut. Très haut.' },
    { rumour: 'Il a fait livrer six cents gobelets géants. Le plus petit contient un litre et demi.', answer: 'Servir la recette de la grand-mère', plan: 'un menu géant dont personne ne vient à bout', win: 'Ses clients ont fini leur gobelet chez toi, en mangeant de la tarte. Deux parts chacun.' },
    { rumour: 'Il cherche une peluche de vélo, en gros. « Avec de grands yeux », a-t-il précisé.', answer: 'Vendre les porte-clés de l’atelier', plan: 'une mascotte en peluche à chaque sortie', win: 'Tes porte-clés en vieille chaîne ont tout raflé. Sa peluche a un œil qui se décolle.' },
  ],
  [
    { rumour: 'Il a fait repeindre sa boutique en labyrinthe. On cherche encore deux clients d’hier.', answer: 'Laisser essayer avant d’acheter', plan: 'une sortie qui passe par la boutique, trois fois', win: 'Chez toi, on essaie, on rit, on garde. Chez lui, on cherche la porte. Un client a demandé un guide.' },
    { rumour: 'Un photographe est caché dans un buisson, chez lui. Le buisson a toussé.', answer: 'Offrir la photo avec le goûter', plan: 'une photo surprise de chaque chute, vendue au prix fort', win: 'Tes visiteurs repartent avec une photo souriante et une gaufre. Les siens ont acheté leur grimace pour la brûler.' },
    { rumour: 'Il goûte des cafés depuis lundi. Il n’a pas dormi, et il parle très vite.', answer: 'Soigner la carte du goûter', plan: 'un café à dix euros, avec une paille dorée', win: 'Une part de tarte, un vrai café, une chaise à l’ombre : ils ont tous repris une part. La paille dorée fondait.' },
  ],
  [
    { rumour: 'Il a commandé une montgolfière à son image. Le nez est arrivé hier, dans un camion à part.', answer: 'Annoncer une descente aux lampions', plan: 'un ballon géant à sa figure au-dessus de la région', win: 'Le ballon s’est dégonflé par le nez. Au même moment, deux cents lampions descendaient chez toi.' },
    { rumour: 'Il téléphone à des célébrités. Pour l’instant, il a le cousin d’un présentateur de météo.', answer: 'Inviter les clubs du coin', plan: 'une vedette à l’entrée pour son grand jour', win: 'Le cousin est venu. Il a demandé où étaient les clubs. Ils étaient chez toi, et il les a rejoints.' },
    { rumour: 'On l’a vu coller des affiches la nuit. Il a collé aussi une manche de sa veste.', answer: 'Faire passer le mot de bouche à oreille', plan: 'une affiche sur chaque poteau, avec la mauvaise date', win: 'Ses affiches disaient mardi. Tes visiteurs, eux, se sont dit « samedi, on y retourne », et ils sont revenus à dix.' },
  ],
]
export const PLOY_CUT = 8 // % de moins pour Mega Ride (points, sur le terrain du sourire : PLOY_CUT / 2)
const MISS = 'Raté : il préparait'

const num = (s: GameState) => { const v = s.content.counters['duel:riposte']; return Number.isFinite(v) ? v : 0 }
/** Le plan de la semaine : toujours le même pour un même duel. */
const planOf = (d: Pick<Duel, 'from'>) => { const x = Math.sin(d.from * 78.233) * 43758.5453; return Math.floor((x - Math.floor(x)) * 3) }
/** La riposte choisie dans le duel en cours (0, 1 ou 2), ou rien. */
const chosen = (s: GameState) => { const n = num(s) - 1; return n >= 0 && n < 3 ? n : null }
const right = (s: GameState, from: number) => chosen(s) === planOf({ from })
/** Un plan déjoué coûte des points à Mega Ride ; un bon conseil d'ami, jamais. */
export const foiled = (s: GameState, from: number) => !friendly(s) && right(s, from)

export interface PloyView { rumour: string; answers: string[]; picked: number | null; right: boolean; after: string }
export function ployOf(s: GameState): PloyView | null {
  const d = duel(s)
  if (!d) return null
  const pals = friendly(s), list = (pals ? ADVICE : PLOYS)[d.kind], ploy = list[planOf(d)], picked = chosen(s), good = right(s, d.from)
  return { rumour: ploy.rumour, answers: list.map((p) => p.answer), picked, right: good, after: picked === null ? '' : good ? ploy.win : pals ? ploy.plan : `${MISS} ${ploy.plan}.` }
}
/** Un seul choix par duel, tant qu'il n'est pas fini. */
export function counterPloy(s: GameState, i: number): boolean {
  const d = duel(s)
  if (!d || chosen(s) !== null || !Number.isInteger(i) || i < 0 || i > 2) return false
  s.content.counters['duel:riposte'] = i + 1
  if (friendly(s)) { if (right(s, d.from)) s.gems += FRIEND_GEMS.advice }
  else if (foiled(s, d.from)) s.content.counters['duel:dejoues'] = (s.content.counters['duel:dejoues'] ?? 0) + 1
  return true
}
