// Le diagnostic à l'atelier : trois vélos, trois plaintes, et la panne à trouver.
import { useState } from 'react'
import { STAFF } from '../../game/content/staff'
import { BIKES_A_DAY, bikesFixed, finishRepairs, repairsDone, type Bike } from '../../game/content/repairs'
import type { Engine } from '../../game/engine'
import { haptic } from '../haptics'
import { Modal } from '../common/Modal'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

const WHO = STAFF.atelier!.name

export function Repairs({ engine: e }: { engine: Engine }) {
  return e.repairing ? <Bench engine={e} {...e.repairing} /> : null
}

function Bench({ engine: e, run, picks }: { engine: Engine; run: Bike[]; picks: number[] }) {
  const [told, setTold] = useState(picks.length) // vélos dont l'explication a été lue
  const [end, setEnd] = useState<ReturnType<typeof finishRepairs>>(null)
  const close = () => e.closeRepairs()
  const shown = picks.length > told || picks.length === run.length
  const marks = (
    <ol className="descent-marks" aria-label={`Vélo ${Math.min(run.length, picks.length + (shown ? 0 : 1))} sur ${run.length}`}>
      {run.map((b, i) => <li key={b.fault.id} className={i < picks.length ? (picks[i] === b.right ? 'juste' : 'rate') : i === picks.length && !shown ? 'now' : ''}><img src={contentImg('ico-upgrade-outils')} alt="" /></li>)}
    </ol>
  )
  if (end) return (
    <Modal key="fin" label="Le bilan de l’atelier" className="story" onClose={close}>
      <img className="story-img portrait" src={contentImg('gerants/atelier')} alt="" />
      <h2>{end.good} sur {run.length}</h2>
      {marks}
      <p>{fr(`${WHO} : « ${end.text} »`)}</p>
      <p className="muted">{fr(`${end.gems ? `+${end.gems} gemme${end.gems > 1 ? 's' : ''}. ` : ''}Vélos remis en route par toi : ${bikesFixed(e.state)}.`)}</p>
      <button className="btn gold wide" onClick={close}>Continuer</button>
    </Modal>
  )
  if (shown) {
    const i = picks.length - 1, b = run[i], good = picks[i] === b.right
    const next = () => {
      if (picks.length < run.length) return setTold(picks.length)
      const r = e.endRepairs()
      if (r) setEnd(r); else close()
    }
    return (
      <Modal key={'suite' + i} label="La réponse" className="story" onClose={close}>
        {marks}
        <h2>{good ? 'Bien vu !' : 'Ce n’était pas ça'}</h2>
        <p><b>{fr(b.fault.fix[0])}</b></p>
        <p>{fr(b.fault.why)}</p>
        <button className="btn gold wide" onClick={next}>{picks.length < run.length ? 'Vélo suivant' : `Demander à ${WHO}`}</button>
      </Modal>
    )
  }
  const b = run[picks.length]
  if (!b) return null
  return (
    <Modal key={'velo' + picks.length} label="Le diagnostic" className="story" onClose={close}>
      {marks}
      <img className="story-img" src={contentImg('atelier')} alt="" />
      <h2>Qu’est-ce qu’il a, ce vélo ?</h2>
      <p>{fr(`« ${b.fault.say} »`)}</p>
      <div className="choices">
        {b.options.map((o, i) => <button key={o} className="choice" onClick={() => { haptic(i === b.right ? 'success' : 'light'); e.pickFault(i) }}><b>{fr(o)}</b></button>)}
      </div>
      {!picks.length && <button className="btn ghost wide" onClick={close}>Plus tard</button>}
    </Modal>
  )
}

/** Sur la fiche de l'atelier. */
export function RepairsCall({ engine: e }: { engine: Engine }) {
  const s = e.state, done = repairsDone(s), n = bikesFixed(s)
  return (
    <div className="shaper-idea">
      <p><b>Le diagnostic</b>{n > 0 && <span className="muted"> · {n} vélo{n > 1 ? 's' : ''} remis en route</span>}<br />
        {fr(done ? 'L’établi est vide. D’autres vélos arriveront demain, avec d’autres bruits.' : `${BIKES_A_DAY} vélos attendent. Écoute la plainte, trouve la panne. Jusqu’à 3 gemmes.`)}</p>
      {!done && <button className="btn gold" onClick={() => { haptic('light'); e.openRepairs() }}>Écouter</button>}
    </div>
  )
}
