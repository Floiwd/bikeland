// Le diagnostic à l'atelier et le bon geste au poste de secours : trois plaintes, et la bonne réponse à trouver.
import { useState } from 'react'
import { STAFF } from '../../game/content/staff'
import { KEEPERS } from '../../game/content/keepers'
import { notebook } from '../../game/content/notebooks'
import { benchFaces } from '../../game/content/benchFaces'
import { BIKES_A_DAY, bikesFixed, casesOf, finishRepairs, repairsDone, type BenchId, type Bike } from '../../game/content/repairs'
import type { Engine } from '../../game/engine'
import { haptic } from '../haptics'
import { Modal } from '../common/Modal'
import { Craft, Hard } from './Craft'
import { contentImg } from './img'
import { Notebook } from './Notebook'
import { fr } from './text'
import './content.css'

const LOOK: Record<BenchId, { who: string; face: string; label: string; ask: string; no: string; next: string; total: string; call: string; rest: string; go: string; unit: [string, string] }> = {
  atelier: {
    who: STAFF.atelier!.name, face: 'gerants/atelier', label: 'Le diagnostic', ask: 'Qu’est-ce qu’il a, ce vélo ?', no: 'Ce n’était pas ça', next: 'Vélo suivant', total: 'Vélos remis en route par toi', unit: ['vélo remis en route', 'vélos remis en route'],
    call: `${BIKES_A_DAY} vélos attendent. Écoute la plainte, trouve la panne. Jusqu’à 3 gemmes.`, rest: 'L’établi est vide. D’autres vélos arriveront demain, avec d’autres bruits.', go: 'Écouter',
  },
  secours: {
    who: KEEPERS.secours!.name, face: 'gerants/secours', label: 'Le bon geste', ask: 'Que fais-tu ?', no: 'Ce n’est pas le bon geste', next: 'Blessé suivant', total: 'Bons gestes', unit: ['bon geste', 'bons gestes'],
    call: `${BIKES_A_DAY} blessés à la porte. Choisis le bon geste, le vrai. Jusqu’à 3 gemmes.`, rest: 'La salle d’attente est vide. C’est la plus belle chose qui puisse lui arriver.', go: 'Soigner',
  },
}

export function Repairs({ engine: e }: { engine: Engine }) {
  return e.repairing ? <Bench engine={e} {...e.repairing} /> : null
}

function Bench({ engine: e, id, run, picks }: { engine: Engine; id: BenchId; run: Bike[]; picks: number[] }) {
  const look = LOOK[id], faces = benchFaces(id, run, e.state.totalDays)
  const [told, setTold] = useState(picks.length) // vélos dont l'explication a été lue
  const [end, setEnd] = useState<ReturnType<typeof finishRepairs>>(null)
  const close = () => e.closeRepairs()
  const shown = picks.length > told || picks.length === run.length
  const marks = (
    <ol className="descent-marks" aria-label={`Cas ${Math.min(run.length, picks.length + (shown ? 0 : 1))} sur ${run.length}`}>
      {run.map((b, i) => <li key={b.fault.id} className={i < picks.length ? (picks[i] === b.right ? 'juste' : 'rate') : i === picks.length && !shown ? 'now' : ''}><img src={contentImg(faces[i])} alt="" /></li>)}
    </ol>
  )
  if (end) return (
    <Modal key="fin" label="Le bilan" className="story" onClose={close}>
      <img className="story-img portrait" src={contentImg(look.face)} alt="" />
      <h2>{end.good} sur {run.length}</h2>
      {marks}
      <p>{fr(`${look.who} : « ${end.text} »`)}</p>
      <p className="muted">{fr(`${end.gems ? `+${end.gems} gemme${end.gems > 1 ? 's' : ''}. ` : ''}${look.total} : ${bikesFixed(e.state, id)}.${end.learnt ? ` ${end.learnt > 1 ? `${end.learnt} pages` : 'Une page'} de plus dans le carnet.` : ''}`)}</p>
      <Craft s={e.state} id={id} good={end.good} hard={e.hard} />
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
        <img className="story-img" src={contentImg(faces[i])} alt="" />
        <h2>{good ? 'Bien vu !' : look.no}</h2>
        <p><b>{fr(b.fault.fix[0])}</b></p>
        <p>{fr(b.fault.why)}</p>
        {id === 'secours' && <p className="muted small">{fr('Pour de vrai : 15 ou 112, et une formation aux premiers secours.')}</p>}
        <button className="btn gold wide" onClick={next}>{picks.length < run.length ? look.next : `Demander à ${look.who}`}</button>
      </Modal>
    )
  }
  const b = run[picks.length]
  if (!b) return null
  return (
    <Modal key={'velo' + picks.length} label={look.label} className="story" onClose={close}>
      {marks}
      <img className="story-img" src={contentImg(faces[picks.length])} alt="" />
      <h2>{look.ask}</h2>
      <p>{fr(`« ${b.fault.say} »`)}</p>
      <div className="choices">
        {b.options.map((o, i) => <button key={o} className="choice" onClick={() => { haptic(i === b.right ? 'success' : 'light'); e.pickFault(i) }}><b>{fr(o)}</b></button>)}
      </div>
      {!picks.length && <button className="btn ghost wide" onClick={close}>Plus tard</button>}
    </Modal>
  )
}

/** Sur la fiche de l'atelier et du poste de secours. */
export function RepairsCall({ engine: e, id }: { engine: Engine; id: BenchId }) {
  const s = e.state, look = LOOK[id], done = repairsDone(s, id), n = bikesFixed(s, id), [got, all] = notebook(s, id)
  const [open, setOpen] = useState(false)
  return (
    <div className="shaper-idea">
      <p><b>{look.label}</b>{n > 0 && <span className="muted"> · {n} {look.unit[n > 1 ? 1 : 0]}</span>}<br />
        {fr(done ? look.rest : look.call)}</p>
      {!done && <button className="btn gold" onClick={() => { haptic('light'); e.openRepairs(id) }}>{look.go}</button>}
      {got > 0 && <button className="btn ghost carnet" onClick={() => { haptic('light'); setOpen(true) }}>{`Le carnet, ${got} sur ${all}`}</button>}
      {open && <Notebook s={s} id={id} list={casesOf(id)} who={look.who} note={id === 'secours' ? 'Pour de vrai : 15 ou 112, et une formation aux premiers secours.' : undefined} onClose={() => setOpen(false)} />}
      {!done && <Hard s={s} id={id} onOpen={() => e.openRepairs(id, true)} />}
    </div>
  )
}
