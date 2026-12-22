// « Le grand saut » : tous les trois jours, à l'airbag, un élève saute trois fois. On appuie au bord du tremplin, on garde
// le doigt posé pour tourner, on lâche pour se poser à plat. Yolande note le cri, de un à dix.
import { isBuilt } from '../sim'
import type { GameState } from '../state'
import { PUMPERS } from './pump'

export const LEAPS = 3
export const LEAP_REST = 3 // jours entre deux séances
export const SPIN = 1.35 // tours par seconde tant que le doigt est posé
export const GRACE = 0.1 // secondes d'écart, avant ou après le bord, pour un appel parfait
const FADE = 0.35 // au-delà, l'élan se perd peu à peu
export const CLEAN = 0.13 // écart toléré à l'arrivée, en part de tour
const CROOKED = 0.28

/** L'élan pris au bord, de 0 à 1. `gap` : secondes entre l'appui et le bord ; rien si on n'a pas appuyé. */
export const takeoff = (gap: number | null) => (gap === null ? 0 : Math.min(1, Math.max(0, 1 - (Math.abs(gap) - GRACE) / FADE)))
/** Secondes passées en l'air. Un tour est toujours possible, deux demandent un bon appel. */
export const airTime = (push: number) => 1 + 0.8 * push
export type Landing = 'net' | 'travers' | 'plat'
export interface Leap { push: number; turns: number }
/** Comment on se pose, et le cri que Yolande entend. */
export function landing({ push, turns }: Leap): { how: Landing; full: number; note: number } {
  const full = Math.round(turns), off = Math.abs(turns - full), how = off <= CLEAN ? 'net' : off <= CROOKED ? 'travers' : 'plat'
  if (how === 'plat') return { how, full: 0, note: 1 }
  const note = Math.min(10, 3 + 3 * full + (push === 1 ? 1 : 0))
  return how === 'net' ? { how, full, note } : { how, full: 0, note: Math.max(2, Math.min(5, note - 3)) }
}
export const leapGems = (note: number) => (note >= 10 ? 4 : note >= 9 ? 3 : note >= 6 ? 2 : note >= 4 ? 1 : 0)

const num = (s: GameState, k: string) => { const v = s.content.counters['saut-' + k]; return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0 }
const today = (s: GameState) => Math.abs(Math.floor(s.totalDays))
export const leapOpen = (s: GameState) => isBuilt(s, 'airbag')
/** Jours avant la prochaine séance, 0 si c'est aujourd'hui. */
export const leapWait = (s: GameState) => { const last = num(s, 'jour'); return last ? Math.max(0, Math.min(LEAP_REST, last - 1 + LEAP_REST - today(s))) : 0 }
export const leapTurns = (s: GameState) => num(s, 'tours')
/** Le plus beau cri entendu, de 0 à 10. */
export const leapBest = (s: GameState) => Math.min(10, num(s, 'record'))

const HELLO: Record<string, string> = {
  suzon: 'Je veux tourner deux fois. Mon frère a dit une. Donc deux.',
  bastien: 'J’ai prévenu le bureau que je serais injoignable quelques secondes.',
  fanny: 'Si je crie, c’est de joie. Si je ne crie plus, viens voir.',
  aldebert: 'J’ai préparé un acte de décollage, en trois exemplaires. Signez là.',
  honorine: 'À mon âge, on ne saute plus. On décolle.',
}
/** L'élève de la séance : chacun son tour, d'une séance à l'autre. */
export const leaper = (s: GameState) => { const p = PUMPERS[num(s, 'seances') % PUMPERS.length]; return { id: p.id, name: p.name, hello: HELLO[p.id] } }
/** Le plus beau cri de cet élève, de 0 à 10. */
export const bestOf = (s: GameState, id: string) => Math.min(10, num(s, 'cri:' + id))
/** Le cahier de Yolande : pour chaque élève, le premier vrai cri, puis le dix. */
export const LEAP_BOOK: { id: string; name: string; at: number; title: string; img: string; text: string }[] = ([
  ['suzon', 6, 'Le premier tour de Suzon', 'Six ou sept, dans les aigus. Elle a demandé si son frère avait vu. Il avait vu. Il apprend à compter jusqu’à deux.'],
  ['suzon', 10, 'Suzon, deux fois', 'Dix. « J’avais dit deux. » Son frère a porté le vélo jusqu’à la voiture, sans qu’on lui demande.'],
  ['bastien', 6, 'Bastien décroche', 'Un cri de réunion qui se termine plus tôt. La cravate est arrivée après lui.'],
  ['bastien', 10, 'Bastien, injoignable', 'Dix. Il a rappelé le bureau, toujours assis sur le coussin. Il a dit : « Je vais avoir du retard. Longtemps. »'],
  ['fanny', 6, 'Fanny crie de joie', 'Je suis allée voir quand même. C’était bien de la joie. Il y en avait partout.'],
  ['fanny', 10, 'Fanny, les yeux ouverts', 'Dix. Elle m’a avoué que d’habitude elle les ferme. Cette fois, elle a tout vu, et elle veut revoir.'],
  ['aldebert', 6, 'Aldebert quitte le sol', 'Un cri certifié conforme. Il s’est excusé auprès du coussin, puis il lui a serré un coin.'],
  ['aldebert', 10, 'Aldebert, plus haut que prévu au contrat', 'Dix. Il a dressé le procès-verbal en l’air et l’a signé à l’arrivée. Le coussin a signé aussi, comme témoin.'],
  ['honorine', 6, 'Honorine décolle', 'Très beau cri. Elle ne l’a pas entendu, c’était sa mauvaise oreille. Je le lui ai refait.'],
  ['honorine', 10, 'Honorine en orbite', 'Dix. Son club de jardinage l’attendait en bas avec une banderole. Il y avait encore des racines au bout.'],
] as const).map(([id, at, title, text]) => ({ id, at, title, text, name: PUMPERS.find((p) => p.id === id)!.name, img: `eleves/${id}-${at === 10 ? 'diplome' : 'roule'}` }))

/** Ce que Yolande dit du plus beau cri de la séance : raté, timide, franc, énorme, parfait. */
export const LEAP_TALK: string[][] = [
  ['Je n’ai rien entendu. J’ai cru que c’était un oreiller.', 'Un soupir. Je ne note pas les soupirs, je les respecte.', 'Le coussin a crié plus fort. Il a de l’entraînement.'],
  ['Un petit cri poli. On aurait dit quelqu’un qui retrouve ses lunettes.', 'C’est un cri de bibliothèque. Très propre.', 'Joli saut droit. Maintenant, garde le doigt posé : ça tourne, et ça crie.'],
  ['Un vrai tour, un vrai cri. Le café d’en face a levé la tête.', 'Voilà ! Ça commence dans les pieds et ça sort par le casque.', 'Franc, rond, bien posé. Le cri aussi.'],
  ['Deux tours. J’ai noté, puis j’ai souligné.', 'Un cri à deux étages. Il reste un grenier.', 'Un tout petit peu plus d’élan au bord, et je sors le grand cahier.'],
  ['Dix. J’ai ouvert le grand cahier. Il sentait le neuf.', 'Dix sur dix ! Quelqu’un a répondu de l’autre bout du parc.', 'Un dix. Je m’assieds. Le coussin aussi.'],
]
const rank = (note: number) => (note >= 10 ? 4 : note >= 8 ? 3 : note >= 6 ? 2 : note >= 3 ? 1 : 0)
export interface LeapEnd { best: number; turns: number; gems: number; record: boolean; text: string }
export function finishLeaps(s: GameState, leaps: Leap[]): LeapEnd | null {
  if (!leapOpen(s) || leapWait(s) || !leaps.length) return null
  const marks = leaps.slice(0, LEAPS).map(landing), best = Math.max(...marks.map((m) => m.note)), turns = marks.reduce((n, m) => n + m.full, 0)
  const gems = leapGems(best), record = best > leapBest(s), c = s.content.counters, lines = LEAP_TALK[rank(best)]
  const who = leaper(s).id
  if (best > bestOf(s, who)) c['saut-cri:' + who] = best
  c['saut-seances'] = num(s, 'seances') + 1
  c['saut-jour'] = today(s) + 1
  c['saut-tours'] = leapTurns(s) + turns
  if (record) c['saut-record'] = best
  s.gems += gems
  return { best, turns, gems, record, text: lines[Math.floor(today(s) / LEAP_REST) % lines.length] }
}
