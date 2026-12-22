// « Les rendez-vous », dans l'onglet Vie : une ligne par activité des trois jours.
import type { Engine } from '../../game/engine'
import { inDays, outings, type Outing } from '../../game/content/outings'
import { FEAT, SHOW, SHOW_GEMS, showRead, showTotal, showsDone, tickets } from '../../game/content/show'
import { haptic } from '../haptics'
import { contentImg } from './img'
import { Stamps } from './Stamps'
import { fr } from './text'
import './content.css'

export function Outings({ engine: e }: { engine: Engine }) {
  const list = outings(e.state), hand = tickets(e.state), next = hand?.slots.find((x) => !x.on)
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
      <Stamps title="Billets pour le Grand Numéro" card={hand} read={showRead(e.state)} total={showTotal(e.state)} tale="Le Grand Numéro"
        note={`Un rendez-vous réussi en beauté, un billet.${next ? ` Il manque : ${hand!.slots.filter((x) => !x.on).map((x) => FEAT[x.id]).join(', ')}.` : ''} Tous les billets : +${SHOW_GEMS} gemmes${showsDone(e.state) < SHOW.length ? ', et une scène de plus' : showsDone(e.state) < showTotal(e.state) ? ', et une étape de plus' : ''}.`} />
    </section>
  )
}
