// La gazette locale : la dernière édition en grand, les précédentes à relire.
import { gazette, type Issue } from '../../game/content/gazette'
import type { GameState } from '../../game/state'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

function Paper({ g }: { g: Issue }) {
  return (
    <article className="gazette">
      <header><b>{gazette.name}</b><span>{fr(`N° ${g.no} · jour ${g.day} · ${gazette.motto}`)}</span></header>
      <h4>{fr(g.title)}</h4>
      <img className="une" src={contentImg(g.img)} alt="" loading="lazy" />
      <p>{fr(g.lead)}</p>
      {g.story && <div className="rub"><b>La semaine au parc</b><p>{fr(g.story)}</p></div>}
      <div className="rub"><b>Petites annonces</b><p>{fr(g.saga)}</p><p>{fr(g.ad)}</p></div>
      <div className="rub"><b>L’horoscope du rider</b><p>{fr(g.tip)}</p></div>
    </article>
  )
}

export function Gazette({ s }: { s: GameState }) {
  const [last, ...old] = s.content.gazette
  if (!last) return null
  return (
    <>
      <h3 className="section">Dans la presse</h3>
      <Paper g={last} />
      {old.length > 0 && (
        <details className="help">
          <summary>Éditions précédentes, {old.length}</summary>
          {old.map((g) => <Paper key={g.no} g={g} />)}
        </details>
      )}
    </>
  )
}
