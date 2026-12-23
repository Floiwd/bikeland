// Le parfum du mois, sur la fiche du glacier : trois couches à choisir, puis la première bouchée.
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { CRAVINGS, FLAVOR_GEMS, LAYERS, craving, flavorOpen, flavorWait, menuCount, traitsOf, type Tasted } from '../../game/content/flavors'
import { inDays } from '../../game/content/outings'
import { STAFF } from '../../game/content/staff'
import type { Engine } from '../../game/engine'
import { haptic } from '../haptics'
import { Modal } from '../common/Modal'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

const WHO = STAFF.glacier!.name

export function FlavorCall({ engine: e }: { engine: Engine }) {
  const s = e.state, wait = flavorWait(s), n = menuCount(s)
  const [open, setOpen] = useState(false)
  const [picks, setPicks] = useState<number[]>([-1, -1, -1])
  const [end, setEnd] = useState<Tasted | null>(null)
  if (!flavorOpen(s)) return null
  const close = () => { setOpen(false); setPicks([-1, -1, -1]); setEnd(null) }
  const who = end?.who ?? craving(s), traits = traitsOf(picks), ready = picks.every((p) => p >= 0)
  const box = !open ? null : end ? (
    <Modal key="fin" label="La première bouchée" className="story" onClose={close}>
      <img className="story-img" src={contentImg(end.who.img)} alt="" />
      <h2>{fr(end.yes ? end.who.cone : 'Ce n’est pas encore ça')}</h2>
      <p>{fr(end.yes ? end.text : `${WHO} : « ${end.text} »`)}</p>
      {end.note && <p><b>{fr(end.note)}</b></p>}
      <p className="muted">{fr(`+${end.gems} gemme${end.gems > 1 ? 's' : ''}. ${end.first ? 'Un nouveau parfum à la carte' : 'Parfums à la carte'} : ${n} sur ${CRAVINGS.length}.`)}</p>
      <button className="btn gold wide" onClick={close}>Continuer</button>
    </Modal>
  ) : (
    <Modal key="choix" label="Le parfum du mois" className="story flavors" onClose={close}>
      <div className="flavor-who">
        <img src={contentImg(who.img)} alt="" />
        <div><h2>{fr(who.who)}</h2><p>{fr(`« ${who.say} »`)}</p></div>
      </div>
      {LAYERS.map((l, k) => (
        <div key={l.ask} role="group" aria-label={l.ask}>
          <b>{l.ask}</b>
          <div className="flavor-row">
            {l.list.map((x, i) => (
              <button key={x.name} className={'flavor' + (picks[k] === i ? ' on' : '')} aria-pressed={picks[k] === i} onClick={() => { haptic('light'); setPicks(picks.map((p, j) => (j === k ? i : p))) }}>
                {x.name}<small>{x.traits.join(', ')}</small>
              </button>
            ))}
          </div>
        </div>
      ))}
      <p className="muted small" aria-live="polite">{fr(traits.length ? `Ton cornet est ${traits.join(', ')}.` : 'Compose le cornet, une couche après l’autre.')}</p>
      <button className="btn gold wide" disabled={!ready} onClick={() => { const r = e.serveFlavor(picks); if (r) setEnd(r); else close() }}>Servir</button>
      <button className="btn ghost wide" onClick={close}>Plus tard</button>
    </Modal>
  )
  return (
    <div className="shaper-idea">
      <p><b>Le parfum du mois</b>{n > 0 && <span className="muted"> · {n} à la carte</span>}<br />
        {fr(wait ? `${WHO} nettoie ses cuillères. Prochaine envie ${inDays(wait)}.` : `Une envie très précise attend au comptoir. Jusqu’à ${FLAVOR_GEMS.yes} gemmes.`)}</p>
      {!wait && <button className="btn gold" onClick={() => { haptic('light'); setOpen(true) }}>Composer</button>}
      {box && createPortal(box, document.querySelector('.app') ?? document.body)}
    </div>
  )
}
