import { useEngine } from '../context'
import { RECAP_GOAL, withinReach } from '../goal'
import { goTo } from '../goto'
import { openPanel } from '../panels'
import { Modal } from '../common/Modal'
import { haptic } from '../haptics'
import { sfx } from '../audio'
import { absenceNote } from '../../game/content/absence'
import { recap } from '../../game/content/recap'
import { contentImg } from '../content/img'
import { fr } from '../content/text'
import '../content/content.css'
import { eur, icon } from '../format'

const span = (sec: number) => {
  const m = Math.round(sec / 60)
  return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`
}

export function Welcome() {
  const e = useEngine()
  if (!e.welcome) return null
  const note = absenceNote(e.state, e.welcome.seconds)
  const todo = recap(e.state)
  const close = () => { haptic('success'); sfx('coin'); e.dismissWelcome() }
  const reach = withinReach(e.state)
  return (
    <Modal label="Bon retour" className="welcome-back" onClose={close}>
      {note ? <img className="staff-face big" src={contentImg('gerants/' + note.id)} alt="" /> : <img className="card-ico" src={icon('gerant')} alt="" />}
      <h2>Bon retour !</h2>
      <p>En {span(e.welcome.seconds)} d’absence, {e.state.content.parkName ? fr(`les gérants de « ${e.state.content.parkName} »`) : 'tes gérants'} ont encaissé</p>
      <p className="big">{eur(e.welcome.gain)}</p>
      {note && <div className="staff-word left"><p>{fr(`« ${note.text} »`)}</p><p className="muted small">Mot de {note.from}, laissé sur ton bureau</p></div>}
      {todo.length > 0 && (
        <ul className="recap" aria-label="Où tu en étais">
          {todo.map((x) => {
            const goal = RECAP_GOAL[x.id], inside = <><img src={contentImg(x.img)} alt="" /><span>{fr(x.text)}</span></>
            return <li key={x.id}>{goal ? <button onClick={() => { close(); goTo(e, goal) }}>{inside}<em>Voir</em></button> : inside}</li>
          })}
        </ul>
      )}
      <button className="btn gold wide" onClick={close}>Super !</button>
      {reach > 0 && <button className="btn ghost wide" onClick={() => { close(); openPanel('construire', undefined, 'batiments') }}>{reach > 1 ? `${reach} bâtiments à améliorer` : '1 bâtiment à améliorer'}</button>}
    </Modal>
  )
}
