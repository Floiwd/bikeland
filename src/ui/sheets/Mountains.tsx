import { useState } from 'react'
import { BROCHURES } from '../../game/content/brochure'
import { contentImg } from '../content/img'
import { fr } from '../content/text'
import { haptic } from '../haptics'
import { WORLDS, WORLD_ID, type WorldId } from '../../game/data'
import * as sim from '../../game/sim'
import { useEngine } from '../context'
import { ART, icon } from '../format'

export function Mountains() {
  const e = useEngine()
  const lv = sim.worldLevels()
  lv[WORLD_ID] = sim.parkLevel(e.state)
  const [seen, setSeen] = useState<WorldId>(WORLD_ID)
  const world = WORLDS.find((w) => w.id === seen)!, b = BROCHURES[seen]
  const go = (id: string) => {
    e.save()
    localStorage.setItem('bikeland-world', id)
    location.reload()
  }
  return (
    <>
      <h3 className="section">Montagnes</h3>
      <p className="muted small">Chaque montagne est un parc à part, avec sa propre partie. Chaque autre montagne au niveau 10 donne +15 % d’affluence partout (bonus actuel : +{Math.round((sim.worldBonus() - 1) * 100)}00A0%).</p>
      <div className="worlds">
        {WORLDS.map((w) => {
          const unlocked = sim.worldUnlocked(w.id, lv)
          const here = w.id === WORLD_ID
          return (
            <button key={w.id} className={'world-card' + (here ? ' here' : '') + (!unlocked ? ' locked' : '') + (seen === w.id ? ' seen' : '')} aria-pressed={seen === w.id} onClick={() => { haptic('light'); setSeen(w.id) }}
              style={{ backgroundImage: `url(${ART}thumb-${w.id}.webp)` }}>
              <span className="world-info">
                <b>{w.name}</b>
                <span>{here ? 'Tu es ici' : unlocked ? (lv[w.id] ? `Niveau ${lv[w.id]}` : 'À ouvrir') : w.unlock}</span>
              </span>
              {!unlocked && <img className="world-lock" src={icon('cadenas')} alt="" />}
            </button>
          )
        })}
      </div>
      <section className="dog brochure">
        <div className="dog-head">
          <img src={contentImg('shapers/' + seen)} alt="" />
          <div><h3>{b.host}</h3><p className="muted small">{fr(b.who)}</p><p>{fr(`« ${b.hello} »`)}</p></div>
        </div>
        <ul>{b.sights.map(([img, text]) => <li key={img}><img src={contentImg('histoires/' + img)} alt="" loading="lazy" /><span>{fr(text)}</span></li>)}</ul>
        <p className="small">{fr(`${b.facts} Ses propres animaux, ses habitués et ses histoires.`)}</p>
        {seen === WORLD_ID ? <p className="muted small">Tu es ici.</p>
          : sim.worldUnlocked(seen, lv) ? <button className="btn gold wide" onClick={() => go(seen)}>{lv[seen] ? 'Y aller' : 'Ouvrir ce parc'}</button>
          : <p className="muted small">{fr(`Pour l’ouvrir : ${world.unlock.charAt(0).toLowerCase()}${world.unlock.slice(1)}.`)}</p>}
      </section>
    </>
  )
}
