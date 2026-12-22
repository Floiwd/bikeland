// Le rappel, à la scène de concert : le groupe joue une phrase, on la répète, et elle s'allonge.
import { useEffect, useState } from 'react'
import { BAND, FIRST, PARDON, ROUNDS, beat, encoreBest, encoreCount, encoreWait, finishEncore, onStage, song } from '../../game/content/encore'
import { KEEPERS } from '../../game/content/keepers'
import type { Engine } from '../../game/engine'
import { playNote, sfx } from '../audio'
import { haptic } from '../haptics'
import { Modal } from '../common/Modal'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

const WHO = KEEPERS.scene!.name

export function Encore({ engine: e }: { engine: Engine }) {
  return e.encoring ? <Concert engine={e} /> : null
}

/** Les phrases, l'une après l'autre. `turn` change à chaque écoute, même quand on réécoute la même phrase. */
function Stage({ day, onEnd }: { day: number; onEnd: (rounds: number) => void }) {
  const [notes] = useState(() => song(day))
  const [{ round, turn }, setTurn] = useState({ round: 0, turn: 0 })
  const [at, setAt] = useState(-1) // rang de la note attendue ; -1 pendant que le groupe joue
  const [lit, setLit] = useState<{ k: number; n: number; bad?: boolean } | null>(null)
  const [slips, setSlips] = useState(0)
  const length = FIRST + round
  useEffect(() => {
    const step = beat(round), timers = notes.slice(0, length).flatMap((k, i) => [
      setTimeout(() => { setLit({ k, n: i }); playNote(BAND[k].id) }, 900 + i * step),
      setTimeout(() => setLit(null), 900 + i * step + step * 0.7),
    ])
    timers.push(setTimeout(() => setLit(null), 350), setTimeout(() => setAt(0), 900 + length * step)) // d'abord, la dernière touche s'éteint
    return () => timers.forEach(clearTimeout)
  }, [round, turn])
  useEffect(() => { // la lumière du joueur s'éteint seule
    if (at < 0 || !lit) return
    const t = setTimeout(() => setLit(null), 260)
    return () => clearTimeout(t)
  }, [lit, at])
  const next = (r: number) => { setAt(-1); setTurn((x) => ({ round: r, turn: x.turn + 1 })) }
  const play = (k: number) => {
    if (at < 0) return
    if (notes[at] !== k) {
      sfx('error'); haptic('light'); setLit({ k, n: at, bad: true })
      if (slips >= PARDON) return onEnd(round)
      setSlips(slips + 1)
      return next(round)
    }
    playNote(BAND[k].id); haptic('light'); setLit({ k, n: at })
    if (at + 1 < length) return setAt(at + 1)
    if (round + 1 >= ROUNDS) return onEnd(ROUNDS)
    next(round + 1)
  }
  return (
    <>
      <h2>{at < 0 ? 'Écoute bien' : 'À toi !'}</h2>
      <ol className="encore-dots" aria-label={`Phrase de ${length} notes`}>{Array.from({ length }, (_, i) => <li key={i} className={at < 0 ? (lit && !lit.bad && lit.n >= i ? 'on' : '') : i < at ? 'on' : ''} />)}</ol>
      <div className={'encore-band' + (at < 0 ? ' wait' : '')}>
        {BAND.map((b, k) => <button key={b.id} aria-label={b.name} className={lit?.k === k ? (lit.bad ? 'lit bad' : 'lit') : ''} onPointerDown={() => play(k)} onClick={(ev) => { if (!ev.detail) play(k) }}><img src={contentImg('objets/' + b.id)} alt="" draggable={false} /></button>)}
      </div>
      <p className="muted small" role="status">{fr(`Phrase ${round + 1} sur ${ROUNDS}. ${slips ? 'Plus droit à l’erreur.' : 'Une fausse note est pardonnée.'}`)}</p>
    </>
  )
}

function Concert({ engine: e }: { engine: Engine }) {
  const [band] = useState(() => onStage(e.state)) // le même jusqu'au dernier mot
  const [going, setGoing] = useState(false)
  const [end, setEnd] = useState<ReturnType<typeof finishEncore>>(null)
  const close = () => e.closeEncore()
  if (end) return (
    <Modal key="fin" label="Fin du concert" className="story" onClose={close}>
      <img className="story-img portrait" src={contentImg('scene')} alt="" />
      <h2>{end.rounds === ROUNDS ? 'Le morceau entier !' : end.rounds ? `Une phrase de ${FIRST + end.rounds - 1} notes` : 'Les lumières s’éteignent'}</h2>
      <p>{fr(`${end.band} : « ${end.text} »`)}</p>
      <p className="muted">{fr(`${end.gems ? `+${end.gems} gemme${end.gems > 1 ? 's' : ''}. ` : ''}${end.record ? 'Nouveau record !' : encoreBest(e.state) ? `Ton record : ${encoreBest(e.state)} notes.` : `${WHO} range les câbles. On réessaiera.`}`)}</p>
      <button className="btn gold wide" onClick={close}>Continuer</button>
    </Modal>
  )
  if (going) return (
    <Modal key="joue" label="Le rappel" className="story" onClose={close}>
      <Stage day={Math.abs(Math.floor(e.state.totalDays))} onEnd={(rounds) => { const r = e.endEncore(rounds); if (r) setEnd(r); else close() }} />
    </Modal>
  )
  return (
    <Modal key="avant" label="Avant le concert" className="story" onClose={close}>
      <img className="story-img portrait" src={contentImg('scene')} alt="" />
      <h2>{fr(band.name)}</h2>
      <p>{fr(`« ${band.hello} »`)}</p>
      <p>{fr('Le groupe joue quelques notes. Répète-les dans l’ordre : à chaque fois, il en ajoute une.')}</p>
      <p className="muted small">Le son aide, mais les instruments s’allument aussi.</p>
      <button className="btn gold wide" onClick={() => { haptic('light'); setGoing(true) }}>Monter sur scène</button>
      <button className="btn ghost wide mud-later" onClick={close}>Plus tard</button>
    </Modal>
  )
}

/** Sur la fiche de la scène de concert. */
export function EncoreCall({ engine: e }: { engine: Engine }) {
  const s = e.state, wait = encoreWait(s), n = encoreCount(s)
  return (
    <div className="shaper-idea">
      <p><b>Le rappel</b>{encoreBest(s) > 0 && <span className="muted"> · record : {encoreBest(s)} notes</span>}{n > 0 && <span className="muted"> · {n} phrase{n > 1 ? 's' : ''} rejouée{n > 1 ? 's' : ''}</span>}<br />
        {fr(wait ? `${WHO} démêle un câble. Prochain groupe ${wait === 1 ? 'demain' : `dans ${wait} jours`}.` : `${onStage(s).name} t’attend sur scène. Jusqu’à 4 gemmes.`)}</p>
      {!wait && <button className="btn gold" onClick={() => { haptic('light'); e.openEncore() }}>Jouer</button>}
    </div>
  )
}
/** Dans l'onglet Vie, les jours de concert. */
export function EncoreCard({ engine: e }: { engine: Engine }) {
  return (
    <section className="dog">
      <div className="dog-head"><img src={contentImg('scene')} alt="" /><div><h3>Le rappel</h3><p>{fr(`Ce soir sur scène : ${onStage(e.state).name}. Il manque quelqu’un pour répéter le refrain.`)}</p></div></div>
      <button className="btn gold wide" onClick={() => { haptic('light'); e.openEncore() }}>Monter sur scène</button>
    </section>
  )
}
