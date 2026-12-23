// Après l'enquête : le surnom que donne Hippolyte, ce qu'en disent les riders et la gazette, et le verso de l'album.
import type { GameState } from '../state'
import { CASES, casesClosed, casesOf, casesSolved, openCase, solvedWith } from './mystery'

/** Un surnom par palier d'affaires résolues, avec le mot d'Hippolyte. */
export const NICKNAMES: { at: number; name: string; word: string }[] = [
  { at: 1, name: 'Loupe de poche', word: 'Tout le monde commence petit. Ma première loupe était un cul de bouteille.' },
  { at: 3, name: 'Flair de truffier', word: 'Tu renifles les indices. Au sens figuré, j’espère.' },
  { at: 6, name: 'Œil de lynx', word: 'Tu as vu la tache sur ma cravate avant ma femme. Je suis impressionné.' },
  { at: 10, name: 'Mémoire d’éléphant', word: 'Tu te souviens de tout. Alors, où ai-je posé ma loupe ?' },
  { at: 15, name: 'Terreur des coupables', word: 'Hier, quelqu’un a avoué en te voyant arriver. Tu venais chercher un café.' },
  { at: 20, name: 'Loupe d’or', word: 'Il n’y en a que deux dans le métier. L’autre, c’est moi, et je l’ai perdue.' },
]
export const nickname = (s: GameState) => NICKNAMES.filter((x) => casesSolved(s) >= x.at).at(-1) ?? null

/** `{x}` : le titre de l'affaire, toujours entre guillemets. */
export const CASE_TALK = [
  '« {x} » : j’ai ma petite idée. Elle change toutes les dix minutes.',
  'Hippolyte m’a interrogé sur « {x} ». J’ai avoué tout de suite. Il m’a dit de me calmer.',
  '« {x} », on ne parle que de ça dans la file. Moi, j’accuse mon beau-frère.',
  'J’ai un alibi pour « {x} ». J’étais par terre, dans le troisième virage.',
  'Un monsieur a regardé mes pneus à la loupe. Il a dit « intéressant ». Je ne dors plus.',
  'Pour « {x} », cherche à qui ça profite. J’ai lu ça dans la salle d’attente du dentiste.',
]
export const SOLVED_TALK = [
  'C’est toi qui as résolu « {x} » ? Bon. Alors pour ma gourde, je préfère tout te dire.',
  '« {x} », classé ! J’avais deviné. Après, mais j’avais deviné.',
  'Tu as trouvé pour « {x} » ? Mon beau-frère est innocent, alors. C’est presque dommage.',
  'Depuis « {x} », plus personne n’ose finir le paquet de biscuits.',
]
export const MISSED_TALK = [
  'Pour « {x} », j’aurais accusé la même personne. On s’excuse ensemble ?',
  '« {x} », quelle histoire ! Même le coupable était surpris.',
  'Le mauvais suspect de « {x} » n’est pas fâché. Il a demandé une photo.',
  'On a enfin la réponse pour « {x} ». J’avais parié un sandwich. Je mange donc du pain.',
]
/** La dernière affaire dénouée, pendant quelques jours. */
export function lastCase(s: GameState, days = 3) {
  const day = s.content.counters['enquete:jour'], file = casesOf(s)[casesClosed(s) - 1]
  if (!file || !Number.isFinite(day) || s.totalDays < day || s.totalDays - day >= days) return null
  return { file, solved: solvedWith(s, file) > 0 }
}
/** Ce que les riders racontent de l'affaire du moment. */
export function caseTalk(s: GameState): string[] {
  const now = openCase(s), last = now ? null : lastCase(s)
  const file = now?.file ?? last?.file
  if (!file) return []
  return (now ? CASE_TALK : last!.solved ? SOLVED_TALK : MISSED_TALK).map((t) => t.replace('{x}', file.title))
}
const WITH = ['', 'Trouvé dès le premier indice. Hippolyte en a avalé sa pastille.', 'Trouvé en deux indices.', 'Trouvé en trois indices, sans se presser.']
/** Le verso de la carte : la vérité, et comment on y est arrivé. */
export const caseBack = (s: GameState, i: number) => `${CASES[i].truth} ${WITH[solvedWith(s, CASES[i])] ?? ''}`.trim()
/** Pour la une de la semaine. */
export const caseName = (s: GameState) => lastCase(s, 7)?.file.title ?? 'L’affaire du moment'
