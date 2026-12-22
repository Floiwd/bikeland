// Les parcs transmis : qui les a repris, et les cartes postales reçues.
import { formerParks, parkTitle } from '../../game/content/heirs'
import type { GameState } from '../../game/state'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

export function FormerParks({ s }: { s: GameState }) {
  const list = formerParks(s)
  if (!list.length) return null
  return (
    <>
      <h3 className="section">Tes anciens parcs</h3>
      <ul className="journal former">
        {list.map((p) => (
          <li key={p.no}>
            <img src={contentImg(p.heir.img)} alt="" loading="lazy" />
            <div className="grow">
              <b>{fr(parkTitle(p))}</b>
              <span className="muted small">{fr(`Repris par ${p.heir.name}, ${p.heir.about}. Cartes reçues : ${p.cards.length} sur ${p.heir.cards.length}.`)}</span>
              {p.cards.map((c, i) => <span key={i}>{fr(`« ${c} »`)}</span>)}
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
