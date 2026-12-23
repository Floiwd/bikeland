// Bureau des objets trouvés : un rider touché du doigt rapporte parfois ce qu'il a ramassé, et le propriétaire finit par se montrer.
import { WORLD_ID, type WorldId } from '../data'
import type { GameState } from '../state'
import { addJournal } from './state'
import { THANKS, THANKS_AFTER, THANKS_GEMS, THANKS_REST } from './thanks'

export interface LostItem { id: string; name: string; found: string; back: string; world?: WorldId } // found : la trouvaille ; back : la restitution
export const ALL_ITEMS: LostItem[] = [
  { id: 'chaussette', name: 'Une chaussette bleue', found: 'Seule, au milieu de la piste, avec l’air d’attendre quelqu’un.', back: 'Un rider est venu la chercher avec l’autre à la main, « pour prouver ».' },
  { id: 'dentier', name: 'Un dentier', found: 'Trouvé à la sortie d’un saut. Il souriait déjà.', back: 'Un vieux monsieur l’a repris sans un mot. Puis il a dit merci, très distinctement.' },
  { id: 'cle', name: 'Une clé et son étiquette', found: 'L’étiquette porte un seul mot, « Garage », ce qui réduit peu les recherches.', back: 'La dame a essayé la clé sur la porte du local. Elle a ouvert. Nous avons changé la serrure.' },
  { id: 'lunettes', name: 'Des lunettes à un seul verre', found: 'Le deuxième verre court toujours.', back: 'Le propriétaire ne nous a pas trouvés tout de suite. Il a d’abord remercié le distributeur.' },
  { id: 'nain', name: 'Un nain de jardin', found: 'Debout au bord de la piste, face à la pente. Personne ne l’a vu arriver.', back: 'Un couple l’a reconnu : il était parti en voyage depuis deux étés. Il a l’air d’avoir bronzé.' },
  { id: 'ourson', name: 'Un ourson casqué', found: 'Casque bien attaché. Il est mieux équipé que la moitié du parking.', back: 'Une petite fille l’a serré très fort, puis elle lui a demandé son temps.' },
  { id: 'sandwich', name: 'Un sandwich entamé', found: 'Une seule bouchée. Quelqu’un a été interrompu en pleine joie.', back: 'Il est revenu, il l’a regardé, il l’a fini. Nous n’avons pas eu le temps d’intervenir.' },
  { id: 'moumoute', name: 'Une moumoute', found: 'Le rider qui l’a rapportée a d’abord essayé de la nourrir.', back: 'Un monsieur très digne a demandé « le chapeau ». Nous lui avons rendu le chapeau.' },
  { id: 'talkie', name: 'Un talkie-walkie', found: 'Il grésille : « Gérard, tu me reçois ? » Personne ici ne s’appelle Gérard.', back: 'Gérard est venu. Il ne recevait pas, en effet.' },
  { id: 'flute', name: 'Une flûte à bec', found: 'Trouvée sous un banc. Le banc semblait soulagé.', back: 'Un élève l’a récupérée. Ses parents, juste derrière lui, faisaient non de la tête.' },
  { id: 'cactus', name: 'Un cactus en pot', found: 'Ramassé avec beaucoup de précautions, puis avec une pince à épiler.', back: 'Il s’appelle Bernard et il suit son propriétaire partout. Bernard a l’air content, pour autant qu’on puisse en juger.' },
  { id: 'noeud', name: 'Un nœud papillon', found: 'Noir, élégant, avec un peu de boue côté gauche.', back: 'Le marié est revenu en courant. La cérémonie commençait dans douze minutes, à quarante kilomètres.' },
  { id: 'masque', name: 'Un masque et un tuba', found: 'Trouvés au point le plus haut du parc.', back: 'La cliente avait lu « grand plongeon » dans la brochure. Elle s’était préparée.' },
  { id: 'canard', name: 'Un canard en plastique', found: 'Il flottait dans une flaque, très à l’aise.', back: 'La station de lavage le réclame. Il paraît qu’il fait partie de l’équipe.' },
  { id: 'carte', name: 'Une carte au trésor', found: 'La croix rouge tombe exactement sur le parking.', back: 'Deux enfants ont creusé avec la permission de l’accueil. Ils ont trouvé le bouchon de vidange.' },
  { id: 'chausson', name: 'Un chausson rose', found: 'Pointure 45. Il a roulé, les crampons ont marqué la semelle.', back: 'Un colosse tatoué l’a repris délicatement. « C’est le gauche, a-t-il dit, c’est le plus confortable. »' },
  { id: 'montre', name: 'Une montre à gousset', found: 'Elle s’est arrêtée à 10 h 10, l’heure du premier café.', back: 'Elle appartenait au grand-père de la cliente. Elle est repartie au premier coup de pouce. La montre aussi.' },
  { id: 'rouleau', name: 'Un rouleau à pâtisserie', found: 'Trouvé au bord d’une bosse étonnamment bien lissée.', back: 'Un shaper l’a repris en rougissant. Il refuse de donner sa technique.' },
  { id: 'gateau', name: 'Un gâteau d’anniversaire', found: 'La bougie est encore allumée. Il n’est donc pas perdu depuis longtemps.', back: 'La fête le cherchait partout. On nous en a laissé une part, et on nous a fait chanter.' },
  { id: 'escarpin', name: 'Un escarpin rouge', found: 'Un seul, sur les marches du départ, un peu après la fermeture.', back: 'Personne n’a pu l’enfiler, sauf la mécano. Elle a dit : « Il était à moi, en fait. »' },
  { id: 'rape', world: 'alpes', name: 'Une râpe et son fromage', found: 'Trouvées ensemble au bord de la bleue. Elles n’ont manifestement jamais été séparées.', back: 'Mme Perrin les cherchait depuis le goûter. Elle a râpé un petit merci dans la main de chacun.' },
  { id: 'accordeon', world: 'alpes', name: 'Un accordéon rouge', found: 'Il a soupiré quand on l’a ramassé. En do majeur.', back: 'Un vieux berger l’a repris et a joué une valse. La file de la caisse a tourné dans le bon sens, pour une fois.' },
  { id: 'moufle', world: 'alpes', name: 'Une moufle à ficelle', found: 'En plein été. La ficelle est longue, l’autre moufle a dû tirer plus fort.', back: 'Un petit garçon est arrivé avec l’autre moufle, déjà enfilée. Il avait traversé la manche de son père pour cela.' },
  { id: 'coucou', world: 'alpes', name: 'Une horloge à coucou', found: 'Le coucou est sorti pendant qu’on la portait. Il a eu l’air aussi surpris que nous.', back: 'L’horlogère l’a remise à l’heure. Le coucou sonne maintenant une minute en avance, « pour ne plus jamais être oublié ».' },
  { id: 'botte', world: 'canyon', name: 'Une botte et son éperon', found: 'Une seule. Son propriétaire a donc fini la piste à cloche-pied, ou à cheval.', back: 'Un cow-boy l’a remise sans s’asseoir, très dignement, en tenant le comptoir, le mur, puis le caissier.' },
  { id: 'harmonica', world: 'canyon', name: 'Un harmonica', found: 'Il restait un peu de blues dedans.', back: 'Son propriétaire a joué trois notes pour vérifier. Un coyote a fait la quatrième.' },
  { id: 'etoile', world: 'canyon', name: 'Une étoile de shérif', found: 'Un peu tordue. Elle a visiblement arrêté quelque chose, mais pas la chute.', back: 'Le shérif l’a récupérée en nous demandant de rester discrets. Il a ensuite payé son forfait au tarif enfant, par erreur.' },
  { id: 'lasso', world: 'canyon', name: 'Un lasso et son fer à cheval', found: 'Le nœud tenait encore une selle de vélo. Pas le vélo.', back: 'La propriétaire s’entraîne à attraper les navettes. Celle de 14 h lui échappe toujours.' },
  { id: 'ukulele', world: 'ile', name: 'Un ukulélé fleuri', found: 'Il lui manque une corde, et il n’a pas l’air de s’en être aperçu.', back: 'La musicienne l’a accordé en marchant. Trois riders l’ont suivie jusqu’à la plage sans s’en rendre compte.' },
  { id: 'palme', world: 'ile', name: 'Une palme jaune', found: 'Trouvée sur la pédale gauche d’un vélo. La droite avait une basket.', back: 'Le plongeur explique qu’il voulait gagner du temps. Il en a perdu beaucoup.' },
  { id: 'coco', world: 'ile', name: 'Une noix de coco avec paille', found: 'Encore à moitié pleine. Le petit parasol, lui, a parfaitement tenu dans la descente.', back: 'Le client l’a reprise, l’a finie, et l’a rapportée vide. « Pour le bureau », a-t-il dit.' },
  { id: 'chemise', world: 'ile', name: 'Une chemise à fleurs', found: 'Pliée au carré sur un rocher, au milieu de la rouge. Quelqu’un avait un plan.', back: 'Tout le personnel l’a essayée avant de la rendre. Le propriétaire en a commandé neuf autres.' },
]
/** Ce qui peut se perdre ici : les objets de partout et ceux de cette montagne. */
export const LOST_ITEMS = ALL_ITEMS.filter((x) => !x.world || x.world === WORLD_ID)
export const FIND_CHANCE = 0.35
export const RETURN_GEMS = 2

const at = (s: GameState, key: string) => {
  const v = s.content.counters[key]
  return Number.isFinite(v) ? v : 0
}
export const isFound = (s: GameState, id: string) => at(s, 'objet:' + id) > 0
export const isReturned = (s: GameState, id: string) => at(s, 'rendu:' + id) > 0

/** Un rider vient d'être touché : au plus une trouvaille par jour, jamais deux fois le même objet. */
export function findItem(s: GameState): LostItem | null {
  if (at(s, 'objet-jour') === s.totalDays || Math.random() >= FIND_CHANCE) return null
  const left = LOST_ITEMS.filter((x) => !isFound(s, x.id))
  if (!left.length) return null
  const x = left[Math.floor(Math.random() * left.length)]
  s.content.counters['objet-jour'] = s.totalDays
  s.content.counters['objet:' + x.id] = s.totalDays
  return x
}
/** Le matin : le propriétaire du plus ancien objet se présente, deux à cinq jours après la trouvaille. */
export function returnItem(s: GameState) {
  const x = LOST_ITEMS.map((x, i) => ({ x, due: at(s, 'objet:' + x.id) + 2 + (i % 4) }))
    .filter(({ x, due }) => isFound(s, x.id) && !isReturned(s, x.id) && due <= s.totalDays)
    .sort((a, b) => a.due - b.due)[0]?.x
  if (!x) return
  s.content.counters['rendu:' + x.id] = s.totalDays
  s.gems += RETURN_GEMS
  const title = `Objet rendu : ${x.name.charAt(0).toLowerCase()}${x.name.slice(1)}`
  s.news.push({ title, text: `${x.back} +${RETURN_GEMS} gemmes.`, img: 'objets/' + x.id })
  addJournal(s, title, x.back, 'objets/' + x.id)
}
export const isThanked = (s: GameState, id: string) => at(s, 'merci:' + id) > 0
export const thanked = (s: GameState) => LOST_ITEMS.filter((x) => isThanked(s, x.id)).length
/** Le matin : le plus ancien propriétaire servi donne de ses nouvelles. Jamais le jour d'une restitution. */
export function thankYou(s: GameState) {
  const c = s.content.counters, last = c['merci-jour']
  if (Number.isFinite(last) && s.totalDays - last < THANKS_REST) return
  const x = LOST_ITEMS.filter((x) => isReturned(s, x.id) && !isThanked(s, x.id)).sort((a, b) => at(s, 'rendu:' + a.id) - at(s, 'rendu:' + b.id))[0]
  if (!x || s.totalDays - at(s, 'rendu:' + x.id) < THANKS_AFTER || LOST_ITEMS.some((y) => at(s, 'rendu:' + y.id) === s.totalDays)) return
  c['merci-jour'] = s.totalDays
  c['merci:' + x.id] = s.totalDays
  s.gems += THANKS_GEMS
  const title = `Un colis au comptoir : ${x.name.charAt(0).toLowerCase()}${x.name.slice(1)}`
  s.news.push({ title, text: `${THANKS[x.id]} +${THANKS_GEMS} gemme.`, img: 'objets/' + x.id, minor: true })
  addJournal(s, title, THANKS[x.id], 'objets/' + x.id)
}
