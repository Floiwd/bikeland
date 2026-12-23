// « Où sont les riders » : chaque étape se touche, et quelqu'un qui s'y trouve vraiment dit ce qu'il pense.
import { useState } from 'react'
import { isInspector } from '../../game/content/guide'
import { riderThought } from '../../game/content/thoughts'
import * as sim from '../../game/sim'
import type { GameState } from '../../game/state'
import { engine } from '../context'
import { whereabouts, whereOf, type Whereabout } from '../flow'
import { satIcon } from '../format'
import { haptic } from '../haptics'
import { closePanel } from '../panels'
import { fr } from './text'

const EMPTY: Record<Whereabout, string> = {
  arrivent: 'Personne en vue sur le chemin. Le panneau de l’entrée se recoiffe.',
  attendent: 'Personne n’attend. Profites-en, cela ne durera pas.',
  montent: 'Personne ne monte. Le chauffeur chante, tant qu’il est seul.',
  roulent: 'Personne sur les pistes. Les virages s’ennuient, ils me l’ont dit.',
  services: 'Personne aux services. Les tasses se reposent.',
  repartent: 'Personne ne repart. C’est plutôt bon signe.',
}

export function Where({ s }: { s: GameState }) {
  const at = whereabouts(s)
  const [who, setWho] = useState<{ stage: Whereabout; id: number; turn: number; text: string } | null>(null)
  const ask = (stage: Whereabout) => {
    haptic('light')
    const there = s.riders.filter((r) => whereOf(r) === stage && !isInspector(s, r))
    const next = there[(there.findIndex((r) => r.id === who?.id) + 1) % there.length] // toucher encore : quelqu'un d'autre
    const turn = next && next.id === who?.id ? who.turn + 1 : 0
    setWho({ stage, id: next?.id ?? -1, turn, text: next ? riderThought(s, next, turn, new Date()) : EMPTY[stage] })
  }
  const r = who && s.riders.find((x) => x.id === who.id)
  return (
    <>
      <div className="where">
        {(Object.keys(at) as Whereabout[]).map((k) => (
          <button key={k} aria-pressed={who?.stage === k} className={(k === 'attendent' && at.attendent > Math.max(6, sim.visitors(s) * 0.35) ? 'hot ' : '') + (who?.stage === k ? 'on' : '')} onClick={() => ask(k)}>
            <b>{at[k]}</b><span>{k}</span>
          </button>
        ))}
      </div>
      {!who ? <p className="muted small">Touche une étape pour écouter quelqu’un qui s’y trouve.</p> : (
        <div className="overheard" aria-live="polite">
          {r && <img src={satIcon(r.sat)} alt="" />}
          <p>{fr(who.text)}</p>
          {r && <button className="btn gold" onClick={() => { haptic('light'); closePanel(); engine.focusOn(r.x, r.y) }}>Voir</button>}
        </div>
      )}
    </>
  )
}
