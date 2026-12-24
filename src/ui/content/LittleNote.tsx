// Le petit mot d'un habitué : la pluie a effacé le nom, on choisit à qui le remettre.
import { useState } from 'react'
import type { Engine } from '../../game/engine'
import { WORLD_ID } from '../../game/data'
import { NOTES, NOTES_END, noteChoices, notesSent, who, type Delivery } from '../../game/content/littleNotes'
import { Modal } from '../common/Modal'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

export function LittleNote({ engine }: { engine: Engine }) {
  const i = engine.note
  const [done, setDone] = useState<Delivery | null>(null)
  const [party, setParty] = useState(false)
  const close = () => { setDone(null); setParty(false); engine.closeNote() }
  if (i < 0) return null
  const note = NOTES[i], to = who(note.to), end = NOTES_END[WORLD_ID]
  if (party) return (
    <Modal key="fete" label={end.title} className="story" onClose={close}>
      <img className="story-img scene" src={contentImg(end.img)} alt="" />
      <h2>{end.title}</h2>
      <p>{fr(end.text)}</p>
      <button className="btn gold wide" onClick={close}>Continuer</button>
    </Modal>
  )
  if (done) return (
    <Modal key="reponse" label="La réponse" className="story" onClose={() => (done.end ? setParty(true) : close())}>
      <img className="story-img" src={contentImg(to.img)} alt="" />
      <h2>{fr(done.ok ? `C’était bien pour ${to.name} !` : `C’était pour ${to.name}`)}</h2>
      {!done.ok && <p className="muted">Le mot a fait un détour, puis il est arrivé.</p>}
      <p>{fr(`« ${note.back} »`)}</p>
      <p className="muted">{fr(`+${done.gems} gemme${done.gems > 1 ? 's' : ''}. Petits mots remis : ${notesSent(engine.state)} sur ${NOTES.length}.`)}</p>
      <button className="btn gold wide" onClick={() => (done.end ? setParty(true) : close())}>Continuer</button>
    </Modal>
  )
  return (
    <Modal key="mot" label="Un petit mot" className="story" onClose={close}>
      <img className="story-img" src={contentImg(who(note.from).img)} alt="" />
      <h2>{fr(`Un petit mot de ${who(note.from).name}`)}</h2>
      <p>{fr(`« ${note.text} »`)}</p>
      <p className="muted">La pluie a effacé le nom. Pour qui est-ce ?</p>
      <div className="choices note-to">
        {noteChoices(i).map((x) => (
          <button key={x.id} className="choice" onClick={() => setDone(engine.deliverNote(x.id))}>
            <img src={contentImg(x.img)} alt="" /><span><b>{x.name}</b><small>{fr(x.who)}</small></span>
          </button>
        ))}
      </div>
    </Modal>
  )
}
