// Les bonnes résolutions : du 29 décembre au 17 janvier (dates réelles), le parc en choisit jusqu'à trois, l'une après l'autre.
// Chacune dure sept journées de jeu ; deux écarts sont permis. Une résolution prise se termine même après les dates.
import { PISTES } from '../data'
import { tended } from './care'
import type { GameState } from '../state'
import { caredToday, hasDog } from './dog'
import { regularDay } from './regulars'
import { addJournal } from './state'

export const VOW_DAYS = 7
export const VOW_NEED = 5
export const VOWS_A_YEAR = 3
export const VOW_GEMS = { kept: 5, missed: 1, all: 5 }
export interface Vow {
  id: string; name: string; rule: string; img: string
  held: (s: GameState) => boolean // lu à la fermeture
  open?: (s: GameState) => boolean
  kept: string; missed: string
}
/** Une nouvelle résolution va à la fin : la sauvegarde retient leur rang. */
export const VOWS: Vow[] = [
  { id: 'rateau', name: 'Ratisser avant qu’on le demande', rule: 'Le soir, chaque piste ouverte est à 60 % d’état ou plus, ou a été réparée dans la journée.', img: 'histoires/voeu-rateau',
    held: (s) => PISTES.every((p) => !s.pistes[p.id].open || tended(s, p.id, 60)),
    kept: 'Le râteau n’a jamais été aussi propre. L’équipe l’a accroché au mur, avec un petit cadre autour.',
    missed: 'Le râteau a été retrouvé là où tu l’avais posé en y pensant très fort. Il ne t’en veut pas.' },
  { id: 'sourire', name: 'Soigner tout le monde, même les ronchons', rule: 'La journée finit à 75 % de satisfaction ou plus.', img: 'histoires/voeu-sourire',
    held: (s) => s.today.satisfaction >= 75,
    kept: 'Un ronchon a demandé où l’on pouvait râler. Personne ne savait. Il a pris un abonnement.',
    missed: 'Les ronchons ont tenu bon. L’un d’eux a tout de même souri, puis il a vérifié que personne ne l’avait vu.' },
  { id: 'coffre', name: 'Ne plus laisser déborder un coffre', rule: 'Aucune recette perdue de la journée.', img: 'histoires/voeu-coffre',
    held: (s) => s.today.lost <= 0,
    kept: 'Pas une pièce par terre en une semaine. Maurice a cherché quand même, par habitude.',
    missed: 'Quelques pièces ont roulé jusqu’au virage. Un enfant les a rapportées. Il en manquait une, le prix d’une glace.' },
  { id: 'bonjour', name: 'Prendre des nouvelles des habitués', rule: 'Chaque jour, touche l’habitué du parc sur la carte : il a un cœur au-dessus de la tête.', img: 'histoires/voeu-bonjour',
    held: (s) => s.content.counters[regularDay] === s.totalDays,
    kept: 'Tu sais maintenant qui dort mal, qui a un nouveau vélo et qui a changé de recette. On te demande de tes nouvelles, à toi aussi.',
    missed: 'Ils ont raconté leur semaine au chien. Il a écouté jusqu’au bout, mais il ne répète rien.' },
  { id: 'chien', name: 'Penser au chien d’abord', rule: 'Chaque jour, occupe-toi de lui : Gestion, onglet Vie.', img: 'histoires/voeu-chien', open: hasDog,
    held: caredToday,
    kept: 'Sept jours de promesses tenues. Il a posé sa balle sur tes pieds, la bonne, celle qu’il ne prête pas.',
    missed: 'Il t’a pardonné avant que tu arrives. C’est ce qu’il y a de plus difficile, avec les chiens.' },
  { id: 'tirelire', name: 'Finir la journée plus riche que la veille', rule: 'Le soir, il y a plus d’argent en caisse que la veille au soir.', img: 'histoires/voeu-tirelire',
    held: (s) => s.money > (s.content.counters[K + 'caisse'] ?? Infinity),
    kept: 'La tirelire a pris du ventre. L’équipe lui a trouvé un prénom et un bonnet.',
    missed: 'L’argent est parti dans quelque chose de beau. Tout le monde a trouvé que c’était une excellente mauvaise idée.' },
]
const K = 'resolution:'
const num = (s: GameState, k: string) => { const v = s.content.counters[K + k]; return Number.isFinite(v) && v > 0 ? Math.floor(v) : 0 }
/** L'année à venir, ou en cours en janvier ; 0 hors des dates. */
export const vowYear = (now: Date) => (now.getMonth() === 11 && now.getDate() >= 29 ? now.getFullYear() + 1 : now.getMonth() === 0 && now.getDate() <= 17 ? now.getFullYear() : 0)

export interface VowState { vow: Vow; day: number; held: number }
export function activeVow(s: GameState): VowState | null {
  const vow = VOWS[num(s, 'choix') - 1]
  return vow ? { vow, day: Math.min(num(s, 'jour'), VOW_DAYS), held: Math.min(num(s, 'tenus'), VOW_DAYS) } : null
}
/** Celles de l'année, faites et tenues, pour l'année `y`. */
const count = (s: GameState, y: number) => (num(s, 'annee') === y ? { done: Math.min(num(s, 'faites'), VOWS_A_YEAR), kept: Math.min(num(s, 'reussies'), VOWS_A_YEAR) } : { done: 0, kept: 0 })
export const vowCount = (s: GameState, now: Date) => count(s, vowYear(now) || num(s, 'annee'))
export const vowsKept = (s: GameState) => num(s, 'reussies')
/** Ce que l'on peut encore promettre aujourd'hui. */
export function vowChoices(s: GameState, now: Date): Vow[] {
  const y = vowYear(now)
  if (!y || s.totalDays < 3 || activeVow(s) || count(s, y).done >= VOWS_A_YEAR) return []
  return VOWS.filter((v, i) => (!v.open || v.open(s)) && num(s, 'prise:' + i) !== y)
}
export function takeVow(s: GameState, now: Date, id: string): boolean {
  const i = VOWS.findIndex((v) => v.id === id), y = vowYear(now)
  if (!vowChoices(s, now).some((v) => v.id === id)) return false
  const c = s.content.counters
  if (num(s, 'annee') !== y) { c[K + 'annee'] = y; c[K + 'faites'] = 0; c[K + 'reussies'] = 0 }
  c[K + 'choix'] = i + 1
  c[K + 'prise:' + i] = y
  c[K + 'depuis'] = s.totalDays
  c[K + 'jour'] = 0
  c[K + 'tenus'] = 0
  c[K + 'caisse'] = s.money
  return true
}
/** À la fermeture. */
export function checkVow(s: GameState) {
  const at = activeVow(s), c = s.content.counters
  if (!at) return
  const ok = at.vow.held(s), held = at.held + (ok ? 1 : 0), day = at.day + 1
  c[K + 'caisse'] = s.money
  c[K + 'jour'] = day
  c[K + 'tenus'] = held
  if (day < VOW_DAYS) return
  const kept = held >= VOW_NEED, done = num(s, 'faites') + 1, wins = num(s, 'reussies') + (kept ? 1 : 0)
  c[K + 'choix'] = 0
  c[K + 'faites'] = done
  c[K + 'reussies'] = wins
  const all = done === VOWS_A_YEAR && wins === VOWS_A_YEAR
  const gems = (kept ? VOW_GEMS.kept : VOW_GEMS.missed) + (all ? VOW_GEMS.all : 0)
  s.gems += gems
  const title = kept ? 'Résolution tenue' : 'Une résolution qui a vécu', text = `« ${at.vow.name} » : ${kept ? at.vow.kept : at.vow.missed}`
  s.news.push({ title, text: `${text}${all ? ' Trois sur trois : le notaire a demandé à voir la liste.' : ''} +${gems} gemme${gems > 1 ? 's' : ''}.`, img: at.vow.img })
  addJournal(s, title, text, at.vow.img)
}
/** Une fois par hiver, le jour où la liste s'ouvre pour cette partie. */
export function inviteVow(s: GameState, now: Date) {
  const y = vowYear(now)
  if (!y || num(s, 'annonce') === y || s.dayOver > 0 || !vowChoices(s, now).length) return
  s.content.counters[K + 'annonce'] = y
  s.news.push({ title: 'Les bonnes résolutions', text: 'L’équipe a accroché une feuille blanche au mur. En haut : « Cette année, le parc… » La suite s’écrit dans Gestion, onglet Vie.', img: 'histoires/pageblanche', hint: true })
}
