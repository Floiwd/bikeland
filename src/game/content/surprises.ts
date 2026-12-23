// Posé là : un jour sur deux, quelque chose attend au bord d'une piste. Personne ne sait comment c'est arrivé ; on le touche pour le ramasser.
import { tip, tipWords } from './tips'
import type { GameState } from '../state'
import { PISTES, WORLD_ID, levelOf, pointDirAt, pathLength, type Pt, type WorldId } from '../data'
import { addJournal } from './state'
import { clueFor } from './clues'
import { HEAD_START } from './returning'
import { PLACED, TAGS, TAG_LAST_GEMS } from './tags'

export interface Surprise { id: string; name: string; size?: number; found: string; after: string; world?: WorldId } // world : seulement sur cette montagne
/** Une nouvelle surprise va à la fin, avec son image dans art/surprises/ et ses annonces dans clues.ts et clues2.ts. */
export const SURPRISES: Surprise[] = [
  { id: 'tronc', name: 'Un tronc couché', found: 'Il est tombé cette nuit, sans prévenir et sans bruit. Le chef d’équipe le regarde comme un collègue parti trop tôt.', after: 'Il est devenu trois bancs, un porte-vélos et une cuillère en bois.' },
  { id: 'brebis', name: 'Une brebis décidée', found: 'Elle ne s’est pas perdue. Elle a choisi ce virage, elle le trouve bien, et elle attend tes arguments.', after: 'Il a fallu une carotte, une chanson et des excuses. Elle revient jeudi.' },
  { id: 'piano', name: 'Un piano droit', size: 1.15, found: 'Un piano. Debout, accordé, avec son tabouret. À douze cents mètres d’altitude.', after: 'Josiane en jouait très bien. Personne n’a pensé à lui demander pourquoi « jouait ».' },
  { id: 'nain', name: 'Un nain de jardin', size: 0.8, found: 'Il tient une petite carte et il a l’air de savoir où il va. C’est plus que la moitié des visiteurs.', after: 'M. Bouvier est venu le reconnaître. Le nain, lui, n’a rien dit.' },
  { id: 'matelas', name: 'Un matelas à rayures', found: 'Posé exactement à la réception du saut. Trois débutants jurent qu’ils n’y sont pour rien.', after: 'L’équipe voulait le jeter. Il est dans la salle de pause, et la pause dure plus longtemps.' },
  { id: 'parasol', name: 'Un parasol et sa serviette', size: 1.1, found: 'La serviette est encore tiède. Quelqu’un a bronzé au bord d’une piste, à contresens de toute logique.', after: 'Son propriétaire a demandé s’il pouvait garder la place pour l’année prochaine.' },
  { id: 'valise', name: 'Une valise pleine', size: 0.9, found: 'Trois pulls, un maillot de bain, un seul palme. Un voyage dont on ne saura jamais tout.', after: 'Elle appartenait à un monsieur qui cherchait la gare. Il a loué un vélo et il est resté une semaine.' },
  { id: 'chariot', name: 'Un chariot de supermarché', found: 'Le supermarché le plus proche est à quatorze kilomètres. En montée. Il lui manque une roue, on comprend pourquoi.', after: 'Une fois réparé, il tire toujours à gauche. Il prend donc très bien les virages relevés.' },
  { id: 'cerfvolant', name: 'Un cerf-volant emmêlé', size: 0.9, found: 'Il a fait le tour de la montagne avant de se poser ici. Au bout du fil, il n’y a plus personne.', after: 'Une petite fille est venue le chercher. Elle a salué tout le monde, et surtout le vent.' },
  { id: 'canard', name: 'Un très gros canard', size: 0.95, found: 'Il est en plastique, il est jaune et il fait la taille d’un moniteur. Il regarde la pente avec confiance.', after: 'Il flotte maintenant au-dessus de la caisse. Les files d’attente sourient un peu plus.' },
  { id: 'epouvantail', name: 'Un épouvantail casqué', size: 1.15, found: 'Il porte un casque bien attaché et montre deux directions à la fois. Quatre riders l’ont remercié.', after: 'On l’a engagé à la signalisation. Il n’a jamais été en retard.' },
  { id: 'fauteuil', name: 'Un fauteuil avec un chat', found: 'Le café est froid, le chat est chaud. Aucun des deux ne souhaite bouger.', after: 'Le fauteuil est rentré. Le chat aussi, mais dans l’ordre inverse et quand il l’a décidé.' },
  { id: 'meule', world: 'alpes', name: 'Une meule de fromage', found: 'Elle a dévalé la pente toute seule, trois cents mètres sans une chute. Il lui manque une part, et personne ne se dénonce.', after: 'Son temps est affiché à la caisse. Quatre riders ne l’ont toujours pas battu.' },
  { id: 'cor', world: 'alpes', name: 'Un cor des Alpes', size: 1.2, found: 'Trois mètres soixante de bois, posé là comme on pose un parapluie. Quelqu’un a soufflé dedans. Une vache a répondu.', after: 'Il annonce désormais la dernière montée. On l’entend dans deux vallées et dans un autre département.' },
  { id: 'coucou', world: 'alpes', name: 'Une horloge à coucou', found: 'Elle retarde de vingt minutes. Le coucou, lui, sort quand il veut, regarde passer les vélos et rentre en claquant la porte.', after: 'Elle est accrochée au départ. Plus personne n’est en retard : tout le monde a vingt minutes d’avance.' },
  { id: 'cabine', world: 'alpes', name: 'Une cabine de 1962', size: 1.2, found: 'Rouge, un peu rouillée, avec des fleurs à l’intérieur. Aucun câble au-dessus. Aucun câble à moins de six kilomètres.', after: 'On y a mis un banc. Deux personnes, vue sur la piste, jamais de vent. Il faut réserver.' },
  { id: 'virevoltant', world: 'canyon', name: 'Un virevoltant shérif', found: 'Une boule d’herbes sèches, un chapeau, une étoile. Il s’est arrêté pile au bord du virage et il a l’air de contrôler les vitesses.', after: 'Le vent l’a muté deux canyons plus loin. Les riders freinent encore, par respect.' },
  { id: 'baignoire', world: 'canyon', name: 'Une baignoire pleine', size: 1.1, found: 'La mousse est fraîche et l’eau est chaude. Le premier robinet se trouve à neuf kilomètres.', after: 'Un prospecteur est venu demander si quelqu’un avait vu son bain. Il était en peignoir, et très poli.' },
  { id: 'jukebox', world: 'canyon', name: 'Un juke-box allumé', size: 1.1, found: 'Il joue, il clignote, et il n’est branché à rien. June dit qu’il ne faut surtout pas chercher le fil.', after: 'Une pièce, une chanson. Avec un caillou, il passe la même, mais en soupirant.' },
  { id: 'galets', world: 'canyon', name: 'Un cairn à lunettes', size: 1.05, found: 'Trois pierres peintes, bien empilées, et des lunettes de soleil tout en haut. Il regarde l’horizon comme s’il lui devait de l’argent.', after: 'Il indique le nord. Pas le vrai : le sien. Trois randonneurs ont trouvé un meilleur endroit grâce à lui.' },
  { id: 'tonneau', world: 'ile', name: 'Un tonneau habité', found: 'Le couvercle s’est soulevé tout seul. Un poulpe a regardé à gauche, puis à droite, et il a gardé la clé de douze.', after: 'On l’a ramené au port avec son tonneau. Il a rendu la clé. Il a gardé un catadioptre, en souvenir.' },
  { id: 'coco', world: 'ile', name: 'Une très grosse noix de coco', found: 'Elle sourit, elle a une paille, et elle est à moitié pleine. Selon le caractère, elle est à moitié vide.', after: 'Elle sert de tirelire au local du club. Personne n’ose la casser, elle est trop contente.' },
  { id: 'planche', world: 'ile', name: 'Une planche de surf plantée', size: 1.2, found: 'Plantée droit dans la terre, avec un collier de fleurs. La mer est en bas. Il y a eu un malentendu, ou une très belle vague.', after: 'Le surfeur est revenu. Il a dit : « Je l’avais garée. » Il n’avait pas de ticket.' },
  { id: 'bouteille', world: 'ile', name: 'Une bouteille à la mer', found: 'Énorme, bouchée, avec un message à l’intérieur. À trois cents mètres au-dessus de la mer. Le facteur a dû insister.', after: 'Le message disait : « Bonjour, est-ce que ça marche ? » On a répondu oui et on l’a remise à l’eau.' },
]
/** Ce que l'on peut trouver ici : les objets de partout et ceux de la montagne. */
export const HERE = SURPRISES.filter((x) => !x.world || x.world === WORLD_ID)
export const FOUND_GEMS = 3 // première fois
export const MORE_GEMS = 1
export const SURPRISE_LEVEL = 3
export const SURPRISE_HOUR = 10 * 60
const K = 'surprise:'

const num = (s: GameState, key: string) => { const v = s.content.counters[K + key]; return Number.isFinite(v) ? v : 0 }
export const found = (s: GameState, id: string) => num(s, id) > 0
export const surprisesFound = (s: GameState) => SURPRISES.filter((x) => found(s, x.id)).length
/** Étiquettes lues ; au-delà, on repose les objets soi-même. */
const tagged = (s: GameState) => Math.max(0, Math.floor(num(s, 'etiquettes')))
export const tagsRead = (s: GameState) => Math.min(TAGS.length, tagged(s))
const dice = (n: number) => { const x = Math.sin(n * 57.119 + 11.3) * 19341.1317; return x - Math.floor(x) }

/** Tout est trouvé : les objets reviennent chacun leur tour, dans un ordre mélangé, plutôt que deux fois le même en une semaine. */
const ROUND = HERE.map((x, i) => [dice(i + 40), x] as const).sort((a, b) => a[0] - b[0]).map(([, x]) => x)

/** La surprise du moment et l'endroit : sur le bas-côté, entre deux aménagements d'une piste ouverte. Fixe toute la journée. */
export function surprise(s: GameState): { item: Surprise; piste: string; spot: Pt } | null {
  if (levelOf(s.xp) < SURPRISE_LEVEL || s.totalDays % 2 === 0 || s.time < SURPRISE_HOUR || num(s, 'jour') === s.totalDays) return null
  const open = PISTES.filter((p) => s.pistes[p.id].open)
  const fresh = HERE.filter((x) => !found(s, x.id))
  const p = open[Math.floor(dice(s.totalDays) * open.length)]
  if (!p) return null
  const i = Math.floor(dice(s.totalDays + 300) * (p.slots.length - 1))
  const at = pointDirAt(p.path, pathLength(p.path) * (p.slots[i] + p.slots[i + 1]) / 2)
  const side = dice(s.totalDays + 600) < 0.5 ? 1 : -1
  const item = fresh.length ? fresh[Math.floor(dice(s.totalDays + 900 + HEAD_START * 500) * fresh.length)] : ROUND[Math.floor(Math.abs(s.totalDays) / 2) % ROUND.length]
  return { item, piste: p.name, spot: { x: at.x - at.dy * SIDE * side, y: at.y + at.dx * SIDE * side } }
}
const SIDE = 13 // du milieu de la piste au bas-côté

/** Une fois le geste connu : qui l'a vu, et où. */
export const SPOTTED = [
  'Une dame a freiné net sur « {x} ». Elle dit que ce n’était pas pour elle, mais que c’est joli.',
  'Trois riders, trois descriptions différentes. Un seul point commun : « {x} ».',
  'Quelque chose attend au bord de la piste, sur « {x} ». Cela ne bouge pas. Pour l’instant.',
  'Maurice a reçu un appel : il y a quelque chose sur « {x} ». Il a noté « gros », puis il a barré.',
  'On a contourné la chose toute la matinée, sur « {x} ». Personne n’ose y toucher.',
  'Un enfant a tout vu sur « {x} ». Il négocie ses informations contre une glace.',
  'Il y a un attroupement discret sur « {x} ». Très discret. Tout le monde chuchote.',
  'Deux amis ont parié sur ce que c’est. Le perdant remonte « {x} » à pied.',
  'Une photo floue circule depuis ce matin. On reconnaît « {x} », et un pouce.',
  'Quelqu’un a dit « ne regarde pas » sur « {x} ». Tout le monde a regardé.',
  'Un rider a ralenti sur « {x} » pour dire bonjour. À un objet. Il assume.',
  'Le chien d’un visiteur refuse de quitter « {x} ». Il a trouvé avant toi.',
  'Ce n’était pas là hier, sur « {x} ». Et personne n’a rien vu passer.',
  'Une file s’est formée sur « {x} ». Les derniers ne savent pas pourquoi ils attendent.',
  'On t’attend sur « {x} ». Enfin, pas quelqu’un. Quelque chose.',
  'Un débutant demande si cela fait partie du parcours, sur « {x} ». Bonne question.',
  'Trois appels, un dessin et un haussement d’épaules : c’est tout ce que l’on sait, sur « {x} ».',
]
export const SPOTTED_TITLES = ['Il y a quelque chose sur la piste', 'Un objet au bord du chemin', 'Qui a laissé ça là ?', 'Ça brille, ou ça dépasse', 'On signale une trouvaille', 'Tiens, ce n’était pas là hier', 'Quelqu’un a semé quelque chose', 'Une forme bizarre près d’un virage', 'Un rider a freiné, puis il a pointé du doigt', 'Regarde un peu par terre', 'Il manque quelque chose à quelqu’un', 'Un objet cherche son propriétaire']
/** On devine l'objet sans le voir : à toi de le trouver sur la carte. */
export const SPOTTED_IMGS = ['histoires/objet-herbe', 'histoires/objet-rocher', 'histoires/objet-chiffon', 'histoires/objet-buisson']
/** Ceux qui brillent se voient de loin ; les autres restent cachés. */
const SHINY = ['chariot', 'canard', 'cor', 'cabine', 'baignoire', 'jukebox', 'bouteille']
export const spottedImg = (id: string, nth: number) => SPOTTED_IMGS[(SHINY.includes(id) ? 0 : 2) + (nth % 2)]
/** À dix heures, un rider signale l'objet. */
export function announceSurprise(s: GameState) {
  const now = surprise(s)
  if (!now || num(s, 'annonce') === s.totalDays) return
  s.content.counters[K + 'annonce'] = s.totalDays
  // Un objet resté sur place est annoncé autrement la fois suivante.
  const times = Math.max(num(s, now.item.id), num(s, 'dit-' + now.item.id))
  s.content.counters[K + 'dit-' + now.item.id] = times + 1
  const nth = Math.floor(Math.abs(s.totalDays) / 2) // un objet un jour sur deux
  const words = tip(s, 'objet')
    ? tipWords(s, 'objet', now.piste)
    : clueFor(now.item.id, times, now.piste) ?? { title: SPOTTED_TITLES[nth % SPOTTED_TITLES.length], text: SPOTTED[nth % SPOTTED.length].replace('{x}', now.piste) }
  s.news.push({ ...words, img: spottedImg(now.item.id, times), minor: true })
}
export function pickSurprise(s: GameState, x: number, y: number, reach: number): { item: Surprise; first: boolean; gems: number; title: string; text: string } | null {
  const now = surprise(s)
  if (!now || s.dayOver > 0 || Math.hypot(now.spot.x - x, now.spot.y - 12 - y) > Math.max(reach, 20)) return null
  const { item } = now, first = !found(s, item.id)
  // tout est trouvé : chaque objet revient avec une étiquette, puis on fait partie du Bureau
  const n = !first && HERE.every((x) => found(s, x.id)) ? tagged(s) : -1, tag = n >= 0 ? TAGS[n] : undefined
  const gems = first ? FOUND_GEMS : n === TAGS.length - 1 ? TAG_LAST_GEMS : MORE_GEMS
  const title = tag?.name ?? item.name, text = first ? item.found : tag?.text ?? (n < 0 ? item.after : PLACED[(n - TAGS.length) % PLACED.length])
  if (n >= 0) s.content.counters[K + 'etiquettes'] = n + 1
  if (n === TAGS.length - 1) addJournal(s, title, text, 'surprises/' + item.id)
  s.content.counters[K + 'jour'] = s.totalDays
  s.content.counters[K + item.id] = num(s, item.id) + 1
  s.gems += gems
  if (first) addJournal(s, `Posé là : ${item.name.charAt(0).toLowerCase()}${item.name.slice(1)}`, `${item.found} ${item.after}`, 'surprises/' + item.id)
  return { item, first, gems, title, text }
}
