// Les parcs transmis : qui les a repris, les cartes postales reçues, puis la visite.
import { formerParks, parkTitle } from '../../game/content/heirs'
import { VISITS, VISIT_GEMS, invited, visitDone } from '../../game/content/visits'
import type { Engine } from '../../game/engine'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

export function FormerParks({ engine: e }: { engine: Engine }) {
  const s = e.state
  const list = formerParks(s)
  if (!list.length) return null
  return (
    <>
      <h3 className="section">Tes anciens parcs</h3>
      <ul className="journal former">
        {list.map((p) => {
          const been = visitDone(s, p), call = VISITS[p.heir.name]
          return (
          <li key={p.no}>
            <img src={contentImg(p.heir.img)} alt="" loading="lazy" />
            <div className="grow">
              <b>{fr(parkTitle(p))}</b>
              <span className="muted small">{fr(`Repris par ${p.heir.name}, ${p.heir.about}. Cartes reçues : ${p.cards.length} sur ${p.heir.cards.length}.`)}</span>
              {been && <div className="visit-done" role="status"><b>{fr(been.title)}</b><span>{fr(been.text)}</span></div>}
              {invited(s, p) && (
                <div className="picks" role="group" aria-label={fr(`Que veux-tu apporter à ${p.heir.name} ?`)}>
                  <p>{fr(`« ${call.ask} » Qu’apportes-tu ? (+${VISIT_GEMS} gemmes)`)}</p>
                  {call.ways.map((w, i) => <button key={w.title} className="choice" onClick={() => e.visitHeir(p.no, i)}><b>{fr(w.pick)}</b></button>)}
                </div>
              )}
              {p.cards.map((c, i) => <span key={i}>{fr(`« ${c} »`)}</span>)}
            </div>
          </li>
          )
        })}
      </ul>
    </>
  )
}
