import { useEngine } from '../context'
import { icon, sprite, satIcon } from '../format'
import { PBar } from '../common/PBar'
import { alerts } from '../alerts'
import { FlowControl, GoButton } from './Progression'
import { placeFor } from '../goal'
import { missingNeeds, queues, services } from '../flow'
import { Where } from '../content/Where'
import * as sim from '../../game/sim'
import { BUILDINGS, PISTES } from '../../game/data'

const loadColor = (l: number) => (l >= 1.5 ? 'var(--red)' : l >= 0.8 ? 'var(--gold-deep)' : undefined)
const loadText = (l: number) => (l >= 1.5 ? 'Saturé' : l >= 0.8 ? 'Chargé' : 'Fluide')

export function FluxPane() {
  const e = useEngine()
  const s = e.state
  const list = alerts(s)
  const miss = missingNeeds(s)
  const svc = services(s)
  const riding = PISTES.filter((p) => s.pistes[p.id].open).map((p) => ({ p, n: s.riders.filter((r) => r.phase === 'riding' && r.pisteId === p.id).length }))
  return (
    <>
      <div className="stats-row">
        <div><img src={icon('riders')} alt="" /><b>{sim.visitors(s)}</b><span>au parc</span></div>
        <div><img src={icon('calendrier')} alt="" /><b>{s.today.riders} / {Math.max(s.today.riders, sim.expectedRiders(s))}</b><span>venus / prévus</span></div>
        <div><img src={satIcon(s.reputation)} alt="" /><b>{Math.round(s.reputation)} %</b><span>satisfaction</span></div>
      </div>

      {list.length > 0 && (
        <>
          <h3 className="section">À régler</h3>
          <ul className="rows">
            {list.map((a) => (
              <li key={a.id} className={a.level}>
                <img src={icon(a.icon)} alt="" />
                <b className="grow">{a.text}</b>
                <button className="btn gold" onClick={a.run}>{a.action}</button>
              </li>
            ))}
          </ul>
        </>
      )}

      <h3 className="section">Où sont les riders</h3>
      <Where s={s} />

      <h3 className="section">Files d’attente</h3>
      <ul className="rows">
        {queues(s).map((q) => (
          <li key={q.id}>
            <button className="row-btn" onClick={() => e.select({ type: 'building', id: q.id })}>
              <img src={sprite(q.id)} alt="" />
              <span className="grow">
                <span className="split"><b>{q.name}</b><em style={{ color: q.load >= 1.5 ? 'var(--red-text)' : undefined }}>{loadText(q.load)}</em></span>
                <PBar v={q.load / 1.5} color={loadColor(q.load)} />
                <span className="muted">{q.waiting} en attente{q.waiting > 0 && ` · ${Math.round(q.wait)} s en moyenne`}{q.load >= 0.8 && ` · ${q.fix}`}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <FlowControl />

      <h3 className="section">Services</h3>
      {svc.length === 0 && <p className="muted">Aucun service pour l’instant. Un café ou des toilettes rendent les riders bien plus contents.</p>}
      <ul className="rows">
        {svc.map((v) => (
          <li key={v.id}>
            <button className="row-btn" onClick={() => e.select({ type: 'building', id: v.id })}>
              <img src={sprite(v.id)} alt="" />
              <span className="grow">
                <span className="split"><b>{v.name}</b><em>{v.used >= v.places ? 'Complet' : `${v.used} / ${v.places} places`}</em></span>
                <PBar v={v.used / v.places} color={loadColor(v.used >= v.places ? 1.5 : v.used / v.places)} />
              </span>
            </button>
          </li>
        ))}
        {miss.map((m) => (
          <li key={m.need} className="conseil">
            <img className="dim" src={sprite(m.building)} alt="" />
            <span className="grow"><b>{BUILDINGS[m.building].name} à construire</b><span className="muted">{m.count} rider{m.count > 1 ? 's' : ''} au parc cherche{m.count > 1 ? 'nt' : ''} {m.label}</span></span>
            {sim.parkLevel(s) >= (BUILDINGS[m.building].build?.level ?? 1) ? <GoButton goal={placeFor(s, m.building)} /> : <span className="muted">Niveau {BUILDINGS[m.building].build?.level}</span>}
          </li>
        ))}
      </ul>

      <h3 className="section">Sur les pistes</h3>
      <div className="chips">
        {riding.map(({ p, n }) => (
          <button key={p.id} className="pick" onClick={() => e.select({ type: 'piste', pisteId: p.id })}><span className={'dot ' + p.level} />{p.name} · {n}</button>
        ))}
      </div>
    </>
  )
}
