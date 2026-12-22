// Livre d'or : les derniers avis des riders.
import { averageStars } from '../../game/content/guestbook'
import type { GameState } from '../../game/state'
import { contentImg } from './img'
import './content.css'

const Stars = ({ n }: { n: number }) => (
  <span className="rating" role="img" aria-label={`${n} sur 5`}>{[1, 2, 3, 4, 5].map((i) => <img key={i} className={i <= n ? '' : 'off'} src={contentImg('ico-star')} alt="" />)}</span>
)
export function Guestbook({ s }: { s: GameState }) {
  const book = s.content.guestbook
  if (!book.length) return null
  return (
    <>
      <h3 className="section">Livre d’or · {averageStars(s).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} sur 5</h3>
      <ul className="reviews">
        {book.slice(0, 6).map((r) => <li key={r.day + r.id}><div><b>{r.name}</b><Stars n={r.stars} /></div><p>{r.text}</p></li>)}
      </ul>
    </>
  )
}
