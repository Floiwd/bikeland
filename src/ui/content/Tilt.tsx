// La table bancale, sur la fiche de l'aire de pique-nique : toucher un objet le fait passer de l'autre côté.
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { KEEPERS } from '../../game/content/keepers'
import { inDays } from '../../game/content/outings'
import { CARVED, DISHES, TILT_GEMS, loadNow, picnicHere, tablesSet, tiltWait, weigh, type Level } from '../../game/content/tilt'
import type { Engine } from '../../game/engine'
import { haptic } from '../haptics'
import { Modal } from '../common/Modal'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

const WHO = KEEPERS.piquenique!.name

export function TiltCall({ engine: e }: { engine: Engine }) {
  const s = e.state, wait = tiltWait(s), done = Math.min(tablesSet(s), CARVED.length)
  const [open, setOpen] = useState(false)
  const [right, setRight] = useState<number[]>([])
  const [end, setEnd] = useState<Level | null>(null)
  if (!picnicHere(s)) return null
  const close = () => { setOpen(false); setRight([]); setEnd(null) }
  const load = loadNow(s), gap = weigh(load, right), all = load.reduce((n, x) => n + x.kilos, 0), sums = [(all - gap) / 2, (all + gap) / 2]
  const tap = (i: number) => {
    haptic('light')
    const next = right.includes(i) ? right.filter((x) => x !== i) : [...right, i], r = e.setTable(next)
    setRight(next)
    if (r) setEnd(r)
  }
  const box = !open ? null : end ? (
    <Modal key="fin" label="La table est à plat" className="story" onClose={close}>
      <img className="story-img" src={contentImg(end.carved?.img ?? 'piquenique')} alt="" />
      <h2>{fr(end.carved?.words ?? 'À plat, enfin')}</h2>
      <p>{fr(end.carved?.tale ?? `Pas une miette n’a roulé. ${WHO} a retiré la cale, l’a regardée, et l’a rangée dans sa poche.`)}</p>
      <p className="muted">{fr(`+${end.gems} gemmes. Inscriptions lues sous la table : ${done} sur ${CARVED.length}.`)}</p>
      <button className="btn gold wide" onClick={close}>Continuer</button>
    </Modal>
  ) : (
    <Modal key="table" label="La table bancale" className="story tilt" onClose={close}>
      <h2>La table bancale</h2>
      <p>{fr('Il faut le même poids à gauche et à droite. Touche un objet pour le passer de l’autre côté.')}</p>
      <div className="tilt-board" style={{ backgroundImage: `url(${contentImg('camp/plateau')})`, transform: `rotate(${Math.max(-5, Math.min(5, gap / 4))}deg)` }}>
        {[0, 1].map((side) => (
          <div key={side} className="tilt-side" role="group" aria-label={side ? 'À droite' : 'À gauche'}>
            {load.map((x, i) => (right.includes(i) ? 1 : 0) === side && (
              <button key={i} className="dish" onClick={() => tap(i)} aria-label={`${DISHES[x.dish].name}, ${x.kilos} kilos, passer à ${side ? 'gauche' : 'droite'}`}>
                <img src={contentImg(DISHES[x.dish].img)} alt="" /><b>{x.kilos}</b>
              </button>
            ))}
          </div>
        ))}
      </div>
      <p className="tilt-sums" aria-live="polite"><b>{sums[0]} kg</b><span>{gap < 0 ? 'penche à gauche' : 'penche à droite'}</span><b>{sums[1]} kg</b></p>
      <button className="btn ghost wide" onClick={close}>Plus tard</button>
    </Modal>
  )
  return (
    <div className="shaper-idea">
      <p><b>La table bancale</b>{done > 0 && <span className="muted"> · {done} sur {CARVED.length}</span>}<br />
        {fr(wait ? `${WHO} secoue les nappes. Prochaine tablée ${inDays(wait)}.` : `Tout le monde a posé ses affaires du même côté. ${TILT_GEMS} gemmes.`)}</p>
      {!wait && <button className="btn gold" onClick={() => { haptic('light'); setOpen(true) }}>Équilibrer</button>}
      {box && createPortal(box, document.querySelector('.app') ?? document.body)}
    </div>
  )
}
