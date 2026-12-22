import { WEATHER } from '../../game/data'
import { useEngine } from '../context'
import { icon, eur, satIcon } from '../format'

export function DayEnd() {
  const s = useEngine().state
  const d = s.lastDay!
  return (
    <div className="dayend">
      <h2>Fin du jour {d.day}</h2>
      <div className="dayend-grid">
        <div><img src={icon('riders')} alt="" /><b>{d.riders}</b><span>riders</span></div>
        <div><img src={icon('argent')} alt="" /><b>{eur(d.forfaits + d.services)}</b><span>recette</span></div>
        <div><img src={satIcon(d.satisfaction)} alt="" /><b>{d.satisfaction} %</b><span>satisfaction</span></div>
        <div><img src={icon('objectifs')} alt="" /><b>+{d.xp}</b><span>XP</span></div>
      </div>
      {d.lost > 0 && <p className="warn">{eur(d.lost)} perdus : coffres pleins. Récolte plus souvent ou engage des gérants.</p>}
      <p className="muted">Demain : {WEATHER[s.forecast].name}</p>
    </div>
  )
}
