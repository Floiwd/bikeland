// Onglet Bilan : pourquoi il y a du monde aujourd'hui, ou pas.
import { crowdReasons } from '../../game/content/crowdReasons'
import type { GameState } from '../../game/state'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

export function Reasons({ s }: { s: GameState }) {
  const list = crowdReasons(s)
  if (!list.length) return null
  return (
    <details className="help reasons">
      <summary>Pourquoi ce monde aujourd’hui ?</summary>
      <ul>
        {list.map((r) => (
          <li key={r.id}>
            <img src={contentImg(r.img)} alt="" />
            <span className="grow"><b>{fr(r.label)}</b><span className="muted">{fr(r.line)}</span></span>
            <b className={r.pct > 0 ? 'good' : 'bad'}>{r.pct > 0 ? '+' : '−'}{Math.abs(r.pct)}00A0%</b>
          </li>
        ))}
      </ul>
      <p className="muted small">Le fun des pistes et les bâtiments donnent la base. Le reste la multiplie.</p>
    </details>
  )
}
