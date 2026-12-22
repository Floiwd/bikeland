// La photo de groupe : un peu après son arrivée, chaque groupe réservé demande au patron de tenir l'appareil.
import { tip } from './tips'
import { groupDef } from '../bookings'
import type { GameState, Rider } from '../state'
import { letterImg } from './letters'
import { addJournal } from './state'

/** Trois photos par groupe, une par visite : la première, la deuxième, puis celle que l'on encadre. */
export const GROUP_PHOTOS: Record<string, [string, string, string]> = {
  scolaire: ['Vingt-quatre enfants, vingt-trois sourires et une langue. La maîtresse est floue, elle courait.', 'Tout le monde regarde l’objectif, sauf Jules, qui regarde une fourmi. C’est lui le mieux cadré.', 'Ils tiennent une banderole : « ENCORE ». La maîtresse la tient aussi, un peu cachée.'],
  club: ['Le trésorier manque. On l’a dessiné au feutre, avec une moustache qu’il n’a pas.', 'Le trésorier est là ! C’est le président qui manque, il cherchait le trésorier.', 'Tous les membres, tous les maillots orange. L’appareil a cru à un coucher de soleil.'],
  famille: ['Mamie est au premier plan, en plein dérapage. Les autres applaudissent, ou s’écartent.', 'Trois générations et un gâteau. Au moment du déclic, il manquait déjà une part.', 'Personne ne se dispute sur cette photo. Elle a été agrandie et accrochée dans quatre salons.'],
  entreprise: ['Tout le monde pose bien droit. Le directeur a une feuille dans les cheveux, et personne n’ose le lui dire.', 'La comptable a fait des oreilles d’âne au directeur. Le directeur les fait à la comptable.', 'Plus une cravate. Le service informatique a demandé si l’on pouvait rester là pour toujours.'],
  agence: ['Le guide au parapluie rouge est au centre. Il a compté trois fois : il y a une personne de trop, ravie.', 'Derrière eux, le car klaxonne. Sur la photo, on voit très bien que personne ne l’entend.', 'La photo est devenue la couverture du catalogue. On y lit : « Balade tranquille ». On y voit un saut.'],
  equipe: ['Aucun sourire : ils se concentrent. L’entraîneuse, elle, sourit. C’est ce qui les inquiète.', 'Pose officielle, tenue officielle, et une gaufre qui dépasse d’un sac officiel.', 'Ils ont porté leur entraîneuse en triomphe. Elle regarde sa montre. Elle a presque souri.'],
  colonie: ['On les entend chanter en regardant la photo. Couplet neuf, probablement.', 'Le moniteur a réussi à les mettre par taille. Le plus petit est monté sur un caillou, tout est à refaire.', 'Ils ont tous une bosse, et ils la montrent. Le moniteur montre la sienne aussi.'],
  aines: ['Raymond a fermé les yeux. Il dit que c’est l’appareil qui a été trop lent.', 'Ils ont mis leurs lunettes pour la photo, puis les ont ôtées pour la regarder.', 'Deux cent quarante bougies à eux trois, au premier rang. Ils ont demandé une grande affiche.'],
  celibataire: ['Onze témoins très sérieux autour d’un tutu très mouillé. On cherche encore une alliance dans le décor.', 'Le tutu a fait un saut. On voit deux jambes, du tulle, et beaucoup de confiance.', 'La photo a été projetée au mariage. La belle-famille a demandé la même, en plus grand.'],
  secouristes: ['La victime a gâché l’exercice : elle rigolait. On la voit très bien, sous le bandage.', 'Tous au garde-à-vous, sauf le brancard, qui repart déjà dans la pente.', 'Ils tiennent une pancarte : « 0 accident ». Quelqu’un a ajouté au crayon : « sauf Bruno ».'],
  handisport: ['Six machines, une seule ligne, et de la poussière. Le photographe n’a eu le temps que pour une photo.', 'Au centre, la capitaine lève la coupe. C’est une tasse du café, mais elle la lève très bien.', 'Ils ont insisté pour que le patron soit dessus. On le voit en bas à droite, dépassé, content.'],
  guides: ['Trente paires de chaussures de marche, et pas une au sol. Ils avaient promis de ne jamais sauter.', 'Ils posent devant le sommet. Ils l’ont tous grimpé. Aujourd’hui, ils sont fiers de la descente.', 'L’ancien a sorti sa pipe, la jeune a sorti son casque. Ils ont échangé pour la photo.'],
  fouilles: ['Le fémur est au premier rang. C’était un caillou. Ils ont tenu à le garder sur la photo.', 'Tous couverts de poussière rouge. On ne les distingue du canyon que par les dents.', 'Dans une boîte, sous le virage, ils ont enterré un tirage. « Pour les collègues, dans mille ans. »'],
  croisiere: ['Cent personnes penchent toutes du même côté. Le photographe jure que l’appareil était droit.', 'Le bateau est derrière, tout petit. Il siffle. Personne ne se retourne.', 'Le capitaine a posé en maillot de vélo et casquette blanche. Il a demandé que cela reste entre nous.'],
}
export const PHOTO_WAIT = 75 // minutes de jeu entre l'arrivée du groupe et la photo
export const GROUP_PHOTO_GEMS = 2
const key = (id: string) => 'photo-groupe:' + id
const day = (id: string) => 'photo-groupe-jour:' + id
export const groupPhotos = (s: GameState, id: string) => {
  const v = s.content.counters[key(id)]
  return Number.isFinite(v) ? Math.max(0, Math.min(3, Math.floor(v))) : 0
}
export const photoShot = (s: GameState, id: string) => s.content.counters[day(id)] === s.totalDays
const bookingOf = (s: GameState, r: Rider) => (r.book === undefined ? undefined : s.bookings.accepted.find((b) => b.id === r.book))
/** Ce rider appartient à un groupe qui attend sa photo. */
export function wantsPhoto(s: GameState, r: Rider): boolean {
  const b = bookingOf(s, r)
  return !!b && !!GROUP_PHOTOS[b.type] && s.time >= groupDef(b).hour * 60 + PHOTO_WAIT && groupPhotos(s, b.type) < 3 && s.content.counters[day(b.type)] !== s.totalDays
}
/** Un seul membre par groupe fait signe : le premier encore visible. */
export const waves = (s: GameState, r: Rider) => wantsPhoto(s, r) && s.riders.find((x) => x.book === r.book && x.phase !== 'gone' && x.phase !== 'inNavette' && x.phase !== 'inLift') === r

export function shootGroup(s: GameState, r: Rider): { name: string; text: string; img: string; n: number } | null {
  if (!wantsPhoto(s, r)) return null
  const b = bookingOf(s, r)!, n = groupPhotos(s, b.type) + 1, name = groupDef(b).name, text = GROUP_PHOTOS[b.type][n - 1], img = letterImg(b.type)
  s.content.counters[key(b.type)] = n
  s.content.counters[day(b.type)] = s.totalDays
  s.gems += GROUP_PHOTO_GEMS
  if (n === 3) addJournal(s, `Photo encadrée : ${name}`, text, img)
  return { name, text, img, n }
}
/** À l'arrivée d'un groupe, tant qu'aucune photo n'a été prise : la règle du jeu, trois fois au plus. */
export function promisePhoto(s: GameState, type: string) {
  if (Object.keys(GROUP_PHOTOS).some((id) => groupPhotos(s, id)) || !tip(s, 'photo')) return
  s.news.push({ title: 'Une photo de groupe ?', text: 'Dans une heure environ, le groupe fera signe sur la carte, un visage souriant au-dessus de la tête. Touche-le pour prendre la photo.', img: letterImg(type), minor: true })
}
