// Quand trop d'annonces attendent (souvent à la fermeture), les deux plus importantes passent en entier et les autres tiennent en une seule.
import type { GameState } from '../state'

type News = GameState['news']
export const DIGEST = 'Et aussi au parc'
export const MAX_WAITING = 3
const MAX_LINES = 8
const SEP = ' · '

/** Rien n'est perdu : chaque annonce regroupée reste lisible à sa place (courrier, journal, fiche de la piste…). */
export function condense(news: News): News {
  if (news.length <= MAX_WAITING) return news
  const digest = news.filter((n) => n.title === DIGEST), real = news.filter((n) => n.title !== DIGEST)
  const first = [...real.filter((n) => !n.minor), ...real.filter((n) => n.minor)].slice(0, MAX_WAITING - 1)
  const titles = [...digest.flatMap((n) => n.text.split(SEP)), ...real.filter((n) => !first.includes(n)).map((n) => n.title)]
  return [...first, { title: DIGEST, text: [...new Set(titles)].slice(0, MAX_LINES).join(SEP), img: 'calendrier' }]
}
