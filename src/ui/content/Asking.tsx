// La question d'un visiteur croisé sur la carte : trois réponses, puis ce qu'il en a fait.
import { useState } from 'react'
import type { Engine } from '../../game/engine'
import { ASK_GEMS, askImg, wellTold, type answer } from '../../game/content/askers'
import { Modal } from '../common/Modal'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

export function Asking({ engine }: { engine: Engine }) {
  const q = engine.question
  const [done, setDone] = useState<ReturnType<typeof answer>>(null)
  const close = () => { setDone(null); engine.closeQuestion() }
  if (!q) return null
  const pic = <img className="story-img scene" src={contentImg(askImg(engine.state))} alt="" />
  if (done) return (
    <Modal key="suite" label="Sa réponse" className="story" onClose={close}>
      {pic}
      <h2>{done.good ? 'Bien renseigné !' : 'Pas tout à fait'}</h2>
      <p>{fr(`« ${done.text} »`)}</p>
      {done.good
        ? <p className="muted">{fr(`+${ASK_GEMS} gemmes. Visiteurs bien renseignés : ${wellTold(engine.state)}.`)}</p>
        : <p className="muted">{fr(`La bonne réponse : ${done.right}.`)}</p>}
      <button className="btn gold wide" onClick={close}>Continuer</button>
    </Modal>
  )
  return (
    <Modal key="question" label="Une question ?" className="story" onClose={close}>
      {pic}
      <h2>{fr(`${q.who} a une question`)}</h2>
      <p>{fr(`« ${q.text} »`)}</p>
      <div className="choices">
        {q.options.map((o, i) => <button key={o} className="choice" onClick={() => setDone(engine.answerQuestion(i))}><b>{fr(o)}</b></button>)}
      </div>
    </Modal>
  )
}
