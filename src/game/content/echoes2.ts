// Suite d'echoes.ts : la capsule, le grand jeu, le mur du snack, les carnets, les terrains d'avant, les colis de remerciement.
import type { GameState } from '../state'
import { CAPSULE_DAYS, buried, capsuleWait, unearthedCount } from './capsule'
import { EATERS, napkinsUp } from './eaters'
import { CRAVINGS, menuCount, onMenu } from './flavors'
import { lockersDone } from './lockers'
import { thanked } from './lostfound'
import { notebook } from './notebooks'
import { quizDone, quizGood, quizLast } from './paperQuiz'
import { STORED, panelsDone } from './panels'
import { WORDS, wordsKnown } from './lexicon'
import { wholeSeen } from './puzzleEnds'
import { CARVED, tablesSet } from './tilt'
import { VERSES, campsDone } from './pitchCamp'
import { placesVisited } from './placesAgain'
import { SAFES, safesOpened } from './safes'
import { DINNERS, dinnerCount, dinnerTold } from './seating'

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
/** `{x}` : un parfum de la carte de Luigi. */
export const FLAVOR_TALK = [
  'J’ai pris le parfum « {x} ». Je ne sais pas ce qu’il y a dedans. Je ne veux pas savoir. J’en veux un autre.',
  'Au camion à glaces, on dit « {x} » comme on dirait un mot de passe. J’ai chuchoté. J’ai eu double boule.',
  '« {x} », il paraît que c’est toi. Mon cornet te remercie. Ma manche aussi.',
]
/** `{x}` : une soirée au restaurant, « Le dessert chronométré ». */
export const DINNER_TALK = [
  'Tu y étais, au restaurant, le soir où ils racontent « {x} » ? Moi non. J’en parle comme si j’y étais.',
  'J’ai demandé la table des stars. On m’a donné la chaise d’à côté. Elle est très bien, la chaise d’à côté.',
  'Chez moi, à Noël, on est neuf et personne ne se parle. Tu fais les plans de table à domicile ?',
]
/** `{x}` : deux vers du livre de chansons. */
export const SONG_TALK = [
  'Je l’ai dans la tête depuis le camping : « {x} » Aide-moi.',
  'Ma tente est montée droite. Je tenais à le dire à quelqu’un. Voilà. Bonne journée.',
  '« {x} » La file chantait. Même le monsieur qui râlait. Surtout le monsieur qui râlait.',
]
/** `{x}` : ce qu'un coffre de l'hôtel contenait. */
export const SAFE_TALK = [
  'Au comptoir de l’hôtel, on parle d’un coffre avec ceci dedans : {x}. J’ai regardé le mien. Un cintre.',
  'J’ai oublié le code de mon antivol. Il paraît que tu devines en cinq essais. Je te prête ma soirée.',
  'Quatre dessins, dans l’ordre. J’ai essayé soleil, soleil, soleil, soleil. Archibald a soupiré.',
]
export const LOCKER_TALK = [
  'Je sais une chose du spa que je ne devrais pas savoir. Toi aussi. On n’a rien dit.',
  'J’ai retrouvé mes lunettes dans le casier de quelqu’un d’autre. Il portait les siennes. On s’est salués.',
  'Au spa, on m’a demandé de chuchoter. J’ai chuchoté si bien que j’ai commandé trois massages.',
]
/** `{x}` : à quoi la lumière gardée a servi. */
export const PANEL_TALK = [
  'Nestor dit que le soleil de mardi a servi à ceci : {x}. Je bronze autrement, depuis.',
  'J’ai touché un panneau. Quatre autres ont bougé. J’ai reculé très lentement, les mains en l’air.',
  'Ma lampe frontale est chargée au soleil d’ici. La nuit, elle éclaire en milieu d’après-midi.',
]
/** `{x}` : une inscription lue sous la table. */
export const TABLE_TALK = [
  'J’ai regardé sous la table du pique-nique. Il est écrit {x}. J’ai relu deux fois, à l’envers.',
  'Ma famille se dispute toujours pour la place du bout. Ici, la table ne penche plus. On s’est rassis.',
  'On m’a confié l’accordéon, côté droit, sans bouger. Je tiens l’équilibre de tout un déjeuner.',
]
/** `{x}` : un mot du lexique. */
export const WORD_TALK = [
  'J’ai demandé au bureau ce que veut dire « {x} ». On m’a donné la définition, un tampon et un bonbon.',
  'Eugénie m’a repris sur mon vocabulaire. On ne dit pas « le machin de derrière ». Maintenant, je sais.',
  'J’ai appris « {x} » hier. Je l’ai placé trois fois au petit déjeuner. Ma famille s’est levée de table.',
]
const small = (t: string) => t.charAt(0).toLowerCase() + t.slice(1)
const oneOf = <T,>(list: T[], day: number): T => list[Math.floor(day / 12) % list.length]
export function echoes2(s: GameState): string[][] {
  const out: string[][] = [], item = buried(s), wait = capsuleWait(s), day = Math.abs(s.totalDays)
  if (wait === 0) out.push(DUE_TALK)
  else if (item && wait !== null && wait >= CAPSULE_DAYS - 2) out.push(BURIED_TALK.map((t) => t.replace('{x}', item.name.charAt(0).toLowerCase() + item.name.slice(1))))
  if (quizGood(s) > 0 && quizDone(s) && s.totalDays - (s.content.gazette[0]?.day ?? -9) <= 2) out.push(QUIZ_TALK.map((t) => t.replace('{n}', String(quizLast(s)))))
  // ce qui dure ne revient qu'un jour sur douze, chacun le sien
  if (day % 12 === 0 && napkinsUp(s) >= 6) out.push(NAPKIN_TALK)
  if (day % 12 === 1 && notebook(s, 'atelier')[0] + notebook(s, 'secours')[0] >= 12) out.push(NOTEBOOK_TALK)
  if (day % 12 === 2 && placesVisited(s) >= 2) out.push(PLACES_TALK)
  if (day % 12 === 3 && thanked(s) >= 2) out.push(THANKS_TALK)
  const cones = CRAVINGS.filter((_, i) => onMenu(s, i)), nights = Object.keys(DINNERS).filter((x) => dinnerTold(s, x)), songs = VERSES.slice(0, campsDone(s))
  if (day % 12 === 4 && cones.length) out.push(FLAVOR_TALK.map((t) => t.replace('{x}', oneOf(cones, day).cone)))
  if (day % 12 === 5 && nights.length) out.push(DINNER_TALK.map((t) => t.replace('{x}', DINNERS[oneOf(nights, day)].title)))
  if (day % 12 === 6 && songs.length) out.push(SONG_TALK.map((t) => t.replace('{x}', oneOf(songs, day).lines.slice(0, 2).join(' '))))
  const boxes = SAFES.slice(0, safesOpened(s)), lights = STORED.slice(0, panelsDone(s))
  if (day % 12 === 7 && boxes.length) out.push(SAFE_TALK.map((t) => t.replace('{x}', small(oneOf(boxes, day).item))))
  if (day % 12 === 8 && lockersDone(s)) out.push(LOCKER_TALK)
  if (day % 12 === 9 && lights.length) out.push(PANEL_TALK.map((t) => t.replace('{x}', small(oneOf(lights, day).title))))
  const carved = CARVED.slice(0, tablesSet(s)), terms = WORDS.slice(0, wordsKnown(s))
  if (day % 12 === 10 && carved.length) out.push(TABLE_TALK.map((t) => t.replace('{x}', oneOf(carved, day).words)))
  if (day % 12 === 11 && terms.length) out.push(WORD_TALK.map((t) => t.replace('{x}', oneOf(terms, day).word.toLowerCase())))
  return out
}
export const ECHO_NEWS_2: { id: string; img: string; weight: number; when: (s: GameState) => boolean; title: (s: GameState) => string; lead: (s: GameState) => string }[] = [
  { id: 'capsule', img: 'tresor/boite', weight: 4, when: (s) => unearthedCount(s) >= 1, title: () => 'Le parc a déterré son passé, il date de la saison dernière', lead: () => 'Une boîte, un mot, et beaucoup d’émotion pour vingt-huit jours. Les archéologues de la région saluent « un geste modeste ». L’un d’eux a demandé s’il restait du gâteau.' },
  { id: 'grand-jeu', img: 'histoires/carnet', weight: 4, when: (s) => quizGood(s) >= 15, title: (s) => `Déjà ${quizGood(s)} bonnes réponses : notre grand jeu est-il trop facile ?`, lead: () => 'La direction du bike park connaît son parc par cœur, ce qui agace un peu la rédaction. Nous préparons des questions sur la rédaction.' },
  { id: 'mur-serviettes', img: 'snack', weight: 4, when: (s) => napkinsUp(s) >= 12, title: () => 'Au snack, on lit désormais les murs', lead: (s) => `${napkinsUp(s)} serviettes signées sur ${EATERS.length}. Un critique littéraire a fait le déplacement. Il a aimé « la spontanéité » et repris des frites.` },
  { id: 'carnet-pannes', img: 'atelier', weight: 4, when: (s) => notebook(s, 'atelier')[0] >= 25, title: (s) => `${notebook(s, 'atelier')[0]} pannes au carnet, et toujours le même tablier`, lead: () => 'À la tête du bike park, on sait maintenant pourquoi ça grince, où, et depuis quand. Notre rotative couine depuis mars. Nous disons cela sans arrière-pensée.' },
  { id: 'terrains-avant', img: 'histoires/plaque', weight: 4, when: (s) => placesVisited(s) >= 5, title: () => 'Ils reviennent voir leur terrain, et repartent avec un forfait', lead: (s) => `${placesVisited(s)} anciens voisins ont déjà fait la visite. Tous disent que « ça a changé ». Tous ajoutent que « ça a du bon ». Un seul a demandé à récupérer sa barrière.` },
  { id: 'carte-luigi', img: 'glacier', weight: 4, when: (s) => menuCount(s) >= 5, title: (s) => `${menuCount(s)} parfums, et toujours pas de boule chaude`, lead: () => 'Le camion à glaces compose désormais selon l’envie du client. Un lecteur a demandé « comme avant, mais mieux ». Il a été servi.' },
  { id: 'grandes-tablees', img: 'resto', weight: 4, when: (s) => dinnerCount(s) >= 4, title: () => 'Au restaurant, les stars dînent ensemble et personne ne boude', lead: (s) => `${dinnerCount(s)} grandes tablées réussies. La préfecture aimerait emprunter le plan de table pour sa prochaine réunion.` },
  { id: 'livre-chansons', img: 'histoires/guitare', weight: 4, when: (s) => campsDone(s) >= 5, title: () => 'Le livre de chansons du camping manque déjà de pages', lead: (s) => `${Math.min(campsDone(s), VERSES.length)} couplets, trois accords, et une seule lanterne pour lire. Notre critique musical a repris du café.` },
  { id: 'coffres-bellevue', img: 'hebergement', weight: 4, when: (s) => safesOpened(s) >= 4, title: (s) => `${Math.min(safesOpened(s), SAFES.length)} coffres ouverts, et pas un lingot`, lead: () => 'À l’hôtel, les coffres de l’ancien Bellevue livrent leurs trésors. Notre expert les estime à douze euros, et à une boîte de mouchoirs.' },
  { id: 'casiers-spa', img: 'spa', weight: 4, when: (s) => lockersDone(s) >= 4, title: () => 'Au spa, chacun repart enfin avec ses propres chaussettes', lead: () => 'Fini, les casiers mélangés. Un client regrette : il avait trouvé, dans celui d’à côté, une bien meilleure paire.' },
  { id: 'soleil-garde', img: 'solaire', weight: 4, when: (s) => panelsDone(s) >= 4, title: () => 'Le parc met le soleil de côté, la lune demande des explications', lead: (s) => `${panelsDone(s)} réglages à la centrale, et des soirées qui sentent l’après-midi. Nestor ne commente pas, il était face au soleil.` },
  { id: 'table-plate', img: 'piquenique', weight: 4, when: (s) => tablesSet(s) >= 4, title: () => 'La table du pique-nique ne penche plus, une cale au chômage', lead: () => 'Elle servait depuis des années. Nous l’avons rencontrée : c’est un morceau de bois très simple, et qui ne regrette rien.' },
  { id: 'lexique', img: 'bureau', weight: 4, when: (s) => wordsKnown(s) >= 12, title: (s) => `${wordsKnown(s)} mots du métier enfin remis dans l’ordre`, lead: () => 'Le bureau du parc publie son lexique. Notre correcteur l’a lu d’une traite, puis il a demandé une minute, seul.' },
  { id: 'puzzle-bois', img: 'objets/carte', weight: 5, when: wholeSeen, title: () => 'Qui a peint le parc avant qu’il n’existe ?', lead: () => 'Huit morceaux de bois, une seule image, et aucune signature. L’expert a dit « impossible », puis il a acheté un forfait à l’année.' },
]
