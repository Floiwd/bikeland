// L'excuse sur mesure : trois morceaux à choisir, puis la réaction de la personne qui attend en bas.
import { useState } from 'react'
import type { Engine } from '../../game/engine'
import { LISTENERS, PIECES, PIECE_ASK, convincedCount, listenerNow, piecesNow, type Told } from '../../game/content/tailored'
import { Modal } from '../common/Modal'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

export function Tailored({ engine }: { engine: Engine }) {
  const [picks, setPicks] = useState<number[]>([])
  const [told, setTold] = useState<Told | null>(null)
  const rider = engine.tailoring
  const close = () => { setPicks([]); setTold(null); engine.closeExcuse() }
  if (!rider) return null
  if (told) return (
    <Modal key="reaction" label="Sa réaction" className="story" onClose={close}>
      <img className="story-img" src={contentImg(told.who.img)} alt="" />
      <h2>{told.score === PIECES.length ? 'Excuse acceptée !' : told.score ? 'Acceptée à moitié' : 'Excuse refusée'}</h2>
      <p className="excuse-said">{fr(`« ${told.text} »`)}</p>
      <p>{fr(`${told.who.name} : « ${told.reply.replace(/« /g, '“').replace(/ »/g, '”')} »`)}</p>
      <p className="muted">{fr(`+${told.gems} gemme${told.gems > 1 ? 's' : ''}. Personnes convaincues : ${convincedCount(engine.state)} sur ${LISTENERS.length}.`)}</p>
      <button className="btn gold wide" onClick={close}>Continuer</button>
    </Modal>
  )
  const who = listenerNow(engine.state), step = picks.length
  const pick = (i: number) => {
    const next = [...picks, i]
    if (next.length < PIECES.length) { setPicks(next); return }
    const r = engine.whisperExcuse(next)
    if (r) setTold(r); else close()
  }
  const so = picks.map((p, k) => piecesNow(engine.state, k)[p].text)
  return (
    <Modal key="choix" label="Une excuse à souffler" className="story" onClose={close}>
      <img className="story-img" src={contentImg(who.img)} alt="" />
      <h2>{fr(`${rider} n’a plus d’excuse`)}</h2>
      <p>{fr(`${who.name} attend en bas : « ${who.said} »`)}</p>
      {step > 0 && <p className="excuse-said">{fr(`« Je roulais très bien, et ${so.join(' ')}… »`)}</p>}
      <p className="muted">{fr(`${PIECE_ASK[step]} (${step + 1} sur ${PIECES.length})`)}</p>
      <div className="choices">
        {piecesNow(engine.state, step).map((x, i) => <button key={x.text} className="choice" onClick={() => pick(i)}><b>{fr(`${x.text.charAt(0).toUpperCase()}${x.text.slice(1)}`)}</b></button>)}
      </div>
    </Modal>
  )
}
