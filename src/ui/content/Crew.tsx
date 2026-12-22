// L'équipe au complet : les gérants engagés, et ceux qu'il reste à rencontrer. Un tap ouvre leur bâtiment.
import { BUILDINGS, type BuildingId } from '../../game/data'
import type { Engine } from '../../game/engine'
import { STAFF } from '../../game/content/staff'
import { isBuilt } from '../../game/sim'
import { haptic } from '../haptics'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

export function Crew({ engine: e }: { engine: Engine }) {
  const s = e.state
  const ids = Object.keys(STAFF) as BuildingId[]
  const hired = ids.filter((id) => s.buildings[id].manager && isBuilt(s, id))
  const free = ids.filter((id) => !hired.includes(id) && isBuilt(s, id))
  return (
    <>
      <h3 className="section">Ton équipe, {hired.length} sur {ids.length}</h3>
      {hired.length + free.length > 0 && (
        <ul className="crew">
          {[...hired, ...free].map((id) => {
            const on = hired.includes(id)
            return (
              <li key={id}>
                <button onClick={() => { haptic('light'); e.select({ type: 'building', id }) }} aria-label={`${on ? STAFF[id]!.name : 'Place libre'}, ${BUILDINGS[id].name}`}>
                  <img className={'staff-face' + (on ? '' : ' off')} src={contentImg('gerants/' + id)} alt="" loading="lazy" />
                  <b>{on ? STAFF[id]!.name : 'Place libre'}</b>
                  <span>{BUILDINGS[id].name}{on && s.buildings[id].mlv ? ` · niv. ${s.buildings[id].mlv}` : ''}</span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
      <p className="muted small">{fr(free.length ? 'Touche une place libre pour engager quelqu’un.' : hired.length < ids.length ? 'Les autres arriveront avec les prochains bâtiments.' : 'Tout le monde est là. Maurice a compté deux fois.')}</p>
    </>
  )
}
