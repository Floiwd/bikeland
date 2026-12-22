import { BUILDINGS, type BuildingId } from '../../game/data'
import * as sim from '../../game/sim'
import { useEngine } from '../context'
import { icon, sprite, eur } from '../format'
import { Sheet } from '../common/Sheet'
import { offlineMaxSeconds } from '../../game/progress'
import { ManagerTraining, StoreBuilding } from './Progression'
import { PBar } from '../common/PBar'

const num = (v: number) => v.toLocaleString('fr-FR')

export function BuildingSheet({ id }: { id: BuildingId }) {
  const e = useEngine()
  const s = e.state
  const def = BUILDINGS[id]
  const bs = s.buildings[id]
  const lot = sim.lotOf(s, id)
  const cap = def.managerCost ? sim.capOf(s, id) : 0
  const queue = id === 'caisse' ? s.caisseQueue.length : id === 'navette' ? s.navetteQueue.length
    : s.liftQueues[id]?.length ?? (s.serviceSlots[id]?.length ?? 0)
  return (
    <Sheet title={def.name} sub={def.desc} img={sprite(id)} onClose={() => e.select(null)}>
      <div className="level-line">
        <span className="lvl-pill">Niveau {1 + Object.values(bs.levels).reduce((a, v) => a + v, 0)} / {1 + def.upgrades.reduce((a, u) => a + u.costs.length, 0)}</span>
        {bs.lastDayRevenue > 0 && <span className="muted">≈ {eur((bs.lastDayRevenue * 60) / 245)}/min</span>}
      </div>
      <div className="stats-row">
        <div><b>{eur(bs.todayRevenue)}</b><span>aujourd’hui</span></div>
        <div><b>{eur(bs.lastDayRevenue)}</b><span>hier</span></div>
        <div><b>{queue}</b><span>{id === 'caisse' || id === 'navette' || id === 'telesiege' || id === 'teleski' ? 'en file' : 'clients'}</span></div>
      </div>
      {def.managerCost && !bs.manager && (
        <div className="pending">
          <div><b>Coffre : {eur(bs.pending)}</b> <span className="muted">/ {eur(cap)}</span><PBar v={bs.pending / cap} color={bs.pending >= cap ? '#e5533d' : undefined} /></div>
          <button className="btn gold" disabled={bs.pending < 1} onClick={() => e.collect(id)}>Récolter</button>
        </div>
      )}
      <ul className="rows">
        {def.upgrades.map((u) => {
          const lvl = bs.levels[u.id]
          const max = lvl >= u.costs.length
          const cost = u.costs[lvl]
          return (
            <li key={u.id}>
              <img src={icon('upgrade')} alt="" />
              <div className="grow">
                <b>{u.name}</b>
                <span className="muted">{num(u.values[lvl])}{u.unit}{!max && <> → <b className="up">{num(u.values[lvl + 1])}{u.unit}</b></>}</span>
                {u.costs.length <= 5
                  ? <span className="dots">{u.costs.map((_, i) => <i key={i} className={i < lvl ? 'on' : ''} />)}</span>
                  : <span className="lvl-bar"><PBar v={lvl / u.costs.length} /><em>{lvl}/{u.costs.length}</em></span>}
              </div>
              <button className="btn green" disabled={max || s.money < cost} onClick={() => e.buyUpgrade(id, u.id)}>{max ? 'Max' : eur(cost)}</button>
            </li>
          )
        })}
      </ul>
      {def.managerCost && (
        <div className="manager">
          <img src={icon('gerant')} alt="" />
          {bs.manager ? (
            <p className="grow"><b>{def.managerName}</b><br /><span className="muted">Encaisse automatiquement, même hors ligne ({offlineMaxSeconds(s) / 3600} h max).</span></p>
          ) : (
            <>
              <p className="grow"><b>{def.managerName}</b><br /><span className="muted">Récolte à ta place et gagne hors ligne.</span></p>
              <button className="btn green" disabled={s.money < def.managerCost} onClick={() => e.hireManager(id)}>{eur(def.managerCost)}</button>
            </>
          )}
        </div>
      )}
      <ManagerTraining id={id} />
      <StoreBuilding id={id} />
      {lot && (
        <button className="btn ghost wide" onClick={() => { e.focusOn(lot.x, lot.y); e.select(null) }}>
          Voir sur la carte
        </button>
      )}
    </Sheet>
  )
}
