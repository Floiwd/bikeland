// La frise, au musée : une carte à la main, on touche l'endroit de la frise où elle va.
import { Fragment, useState } from 'react'
import { STAFF } from '../../game/content/staff'
import { CARDS_A_DAY, dateOf, datesPlaced, finishTimeline, laid, rightGap, timelineDone } from '../../game/content/timeline'
import type { Engine } from '../../game/engine'
import { haptic } from '../haptics'
import { Modal } from '../common/Modal'
import { Craft, Hard } from './Craft'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

const WHO = STAFF.musee!.name

export function Timeline({ engine: e }: { engine: Engine }) {
  return e.dating ? <Room engine={e} {...e.dating} /> : null
}

function Room({ engine: e, run, picks, shown }: NonNullable<Engine['dating']> & { engine: Engine }) {
  const [end, setEnd] = useState<ReturnType<typeof finishTimeline>>(null)
  const close = () => e.closeTimeline()
  const n = shown ? picks.length : picks.length + 1 // rang de la carte en main
  const marks = (
    <ol className="descent-marks" aria-label={`Carte ${Math.min(n, CARDS_A_DAY)} sur ${CARDS_A_DAY}`}>
      {run.slice(1).map((_, i) => <li key={i} className={i < picks.length ? (picks[i] === rightGap(run, i + 1) ? 'juste' : 'rate') : i === n - 1 ? 'now' : ''}><img src={contentImg('musee')} alt="" /></li>)}
    </ol>
  )
  if (end) return (
    <Modal key="fin" label="Fin de la visite" className="story" onClose={close}>
      <img className="story-img portrait" src={contentImg('gerants/musee')} alt="" />
      <h2>{end.good} date{end.good > 1 ? 's' : ''} juste{end.good > 1 ? 's' : ''} sur {CARDS_A_DAY}</h2>
      {marks}
      <p>{fr(`${WHO} : « ${end.text} »`)}</p>
      <p className="muted">{fr(`${end.gems ? `+${end.gems} gemme${end.gems > 1 ? 's' : ''}. ` : ''}Dates bien rangées : ${datesPlaced(e.state)}.`)}</p>
      <Craft s={e.state} id="musee" good={end.good} hard={e.hard} />
      <button className="btn gold wide" onClick={close}>Continuer</button>
    </Modal>
  )
  const card = run[n]
  if (shown) {
    const good = picks[n - 1] === rightGap(run, n)
    const next = () => {
      if (n < CARDS_A_DAY) return e.nextFact()
      const r = e.endTimeline()
      if (r) setEnd(r); else close()
    }
    return (
      <Modal key={'date' + n} label="La date" className="story" onClose={close}>
        {marks}
        <h2>{fr(good ? `Oui, ${dateOf(card)} !` : `Non, ${dateOf(card)}`)}</h2>
        <ol className="frise">{laid(run, n + 1).map((f) => <li key={f.year} className={f === card ? (good ? 'juste' : 'rate') : ''}><b>{fr(dateOf(f))}</b><span>{fr(f.what)}</span></li>)}</ol>
        <p>{fr(`${WHO} : « ${card.note} »`)}</p>
        <button className="btn gold wide" onClick={next}>{n < CARDS_A_DAY ? 'Carte suivante' : 'Finir la visite'}</button>
      </Modal>
    )
  }
  const line = laid(run, n)
  const gap = (i: number) => (
    <li className="gap"><button onClick={() => { haptic('light'); e.placeFact(i) }}
      aria-label={!i ? `Avant ${dateOf(line[0])}` : i === line.length ? `Après ${dateOf(line[i - 1])}` : `Entre ${dateOf(line[i - 1])} et ${dateOf(line[i])}`}>
      {!i ? 'Avant' : i === line.length ? 'Après' : 'Entre les deux'}
    </button></li>
  )
  return (
    <Modal key={'carte' + n} label="Où va cette carte ?" className="story" onClose={close}>
      {marks}
      <p className="muted">C’était quand ?</p>
      <p className="order-text">{fr(card.what)}</p>
      <ol className="frise">
        {gap(0)}
        {line.map((f, i) => <Fragment key={f.year}><li><b>{fr(dateOf(f))}</b><span>{fr(f.what)}</span></li>{gap(i + 1)}</Fragment>)}
      </ol>
      {n === 1 && <button className="btn ghost wide" onClick={close}>Plus tard</button>}
    </Modal>
  )
}

/** Sur la fiche du musée. */
export function TimelineCall({ engine: e }: { engine: Engine }) {
  const s = e.state, done = timelineDone(s), n = datesPlaced(s)
  return (
    <div className="shaper-idea">
      <p><b>La frise</b>{n > 0 && <span className="muted"> · {n} date{n > 1 ? 's' : ''} juste{n > 1 ? 's' : ''}</span>}<br />
        {fr(done ? 'La frise est remontée. Prière de ne pas éternuer dessus.' : `${CARDS_A_DAY} vraies dates du vélo à remettre dans l’ordre. Jusqu’à 3 gemmes.`)}</p>
      {!done && <button className="btn gold" onClick={() => { haptic('light'); e.openTimeline() }}>Ranger</button>}
      {!done && <Hard s={s} id="musee" onOpen={() => e.openTimeline(true)} />}
    </div>
  )
}
