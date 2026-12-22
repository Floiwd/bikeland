// « Les rendez-vous », dans l'onglet Vie : une ligne par activité des trois jours.
import type { Engine } from '../../game/engine'
import { inDays, outings, type Outing } from '../../game/content/outings'
import { haptic } from '../haptics'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

export function Outings({ engine: e }: { engine: Engine }) {
  const list = outings(e.state)
  if (!list.length) return null
  const open: Record<Outing['id'], () => void> = { ciel: () => e.openSky(), saut: () => e.openLeap(), rappel: () => e.openEncore(), rangement: () => e.openTidy(), colis: () => e.openParcels() }
  return (
    <section className="dog games">
      <h3>Les rendez-vous</h3>
      <ul>
        {list.map((o) => (
          <li key={o.id} className={o.wait ? 'done' : ''}>
            <img src={contentImg(o.img)} alt="" />
            <span><b>{o.name}</b><small>{fr(o.wait ? `Prochaine fois ${inDays(o.wait)}.` : o.text)}</small></span>
            {!o.wait && <button className="btn gold" aria-label={`${o.go} : ${o.name}`} onClick={() => { haptic('light'); open[o.id]() }}>{o.go}</button>}
          </li>
        ))}
      </ul>
    </section>
  )
}
