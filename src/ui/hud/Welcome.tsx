import { useEngine } from '../context'
import { haptic } from '../haptics'
import { sfx } from '../audio'
import { eur, icon } from '../format'

const span = (sec: number) => {
  const m = Math.round(sec / 60)
  return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`
}

export function Welcome() {
  const e = useEngine()
  if (!e.welcome) return null
  return (
    <div className="modal" role="dialog" aria-label="Bon retour">
      <div className="card">
        <img className="card-ico" src={icon('gerant')} alt="" />
        <h2>Bon retour !</h2>
        <p>En {span(e.welcome.seconds)} d’absence, tes gérants ont encaissé</p>
        <p className="big">{eur(e.welcome.gain)}</p>
        <button className="btn gold wide" autoFocus onClick={() => { haptic('success'); sfx('coin'); e.dismissWelcome() }}>Super !</button>
      </div>
    </div>
  )
}
