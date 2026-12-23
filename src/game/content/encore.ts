// « Le rappel » : tous les trois jours, à la scène de concert, un groupe joue une phrase sur quatre instruments, et le joueur la répète.
// La phrase gagne une note à chaque fois. Une fausse note est pardonnée, la deuxième éteint les lumières.
import { isBuilt } from '../sim'
import type { GameState } from '../state'
import { openLodge } from './lodge'
import { HEAD_START } from './returning'

export type Instrument = 'accordeon' | 'flute' | 'harmonica' | 'ukulele'
export const BAND: { id: Instrument; name: string }[] = [
  { id: 'accordeon', name: 'L’accordéon' }, { id: 'flute', name: 'La flûte' }, { id: 'harmonica', name: 'L’harmonica' }, { id: 'ukulele', name: 'Le ukulélé' },
]
export const FIRST = 3 // notes de la première phrase
export const ROUNDS = 6 // la dernière en compte huit
export const PARDON = 1
export const ENCORE_REST = 3 // jours entre deux concerts

const dice = (n: number) => { const x = Math.sin((n + HEAD_START * 500) * 91.177 + 4.3) * 24634.6345; return x - Math.floor(x) }
/** Le morceau du jour : jamais trois fois le même instrument de suite, et les quatre jouent. */
export function song(day: number): number[] {
  for (let n = 0; ; n++) {
    const out = Array.from({ length: FIRST + ROUNDS - 1 }, (_, i) => Math.floor(dice(day * 17 + n * 401 + i) * 4))
    if (new Set(out).size === 4 && !out.some((k, i) => i > 1 && k === out[i - 1] && k === out[i - 2])) return out
  }
}
/** Millisecondes entre deux notes : ça s'accélère un peu à chaque phrase. */
export const beat = (round: number) => 620 - 40 * round
export const encoreGems = (rounds: number) => (rounds >= ROUNDS ? 4 : rounds >= 4 ? 2 : rounds >= 2 ? 1 : 0)

const num = (s: GameState, k: string) => { const v = s.content.counters['rappel-' + k]; return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0 }
const today = (s: GameState) => Math.abs(Math.floor(s.totalDays))
export const encoreOpen = (s: GameState) => isBuilt(s, 'scene')
/** Jours avant le prochain concert, 0 si c'est ce soir. */
export const encoreWait = (s: GameState) => { const last = num(s, 'jour'); return last ? Math.max(0, Math.min(ENCORE_REST, last - 1 + ENCORE_REST - today(s))) : 0 }
export const encoreCount = (s: GameState) => num(s, 'phrases')
/** La plus longue phrase rejouée, en notes ; 0 si aucune. */
export const encoreBest = (s: GameState) => { const r = Math.min(ROUNDS, num(s, 'record')); return r ? FIRST + r - 1 : 0 }

/** Le groupe à l'affiche, chacun son tour (un nouveau groupe va à la fin, avec ses deux confidences dans lodge.ts). `gone` : la fausse note de trop ; `won` : le morceau entier. */
export const GROUPS_ON: { name: string; hello: string; gone: string; won: string }[] = [
  { name: 'Les Rayons voilés', hello: 'On joue tout de travers, mais tous du même côté.', gone: 'C’était faux, et c’était à nous. Tu peux entrer dans le groupe.', won: 'Tout juste ! On ne savait pas que c’était possible, sur ce morceau.' },
  { name: 'Chambre à Air', hello: 'Notre premier album est à plat. Le deuxième tient trois jours.', gone: 'Il y a une fuite dans le refrain. On va le plonger dans une bassine.', won: 'Pas une fuite ! On te garde pour la tournée des parkings.' },
  { name: 'Le Trio à quatre', hello: 'On est quatre depuis que le fan est monté sur scène. Il n’est jamais redescendu.', gone: 'Le quatrième aussi s’est perdu là. Il s’assoit, d’habitude.', won: 'Quatre sur quatre. Enfin, trois. Enfin, tu vois.' },
  { name: 'La Fanfare des freins', hello: 'On fait très peu de bruit, sauf à la fin.', gone: 'On s’est arrêtés net. C’est notre métier.', won: 'Aucun coup de frein ! On ne sait plus comment finir le morceau.' },
  { name: 'Mamie Distorsion', hello: 'Je joue assise. Le public aussi finit assis.', gone: 'Mon chat fait la même erreur. Lui, il la défend.', won: 'Je te laisse mon ampli. Ne dis rien à mes voisins, ils fêtent quelque chose.' },
  { name: 'Les Moustaches alternées', hello: 'On joue un soir sur deux. Ce soir, c’est le bon, on a vérifié.', gone: 'Ce passage-là, on le joue avec la moustache. Il fallait le dire, pardon.', won: 'Tout juste, sans moustache ! On va devoir revoir notre théorie.' },
  { name: 'Radio Garde-Boue', hello: 'Je présente, je chante et je fais la météo. Restez à l’écoute, je n’ai pas d’autre public.', gone: 'Petite coupure d’antenne. On rend le micro aux grillons.', won: 'C’était en direct ! Il y a eu un appel. C’était ma mère, elle est debout.' },
  { name: 'Les Chaises longues', hello: 'Nous ne jouons que des morceaux lents. Celui-ci est rapide, nous nous en excusons.', gone: 'Fausse note. À notre âge, on dit « variation ».', won: 'Tout le morceau ! Nous nous sommes presque levés.' },
  { name: 'Néon Pédale', hello: 'Mes chansons datent de 1987. Mon short aussi. Les deux tiennent encore.', gone: 'Le tube s’arrête là. Il s’est toujours arrêté là, d’ailleurs.', won: 'Le tube en entier ! La dernière fois, j’avais des cheveux. Ah non, je les ai encore.' },
]
export const onStage = (s: GameState) => GROUPS_ON[num(s, 'concerts') % GROUPS_ON.length]
export interface EncoreEnd { rounds: number; gems: number; record: boolean; text: string; band: string; secret: boolean } // secret : une confidence de plus dans la loge
/** `rounds` : phrases rejouées sans faute, de 0 à 6. */
export function finishEncore(s: GameState, rounds: number): EncoreEnd | null {
  if (!encoreOpen(s) || encoreWait(s)) return null
  const n = Math.max(0, Math.min(ROUNDS, Math.floor(rounds))), band = onStage(s), gems = encoreGems(n), record = n > num(s, 'record'), c = s.content.counters
  c['rappel-jour'] = today(s) + 1
  c['rappel-concerts'] = num(s, 'concerts') + 1
  c['rappel-phrases'] = encoreCount(s) + n
  if (record) c['rappel-record'] = n
  const secret = openLodge(s, band.name, n)
  s.gems += gems
  return { rounds: n, gems, record, text: n === ROUNDS ? band.won : band.gone, band: band.name, secret }
}
