// Le carnet de nuit : quand une piste éclairée reste ouverte le soir, il se passe parfois quelque chose que le jour ne voit pas.
import type { GameState } from '../state'
import { hasNight } from '../sim'
import { addJournal } from './state'

/** `clear` : seulement par ciel dégagé. `name` sert de titre à l'annonce et à la carte. */
export interface Night { id: string; name: string; img: string; text: string; clear?: boolean }
export const NIGHTS: Night[] = [
  { id: 'frontale', name: 'La dernière lampe', img: 'histoires/nuit', text: 'Une seule lampe descend encore, très lentement. En bas, trois amis applaudissent chaque virage. C’était sa première nocturne.' },
  { id: 'bougies', name: 'La descente aux lanternes', img: 'histoires/bougies', text: 'Quelqu’un a accroché une lanterne à son guidon. Puis un autre. À vingt heures, la piste ressemblait à une guirlande qui rit.' },
  { id: 'etoiles', name: 'La dame au télescope', img: 'histoires/telescope', clear: true, text: 'Elle s’installe au bord de la piste et prête son télescope à qui passe. Un rider a vu Saturne. Il a oublié de redescendre.' },
  { id: 'guitare', name: 'Trois accords', img: 'histoires/guitare', clear: true, text: 'Il ne connaît que trois accords. Autour du feu, personne n’en demandait un quatrième.' },
  { id: 'bal', name: 'Le bal improvisé', img: 'histoires/concert', text: 'L’accordéon répétait, la file attendait. La file a dansé. Maurice a encaissé en rythme.' },
  { id: 'film', name: 'Le film muet', img: 'histoires/cinema', clear: true, text: 'Le son est tombé en panne à la première minute. Le public a fait les voix. Le méchant avait l’accent du village.' },
  { id: 'thermos', name: 'Le club du thermos', img: 'histoires/premiernuit', text: 'Quatre inconnus se sont assis sur le même tronc pour souffler. Une heure plus tard, ils avaient un nom de club et un trésorier.' },
  { id: 'soupe', name: 'La soupe de minuit moins cinq', img: 'histoires/refuge', text: 'La gardienne du refuge a laissé la porte ouverte et la marmite pleine. Le parc fermait à vingt et une heures. La soupe, non.' },
  { id: 'feu', name: 'Le feu d’artifice d’à côté', img: 'histoires/artifice', text: 'Le village tirait son feu d’artifice. Tous les riders se sont arrêtés au même virage. On l’appelle le balcon, depuis.' },
  { id: 'antenne', name: 'La voix de vingt heures', img: 'histoires/radio', text: 'La radio locale a dédié une chanson « à ceux qui descendent encore ». Toute la file a levé la main.' },
]
export const NIGHT_HOUR = 19 * 60
export const NIGHT_CHANCE = 0.4
export const NIGHT_GEMS = 2
const DAY = 'nuit-jour'

export const hasSeenNight = (s: GameState, id: string) => (s.content.counters['nuit:' + id] ?? 0) > 0
export const nightsSeen = (s: GameState) => NIGHTS.filter((n) => hasSeenNight(s, n.id)).length

/** Une fois par soirée, à 19 h, si le parc est encore ouvert. */
export function nightMoment(s: GameState, rnd: () => number = Math.random): Night | null {
  const c = s.content.counters
  if (s.time < NIGHT_HOUR || s.dayOver > 0 || c[DAY] === s.totalDays || !hasNight(s)) return null
  c[DAY] = s.totalDays
  const clear = s.weather === 'soleil' || s.weather === 'nuageux'
  const list = NIGHTS.filter((n) => !hasSeenNight(s, n.id) && (clear || !n.clear))
  // la première nocturne a toujours son histoire
  if (!list.length || (nightsSeen(s) > 0 && rnd() >= NIGHT_CHANCE)) return null
  const n = list[Math.min(list.length - 1, Math.floor(rnd() * list.length))]
  c['nuit:' + n.id] = s.totalDays
  s.gems += NIGHT_GEMS
  s.news.push({ title: n.name, text: `${n.text} +${NIGHT_GEMS} gemmes.`, img: n.img })
  addJournal(s, n.name, n.text, n.img)
  return n
}
