// Quand trop d'annonces attendent (souvent à la fermeture), les deux plus importantes passent en entier et les autres tiennent en une seule.
import type { GameState } from '../state'

type News = GameState['news']
export const DIGEST = 'Et aussi au parc'
export const MAX_WAITING = 3
/** Au plus tant de découvertes en attente, et tant de secondes réelles entre deux. */
export const MAX_HINTS = 6
export const HINT_GAP = 20
const MAX_LINES = 8
const SEP = ' · '

/** Rien n'est perdu : chaque annonce regroupée reste lisible à sa place (courrier, journal, fiche de la piste…). */
export function condense(all: News): News {
  // ce qui fait découvrir un geste n'est jamais réduit à un titre : on l'apprendrait trop tard, ou jamais
  const hints = all.filter((n) => n.hint).slice(0, MAX_HINTS), news = all.filter((n) => !hints.includes(n))
  if (news.length <= MAX_WAITING) return all
  return [...group(news), ...hints]
}
/** L'annonce à montrer maintenant : les découvertes attendent leur tour, le reste passe entre elles. -1 : rien pour l'instant. */
export const upNext = (news: News, hintReady: boolean) => news.findIndex((n) => hintReady || !n.hint)
function group(news: News): News {
  const digest = news.filter((n) => n.title === DIGEST), real = news.filter((n) => n.title !== DIGEST)
  const first = [...real.filter((n) => !n.minor), ...real.filter((n) => n.minor)].slice(0, MAX_WAITING - 1)
  const titles = [...digest.flatMap((n) => n.text.split(SEP)), ...real.filter((n) => !first.includes(n)).map((n) => n.title)]
  return [...first, { title: DIGEST, text: [...new Set(titles)].slice(0, MAX_LINES).join(SEP), img: 'calendrier' }]
}
