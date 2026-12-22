// La légende d'une piste : les chapitres connus, puis ce qu'il faut faire pour entendre la suite.
import { LEGEND_GEMS, legendKnown, legendNext, legendText } from '../../game/content/legends'
import type { GameState } from '../../game/state'
import { fr } from './text'
import './content.css'

export function Legend({ s, id }: { s: GameState; id: string }) {
  const known = legendKnown(s, id)
  const next = legendNext(s, id)
  return (
    <details className="help legend">
      <summary>La légende de la piste, {known}/4</summary>
      {legendText(id).slice(0, known).map((t, i) => <p key={i}>{fr(t)}</p>)}
      {next && <p className="muted small">La suite : {next.charAt(0).toLowerCase() + next.slice(1)}. Elle se raconte le soir, +{LEGEND_GEMS} gemmes.</p>}
    </details>
  )
}
