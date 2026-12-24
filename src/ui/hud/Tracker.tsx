// Juste au-dessus de la barre, à portée de pouce : l'alerte la plus urgente et l'objectif en cours.
import { activeObjectives, isDone } from '../../game/objectives'
import { useEngine } from '../context'
import { eur, icon } from '../format'
import { PBar } from '../common/PBar'
import { alerts } from '../alerts'
import { openPanel } from '../panels'
import { useEffect, useState } from 'react'
import { elementById } from '../../game/data'
import { goalOf, nextSlot } from '../goal'
import { goTo } from '../goto'
import { haptic } from '../haptics'
import { sfx } from '../audio'

/** « Place suivante », quelques secondes après avoir posé un élément : on enchaîne sans viser chaque pastille. */
const NEXT_MS = 9000
function usePlaced() {
  const e = useEngine()
  const at = e.placed?.at ?? 0
  const [, redraw] = useState(0)
  useEffect(() => {
    const left = at + NEXT_MS - Date.now()
    if (left <= 0) return
    const t = setTimeout(() => redraw(at), left)
    return () => clearTimeout(t)
  }, [at])
  if (!e.placed || Date.now() - at >= NEXT_MS) return null
  const { pisteId, slot } = e.placed
  const next = nextSlot(e.state, pisteId, slot)
  return { next, pisteId, undo: e.placed.undo }
}

export function Tracker() {
  const e = useEngine()
  const s = e.state
  const placed = usePlaced()
  const next = placed?.next
  const alert = next || placed?.undo ? undefined : alerts(s)[0]
  const act = activeObjectives(s)
  const done = act.find((o) => isDone(s, o))
  const obj = done ?? act[0]
  const [a, b] = obj ? obj.progress(s) : [0, 1]
  return (
    <div className="tracker">
      {placed && (next || placed.undo) && (
        <div className="pill-row">
          {next && (
            <button key={'place' + next.slot} className="pill-alert next" onClick={() => goTo(e, { to: 'slot', pisteId: placed.pisteId, slot: next.slot })}>
              <img src={icon('pistes')} alt="" /><span>Encore {next.left} place{next.left > 1 ? 's' : ''}</span><b>Suivante</b>
            </button>
          )}
          {placed.undo && (
            <button className="pill-alert undo" aria-label={`Annuler la pose : ${elementById(placed.undo.el).name}`} onClick={() => e.undoPlaced()}>
              {!next && <span>{elementById(placed.undo.el).name}</span>}<b>Annuler</b>
            </button>
          )}
        </div>
      )}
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
