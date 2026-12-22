// La carte de tournée : les tampons du moment, et l'histoire que l'équipe garde pour elle.
import { useState } from 'react'
import { TOUR, TOUR_GEMS, tourCard, tourRead, toursDone } from '../../game/content/tour'
import type { Engine } from '../../game/engine'
import { haptic } from '../haptics'
import { Modal } from '../common/Modal'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

export function Tour({ engine: e }: { engine: Engine }) {
  const s = e.state, card = tourCard(s), read = tourRead(s), n = toursDone(s)
  const [at, setAt] = useState<number | null>(null)
  if (!card && !read.length) return null
  const page = at === null ? null : read[at]
  return (
    <div className="tour">
      {card && (
        <>
          <p><b>Ta carte de tournée</b> · {card.slots.length - card.left} sur {card.slots.length}</p>
          <ul aria-label="Tampons">{card.slots.map((x) => <li key={x.id} className={x.on ? 'on' : ''}><img src={contentImg(x.img)} alt={`${x.name} : ${x.on ? 'tamponné' : 'à tamponner'}`} /></li>)}</ul>
          <p className="muted small">{fr(`Une activité sans faute, un tampon. Carte pleine : +${TOUR_GEMS} gemmes${n < TOUR.length ? ', et un secret de l’équipe' : ''}.`)}</p>
        </>
      )}
      {read.length > 0 && <button className="btn ghost wide" onClick={() => { haptic('light'); setAt(read.length - 1) }}>{fr(`Le secret de l’équipe, ${read.length} sur ${TOUR.length}`)}</button>}
      {page && (
        <Modal key={at} label="Le secret de l’équipe" className="story" onClose={() => setAt(null)}>
          <img className="story-img" src={contentImg(page.img)} alt="" />
          <h2>{fr(page.title)}</h2>
          <p>{fr(page.text)}</p>
          <button className="btn gold wide" onClick={() => setAt(null)}>Continuer</button>
          {at! > 0 && <button className="btn ghost wide" onClick={() => { haptic('light'); setAt(at! - 1) }}>Chapitre précédent</button>}
        </Modal>
      )}
    </div>
  )
}
