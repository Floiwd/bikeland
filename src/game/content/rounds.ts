// « Le tour du parc » : tout ce qui se touche sur la carte aujourd'hui, réuni en une liste. Le tour complet est récompensé.
import { GROUPS } from '../bookings'
import { FAUNA_LEVEL, photoToday, sighting } from './animals'
import { ASK_FROM, ASK_HOUR, askToday } from './askers'
import { GROUP_PHOTOS, PHOTO_WAIT, groupPhotos, photoShot } from './groupPhoto'
import { toursDone } from './memoirs'
import { REGULAR_FROM, REGULAR_HOUR, regularDay, regularToday } from './regulars'
import { SURPRISE_HOUR, SURPRISE_LEVEL } from './surprises'
import { levelOf } from '../data'
import type { GameState } from '../state'

/** `sign` : ce que l'on cherche des yeux sur la carte. `from` : l'heure à partir de laquelle c'est là. */
export interface Round { id: string; label: string; sign: string; from: number; done: boolean }
export const ROUND_GEMS = 3
const DAY = 'tour-jour'

export function rounds(s: GameState): Round[] {
  const out: Round[] = [], lv = levelOf(s.xp), counters = s.content.counters, today = s.totalDays
  if (today >= REGULAR_FROM) {
    const who = regularToday(s)
    out.push({ id: 'habitue', label: who ? `Parler à ${who.name}` : 'Parler à l’habitué du jour', sign: 'un cœur au-dessus de la tête', from: REGULAR_HOUR, done: counters[regularDay] === today })
  }
  if (lv >= FAUNA_LEVEL) out.push({ id: 'animal', label: 'Photographier l’animal du jour', sign: sighting(s)?.spot.hint ?? 'quelque part sur la carte', from: 0, done: !!photoToday(s) })
  if (lv >= SURPRISE_LEVEL && today % 2) out.push({ id: 'objet', label: 'Ramasser l’objet oublié', sign: 'au bord d’une piste', from: SURPRISE_HOUR, done: counters['surprise:jour'] === today })
  for (const b of s.bookings.accepted) {
    if (b.day !== today || !GROUP_PHOTOS[b.type]) continue
    const g = GROUPS.find((x) => x.id === b.type)!, done = photoShot(s, b.type)
    if (!done && (groupPhotos(s, b.type) >= 3 || (b.arrived && b.left <= 0))) continue // tout est encadré, ou le groupe est reparti
    if (!out.some((x) => x.id === 'photo-' + b.type)) out.push({ id: 'photo-' + b.type, label: `Photo de groupe : ${g.name}`, sign: 'un visage souriant au-dessus de la tête', from: g.hour * 60 + PHOTO_WAIT, done })
  }
  if (today >= ASK_FROM) out.push({ id: 'question', label: 'Renseigner un visiteur', sign: 'un visage perplexe au-dessus de la tête', from: ASK_HOUR, done: !askToday(s) })
  return out
}
/** Le tour compte à partir de deux rencontres : un premier jour trop calme ne rapporte rien. */
export const roundsPaid = (s: GameState) => s.content.counters[DAY] === s.totalDays
export const roundsReady = (s: GameState) => { const l = rounds(s); return l.length > 1 && l.every((x) => x.done) && !roundsPaid(s) }
export function claimRounds(s: GameState): number {
  if (!roundsReady(s)) return 0
  s.content.counters[DAY] = s.totalDays
  s.content.counters.tours = toursDone(s) + 1
  s.gems += ROUND_GEMS
  return ROUND_GEMS
}
/** Le mot de Papi Roger une fois le tour fini, quand ses mémoires sont terminés. */
const WORDS = [
  'Tout vu, tout salué. Moi, à ta place, je m’assiérais. À la mienne aussi, d’ailleurs.',
  'Un parc, ça se visite tous les jours, comme une grand-mère.',
  'Tu connais tout le monde, maintenant. Méfie-toi : on va t’inviter à dîner.',
  'Le tour est fait. Les pistes n’ont pas bougé, mais elles ont l’air plus contentes.',
  'De mon temps, je faisais le tour à pied. J’arrivais le lendemain. J’avais donc deux jours d’avance.',
  'Rien n’a échappé à ton œil. Sauf ma casquette. Elle est sur ma tête ? Alors, rien.',
  'Tu as dit bonjour à tout le monde. C’est la moitié du métier. L’autre moitié, c’est la caisse.',
]
export const roundsWord = (s: GameState) => WORDS[s.totalDays % WORDS.length]
