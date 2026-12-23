// « Le Père Noël secret », en tête de l'onglet Vie pendant les fêtes : on lit l'étiquette, on devine qui a offert le paquet.
import { useState } from 'react'
import { createPortal } from 'react-dom'
import type { Engine } from '../../game/engine'
import { BUILDINGS } from '../../game/data'
import { PARCELS, parcelImg, santaDone, santaNext, santaOut, suspects, type Unwrapped } from '../../game/content/secretSanta'
import { STAFF } from '../../game/content/staff'
import { Modal } from '../common/Modal'
import { haptic } from '../haptics'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

export function SecretSanta({ engine: e }: { engine: Engine }) {
  const now = new Date(), s = e.state, next = santaNext(s, now), did = santaDone(s, now)
  const [at, setAt] = useState(-1)
  const [seen, setSeen] = useState<Unwrapped | null>(null)
  if (s.totalDays < 3 || (!santaOut(now) && at < 0)) return null
  const close = () => { setAt(-1); setSeen(null) }
  const onward = () => { setSeen(null); setAt(santaNext(e.state, new Date())) }
  const p = PARCELS[at]
  const text = next < 0 ? (did >= PARCELS.length ? 'Tous les paquets sont ouverts. Le papier sert déjà au chien.' : 'Le prochain paquet arrive demain.')
    : `Un paquet pour ${PARCELS[next].to}. Mais de qui ? ${did} ouvert${did > 1 ? 's' : ''} sur ${PARCELS.length}.`
  return (
    <section className="dog games">
      <h3>Le Père Noël secret</h3>
      <ul>
        <li className={next < 0 ? 'done' : ''}>
          <img src={contentImg('noel/hotte')} alt="" />
          <span><b>L’équipe a tiré au sort</b><small>{fr(text)}</small></span>
          {next >= 0 && <button className="btn gold" aria-label="Deviner : le Père Noël secret" onClick={() => { haptic('light'); setAt(next) }}>Deviner</button>}
        </li>
      </ul>
      {p && createPortal(seen ? (
        <Modal key="reponse" label="Qui a offert le paquet" className="story" onClose={close}>
          <img className="story-img" src={contentImg(seen.from ? 'gerants/' + seen.from : 'noel/bonhomme')} alt="" />
          <h2>{fr(!seen.from ? 'C’était toute l’équipe !' : seen.ok ? `C’était bien ${STAFF[seen.from]!.name} !` : `C’était ${STAFF[seen.from]!.name}`)}</h2>
          <p>{fr(p.back)}</p>
          <p className="muted">{fr(`+${seen.gems} gemme${seen.gems > 1 ? 's' : ''}. Paquets ouverts : ${did} sur ${PARCELS.length}.`)}</p>
          <button className="btn gold wide" onClick={next >= 0 ? onward : close}>{next >= 0 ? 'Le paquet suivant' : 'Continuer'}</button>
        </Modal>
      ) : (
        <Modal key={'paquet' + at} label="Un paquet à deviner" className="story" onClose={close}>
          <img className="story-img" src={contentImg(parcelImg(at))} alt="" />
          <h2>{fr(`Un paquet pour ${p.to}`)}</h2>
          <p>{fr(p.label)}</p>
          <p className="muted">Qui l’a offert ?</p>
          <div className="choices note-to">
            {suspects(at).map((id) => (
              <button key={id} className="choice" onClick={() => { const r = e.guessSanta(id); if (r) setSeen(r); else close() }}>
                <img src={contentImg('gerants/' + id)} alt="" /><span><b>{STAFF[id]!.name}</b><small>{BUILDINGS[id].name}</small></span>
              </button>
            ))}
          </div>
        </Modal>
      ), document.querySelector('.app') ?? document.body)}
    </section>
  )
}
