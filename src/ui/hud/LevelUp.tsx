import { useEngine } from '../context'
import { ART, icon, sprite } from '../format'
import { haptic } from '../haptics'
import { openPanel } from '../panels'
import { unlocksBetween } from '../unlocks'

export function LevelUp({ up }: { up: { from: number; to: number; gems: number } }) {
  const e = useEngine()
  const list = unlocksBetween(up.from, up.to)
  const close = () => { haptic('light'); e.dismissLevelUp() }
  return (
    <div className="modal" role="dialog" aria-label={`Niveau ${up.to} atteint`}>
      <div className="card level-up">
        <div className="big-medal">{up.to}</div>
        <h2>Niveau {up.to} !</h2>
        <span className="gain"><img src={icon('gemme')} alt="" />+{up.gems} gemmes</span>
        {list.length > 0 && (
          <>
            <p className="muted">Débloqué dans ton parc</p>
            <div className="unlocks">
              {list.map((u) => <div key={u.key}><img src={u.building ? sprite(u.building) : u.element ? `${ART}${u.element}.png` : icon(u.icon!)} alt="" /><b>{u.name}</b><span>{u.kind}</span></div>)}
            </div>
          </>
        )}
        <button className="btn gold wide" onClick={close}>Continuer</button>
        {list.some((u) => u.building || u.key === 'lots') && <button className="btn ghost wide" onClick={() => { close(); openPanel('construire') }}>Construire</button>}
      </div>
    </div>
  )
}
