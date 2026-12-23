// La finale en direct : entre le départ et le podium, le classement bouge à chaque passage et Papi Roger commente au micro.
// L'arrivée est tirée au départ de la finale, avec les mêmes chances qu'avant : ce qu'on voit mène vraiment au podium.
import { PISTES } from '../data'
import type { GameState } from '../state'
import { finalStarted, startList } from './coach'
import { myProno } from './pronos'
import { formatOf, runRace, type Pro } from './races'
import { count } from './state'
import { parkTeam, teamRider } from './team'

export const LIVE_START = 14.5 * 60 // 14 h 30
export const LIVE_END = 16 * 60
export const LIVE_STEPS = 6
/** Part du classement final déjà jouée à chaque passage : le reste peut encore basculer. */
const SETTLED = [0, 0.25, 0.42, 0.58, 0.74, 0.9]
export const BELL_GOAL = 4 // passages encouragés pour que la cloche soit remarquée
export const BELL_GEMS = 1

/** Le passage de chaque aménagement, tel que Roger le dit au micro. */
export const PASSAGE: Record<string, string> = {
  virage: 'dans le virage relevé', bosses: 'dans les bosses', passerelle: 'sur la passerelle', table: 'sur la table de saut', rockgarden: 'dans les rochers',
  stepdown: 'au step-down', northshore: 'sur le northshore', wallride: 'sur le wallride', drop: 'au drop', gap: 'au-dessus du gap', gue: 'dans le gué',
  baleine: 'sur le dos de baleine', racines: 'dans les racines', tunnel: 'dans le tunnel', bascule: 'sur la bascule', hip: 'sur le hip', escalier: 'dans l’escalier de granit',
  spirale: 'dans la spirale', rampe: 'sur la grande rampe', rondin: 'sur le rondin', bol: 'dans le bol', quarter: 'sur le quarter', dalle: 'sur la grande dalle',
  pont: 'sur le pont suspendu', arete: 'sur l’arête', tremplin: 'sur le petit tremplin', toboggan: 'dans le toboggan de terre', cascade: 'sous la cascade',
}
const START = [
  (a: string) => `Et c’est parti ! ${a} jaillit en tête. Moi, j’ai renversé mon café.`,
  (a: string) => `Départ donné ! ${a} devant, mes lunettes derrière.`,
  (a: string) => `Ils sont lancés ! ${a} mène déjà. On m’a dit de ne pas crier. Je crie.`,
]
const LEAD = [
  (a: string, at: string) => `Oh là là ! ${a} prend la tête ${at} !`,
  (a: string, at: string) => `${a} passe devant ${at} ! Vous avez vu ? Moi non plus, j’ai cligné.`,
  (a: string, at: string) => `Changement en tête ${at} ! ${a} ! En 1974, on appelait ça de la sorcellerie.`,
  (a: string, at: string) => `Et ${a} double ${at}, sans même dire pardon !`,
]
const HOLD = [
  (a: string, at: string, b: string) => `${a} tient bon ${at}. ${b} lui souffle dans le cou.`,
  (a: string, at: string, b: string) => `Toujours ${a} ${at}. ${b} attend son heure, comme moi à la caisse.`,
  (a: string, at: string, b: string) => `${a} reste devant ${at}. ${b} prépare quelque chose, je connais ce regard.`,
]
const LAST = [
  (a: string, b: string) => `Dernière ligne droite ! ${a}, ${b} ! ${a}, ${b} ! Je ne respire plus !`,
  (a: string, b: string) => `On voit l’arrivée ! ${a} devant, ${b} juste derrière. Que quelqu’un tienne mon béret !`,
]

const num = (s: GameState, key: string) => {
  const v = s.content.counters['direct:' + key]
  return Number.isFinite(v) ? v : 0
}
const today = (s: GameState) => (s.competition && !s.competition.done && s.competition.day === s.totalDays ? s.competition : null)
/** Tirage reproductible à partir d'un numéro. */
function dice(seed: number) {
  let n = seed >>> 0
  return () => {
    n = (n + 0x6d2b79f5) >>> 0
    let t = Math.imul(n ^ (n >>> 15), 1 | n)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Le départ de la finale est donné : l'arrivée est tirée, les pronostics sont clos. */
export function startFinal(s: GameState, rnd: () => number = Math.random): boolean {
  if (!today(s) || s.time < LIVE_START || s.time >= LIVE_END || finalStarted(s)) return false
  const c = s.content.counters
  c['direct:jour'] = s.totalDays
  c['direct:tirage'] = Math.floor(rnd() * 1e9)
  c['direct:coups'] = 0
  c['direct:cloche'] = -1
  return true
}
export const isLive = (s: GameState) => finalStarted(s) && s.time >= LIVE_START && s.time < LIVE_END
/** Le classement à l'arrivée, ou rien si la finale n'a pas été lancée (journée passée d'un coup). */
export const finalOrder = (s: GameState): Pro[] | null =>
  finalStarted(s) ? runRace(s.competition!.format, dice(num(s, 'tirage')), parkTeam(s), startList(s)) : null

export interface Passage { step: number; order: string[]; say: string }
const orderAt = (order: Pro[], seed: number, step: number): string[] => {
  const base = dice(seed + 17), wobble = dice(seed + 101 * (step + 1)), w = SETTLED[step]
  return order
    .map((p, i) => ({ name: p.name, v: i * w + (base() * 0.75 + wobble() * 0.25) * (order.length - 1) * (1 - w) }))
    .sort((a, b) => a.v - b.v)
    .map((x) => x.name)
}
/** Tous les classements de la finale : un par passage, puis l'arrivée. */
export function liveOrders(s: GameState): string[][] | null {
  const final = isLive(s) ? finalOrder(s) : null
  if (!final) return null
  const seed = num(s, 'tirage')
  return [...Array.from({ length: LIVE_STEPS }, (_, step) => orderAt(final, seed, step)), final.map((p) => p.name)]
}
/** Ce qui se passe en ce moment : le classement au dernier passage et la phrase de Roger. */
export function livePassage(s: GameState): Passage | null {
  const final = isLive(s) ? finalOrder(s) : null
  if (!final) return null
  const seed = num(s, 'tirage')
  const step = Math.max(0, Math.min(LIVE_STEPS - 1, Math.floor(((s.time - LIVE_START) / (LIVE_END - LIVE_START)) * LIVE_STEPS)))
  const order = orderAt(final, seed, step)
  const pick = <T,>(l: T[]) => l[(seed + step) % l.length]
  if (step === 0) return { step, order, say: pick(START)(order[0]) }
  if (step === LIVE_STEPS - 1) return { step, order, say: pick(LAST)(order[0], order[1]) }
  const slots = s.pistes[s.competition!.pisteId]?.slots ?? []
  const el = slots[Math.floor(((step - 1) / (LIVE_STEPS - 2)) * slots.length)]
  const at = (el && PASSAGE[el]) || 'là où il n’y a rien'
  const before = orderAt(final, seed, step - 1)[0]
  return { step, order, say: before === order[0] ? pick(HOLD)(order[0], at, order[1]) : pick(LEAD)(order[0], at) }
}

/** Les coureurs que le joueur suit : son pronostic, son parrainage et les stars du parc. */
export function followed(s: GameState, order: string[]): { name: string; place: number }[] {
  const names = new Set([myProno(s), s.content.championship.sponsored, ...order.filter((n) => teamRider(n))])
  return order.flatMap((name, i) => (names.has(name) ? [{ name, place: i + 1 }] : []))
}

/** La cloche du bord de piste : un coup par passage. */
export const canRing = (s: GameState) => { const p = livePassage(s); return !!p && num(s, 'cloche') !== p.step }
export function ring(s: GameState): boolean {
  const p = livePassage(s)
  if (!p || num(s, 'cloche') === p.step) return false
  s.content.counters['direct:cloche'] = p.step
  count(s, 'direct:coups')
  count(s, 'cloche')
  return true
}
export const rings = (s: GameState) => (finalStarted(s) ? num(s, 'coups') : 0)
/** À l'arrivée : le vainqueur remercie qui a sonné assez souvent. À appeler avant de clore la course. */
export function bellThanks(s: GameState, winner: string): string {
  if (rings(s) < BELL_GOAL) return ''
  s.gems += BELL_GEMS
  return ` ${winner} a entendu ta cloche jusqu’à l’arrivée : +${BELL_GEMS} gemme.`
}
export const liveTitle = (s: GameState) => {
  const c = s.competition
  return c ? `${formatOf(c.format).name}, ${PISTES.find((p) => p.id === c.pisteId)?.name ?? ''}` : ''
}
