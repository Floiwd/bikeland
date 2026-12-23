// Une carte de tampons et l'histoire qu'elle raconte, chapitre après chapitre : la tournée du jour, et le Grand Numéro des rendez-vous.
import { useState } from 'react'
import { haptic } from '../haptics'
import { Modal } from '../common/Modal'
import { contentImg, isPortrait } from './img'
import { fr } from './text'
import './content.css'

export interface StampsProps {
  title: string
  card: { slots: { id: string; name: string; img: string; on: boolean }[]; left: number } | null
  note: string
  tale: string // le nom de l'histoire
  read: { title: string; img: string; text: string }[]
  total: number
}
export function Stamps({ title, card, note, tale, read, total }: StampsProps) {
  const [at, setAt] = useState<number | null>(null)
  if (!card && !read.length) return null
  const page = at === null ? null : read[at]
  return (
    <div className="tour">
      {card && (
        <>
          <p><b>{title}</b> · {card.slots.length - card.left} sur {card.slots.length}</p>
          <ul aria-label={title}>{card.slots.map((x) => <li key={x.id} className={x.on ? 'on' : ''}><img src={contentImg(x.img)} alt={fr(`${x.name} : ${x.on ? 'réussi' : 'à réussir'}`)} /></li>)}</ul>
          <p className="muted small">{fr(note)}</p>
        </>
      )}
      {read.length > 0 && <button className="btn ghost wide" onClick={() => { haptic('light'); setAt(read.length - 1) }}>{fr(`${tale}, ${read.length} sur ${total}`)}</button>}
      {page && (
        <Modal key={at} label={tale} className="story" onClose={() => setAt(null)}>
          <img className={'story-img' + (isPortrait(page.img) || page.img.startsWith('eleves/') ? ' portrait' : '')} src={contentImg(page.img)} alt="" />
          <h2>{fr(page.title)}</h2>
          <p>{fr(page.text)}</p>
          <button className="btn gold wide" onClick={() => setAt(null)}>Continuer</button>
          {at! > 0 && <button className="btn ghost wide" onClick={() => { haptic('light'); setAt(at! - 1) }}>Chapitre précédent</button>}
        </Modal>
      )}
    </div>
  )
}
