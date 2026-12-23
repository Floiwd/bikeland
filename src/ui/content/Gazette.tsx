// La gazette locale : la dernière édition en grand, les précédentes à relire.
import { gazette, type Issue } from '../../game/content/gazette'
import { REPLY_GEMS, canReply, replied } from '../../game/content/smallads'
import type { Engine } from '../../game/engine'
import { haptic } from '../haptics'
import { contentImg } from './img'
import { PaperQuiz } from './PaperQuiz'
import { fr } from './text'
import './content.css'

function Ad({ engine: e, g }: { engine: Engine; g: Issue }) {
  const s = e.state
  const sent = replied(s, g), choices = canReply(s, g)
  return (
    <>
      <p>{fr(g.ad)}</p>
      {sent && <p className="ad-back"><b>{fr(`Toi : ${sent.say}`)}</b>{fr(`« ${sent.back} »`)}</p>}
      {choices && (
        <div className="ad-reply" role="group" aria-label="Répondre à l’annonce">
          {choices.map((r, i) => <button key={r.say} className="btn ghost" onClick={() => { haptic('success'); e.replyAd(i) }}>{fr(r.say)}</button>)}
          <p className="muted small">{fr(`Réponds à l’annonce de la semaine : +${REPLY_GEMS} gemmes.`)}</p>
        </div>
      )}
    </>
  )
}
function Paper({ engine, g, last }: { engine: Engine; g: Issue; last?: boolean }) {
  return (
    <article className="gazette">
      <header><b>{gazette.name}</b><span>{fr(`N° ${g.no} · jour ${g.day} · ${gazette.motto}`)}</span></header>
      <h4>{fr(g.title)}</h4>
      <img className="une" src={contentImg(g.img)} alt="" loading="lazy" />
      <p>{fr(g.lead)}</p>
      {g.story && <div className="rub"><b>La semaine au parc</b><p>{fr(g.story)}</p></div>}
      <div className="rub"><b>Petites annonces</b><p>{fr(g.saga)}</p><Ad engine={engine} g={g} /></div>
      <div className="rub"><b>L’horoscope du rider</b><p>{fr(g.tip)}</p></div>
      {last && <PaperQuiz engine={engine} />}
    </article>
  )
}

export function Gazette({ engine }: { engine: Engine }) {
  const [last, ...old] = engine.state.content.gazette
  if (!last) return null
  return (
    <>
      <h3 className="section">Dans la presse</h3>
      <Paper engine={engine} g={last} last />
      {old.length > 0 && (
        <details className="help">
          <summary>Éditions précédentes, {old.length}</summary>
          {old.map((g) => <Paper key={g.no} engine={engine} g={g} />)}
        </details>
      )}
    </>
  )
}
