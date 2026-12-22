// « La bonne photo » : une fois par jour au studio, Irma décrit un sujet, le joueur le trouve dans la scène et le cadre.
import { WORLD_ID, type WorldId } from '../data'
import { isBuilt } from '../sim'
import type { GameState } from '../state'
import { worth } from './crafts'
import { photosTaken } from './photosTaken'
import { keepNote } from './played'
import { count } from './state'
export { photosTaken }

/** `x`, `y` : le sujet, en centièmes de la largeur et de la hauteur. `say` : la demande. `title` : le nom du tirage. */
export interface Subject { x: number; y: number; say: string; title: string }
/** `ratio` : hauteur de la scène divisée par sa largeur. */
export interface Scene { img: string; ratio: number; subjects: [Subject, Subject, Subject] }
const at = (x: number, y: number, say: string, title: string): Subject => ({ x, y, say, title })

export const SCENES: Record<WorldId, Scene[]> = {
  alpes: [
    { img: 'histoires/tutu', ratio: 217 / 240, subjects: [
      at(48, 45, 'Celui qui a oublié son maillot, mais pas son tutu.', 'Le Lac des cygnes, version cailloux'),
      at(12, 30, 'Un déguisement qui se mange.', 'Cinq fruits et légumes par jour'),
      at(89, 33, 'Quelqu’un ici devrait donner du lait.', 'Meuh, dit le peloton')] },
    { img: 'histoires/concourschien', ratio: 237 / 240, subjects: [
      at(46, 20, 'Le vainqueur, de face. Il a répété toute la nuit.', 'Champion, assis, pas bouger'),
      at(73, 38, 'Le troisième. Il ne boude pas, c’est sa tête.', 'La joie, vue de l’intérieur'),
      at(13, 65, 'Le juge au chapeau gris. De dos, il est plus honnête.', 'Délibération sous chapeau')] },
    { img: 'histoires/camoufle', ratio: 231 / 240, subjects: [
      at(82, 28, 'Celui que mon collègue attend depuis l’aube.', 'Juste derrière toi'),
      at(77, 75, 'Un très gros œil, qui ne cligne jamais.', 'Portrait d’un objectif'),
      at(55, 14, 'Le sommet. Lui, au moins, ne bouge pas.', 'Quatre heures de pose')] },
    { img: 'histoires/chamois', ratio: 219 / 240, subjects: [
      at(65, 34, 'Le petit dernier. Celui à quatre pattes.', 'Attendez-moi'),
      at(38, 15, 'Le chef de famille, avec ses belles cornes.', 'Ici, c’est chez moi'),
      at(70, 74, 'Le sac rouge. Il fait très bien sur le vert.', 'Une tache de couleur')] },
    { img: 'histoires/drone', ratio: 236 / 240, subjects: [
      at(40, 22, 'Un oiseau qui a besoin de piles.', 'Atterrissage à revoir'),
      at(72, 67, 'Le visage de quelqu’un qui va devoir grimper.', 'Il est monté tout seul'),
      at(89, 45, 'Le sapin de droite. Lui n’a rien attrapé.', 'Témoin de la scène')] },
    { img: 'histoires/retro', ratio: 220 / 240, subjects: [
      at(45, 9, 'La moustache. Rien que la moustache.', '1987, de très près'),
      at(79, 68, 'Ce qui encaisse les chocs, et c’est jaune.', 'La fourche canari'),
      at(78, 22, 'La neige, au fond. Personne ne la regarde.', 'L’éternelle figurante')] },
    { img: 'histoires/file', ratio: 201 / 240, subjects: [
      at(71, 29, 'Un croissant de lune, en plein jour.', 'Occupé'),
      at(11, 43, 'La queue-de-cheval, tout au bout de la queue.', 'Deux queues sur une photo'),
      at(54, 43, 'Celui dont c’est enfin le tour. Presque.', 'L’espoir')] },
    { img: 'histoires/encheres', ratio: 239 / 240, subjects: [
      at(19, 50, 'Le client du premier rang. Il ne lève jamais la main.', 'Adjugé au monsieur barbu'),
      at(44, 12, 'Ce qui va faire « bam ».', 'Une fois, deux fois'),
      at(69, 64, 'Le lot numéro quatre. Il flotte.', 'Mise à prix : deux euros')] },
    { img: 'histoires/jalon-5', ratio: 260 / 260, subjects: [
      at(12, 70, 'La petite rousse à la fraise. La glace, bien sûr.', 'Parfum préféré'),
      at(48, 41, 'Celui du fond, à casquette bleue.', 'Moi aussi, je suis là'),
      at(44, 84, 'Le cône au chocolat, au premier plan. Il ne tiendra pas.', 'Portrait d’un disparu')] },
    { img: 'histoires/vache', ratio: 240 / 240, subjects: [
      at(54, 46, 'Ce qui l’annonce de loin.', 'Do, ré, meuh'),
      at(20, 81, 'Son dessert, tout jaune.', 'Menu du jour'),
      at(83, 30, 'Le sommet, derrière elle. Elle ne se retourne jamais.', 'Elle l’a déjà vu')] },
    { img: 'histoires/rep-anselme', ratio: 255 / 240, subjects: [
      at(41, 36, 'Un papillon qui ne vole pas.', 'Tenue de sortie'),
      at(34, 60, 'Tout ce qu’il sait, bien serré sous le bras.', 'Le bagage'),
      at(73, 71, 'Ce qui amortit, en doré.', 'Du ressort')] },
    { img: 'histoires/stagiaire', ratio: 225 / 240, subjects: [
      at(42, 28, 'Un regard qui attend cinq heures.', 'Bientôt la pause'),
      at(78, 64, 'De quoi tenir jusqu’au soir, avec un bouchon.', 'L’eau de quatorze heures'),
      at(41, 65, 'Son rapport de stage. Il y a surtout des dessins.', 'Page une')] },
    { img: 'histoires/cafetiere', ratio: 224 / 240, subjects: [
      at(51, 70, 'Ce que tout le monde regarde tomber, goutte à goutte.', 'Encore une minute'),
      at(77, 77, 'La seule tasse servie. Personne n’avoue.', 'À qui est-elle ?'),
      at(63, 28, 'Celui qui n’y croit plus.', 'Panne de matin')] },
    { img: 'histoires/chaises', ratio: 220 / 240, subjects: [
      at(32, 49, 'Ce qui rend sa voix très grande.', 'Un, deux, un, deux'),
      at(84, 39, 'Le rider en bleu, au fond. Ils parlent de lui.', 'Commenté en direct'),
      at(54, 38, 'Le barbu en orange. L’autre lui coupe la parole.', 'Le spécialiste')] },
  ],
  canyon: [
    { img: 'histoires/chili', ratio: 232 / 240, subjects: [
      at(32, 69, 'Ce qui va faire pleurer le client.', 'Force douze'),
      at(79, 40, 'Celui qui se demande dans quoi il s’embarque.', 'Avant la première bouchée'),
      at(19, 12, 'La grosse pastille rouge, tout en haut.', 'On la voit de la route')] },
    { img: 'histoires/diligence', ratio: 223 / 240, subjects: [
      at(35, 25, 'Les voyageurs qui n’ont pas trouvé de place assise.', 'Deuxième classe'),
      at(12, 62, 'La roue de derrière. Elle suit, mais avec élégance.', 'Un soleil en bois'),
      at(90, 52, 'Celui qui galope devant. Il croit que c’est une course.', 'Le nez du convoi')] },
    { img: 'histoires/rodeo', ratio: 227 / 240, subjects: [
      at(67, 8, 'La main qui dit bonjour. Ou au secours.', 'Bonjour, ou au secours'),
      at(46, 15, 'Son visage. Vite, avant qu’il parte.', 'Huit secondes de gloire'),
      at(81, 28, 'Les fanions de la fête, au fond.', 'Il y a du vent')] },
    { img: 'histoires/fantome', ratio: 212 / 240, subjects: [
      at(35, 28, 'Un sourire à l’ombre.', 'Le chapeau de la patronne'),
      at(35, 85, 'Tout ce qu’il faut pour réparer une ville.', 'Bijoux de chantier'),
      at(70, 34, 'Les fenêtres de l’étage. Quelqu’un a bougé ?', 'Chambre avec courant d’air')] },
    { img: 'histoires/orpailleur', ratio: 237 / 240, subjects: [
      at(52, 80, 'Ce qui brille, peut-être.', 'Sept grammes d’espoir'),
      at(44, 49, 'La barbe. Elle a connu la première ruée.', 'L’or blanc'),
      at(14, 41, 'L’outil qui se repose contre la souche.', 'Pause de la pioche')] },
    { img: 'histoires/montgolfieres', ratio: 236 / 240, subjects: [
      at(29, 21, 'Le plus gros. Il prend toute la place, alors profitons-en.', 'Air chaud, première classe'),
      at(57, 61, 'La lampe du fond. Elle s’éteint dans cinq minutes.', 'Dernière lumière'),
      at(63, 9, 'Celui qui monte le plus haut. Quel frimeur.', 'Vue sur les autres')] },
    { img: 'histoires/motel', ratio: 234 / 240, subjects: [
      at(37, 10, 'Le veilleur de nuit. Il fait des heures en plus.', 'Complet'),
      at(22, 78, 'L’unique cliente. Elle est garée depuis longtemps.', 'Moteur froid'),
      at(57, 31, 'La pointe de la flèche. On ne sait plus ce qu’elle montre.', 'Par là')] },
    { img: 'histoires/buse', ratio: 240 / 240, subjects: [
      at(47, 42, 'Trois affamés sur un balcon.', 'À table'),
      at(40, 14, 'Leur mère. Elle surveille mon crayon.', 'Vue perçante'),
      at(83, 62, 'Le chemin, à droite. Personne dessus, pour une fois.', 'Une ligne pour demain')] },
    { img: 'histoires/virevoltants', ratio: 235 / 240, subjects: [
      at(42, 59, 'Le module. Il est quelque part là-dessous.', 'Fouilles sportives'),
      at(73, 87, 'La petite boule qui arrive après les autres.', 'En retard à la réunion'),
      at(51, 20, 'Le haut du tas. Hier, il n’y était pas.', 'Nouveau sommet')] },
    { img: 'histoires/falaise', ratio: 229 / 240, subjects: [
      at(41, 25, 'Celui de devant. Il ne faut pas qu’il éternue.', 'Au-dessus de ses moyens'),
      at(83, 28, 'Le deuxième. Il a vu passer le premier, il y va quand même.', 'Après toi'),
      at(64, 81, 'Tout en bas, un peu d’eau.', 'Le témoin silencieux')] },
    { img: 'histoires/ouvre-canyon-foret', ratio: 240 / 240, subjects: [
      at(51, 72, 'Ce qui va tout ouvrir.', 'Clac'),
      at(36, 36, 'Un foulard très officiel.', 'Rouge cérémonie'),
      at(80, 55, 'Les invités du fond, en laine.', 'Public frisé')] },
    { img: 'histoires/radiopirate2', ratio: 262 / 260, subjects: [
      at(71, 57, 'L’oreille de tout le désert.', 'À l’antenne'),
      at(14, 88, 'Le carburant de l’émission.', 'Encore chaud'),
      at(60, 9, 'La seule étoile qu’on peut éteindre.', 'Lumière de studio')] },
    { img: 'histoires/crotale', ratio: 187 / 240, subjects: [
      at(60, 5, 'La tête. De loin. Très loin.', 'Zoom, merci'),
      at(85, 29, 'L’instrument de musique.', 'Solo de sonnette'),
      at(40, 50, 'Le canapé, si l’on peut dire.', 'Un nœud de deux mètres')] },
    { img: 'histoires/paleontologue', ratio: 224 / 240, subjects: [
      at(61, 80, 'Le plus vieux de la photo.', 'Cent millions de bougies'),
      at(50, 28, 'Un sourire de découverte.', 'Elle l’a vu en premier'),
      at(84, 66, 'Ce qu’il a fallu porter jusqu’ici.', 'Pinceaux et sandwichs')] },
  ],
  ile: [
    { img: 'histoires/bouteille2', ratio: 261 / 260, subjects: [
      at(33, 41, 'Celui qui arrive.', 'Terre, et comité d’accueil'),
      at(94, 60, 'La robe rouge, sur le quai.', 'Elle avait promis d’attendre'),
      at(90, 27, 'Un toit bien coiffé.', 'La paille au vent')] },
    { img: 'histoires/cacao', ratio: 213 / 240, subjects: [
      at(37, 28, 'Un sourire sous un foulard.', 'La récolte est bonne'),
      at(41, 65, 'Du chocolat, mais il ne le sait pas encore.', 'Avant la tablette'),
      at(74, 38, 'Le rider du milieu. Il a senti quelque chose.', 'Suivre son nez')] },
    { img: 'histoires/cascade', ratio: 241 / 240, subjects: [
      at(59, 50, 'L’endroit exact où l’eau rencontre l’eau.', 'Le grand plouf'),
      at(37, 68, 'Le seul baigneur qui a retiré son casque.', 'Tête nue'),
      at(73, 68, 'Le nageur de droite. Casque en place, bravo.', 'La sécurité avant tout')] },
    { img: 'histoires/baleines', ratio: 227 / 240, subjects: [
      at(79, 38, 'La seule qui ne pose qu’une seconde. Dépêche-toi.', 'Trente tonnes de grâce'),
      at(42, 14, 'Le sommet qui a mis son bonnet.', 'Nuage à demeure'),
      at(22, 86, 'La plus grande fleur, tout en bas.', 'Rouge, sans retouche')] },
    { img: 'histoires/gardien', ratio: 213 / 240, subjects: [
      at(34, 37, 'La moustache. Elle connaît la météo avant tout le monde.', 'Avis de grand frais'),
      at(84, 36, 'Son bureau. Il y a beaucoup de marches.', 'Cent douze marches, sans ascenseur'),
      at(70, 14, 'La voisine qui fume. On ne lui dit rien.', 'Elle ronfle un peu')] },
    { img: 'histoires/cocotier', ratio: 244 / 240, subjects: [
      at(47, 18, 'Ce qui n’est pas encore tombé.', 'Patience'),
      at(39, 83, 'Ce qui est déjà tombé.', 'Newton en vacances'),
      at(77, 46, 'La seule tête bien protégée du secteur.', 'Le métier qui rentre')] },
    { img: 'histoires/chapeaux', ratio: 242 / 240, subjects: [
      at(35, 40, 'La fleur. Elle a trouvé le meilleur des vases.', 'Fleur de tête'),
      at(14, 47, 'Celui qui attend à l’ombre, sur sa béquille.', 'Le vélo fait la sieste'),
      at(77, 84, 'Le chapeau de droite. Il est fini, il attend une tête.', 'Taille unique')] },
    { img: 'histoires/crabes', ratio: 231 / 240, subjects: [
      at(30, 88, 'Le premier rang, à gauche. Il sait qu’il est beau.', 'Chef de file'),
      at(58, 17, 'Le rocher. Lui, au moins, marche droit.', 'Repère pour les crabes'),
      at(75, 86, 'Son rival, à droite. Pinces levées.', 'On se retrouve à l’arrivée')] },
    { img: 'histoires/tortue', ratio: 244 / 240, subjects: [
      at(76, 37, 'La doyenne, de profil. Elle a tout son temps, pas nous.', 'Quatre-vingts ans, sans filtre'),
      at(10, 30, 'Une tache orange. Elle l’a vue avant toi.', 'Goûter en vue'),
      at(42, 48, 'Sa maison. Aucun loyer.', 'Toiture d’origine')] },
    { img: 'histoires/pirogue', ratio: 229 / 240, subjects: [
      at(39, 44, 'Le premier rameur. Les autres font comme lui.', 'Et… hop !'),
      at(60, 16, 'L’arrivée. Enfin, juste derrière.', 'Encore un petit bout'),
      at(80, 39, 'Celui du fond. Il dit qu’il rame.', 'L’effort discret')] },
    { img: 'histoires/volcan', ratio: 215 / 240, subjects: [
      at(58, 8, 'Le petit nuage qui vient d’en bas.', 'Rien à signaler, ou presque'),
      at(41, 73, 'L’endroit où il note que tout va bien.', 'Bulletin du jour'),
      at(30, 32, 'Un calme à toute épreuve. C’est son métier.', 'Garder la tête froide')] },
    { img: 'histoires/ouvre-ile-foret', ratio: 240 / 240, subjects: [
      at(31, 31, 'Celle qui préside. Regarde ce chignon.', 'Madame la présidente'),
      at(55, 57, 'Les ciseaux de l’île.', 'On ne discute pas'),
      at(65, 80, 'L’invité du milieu. Il est venu de côté.', 'Entrée remarquée')] },
    { img: 'histoires/bouteille', ratio: 263 / 260, subjects: [
      at(49, 61, 'Une lettre sans timbre.', 'Courrier du large'),
      at(33, 27, 'Un casque percé de partout, exprès.', 'Tête bien aérée'),
      at(73, 19, 'La fumée tranquille, à l’horizon.', 'L’expéditeur ?')] },
    { img: 'histoires/secousse', ratio: 222 / 240, subjects: [
      at(58, 73, 'Le plus gros caillou. Ce matin, il était ailleurs.', 'Déménagement'),
      at(75, 42, 'Le rider en bleu. Il a laissé passer l’autre d’abord.', 'La prudence'),
      at(81, 16, 'Le palmier. Il danse encore un peu.', 'Dernière secousse')] },
  ],
}

export interface Shot { scene: Scene; subject: Subject }
export interface Point { x: number; y: number }
export const SHOTS_A_DAY = 3
export const SHOT_GEMS = [0, 0, 1, 3]
/** Moitié du viseur, en centièmes de la largeur de la scène. */
export const HALF = 17
/** Écart permis entre le centre du viseur et le sujet, puis écart où le sujet est encore à moitié dedans. */
export const SHARP = 9
export const SHARP_HARD = 5
export const CUT = 19

/** Le viseur ne sort jamais de la scène : on ramène son centre au plus près. */
export function keepIn(p: Point, ratio: number): Point {
  const low = HALF / ratio, fix = (v: number, m: number) => Math.min(100 - m, Math.max(m, Number.isFinite(v) ? v : 50))
  return { x: fix(p.x, HALF), y: fix(p.y, low) }
}
/** Écart au sujet, mesuré là où le viseur peut vraiment aller. */
export function gap(shot: Shot, p: Point): number {
  const r = shot.scene.ratio, a = keepIn(p, r), b = keepIn(shot.subject, r)
  return Math.hypot(a.x - b.x, (a.y - b.y) * r)
}
export const framed = (shot: Shot, p: Point, hard = false) => gap(shot, p) <= (hard ? SHARP_HARD : SHARP)

/** Ce qu'Irma dit d'une photo manquée : où était le sujet, comme un vrai conseil de cadrage. */
export function missed(shot: Shot, p: Point): string {
  const r = shot.scene.ratio, a = keepIn(p, r), b = keepIn(shot.subject, r), dx = b.x - a.x, dy = (b.y - a.y) * r
  const side = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'à droite' : 'à gauche') : dy > 0 ? 'en bas' : 'en haut'
  if (framed(shot, p)) return `Une bonne photo, mais tu voulais du corsé : il fallait viser un peu plus ${side}.`
  return gap(shot, p) <= CUT ? `Presque. Le sujet dépasse du cadre, ${side}. On dirait qu’il s’en va.` : `Joli, mais ce n’est pas ce que je demandais. C’était plus ${side}.`
}

/** Le meilleur cadrage de chaque sujet est gardé pour l'album : x et y du viseur, dans un seul compteur. */
const slot = (shot: Shot) => `cliche:${shot.scene.img.split('/')[1]}-${shot.scene.subjects.indexOf(shot.subject)}`
export function keptPhoto(s: GameState, shot: Shot): Point | null {
  const v = s.content.counters[slot(shot)]
  return Number.isFinite(v) ? { x: Math.floor(v / 1000), y: v % 1000 } : null
}
function keepPhoto(s: GameState, shot: Shot, at: Point) {
  const p = keepIn(at, shot.scene.ratio), now = { x: Math.round(p.x), y: Math.round(p.y) }, old = keptPhoto(s, shot)
  if (!old || gap(shot, now) < gap(shot, old)) s.content.counters[slot(shot)] = now.x * 1000 + now.y
}
export const ALL_SHOTS: Shot[] = SCENES[WORLD_ID].flatMap((scene) => scene.subjects.map((subject) => ({ scene, subject })))
/** Au dos du tirage : la demande d'Irma, et ce qu'elle pense du cadrage. */
export function photoBack(s: GameState, shot: Shot): string {
  const p = keptPhoto(s, shot), d = p ? gap(shot, p) : 0
  return `La demande : « ${shot.subject.say} » ${d <= 3 ? 'Au dos, une étoile au crayon. Irma n’en donne pas souvent.' : d <= 6 ? 'Au dos : « Bien vu. Encore un petit pas de côté, un jour. »' : 'Au dos : « Bonne photo. Le sujet penche vers la sortie, repasse me voir. »'}`
}

const today = (s: GameState) => Math.abs(Math.floor(s.totalDays))
const DAY = 'cliche-jour'
export const photosOpen = (s: GameState) => isBuilt(s, 'photo')
export const photosDone = (s: GameState) => s.content.counters[DAY] === s.totalDays
/** Trois scènes différentes par jour ; toutes les demandes passent avant qu'une seule revienne. */
export function shots(s: GameState): Shot[] {
  const list = SCENES[WORLD_ID]
  return Array.from({ length: SHOTS_A_DAY }, (_, k) => {
    const n = today(s) * SHOTS_A_DAY + k, scene = list[n % list.length]
    return { scene, subject: scene.subjects[Math.floor(n / list.length) % 3] }
  })
}
export const PRINTS: string[][] = [
  ['Trois photos très personnelles. On dira que c’est de l’art.', 'J’ai déjà vu pire. C’était moi, à mes débuts.'],
  ['Une bonne sur trois. Les grands photographes jettent bien plus que ça.', 'J’en garde une. Les deux autres feront de jolis marque-pages.'],
  ['Deux sur trois. Tu regardes avant d’appuyer, c’est rare.', 'Deux belles photos. La troisième est timide, voilà tout.'],
  ['Trois sur trois. Je les accroche en vitrine, à hauteur des yeux.', 'Rien à recadrer. Je déteste ça, je n’ai plus de travail.', 'Trois sujets nets, bien au centre. Tu me rends mon appareil, maintenant ?'],
]
export function finishPhotos(s: GameState, run: Shot[], taken: Point[], hard = false): { good: number; gems: number; text: string } | null {
  if (!photosOpen(s) || photosDone(s) || run.length !== SHOTS_A_DAY || taken.length !== run.length) return null
  const good = run.filter((r, i) => framed(r, taken[i], hard)).length, gems = SHOT_GEMS[good]
  s.content.counters[DAY] = s.totalDays
  s.content.counters.cliches = photosTaken(s) + worth(good, hard)
  keepNote(s, 'photo', good)
  run.forEach((r, i) => { if (framed(r, taken[i])) keepPhoto(s, r, taken[i]) })
  if (good === SHOTS_A_DAY) count(s, 'cliches-parfaits')
  s.gems += gems
  return { good, gems, text: PRINTS[good][today(s) % PRINTS[good].length] }
}
