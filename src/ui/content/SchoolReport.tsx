// « Le bulletin de Margaux » : cinq matières notées sur dix, avec les mots de l'inspectrice.
import { report } from '../../game/content/margaux'
import type { GameState } from '../../game/state'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

export function SchoolReport({ s }: { s: GameState }) {
  const r = report(s)
  if (!r) return null
  return (
    <details className="help school">
      <summary><img src={contentImg('histoires/fillette')} alt="" /><span><b>Le bulletin de Margaux</b><small>{`N° ${r.no}, par l’inspectrice des bosses, ${r.age} ans`}</small></span></summary>
      <ul>
        {r.marks.map((m) => (
          <li key={m.id}>
            <span className="school-mark"><b>{m.name}</b><b>{m.grade} / 10{m.change !== 0 && <i className={m.change > 0 ? 'good' : 'bad'} aria-label={m.change > 0 ? 'en hausse' : 'en baisse'}>{m.change > 0 ? ' ↑' : ' ↓'}</i>}</b></span>
            <span className="school-said">{fr(m.said)}</span>
          </li>
        ))}
      </ul>
      <p className="school-said">{fr(`Appréciation générale : ${r.verdict}`)}</p>
    </details>
  )
}
