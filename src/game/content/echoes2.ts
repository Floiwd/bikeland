// Suite d'echoes.ts : la capsule, le grand jeu, le mur du snack, les carnets, les terrains d'avant, les colis de remerciement.
import type { GameState } from '../state'
import { CAPSULE_DAYS, buried, capsuleWait, unearthedCount } from './capsule'
import { EATERS, napkinsUp } from './eaters'
import { thanked } from './lostfound'
import { notebook } from './notebooks'
import { quizDone, quizGood, quizLast } from './paperQuiz'
import { placesVisited } from './placesAgain'

/** `{x}` : l'objet enterré, avec une minuscule. */
export const BURIED_TALK = [
  'Il paraît que vous avez enterré ceci : {x}. J’ai promis de ne pas demander où. C’est où ?',
  'J’ai voulu faire une capsule chez moi. J’ai trouvé celle du propriétaire d’avant. Il déteste le papier peint.',
  'Un chien creuse là-bas depuis ce matin. Je dis ça, je ne dis rien.',
]
export const DUE_TALK = [
  'C’est aujourd’hui que vous déterrez la boîte ? J’ai apporté une chaise et un paquet de chips.',
  'Une saison sous terre, et pas une plainte. On ne peut pas en dire autant de la file.',
]
/** `{n}` : les bonnes réponses au dernier numéro. */
export const QUIZ_TALK = [
  'J’ai fait le grand jeu de la gazette. J’ai répondu « le snack » partout. Deux bonnes réponses.',
  '{n} sur 5 pour toi, il paraît. Ma tante a eu quatre. Elle n’est jamais venue ici.',
  'Question trois, je n’étais pas d’accord. J’ai écrit au journal. Ils ont imprimé ma lettre à l’envers.',
]
export const NAPKIN_TALK = [
  'J’ai lu tout le mur du snack en attendant mes frites. J’ai pleuré à la sixième serviette. C’était l’oignon.',
  'Je veux ma serviette au mur. J’ai commencé à écrire. J’ai mangé la fin.',
  'Quelqu’un a corrigé une faute sur une serviette. Au ketchup. Avec beaucoup de respect.',
]
export const NOTEBOOK_TALK = [
  'Mon vélo fait « clic ». Tu as regardé dans ton carnet ? Regarde à « clic ».',
  'Il paraît que tu apprends les pannes par cœur. Moi, j’apprends surtout le numéro de l’atelier.',
  'Mon frère a lu ton carnet de secours. Il m’a mis un pansement. Je n’avais rien.',
]
export const PLACES_TALK = [
  'Un monsieur m’a montré où était sa grange. J’étais dans la file. J’étais dans sa grange.',
  'Ici, avant, il y avait autre chose. Je le sais, une dame me l’a dit. Pendant quarante minutes.',
  'J’aimerais qu’un jour on revienne voir un endroit à cause de moi. J’ai commencé par tomber partout.',
]
export const THANKS_TALK = [
  'Le comptoir a encore reçu un colis. J’ai perdu un gant exprès, on ne sait jamais.',
  'Tu rends les choses, et les gens écrivent. Ma banque devrait venir voir comment tu fais.',
]
export function echoes2(s: GameState): string[][] {
  const out: string[][] = [], item = buried(s), wait = capsuleWait(s), day = Math.abs(s.totalDays)
  if (wait === 0) out.push(DUE_TALK)
  else if (item && wait !== null && wait >= CAPSULE_DAYS - 2) out.push(BURIED_TALK.map((t) => t.replace('{x}', item.name.charAt(0).toLowerCase() + item.name.slice(1))))
  if (quizGood(s) > 0 && quizDone(s) && s.totalDays - (s.content.gazette[0]?.day ?? -9) <= 2) out.push(QUIZ_TALK.map((t) => t.replace('{n}', String(quizLast(s)))))
  // ce qui dure ne revient qu'un jour sur quatre, chacun le sien
  if (day % 4 === 0 && napkinsUp(s) >= 6) out.push(NAPKIN_TALK)
  if (day % 4 === 1 && notebook(s, 'atelier')[0] + notebook(s, 'secours')[0] >= 12) out.push(NOTEBOOK_TALK)
  if (day % 4 === 2 && placesVisited(s) >= 2) out.push(PLACES_TALK)
  if (day % 4 === 3 && thanked(s) >= 2) out.push(THANKS_TALK)
  return out
}
export const ECHO_NEWS_2: { id: string; img: string; weight: number; when: (s: GameState) => boolean; title: (s: GameState) => string; lead: (s: GameState) => string }[] = [
  { id: 'capsule', img: 'tresor/boite', weight: 4, when: (s) => unearthedCount(s) >= 1, title: () => 'Le parc a déterré son passé, il date de la saison dernière', lead: () => 'Une boîte, un mot, et beaucoup d’émotion pour vingt-huit jours. Les archéologues de la région saluent « un geste modeste ». L’un d’eux a demandé s’il restait du gâteau.' },
  { id: 'grand-jeu', img: 'histoires/carnet', weight: 4, when: (s) => quizGood(s) >= 15, title: (s) => `Déjà ${quizGood(s)} bonnes réponses : notre grand jeu est-il trop facile ?`, lead: () => 'La direction du bike park connaît son parc par cœur, ce qui agace un peu la rédaction. Nous préparons des questions sur la rédaction.' },
  { id: 'mur-serviettes', img: 'snack', weight: 4, when: (s) => napkinsUp(s) >= 12, title: () => 'Au snack, on lit désormais les murs', lead: (s) => `${napkinsUp(s)} serviettes signées sur ${EATERS.length}. Un critique littéraire a fait le déplacement. Il a aimé « la spontanéité » et repris des frites.` },
  { id: 'carnet-pannes', img: 'atelier', weight: 4, when: (s) => notebook(s, 'atelier')[0] >= 25, title: (s) => `${notebook(s, 'atelier')[0]} pannes au carnet, et toujours le même tablier`, lead: () => 'À la tête du bike park, on sait maintenant pourquoi ça grince, où, et depuis quand. Notre rotative couine depuis mars. Nous disons cela sans arrière-pensée.' },
  { id: 'terrains-avant', img: 'histoires/plaque', weight: 4, when: (s) => placesVisited(s) >= 5, title: () => 'Ils reviennent voir leur terrain, et repartent avec un forfait', lead: (s) => `${placesVisited(s)} anciens voisins ont déjà fait la visite. Tous disent que « ça a changé ». Tous ajoutent que « ça a du bon ». Un seul a demandé à récupérer sa barrière.` },
]
