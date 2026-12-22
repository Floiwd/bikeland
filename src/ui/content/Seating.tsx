// Le plan de table, sur la fiche du restaurant : cinq chaises en ligne, cinq vœux.
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { inDays } from '../../game/content/outings'
import { DINNERS, DINNER_GEMS, SEATS, dinnerCount, dinnerNow, dinnerTries, firstName, tableOpen, tableWait, type Seated } from '../../game/content/seating'
import { STAFF } from '../../game/content/staff'
import type { Engine } from '../../game/engine'
import { STARS } from '../../game/events'
import { haptic } from '../haptics'
import { Modal } from '../common/Modal'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

const WHO = STAFF.resto!.name
const EMPTY: (number | null)[] = Array(SEATS).fill(null)

export function SeatingCall({ engine: e }: { engine: Engine }) {
  const s = e.state, wait = tableWait(s), told = dinnerCount(s)
  const [open, setOpen] = useState(false)
  const [seats, setSeats] = useState(EMPTY)
  const [held, setHeld] = useState<number | null>(null) // la chaise choisie
  const [upset, setUpset] = useState<number[]>([])
  const [end, setEnd] = useState<Seated | null>(null)
  if (!tableOpen(s)) return null
  const close = () => { setOpen(false); setSeats(EMPTY); setHeld(null); setUpset([]); setEnd(null) }
  const change = (next: (number | null)[]) => { haptic('light'); setSeats(next); setHeld(null); setUpset([]) }
  const d = dinnerNow(s), face = (i: number) => contentImg('portraits/' + d.guests[i])
  const tapSeat = (i: number) => {
    if (held === null) { haptic('light'); setHeld(i) }
    else if (held === i) change(seats.map((x, k) => (k === i ? null : x)))
    else change(seats.map((x, k) => (k === i ? seats[held] : k === held ? seats[i] : x)))
  }
  const tapGuest = (g: number) => {
    const at = seats.indexOf(g)
    if (at >= 0) return change(seats.map((x, k) => (k === at ? null : x)))
    const to = held !== null && seats[held] === null ? held : seats.indexOf(null)
    if (to >= 0) change(seats.map((x, k) => (k === to ? g : x)))
  }
  const serve = () => {
    const r = e.seatDinner(seats as number[])
    if (!r) close()
    else if (r.ok) setEnd(r)
    else { setUpset(r.upset); setHeld(null) }
  }
  const box = !open ? null : end ? (
    <Modal key="fin" label="La soirée est réussie" className="story" onClose={close}>
      <img className="story-img" src={contentImg('portraits/' + end.host)} alt="" />
      <h2>{fr(DINNERS[end.host].title)}</h2>
      <p>{fr(DINNERS[end.host].text)}</p>
      <p className="muted">{fr(`+${end.gems} gemmes. ${end.first ? 'Une soirée de plus dans l’album' : 'Soirées dans l’album'} : ${told} sur ${STARS.length}.`)}</p>
      <button className="btn gold wide" onClick={close}>Continuer</button>
    </Modal>
  ) : (
    <Modal key="plan" label="Le plan de table" className="story seating" onClose={close}>
      <h2>{fr(`La table de ${firstName(d.host)}`.replace('de I', 'd’I'))}</h2>
      <div className="seats" role="group" aria-label="Les cinq chaises">
        {seats.map((g, i) => (
          <button key={i} className={'seat' + (held === i ? ' on' : '') + (g !== null && upset.includes(g) ? ' upset' : '')} aria-pressed={held === i} onClick={() => tapSeat(i)}
            aria-label={`Chaise ${i + 1}, ${g === null ? 'libre' : firstName(d.guests[g])}`}>
            {g === null ? <span aria-hidden="true">{i + 1}</span> : <img src={face(g)} alt="" />}
          </button>
        ))}
      </div>
      <p className="muted small" aria-live="polite">{fr(upset.length ? `${upset.map((i) => firstName(d.guests[i])).join(', ')} : la mine est longue. Change le plan.` : 'Touche une personne pour l’asseoir. Touche deux chaises pour les échanger.')}</p>
      {d.guests.map((id, i) => (
        <button key={id} className={'guest' + (seats.includes(i) ? ' sat' : '') + (upset.includes(i) ? ' upset' : '')} onClick={() => tapGuest(i)}>
          <img src={face(i)} alt="" /><span><b>{firstName(id)}</b>{fr(d.wishes[i].text)}</span>
        </button>
      ))}
      <button className="btn gold wide" disabled={seats.includes(null)} onClick={serve}>Servir</button>
      <button className="btn ghost wide" onClick={close}>Plus tard</button>
    </Modal>
  )
  return (
    <div className="shaper-idea">
      <p><b>Le plan de table</b>{told > 0 && <span className="muted"> · {told} sur {STARS.length}</span>}<br />
        {fr(wait ? `${WHO} repasse les nappes. Prochaine grande tablée ${inDays(wait)}.` : `Cinq stars dînent ce soir, chacune avec son vœu. ${dinnerTries(s) ? DINNER_GEMS.later : DINNER_GEMS.first} gemmes.`)}</p>
      {!wait && <button className="btn gold" onClick={() => { haptic('light'); setOpen(true) }}>Placer</button>}
      {box && createPortal(box, document.querySelector('.app') ?? document.body)}
    </div>
  )
}
