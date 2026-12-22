// Visiteurs mémorables : le 100e, le 1 000e, le 10 000e… chacun arrive avec sa petite histoire.
import type { GameState } from '../state'
import { addJournal } from './state'

export const MILESTONES: { riders: number; title: string; text: string; gems: number }[] = [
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
const KEY = 'jalon'
/** La scène peinte de chaque visiteur, dans l'ordre de la liste. */
export const milestoneImg = (i: number) => `histoires/jalon-${i + 1}`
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
