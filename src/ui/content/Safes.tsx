// Les coffres du Bellevue, sur la fiche de l'hôtel : quatre dessins, et ce que chaque essai en dit.
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { inDays } from '../../game/content/outings'
import { DIALS, SAFES, SAFE_FAST, SAFE_GEMS, SIGNS, codeNow, compare, guesses, safeNow, safeWait, safesHere, safesOpened, type Cracked } from '../../game/content/safes'
import { STAFF } from '../../game/content/staff'
import type { Engine } from '../../game/engine'
import { haptic } from '../haptics'
import { Modal } from '../common/Modal'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

const WHO = STAFF.hebergement!.name
const Sign = ({ i }: { i: number }) => <img src={contentImg(SIGNS[i].img)} alt={SIGNS[i].name} />

export function SafesCall({ engine: e }: { engine: Engine }) {
  const s = e.state, wait = safeWait(s), done = Math.min(safesOpened(s), SAFES.length)
  const [open, setOpen] = useState(false)
  const [dial, setDial] = useState<number[]>([])
  const [end, setEnd] = useState<Cracked | null>(null)
  if (!safesHere(s)) return null
  const close = () => { setOpen(false); setDial([]); setEnd(null) }
  const past = guesses(s), code = codeNow(s), safe = safeNow(s), again = past.some((p) => p.join() === dial.join())
  const tap = (i: number) => { haptic('light'); setDial(dial.includes(i) ? dial.filter((x) => x !== i) : dial.length < DIALS ? [...dial, i] : dial) }
  const turn = () => {
    const r = e.trySafe(dial)
    if (r?.open) setEnd(r)
    setDial([])
  }
  const box = !open ? null : end?.open ? (
    <Modal key="fin" label="Le coffre est ouvert" className="story" onClose={close}>
      <img className="story-img" src={contentImg(end.open.img)} alt="" />
      <h2>{fr(end.open.item)}</h2>
      <p>{fr(end.open.text)}</p>
      <p className="muted">{fr(`Chambre ${end.open.room}, ouvert en ${end.tries} essai${end.tries > 1 ? 's' : ''}. +${end.gems} gemme${end.gems > 1 ? 's' : ''}. Coffres : ${done} sur ${SAFES.length}.`)}</p>
      <button className="btn gold wide" onClick={close}>Continuer</button>
    </Modal>
  ) : (
    <Modal key="code" label="Le coffre" className="story safe" onClose={close}>
      <h2>{fr(`Coffre de la chambre ${safe.room}`)}</h2>
      <p>{fr(`Quatre dessins, tous différents, dans le bon ordre. ${SAFE_GEMS.fast} gemmes jusqu’à ${SAFE_FAST} essais, ${SAFE_GEMS.slow} ensuite.`)}</p>
      <ul className="tries">
        {past.map((p, k) => {
          const r = compare(code, p)
          return <li key={k}><span className="tried">{p.map((i) => <Sign key={i} i={i} />)}</span><span>{r.here + r.else ? <><b>{r.here}</b> en place<br /><b>{r.else}</b> ailleurs</> : 'Rien de bon'}</span></li>
        })}
      </ul>
      <div className="dials" aria-live="polite" aria-label="La combinaison">
        {Array.from({ length: DIALS }, (_, k) => <span key={k} className="dial">{dial[k] === undefined ? '' : <Sign i={dial[k]} />}</span>)}
      </div>
      <div className="signs" role="group" aria-label="Les dessins">
        {SIGNS.map((x, i) => <button key={x.name} className={dial.includes(i) ? 'on' : ''} aria-pressed={dial.includes(i)} aria-label={x.name} onClick={() => tap(i)}><Sign i={i} /></button>)}
      </div>
      <button className="btn gold wide" disabled={dial.length < DIALS || again} onClick={turn}>{again ? 'Déjà essayé' : 'Tourner la poignée'}</button>
      <button className="btn ghost wide" onClick={close}>Plus tard</button>
    </Modal>
  )
  return (
    <div className="shaper-idea">
      <p><b>Les coffres du Bellevue</b>{done > 0 && <span className="muted"> · {done} sur {SAFES.length}</span>}<br />
        {fr(wait ? `${WHO} dépoussière le suivant. Prochain coffre ${inDays(wait)}.` : past.length ? `La chambre ${safe.room} résiste depuis ${past.length} essai${past.length > 1 ? 's' : ''}.` : `${WHO} a racheté les coffres d’un vieux palace. Sans les combinaisons.`)}</p>
      {!wait && <button className="btn gold" onClick={() => { haptic('light'); setOpen(true) }}>Ouvrir</button>}
      {box && createPortal(box, document.querySelector('.app') ?? document.body)}
    </div>
  )
}
