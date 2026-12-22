import { BUILDINGS, CONSTRUCTIBLES, LOTS, type BuildingId } from '../../game/data'
import * as sim from '../../game/sim'
import { useEngine } from '../context'
import { ART, icon, sprite, eur } from '../format'
import { Sheet } from '../common/Sheet'
import { PBar } from '../common/PBar'

export function LotSheet({ id }: { id: string }) {
  const e = useEngine()
  const s = e.state
  const def = LOTS.find((l) => l.id === id)!
  const st = s.lots[id]
  const lvl = sim.parkLevel(s)
  if (st.building && st.buildLeft > 0) {
    const b = BUILDINGS[st.building as BuildingId]
    const total = b.build?.time ?? 1
    const gems = sim.rushCost(s, id)
    return (
      <Sheet title={`Chantier : ${b.name}`} sub={`Encore ${Math.ceil(st.buildLeft)} s`} img={`${ART}chantier.png`} onClose={() => e.select(null)}>
        <PBar v={1 - st.buildLeft / total} />
        <button className="btn gem wide" disabled={s.gems < gems} onClick={() => e.rushBuild(id)}>
          <img src={icon('gemme')} alt="" /> Terminer maintenant · {gems}
        </button>
      </Sheet>
    )
  }
  if (!st.owned) {
    const locked = lvl < def.level
    return (
      <Sheet title="Emplacement à vendre" sub={locked ? `Se débloque au niveau ${def.level}` : 'Achète-le, puis choisis quoi y construire.'} img={`${ART}panneau.png`} onClose={() => e.select(null)}>
        <button className="btn gold wide" disabled={locked || s.money < def.price} onClick={() => e.buyLot(id)}>
          {locked ? <><img src={icon('cadenas')} alt="" /> Niveau {def.level}</> : `Acheter · ${eur(def.price)}`}
        </button>
      </Sheet>
    )
  }
  return (
    <Sheet title="Que construire ici ?" sub="Chaque bâtiment ne se construit qu’une fois." img={`${ART}panneau.png`} onClose={() => e.select(null)}>
      <div className="build-grid">
        {CONSTRUCTIBLES.map((b) => {
          const done = !!sim.lotOf(s, b.id)
          const locked = lvl < b.build.level
          return (
            <button key={b.id} className={'build-card' + (done ? ' done' : locked ? ' locked' : '')}
              disabled={done || locked || s.money < b.build.cost} onClick={() => e.construct(id, b.id)}>
              <img src={sprite(b.id)} alt="" />
              <b>{b.name}</b>
              <span>{done ? 'Déjà construit' : locked ? `Niveau ${b.build.level}` : `${eur(b.build.cost)} · ${b.build.time} s`}</span>
            </button>
          )
        })}
      </div>
    </Sheet>
  )
}

export function ConstruireSheet({ onClose }: { onClose: () => void }) {
  const e = useEngine()
  const s = e.state
  const lvl = sim.parkLevel(s)
  return (
    <Sheet title="Construire" sub="Touche un emplacement pour le voir sur la carte." img={icon('construire')} onClose={onClose}>
      <ul className="list">
        {LOTS.filter((l) => !l.initial).map((l, i) => {
          const st = s.lots[l.id]
          const b = st.building && st.building !== 'parking' ? BUILDINGS[st.building] : null
          const status = b ? (st.buildLeft > 0 ? `Chantier : ${b.name}` : b.name)
            : st.owned ? 'Libre : à construire' : lvl < l.level ? `Niveau ${l.level} requis` : `À vendre · ${eur(l.price)}`
          return (
            <li key={l.id} onClick={() => { e.focusOn(l.x, l.y); e.select({ type: 'lot', lotId: l.id }); if (b && st.buildLeft <= 0) e.select({ type: 'building', id: st.building as BuildingId }) }}>
              <img src={b ? sprite(st.building as BuildingId) : `${ART}panneau.png`} alt="" />
              <div className="grow"><b>Emplacement {i + 1}</b><span className="muted">{status}</span></div>
              {!st.owned && lvl < l.level && <img className="lock" src={icon('cadenas')} alt="" />}
            </li>
          )
        })}
      </ul>
    </Sheet>
  )
}
