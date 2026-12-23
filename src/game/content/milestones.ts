// Visiteurs mémorables : le 100e, le 1 000e, le 10 000e… chacun arrive avec sa petite histoire, et chaque montagne a les siens.
import { WORLD_ID, type WorldId } from '../data'
import type { GameState } from '../state'
import { addJournal } from './state'

type Milestone = { riders: number; title: string; text: string; gems: number }
const ALPES: Milestone[] = [
  { riders: 100, title: 'Le centième visiteur', text: 'Il s’appelle Lucien, il venait demander son chemin. Il est resté jusqu’à la fermeture.', gems: 3 },
  { riders: 1000, title: 'Le millième visiteur', text: 'Une petite Jade, six ans, casque à licorne. Elle a coupé le ruban avec ses dents, faute de ciseaux.', gems: 5 },
  { riders: 5000, title: '5 000 visiteurs', text: 'Un couple venu fêter ses quarante ans de mariage. Leur premier rendez-vous était une sortie à vélo, sous la pluie.', gems: 6 },
  { riders: 10000, title: '10 000 visiteurs', text: 'C’est le facteur. Il passait tous les matins depuis l’ouverture, sans jamais entrer. Il a posé sa sacoche.', gems: 8 },
  { riders: 50000, title: '50 000 visiteurs', text: 'Une classe entière passe le portail en même temps. Impossible de départager : vingt-six gagnants et vingt-six glaces.', gems: 12 },
  { riders: 100000, title: '100 000 visiteurs', text: 'Lucien, le tout premier centième, est revenu exprès. Il a laissé passer dix personnes dans la file pour tomber juste.', gems: 20 },
  { riders: 500000, title: 'Un demi-million de visiteurs', text: 'Jade a grandi, son casque aussi. Elle travaille à la caisse cet été et c’est elle qui a tendu le ticket.', gems: 30 },
  { riders: 1000000, title: 'Le millionième visiteur', text: 'Il a demandé si c’était une blague. Puis il a vu la fanfare, le gâteau et toute la vallée derrière la barrière.', gems: 50 },
  { riders: 5000000, title: 'Cinq millions de visiteurs', text: 'Ils ont tous allumé leur lampe en même temps, du sommet au portail. Vu d’en haut, on aurait dit une rivière qui rentrait chez elle.', gems: 80 },
]
/** Mêmes caps et mêmes gains ailleurs : seuls les visiteurs changent. */
const told = (texts: string[], first = ALPES[0].title): Milestone[] => ALPES.map((m, i) => ({ ...m, title: i ? m.title : first, text: texts[i] }))
export const MILESTONES_OF: Record<WorldId, Milestone[]> = {
  alpes: ALPES,
  canyon: told([
    'Elle s’appelle Dakota, son camion a rendu l’âme devant le portail. Le garagiste est venu. Le camion est réparé, elle est encore là.',
    'Un petit Wyatt, sept ans, éperons en carton. Il a voulu couper le ruban au lasso. Il a fallu neuf essais et une paire de ciseaux.',
    'Deux sœurs fâchées depuis vingt ans arrivent au portail à la même minute. Il restait un seul ticket numéro 5 000. Elles l’ont partagé.',
    'C’est le conducteur de la diligence. Il jurait que deux roues ne suffisent pas. Il a mis le casque par-dessus son chapeau, et il s’est tu.',
    'Tout un rodéo passe le portail : quarante cavaliers, et pas un cheval. Ils ont demandé où l’on attache les vélos.',
    'Dakota, la toute première centième, est revenue avec le même camion. Il est tombé en panne au même endroit. Elle jure que non, pas exprès.',
    'Wyatt a grandi, ses éperons aussi. Il ratisse les pistes cet été, et ce ruban-là, il l’a coupé du premier coup.',
    'Il voulait seulement un verre d’eau. On lui a donné le verre, une médaille, une fanfare et un cactus. Il a bu, puis il a demandé pourquoi.',
    'Au coucher du soleil, tout le monde a crié merci. Le canyon a répondu cinq fois, de moins en moins fort. La dernière, on a tous tendu l’oreille.',
  ], 'La centième visiteuse'),
  ile: told([
    'Il s’appelle Kahu, il attendait le bateau du retour. Il l’a laissé partir. Puis le suivant. Puis celui de mardi.',
    'Une petite Maïna, six ans, palmes aux pieds. Elle a coupé le ruban avec une pince de crabe. Le crabe était d’accord, il tenait l’autre bout.',
    'Une grand-mère et ses onze petits-enfants. Elle a payé pour douze, puis elle est partie devant. On ne l’a rattrapée qu’au goûter.',
    'C’est la dame du phare d’en face. Elle regardait les pistes à la jumelle depuis l’ouverture. Elle a dit : « C’est plus grand de près. »',
    'Une noce entière descend du bateau, avec le gâteau et l’orchestre. Ils s’étaient trompés d’île. Personne n’a osé le dire à la mariée, qui le savait.',
    'Kahu, le tout premier centième, est assis sur le quai. Il accueille les gens. Il n’a toujours pas repris le bateau, et on a gardé sa valise.',
    'Maïna a grandi. Elle conduit la navette du port, et elle klaxonne chaque fois devant la pince de crabe, encadrée à l’entrée.',
    'Il est arrivé avec le mal de mer. On lui a passé un collier de fleurs, puis trois cents. On ne voyait plus que ses yeux, et ils riaient.',
    'Le soir, chacun a posé une lanterne sur l’eau. Le lagon les a gardées toute la nuit. Au matin, il les avait rangées le long de la plage.',
  ]),
}
export const MILESTONES = MILESTONES_OF[WORLD_ID]
const KEY = 'jalon'
/** La scène peinte de chaque visiteur, dans l'ordre de la liste. */
export const milestoneImg = (i: number, world: WorldId = WORLD_ID) => `histoires/jalon-${world === 'alpes' ? '' : world + '-'}${i + 1}`
export const milestonesSeen = (s: GameState) => { const n = s.content.counters[KEY]; return Number.isFinite(n) ? n : 0 }

/** Le soir : annonce le dernier cap franchi. Une ancienne partie déjà loin n'en reçoit qu'un. */
export function checkMilestones(s: GameState) {
  const reached = MILESTONES.filter((m) => s.stats.riders >= m.riders).length
  if (reached <= (s.content.counters[KEY] ?? 0)) return
  s.content.counters[KEY] = reached
  const m = MILESTONES[reached - 1]
  s.gems += m.gems
  s.news.push({ title: m.title, text: `${m.text} +${m.gems} gemmes.`, img: milestoneImg(reached - 1) })
  addJournal(s, m.title, m.text, milestoneImg(reached - 1))
}
