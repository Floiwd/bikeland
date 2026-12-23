// Les habitués : six riders qui reviennent, un par jour. On les reconnaît au cœur au-dessus de leur tête ; les toucher fait avancer leur histoire.
import { tip } from './tips'
import type { GameState, Rider } from '../state'
import { WORLD_ID } from '../data'
import { CANYON_REGULARS, ISLE_REGULARS } from './regulars2'
import { addJournal } from './state'

export interface Regular { id: string; name: string; who: string; img: string; skin: string; chapters: string[]; after: string[] } // after : ce qu'il dit une fois son histoire finie
/** Ceux des Alpes. La sauvegarde garde le nombre de chapitres vus : ne pas en retirer. */
export const ALPINE_REGULARS: Regular[] = [
  { id: 'firmin', name: 'Firmin', who: 'Il attend quelqu’un, toujours à la même heure', img: 'habitues/firmin', skin: 'rider1', chapters: [
    'J’ai rendez-vous ici à dix heures dix-sept. Avec Lucien. On s’est donné rendez-vous il y a trente et un ans.',
    'Lucien n’est pas venu. Ce n’est pas grave, il a toujours été en retard. En attendant, je roule un peu.',
    'On s’était fâchés pour une chambre à air. Une seule, pour deux crevaisons. Aujourd’hui, j’en ai apporté douze.',
    'J’ai demandé à la caisse si un Lucien était passé. Il paraît qu’un monsieur demande un Firmin, tous les jours. À dix-sept heures dix.',
    'Dix heures dix-sept, dix-sept heures dix… Il avait lu le rendez-vous à l’envers. On roule ensemble, maintenant. Il a apporté douze chambres à air, lui aussi.',
  ], after: [
    'Lucien veut qu’on parte à dix heures seize, maintenant. Une minute d’avance ! À notre âge !',
    'Nous avons vingt-quatre chambres à air et pas une crevaison. C’est presque vexant.',
    'Lucien prétend que c’est moi qui avais lu à l’envers. On vérifiera dans trente et un ans.',
  ] },
  { id: 'odette', name: 'Odette', who: 'Un gâteau dans le sac, et pas la bonne recette', img: 'habitues/odette', skin: 'rider2', chapters: [
    'Tiens, goûte. Je cherche la recette de ma sœur. Elle l’a emportée avec elle, la chipie. Alors, trop sucré ?',
    'Version neuf. J’ai mis de la cannelle. Un moniteur a pleuré, mais il avait aussi un moucheron dans l’œil.',
    'Version quatorze. Elle a voyagé dans mon sac pendant trois descentes. On ne sait plus où finit le gâteau et où commence le sac.',
    'Version vingt. Je l’ai fait tomber dans le virage, je l’ai ramassé, je l’ai goûté… et j’ai vu ma sœur qui riait. Il manquait d’être secoué !',
    'C’est le bon. Il faut le mélanger en roulant, sur une piste, et penser à quelqu’un. J’ai écrit la recette. La première ligne dit : « Prendre un vélo. »',
  ], after: [
    'Tiens, une part. On m’a demandé la recette au marché. J’ai répondu : « Vous avez un vélo ? »',
    'J’ai essayé dans le minibus. Il est resté cru. Il faut des virages, je te dis.',
    'J’en ai laissé une part sur le banc du haut. Pour ma sœur. Un écureuil m’a remerciée.',
  ] },
  { id: 'wanda', name: 'Wanda', who: 'Un canard sur le guidon, une roue en l’air', img: 'habitues/wanda', skin: 'rider4', chapters: [
    'J’apprends la roue arrière. Une seconde ! Le canard est mon juge. Il est sévère, mais il ne crie jamais.',
    'Deux secondes et demie. Le canard est tombé avant moi. Il dit que c’était une démonstration.',
    'Toujours deux secondes et demie. J’ai voulu tout arrêter. Un enfant m’a demandé si le canard donnait des cours.',
    'Le canard donne des cours. Nous avons quatre élèves. Je leur explique, et en expliquant, j’ai tenu six secondes sans le vouloir.',
    'Dix-sept secondes ! Tout le monde a crié. J’ai posé le canard sur le guidon du plus petit. C’est son tour d’être mal jugé.',
  ], after: [
    'Le petit tient neuf secondes. Le canard ne dit rien, mais il est fier.',
    'J’essaie sur la roue avant. Le canard a demandé un casque.',
    'Nous avons ouvert une école. Six élèves, un canard, aucun programme.',
  ] },
  { id: 'ulysse', name: 'Ulysse', who: 'Trois accords, et une chanson pour quelqu’un', img: 'habitues/ulysse', skin: 'rider3', chapters: [
    'Je compose une chanson pour quelqu’un qui travaille ici. Je ne dirai pas qui. Je connais trois accords. Il en faudrait quatre.',
    'J’ai le refrain ! Il parle de tes virages. Rien ne rime avec « dérailleur », à part « meilleur ». Alors j’ai mis « meilleur ».',
    'J’ai joué dans la file. On m’a donné une pièce, un bonbon et un conseil. J’ai mangé le bonbon.',
    'J’ai enfin joué devant la bonne personne. J’ai oublié les paroles. J’ai chanté le tarif des forfaits, avec beaucoup d’émotion.',
    'Elle a ri. Puis elle a chanté la suite : elle connaît les tarifs par cœur. Nous répétons ensemble le mardi. J’ai mon quatrième accord.',
  ], after: [
    'On a une deuxième chanson. Elle parle du supplément pour les groupes. C’est très triste.',
    'Mardi, quelqu’un a dansé dans la file. La file a dansé avec.',
    'Cinq accords ! Je ne sais plus lequel choisir. C’était plus simple avant.',
  ] },
  { id: 'perle', name: 'Perle', who: 'Elle dessine la carte de tout ce que personne ne regarde', img: 'habitues/perle', skin: 'rider6', chapters: [
    'Je dessine la carte du parc. Pas les pistes, tout le monde les a. Les endroits où l’on s’arrête. Tu t’arrêtes où, toi ?',
    'J’ai déjà noté le caillou où l’on attend les copains, la barrière où l’on souffle et le banc où l’on ment sur son chrono.',
    'Un monsieur m’a montré l’endroit de sa première chute. Une dame, l’endroit d’une demande en mariage. C’est le même endroit.',
    'Il reste un blanc au milieu de la carte. J’y suis allée. Il n’y a rien. On y entend tout le parc en même temps. J’ai écrit « ici ».',
    'La carte est finie, elle est pour toi. J’ai laissé un blanc dans un coin, exprès. C’est pour le prochain qui s’arrêtera quelque part.',
  ], after: [
    'J’ai ajouté un endroit ce matin. Quelqu’un y a dit merci à voix haute, tout seul.',
    'Quelqu’un a rempli le blanc de ma carte, au crayon. C’est écrit « là aussi ».',
    'Je commence la carte des bruits. Ta roue libre y est déjà.',
  ] },
  { id: 'kevin', name: 'Loris', who: 'Une chaussette porte-bonheur, et une seule', img: 'habitues/kevin', skin: 'rider5', chapters: [
    'Tu n’as pas vu une chaussette rayée ? La gauche. Avec les deux, je ne tombe jamais. Avec une seule, je tombe à gauche.',
    'J’ai collé des affiches. On m’a rapporté neuf chaussettes. Aucune n’est la bonne. J’ai neuf nouveaux amis avec un pied nu.',
    'J’ai essayé avec une chaussette empruntée. Je suis tombé à gauche, mais poliment.',
    'Je suis descendu sans y penser, en parlant avec les neuf autres. En bas, j’ai regardé : pieds nus dans mes chaussures. Zéro chute.',
    'Je l’ai retrouvée ! Elle était dans l’autre chaussette, depuis le début. Je les ai accrochées à mon guidon. Elles ont mérité la vue.',
  ], after: [
    'Mes chaussettes tournent au vent. On me demande si c’est une manche à air. C’en est une.',
    'Les neuf pieds nus et moi, on a formé une équipe. On ne gagne rien. On rit beaucoup.',
    'Je suis tombé à droite ! À droite ! C’est nouveau, je suis ravi.',
  ] },
]
/** Ceux du canyon ou de l'île, avec leur avis et leur une ; vide dans les Alpes, où ils sont écrits dans guestbook.ts et gazette.ts. */
export const LOCALS = WORLD_ID === 'canyon' ? CANYON_REGULARS : WORLD_ID === 'ile' ? ISLE_REGULARS : []
/** Ceux de la montagne où l'on joue. */
export const REGULARS: Regular[] = LOCALS.length ? LOCALS : ALPINE_REGULARS
export const REGULAR_FROM = 2 // premier jour (compteur de jours) où l'on en croise un
export const REGULAR_HOUR = 9.75 * 60
export const REGULAR_GEMS = 1
export const REGULAR_END_GEMS = 8

export const regularDay = 'habitue-jour' // dernier jour où on lui a parlé, lu par le défi du jour
const key = (id: string) => 'habitue:' + id
export const chaptersOf = (s: GameState, id: string) => {
  const v = s.content.counters[key(id)]
  return Number.isFinite(v) ? Math.max(0, Math.min(5, Math.floor(v))) : 0
}
export const storyDone = (s: GameState, x: Regular) => chaptersOf(s, x.id) >= x.chapters.length
/** L'habitué attendu aujourd'hui, tant qu'on ne lui a pas parlé. Le moins avancé d'abord : les six histoires avancent ensemble. */
export function regularToday(s: GameState): Regular | null {
  if (s.totalDays < REGULAR_FROM || s.content.counters[regularDay] === s.totalDays) return null
  const left = REGULARS.filter((x) => !storyDone(s, x))
  if (!left.length) return REGULARS[s.totalDays % REGULARS.length] // tout est raconté : ils continuent de passer dire bonjour
  return left.reduce((a, x) => (chaptersOf(s, x.id) < chaptersOf(s, a.id) ? x : a))
}
const introducedOn = 'habitue-presente' // jour de la dernière présentation
/** Un visiteur qui arrive devient l'habitué du jour, s'il n'est pas déjà là. Il reste rouler toute la journée. */
export function welcomeRegular(s: GameState, r: Rider) {
  if (s.time < REGULAR_HOUR || r.star || r.pro || r.book || r.night) return
  const who = regularToday(s)
  if (!who || s.riders.some((x) => x.regular && x.phase !== 'gone')) return
  r.regular = who.id
  r.skin = who.skin
  r.needs = []
  r.rents = false
  r.runsLeft = 12
  // Présenté deux fois au plus, jamais deux fois le même jour : parti déjeuner, il peut revenir l'après-midi.
  const c = s.content.counters
  if (chaptersOf(s, who.id) || c[introducedOn] === s.totalDays) return
  const again = !!c['conseil:habitue-' + who.id]
  if (!tip(s, 'habitue-' + who.id, 2)) return
  c[introducedOn] = s.totalDays
  s.news.push(again
    ? { title: `Revoilà ${who.name}`, text: 'Vous ne vous êtes pas encore parlé. Le cœur au-dessus d’un casque, sur la carte, c’est là : touche son vélo, et l’histoire commence.', img: who.img, hint: true }
    : { title: `Un visage à connaître : ${who.name}`, text: `${who.who}. Cherche le cœur au-dessus de sa tête et touche son vélo.`, img: who.img, hint: true })
}
export const isRegular = (s: GameState, r: Rider) => !!r.regular && regularToday(s)?.id === r.regular
export const regularName = (id: string) => REGULARS.find((x) => x.id === id)!.name

export function talkRegular(s: GameState, r: Rider): { who: Regular; chapter: number /* 0 : son histoire est finie */; gems: number; text: string } | null {
  if (!isRegular(s, r)) return null
  const who = regularToday(s)!
  if (storyDone(s, who)) {
    s.content.counters[regularDay] = s.totalDays
    s.gems += REGULAR_GEMS
    return { who, chapter: 0, gems: REGULAR_GEMS, text: who.after[Math.floor(s.totalDays / REGULARS.length) % who.after.length] }
  }
  const n = chaptersOf(s, who.id) + 1, end = n === who.chapters.length
  s.content.counters[key(who.id)] = n
  s.content.counters[regularDay] = s.totalDays
  const gems = end ? REGULAR_END_GEMS : REGULAR_GEMS, text = who.chapters[n - 1]
  s.gems += gems
  if (end) addJournal(s, `L’histoire de ${who.name}`, `« ${text} »`, who.img)
  return { who, chapter: n, gems, text }
}
export const storiesDone = (s: GameState) => REGULARS.filter((x) => storyDone(s, x)).length
