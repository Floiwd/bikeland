// Monter le camp, sur la fiche du camping : on touche une case pour planter, encore pour la barrer, encore pour l'effacer.
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { inDays } from '../../game/content/outings'
import { CAMP_GEMS, VERSES, campNow, campOpen, campWait, campsDone, countCol, countRow, touching, type Pitched } from '../../game/content/pitchCamp'
import { STAFF } from '../../game/content/staff'
import type { Engine } from '../../game/engine'
import { haptic } from '../haptics'
import { Modal } from '../common/Modal'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

const WHO = STAFF.camping!.name

export function CampCall({ engine: e }: { engine: Engine }) {
  const s = e.state, wait = campWait(s), done = Math.min(campsDone(s), VERSES.length)
  const [open, setOpen] = useState(false)
  const [tents, setTents] = useState<number[]>([])
  const [bare, setBare] = useState<number[]>([]) // les cases barrées, un simple pense-bête
  const [end, setEnd] = useState<Pitched | null>(null)
  if (!campOpen(s)) return null
  const camp = campNow(s), bad = touching(camp.size, tents), line = Array.from({ length: camp.size }, (_, i) => i)
  const clear = () => { setTents([]); setBare([]) }
  const close = () => { setOpen(false); if (end) { clear(); setEnd(null) } }
  const tap = (i: number) => {
    haptic('light')
    if (tents.includes(i)) { setTents(tents.filter((x) => x !== i)); setBare([...bare, i]) }
    else if (bare.includes(i)) setBare(bare.filter((x) => x !== i))
    else {
      const next = [...tents, i], r = e.pitchCamp(next)
      setTents(next)
      if (r) setEnd(r)
    }
  }
  const mark = (n: number, want: number) => 'camp-n' + (n === want ? ' ok' : n > want ? ' bad' : '')
  const box = !open ? null : end ? (
    <Modal key="fin" label="Le camp est monté" className="story" onClose={close}>
      <img className="story-img" src={contentImg(end.verse?.img ?? 'camping')} alt="" />
      <h2>{end.verse ? 'Un couplet de plus' : 'Le camp est monté'}</h2>
      {end.verse
        ? <><p className="verse">{end.verse.lines.map((l) => <span key={l}>{fr(l)}</span>)}</p><p>{fr(`${end.verse.by}. ${end.verse.tale}`)}</p></>
        : <p>{fr('Tout le monde a sa lanterne et sa vue. Le livre est plein, alors on reprend au début, plus fort.')}</p>}
      <p className="muted">{fr(`+${end.gems} gemme${end.gems > 1 ? 's' : ''}. Couplets au livre : ${done} sur ${VERSES.length}.`)}</p>
      <button className="btn gold wide" onClick={close}>Continuer</button>
    </Modal>
  ) : (
    <Modal key="pre" label="Monter le camp" className="story camp" onClose={close}>
      <h2>Monter le camp</h2>
      <p>{fr('Une tente à côté de chaque lanterne, jamais en diagonale. Deux tentes ne se touchent pas, même par un coin. Les nombres comptent les tentes.')}</p>
      <div className="camp-grid" style={{ gridTemplateColumns: `repeat(${camp.size}, 1fr) 26px` }} role="group" aria-label="Le terrain">
        {line.map((r) => [
          ...line.map((c) => {
            const i = r * camp.size + c, lamp = camp.lamps.includes(i), tent = tents.includes(i), no = bare.includes(i)
            return (
              <button key={i} className={'camp-cell' + (lamp ? ' lamp' : no ? ' no' : '') + (bad.includes(i) ? ' bad' : '')} disabled={lamp} onClick={() => tap(i)}
                aria-label={`Ligne ${r + 1}, colonne ${c + 1}, ${lamp ? 'lanterne' : tent ? 'tente' : no ? 'barrée' : 'vide'}`}>
                {(lamp || tent) && <img src={contentImg(lamp ? 'souvenirs/lanterne' : 'camp/tente')} alt="" />}
              </button>
            )
          }),
          <span key={'r' + r} className={mark(countRow(camp, tents, r), camp.rows[r])}>{camp.rows[r]}</span>,
        ])}
        {line.map((c) => <span key={'c' + c} className={mark(countCol(camp, tents, c), camp.cols[c])}>{camp.cols[c]}</span>)}
      </div>
      <p className="muted small" aria-live="polite">{fr(bad.length ? 'Deux tentes se touchent : on va entendre les ronflements en double.' : `${tents.length} tente${tents.length > 1 ? 's' : ''} sur ${camp.lamps.length}. Touche deux fois une case pour la barrer.`)}</p>
      <button className="btn ghost wide" disabled={!tents.length && !bare.length} onClick={clear}>Tout démonter</button>
      <button className="btn ghost wide" onClick={close}>Plus tard</button>
    </Modal>
  )
  return (
    <div className="shaper-idea">
      <p><b>Monter le camp</b>{done > 0 && <span className="muted"> · {done} couplet{done > 1 ? 's' : ''}</span>}<br />
        {fr(wait ? `${WHO} cherche ses sardines. Prochain camp ${inDays(wait)}.` : `Des campeurs arrivent, et le terrain est vide. Aide ${WHO} : ${CAMP_GEMS} gemmes.`)}</p>
      {!wait && <button className="btn gold" onClick={() => { haptic('light'); setOpen(true) }}>Planter</button>}
      {box && createPortal(box, document.querySelector('.app') ?? document.body)}
    </div>
  )
}
