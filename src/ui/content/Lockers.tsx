// Les casiers d'Ondine, sur la fiche du spa : on ouvre deux casiers à la fois, les paires restent ouvertes.
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { BELONGINGS, LOCKER_CALM, LOCKER_GEMS, WHISPERS, lockerWait, lockersDone, lockersHere, shuffleLockers, type Sorted } from '../../game/content/lockers'
import { inDays } from '../../game/content/outings'
import { STAFF } from '../../game/content/staff'
import type { Engine } from '../../game/engine'
import { haptic } from '../haptics'
import { Modal } from '../common/Modal'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

const WHO = STAFF.spa!.name

export function LockersCall({ engine: e }: { engine: Engine }) {
  const s = e.state, wait = lockerWait(s), done = Math.min(lockersDone(s), WHISPERS.length)
  const [board, setBoard] = useState<number[] | null>(null)
  const [found, setFound] = useState<number[]>([]) // des rangs d'objets
  const [up, setUp] = useState<number[]>([]) // les casiers ouverts, deux au plus
  const [turns, setTurns] = useState(0)
  const [end, setEnd] = useState<Sorted | null>(null)
  const missed = board !== null && up.length === 2 && board[up[0]] !== board[up[1]]
  useEffect(() => {
    if (!missed) return
    const t = setTimeout(() => setUp([]), 1100)
    return () => clearTimeout(t)
  }, [missed, turns])
  if (!lockersHere(s)) return null
  const start = () => { haptic('light'); setBoard(shuffleLockers(Math.random)); setFound([]); setUp([]); setTurns(0); setEnd(null) }
  const close = () => { setBoard(null); setEnd(null) }
  const tap = (i: number) => {
    if (!board || found.includes(board[i]) || (up.length === 1 && up[0] === i)) return
    haptic('light')
    if (up.length !== 1) return setUp([i]) // toucher un troisième casier referme les deux autres tout de suite
    const n = turns + 1
    setTurns(n)
    if (board[up[0]] !== board[i]) return setUp([up[0], i])
    const next = [...found, board[i]]
    setFound(next)
    setUp([])
    if (next.length * 2 === board.length) { const r = e.sortLockers(n); if (r) setEnd(r); else close() }
  }
  const box = !board ? null : end ? (
    <Modal key="fin" label="Chacun a retrouvé ses affaires" className="story" onClose={close}>
      <img className="story-img" src={contentImg(end.whisper?.img ?? 'spa')} alt="" />
      <h2>{fr(end.whisper?.by ?? 'Chacun ses affaires')}</h2>
      <p>{fr(end.whisper?.text ?? 'Six paires, douze soupirs, et plus un bruit. Ondine a éteint la lumière du couloir, très doucement.')}</p>
      <p className="muted">{fr(`${end.turns} coups. +${end.gems} gemme${end.gems > 1 ? 's' : ''}. Confidences : ${done} sur ${WHISPERS.length}.`)}</p>
      <button className="btn gold wide" onClick={close}>Continuer</button>
    </Modal>
  ) : (
    <Modal key="casiers" label="Les casiers" className="story lockers" onClose={close}>
      <h2>Les casiers d’Ondine</h2>
      <p>{fr(`Chaque objet a son double. Ouvre deux casiers à la fois. ${LOCKER_GEMS.calm} gemmes jusqu’à ${LOCKER_CALM} coups, ${LOCKER_GEMS.later} ensuite.`)}</p>
      <div className="locker-grid" role="group" aria-label="Douze casiers">
        {board.map((b, i) => {
          const paired = found.includes(b), open = paired || up.includes(i)
          return (
            <button key={i} className={'locker' + (open ? ' open' : '') + (paired ? ' paired' : '')} disabled={paired} onClick={() => tap(i)}
              aria-label={`Casier ${i + 1}, ${open ? BELONGINGS[b].name : 'fermé'}`}>
              {open ? <img src={contentImg(BELONGINGS[b].img)} alt="" /> : <span aria-hidden="true">{i + 1}</span>}
            </button>
          )
        })}
      </div>
      <p className="muted small" aria-live="polite">{fr(`${found.length} paire${found.length > 1 ? 's' : ''} sur ${board.length / 2}, ${turns} coup${turns > 1 ? 's' : ''}.`)}</p>
      <button className="btn ghost wide" onClick={close}>Plus tard</button>
    </Modal>
  )
  return (
    <div className="shaper-idea">
      <p><b>Les casiers d’Ondine</b>{done > 0 && <span className="muted"> · {done} sur {WHISPERS.length}</span>}<br />
        {fr(wait ? `${WHO} plie les serviettes. Prochain désordre ${inDays(wait)}.` : 'Tout le monde a rangé ses affaires dans le mauvais casier. En chuchotant.')}</p>
      {!wait && <button className="btn gold" onClick={start}>Ranger</button>}
      {box && createPortal(box, document.querySelector('.app') ?? document.body)}
    </div>
  )
}
