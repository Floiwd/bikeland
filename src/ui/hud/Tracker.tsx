// Juste au-dessus de la barre, à portée de pouce : l'alerte la plus urgente et l'objectif en cours.
import { activeObjectives, isDone } from '../../game/objectives'
import { useEngine } from '../context'
import { eur, icon } from '../format'
import { PBar } from '../common/PBar'
import { alerts } from '../alerts'
import { openPanel } from '../panels'
import { goalOf } from '../goal'
import { goTo } from '../goto'
import { haptic } from '../haptics'
import { sfx } from '../audio'

export function Tracker() {
  const e = useEngine()
  const s = e.state
  const alert = alerts(s)[0]
  const act = activeObjectives(s)
  const done = act.find((o) => isDone(s, o))
  const obj = done ?? act[0]
  const [a, b] = obj ? obj.progress(s) : [0, 1]
  return (
    <div className="tracker">
      {alert && (
        <button key={alert.id} className={'pill-alert ' + alert.level} onClick={() => { haptic('light'); alert.run() }}>
          <img src={icon(alert.icon)} alt="" /><span>{alert.text}</span><b>{alert.action}</b>
        </button>
      )}
      {obj && (
        <button key={obj.id + !!done} className={'pill-goal' + (done ? ' done' : '')}
          onClick={() => { if (done) { e.claim(done.id); haptic('success'); sfx('coin') } else { haptic('light'); const g = goalOf(s, obj.id); if (g) goTo(e, g); else openPanel('objectifs') } }}>
          <img src={icon(done ? 'trophee-or' : 'objectifs-liste')} alt="" />
          <span className="grow">
            <span className="goal-title">{obj.title}</span>
            {done ? <span className="goal-gain">+{eur(obj.money)} et {obj.gems} gemmes</span> : <PBar v={a / b} />}
          </span>
          {done ? <b>Prendre</b> : b > 1 && <span className="goal-count">{Math.floor(a).toLocaleString('fr-FR')}/{b.toLocaleString('fr-FR')}</span>}
        </button>
      )}
    </div>
  )
}
