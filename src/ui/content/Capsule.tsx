// La capsule, dans l'onglet Vie : choisir ce qu'on enterre, attendre une saison, déterrer.
import { useState } from 'react'
import { createPortal } from 'react-dom'
import type { Engine } from '../../game/engine'
import { CAPSULE_DAYS, CAPSULE_GEMS, KEEPSAKES, buried, capsuleWait, keepsakes, unearthedCount, type digUp } from '../../game/content/capsule'
import { inDays } from '../../game/content/outings'
import { PBar } from '../common/PBar'
import { haptic } from '../haptics'
import { Modal } from '../common/Modal'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

export function Capsule({ engine: e }: { engine: Engine }) {
  const s = e.state
  const [ask, setAsk] = useState(false)
  const [said, setSaid] = useState<{ img: string; text: string } | null>(null)
  const [out, setOut] = useState<ReturnType<typeof digUp>>(null)
  const wait = capsuleWait(s), item = buried(s), offers = keepsakes(s), n = unearthedCount(s)
  if (!item && !offers.length && !out) return null
  const close = () => { setAsk(false); setSaid(null); setOut(null) }
  const box = said ? (
    <Modal key="mot" label="C’est enterré" className="story" onClose={close}>
      <img className="story-img" src={contentImg(said.img)} alt="" />
      <h2>C’est enterré</h2>
      <p>{fr(said.text)}</p>
      <p className="muted">{fr(`Rendez-vous dans ${CAPSULE_DAYS} jours.`)}</p>
      <button className="btn gold wide" onClick={close}>Continuer</button>
    </Modal>
  ) : out ? (
    <Modal key="sortie" label="La capsule est ouverte" className="story" onClose={close}>
      <img className="story-img" src={contentImg(out.item.img)} alt="" />
      <h2>{fr(out.item.name)}</h2>
      <p>{fr(out.item.out)}</p>
      <p className="excuse-said">{fr(out.note)}</p>
      <p><b>{fr(out.since)}</b></p>
      <p className="muted">{fr(`+${out.gems} gemmes. Objets déterrés : ${n} sur ${KEEPSAKES.length}.`)}</p>
      <button className="btn gold wide" onClick={close}>Continuer</button>
    </Modal>
  ) : ask ? (
    <Modal key="choix" label="Que met-on dans la boîte ?" className="story" onClose={close}>
      <h2>Que met-on dans la boîte ?</h2>
      <p className="muted">{fr(`Avec un mot sur le parc d’aujourd’hui. On la ressort dans ${CAPSULE_DAYS} jours.`)}</p>
      <div className="choices capsule-choices">
        {offers.map(({ i, item: x }) => <button key={i} className="choice" onClick={() => { const text = e.buryCapsule(i); if (text) setSaid({ img: x.img, text }) }}><img src={contentImg(x.img)} alt="" /><b>{fr(x.name)}</b></button>)}
      </div>
      <button className="btn ghost wide" onClick={close}>Plus tard</button>
    </Modal>
  ) : null
  return (
    <section className="dog">
      <div className="dog-head">
        <img src={contentImg('tresor/boite')} alt="" />
        <div>
          <h3>La capsule</h3>
          <p>{fr(item
            ? wait ? `Sous terre : ${item.name.charAt(0).toLowerCase()}${item.name.slice(1)}. À déterrer ${inDays(wait)}.` : 'C’est le jour ! L’équipe attend avec des pelles.'
            : 'La boîte est vide. Enterre un souvenir du parc, tu le retrouveras dans une saison.')}</p>
        </div>
      </div>
      {!!item && !!wait && <PBar v={1 - wait / CAPSULE_DAYS} />}
      {item && !wait && <button className="btn gold wide" onClick={() => setOut(e.digCapsule())}>{`Déterrer, +${CAPSULE_GEMS} gemmes`}</button>}
      {!item && offers.length > 0 && <button className="btn gold wide" onClick={() => { haptic('light'); setAsk(true) }}>Choisir</button>}
      {box && createPortal(box, document.querySelector('.app') ?? document.body)}
    </section>
  )
}
