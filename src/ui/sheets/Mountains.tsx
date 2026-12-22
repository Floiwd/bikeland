import { WORLD, WORLDS, WORLD_ID } from '../../game/data'
import * as sim from '../../game/sim'
import { useEngine } from '../context'
import { ART, icon } from '../format'

export function Mountains() {
  const e = useEngine()
  const lv = sim.worldLevels()
  lv[WORLD_ID] = sim.parkLevel(e.state)
  const go = (id: string) => {
    e.save()
    localStorage.setItem('bikeland-world', id)
    location.reload()
  }
  return (
    <>
      <h3 className="section">Montagnes</h3>
      <p className="muted small">Chaque montagne est un parc à part, avec sa propre partie. Chaque autre montagne au niveau 10 donne +15 % d’affluence partout (bonus actuel : +{Math.round((sim.worldBonus() - 1) * 100)} %).</p>
      <div className="worlds">
        {WORLDS.map((w) => {
          const unlocked = sim.worldUnlocked(w.id, lv)
          const here = w.id === WORLD_ID
          return (
            <button key={w.id} className={'world-card' + (here ? ' here' : '') + (!unlocked ? ' locked' : '')} disabled={!unlocked || here} onClick={() => go(w.id)}
              style={{ backgroundImage: `url(${ART}thumb-${w.id}.webp)` }}>
              <span className="world-info">
                <b>{w.name}</b>
                <span>{here ? 'Tu es ici' : unlocked ? (lv[w.id] ? `Niveau ${lv[w.id]} · y aller` : 'Ouvrir ce parc') : w.unlock}</span>
              </span>
              {!unlocked && <img className="world-lock" src={icon('cadenas')} alt="" />}
            </button>
          )
        })}
      </div>
      <p className="muted small">{WORLD.desc}</p>
    </>
  )
}
