// « Les bonnes résolutions », en tête de l'onglet Vie autour du Nouvel An : on en prend une, sept journées pour la tenir.
import { useState } from 'react'
import { createPortal } from 'react-dom'
import type { Engine } from '../../game/engine'
import { VOWS_A_YEAR, VOW_DAYS, VOW_GEMS, VOW_NEED, activeVow, vowChoices, vowCount } from '../../game/content/vows'
import { Modal } from '../common/Modal'
import { haptic } from '../haptics'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

export function Vows({ engine: e }: { engine: Engine }) {
  const [open, setOpen] = useState(false)
  const s = e.state, now = new Date(), at = activeVow(s), choices = vowChoices(s, now), { done, kept } = vowCount(s, now)
  if (!at && !choices.length) return null
  const left = at ? VOW_DAYS - at.day : 0
  const text = at
    ? `${at.vow.rule} Tenue ${at.held} soir${at.held > 1 ? 's' : ''} sur ${at.day}. Encore ${left} journée${left > 1 ? 's' : ''}.`
    : done ? `${kept} tenue${kept > 1 ? 's' : ''} sur ${done}. La feuille a encore de la place.` : 'Une feuille blanche au mur : « Cette année, le parc… »'
  return (
    <section className="dog games">
      <h3>Les bonnes résolutions</h3>
      <ul>
        <li>
          <img src={contentImg(at ? at.vow.img : 'histoires/pageblanche')} alt="" />
          <span>
            <b>{fr(at ? at.vow.name : `Résolution ${done + 1} sur ${VOWS_A_YEAR}`)}</b>
            <small>{fr(text)}</small>
            {at && <i className="vow-days" role="img" aria-label={`${at.held} soirs tenus sur ${VOW_NEED} nécessaires`}>{Array.from({ length: VOW_NEED }, (_, i) => <u key={i} className={i < at.held ? 'on' : ''} />)}</i>}
          </span>
          {!at && <button className="btn gold" onClick={() => { haptic('light'); setOpen(true) }}>Promettre</button>}
        </li>
      </ul>
      {open && createPortal(
        <Modal label="Choisir une résolution" className="story" onClose={() => setOpen(false)}>
          <h2>Cette année, le parc va…</h2>
          <p className="muted">{fr(`Tenir ${VOW_NEED} soirs sur ${VOW_DAYS} : +${VOW_GEMS.kept} gemmes. Deux écarts sont permis, personne n’est parfait.`)}</p>
          <div className="choices note-to">
            {choices.map((v) => (
              <button key={v.id} className="choice" onClick={() => { e.takeVow(v.id); setOpen(false) }}>
                <img src={contentImg(v.img)} alt="" /><span><b>{fr(v.name)}</b><small>{fr(v.rule)}</small></span>
              </button>
            ))}
          </div>
        </Modal>, document.querySelector('.app') ?? document.body)}
    </section>
  )
}
