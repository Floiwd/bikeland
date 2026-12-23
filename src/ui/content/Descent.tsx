// La descente du patron : un passage après l'autre, un indice, trois allures, puis le chrono.
import { useEffect, useRef, useState } from 'react'
import { PISTES } from '../../game/data'
import { FAST_SECONDS, LOST, PILOT, cleanOn, pilotRank, descent, descentDone, fastOpen, hesitate, judge, outcomeText, type Outcome, type Passage, type Result } from '../../game/content/descent'
import { RIVAL_GEMS, rivalToday } from '../../game/content/rivals'
import type { Engine } from '../../game/engine'
import { haptic } from '../haptics'
import { Modal } from '../common/Modal'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

const SAID: Record<Outcome, string> = { juste: 'Bien lu !', mou: 'Trop sage', arret: 'À l’arrêt', chaud: 'Trop vif', chute: 'Patatras !', rate: 'Aïe' }
const MEDAL = ['Sans faute !', 'Presque parfait', 'Arrivé en bas']
const secs = (n: number) => n.toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' s'

export function Descent({ engine: e }: { engine: Engine }) {
  return e.descending ? <Run engine={e} {...e.descending} /> : null
}

/** Le temps qui file, « à fond ». Il s'arrête quand le jeu n'est plus à l'écran. */
function Fuse({ onEnd }: { onEnd: () => void }) {
  const [left, setLeft] = useState(FAST_SECONDS), end = useRef(onEnd)
  end.current = onEnd
  useEffect(() => {
    let rest = FAST_SECONDS, at = performance.now()
    const t = setInterval(() => {
      const now = performance.now()
      if (!document.hidden) rest -= Math.min(0.3, (now - at) / 1000)
      at = now
      setLeft(Math.max(0, rest))
      if (rest <= 0) { clearInterval(t); end.current() }
    }, 100)
    return () => clearInterval(t)
  }, [])
  return <div className={'fuse' + (left < 3 ? ' hot' : '')} role="timer" aria-label="Temps pour choisir"><i style={{ width: `${(left / FAST_SECONDS) * 100}%` }} /><b>{Math.ceil(left)}</b></div>
}

function Run({ engine: e, id, run, picks, fast }: { engine: Engine; id: string; run: Passage[]; picks: number[]; fast: boolean }) {
  const s = e.state
  const [told, setTold] = useState(picks.length) // passages dont la suite a été lue
  const [late, setLate] = useState(-1) // le passage où la piste a choisi
  const [end, setEnd] = useState<Result | null>(null)
  const shown = picks.length > told || picks.length === run.length // la suite du dernier choix est à l'écran
  const name = PISTES.find((p) => p.id === id)!.name
  const close = () => e.closeDescent()
  const marks = (
    <ol className="descent-marks" aria-label={`Passage ${Math.min(run.length, picks.length + (shown ? 0 : 1))} sur ${run.length}`}>
      {run.map((p, i) => <li key={i} className={i < picks.length ? judge(p, picks[i]) : i === picks.length && !shown ? 'now' : ''}><img src={contentImg(p.img)} alt="" /></li>)}
    </ol>
  )
  if (end) return (
    <Modal key="fin" label="Ton chrono" className="story descent" onClose={close}>
      <img className="story-img portrait" src={contentImg(end.img)} alt="" />
      <h2>{MEDAL[end.medal]}</h2>
      {marks}
      <p className="descent-times"><span>Toi <b>{secs(end.time)}</b></span><span>{end.name} <b>{secs(end.shaper)}</b></span></p>
      <p>{fr(end.text)}</p>
      {end.title && <p className="descent-title">{fr(`Nouveau titre sur cette piste : ${end.title}`)}</p>}
      <p className="muted">{fr(`+${end.gems} gemme${end.gems > 1 ? 's' : ''}. Prochaine descente demain.`)}</p>
      <button className="btn gold wide" onClick={close}>Continuer</button>
    </Modal>
  )
  if (shown) {
    const i = picks.length - 1, p = run[i], o = judge(p, picks[i])
    const next = () => {
      if (picks.length < run.length) return setTold(picks.length)
      const r = e.arrive()
      if (r) setEnd(r); else close()
    }
    return (
      <Modal key={'suite' + i} label="La suite" className="story descent" onClose={close}>
        {marks}
        <img className="story-img" src={contentImg(p.img)} alt="" />
        <h2>{late === i ? 'Trop tard !' : SAID[o]}</h2>
        {late === i && <p><b>{fr(`Tu hésites encore. La piste a choisi : ${p.lines[picks[i]].charAt(0).toLowerCase()}${p.lines[picks[i]].slice(1)}.`)}</b></p>}
        <p>{fr(outcomeText(s, p, picks[i], i))}</p>
        <p className="muted">{o === 'juste' ? 'Pas une seconde perdue.' : fr(`+${secs(LOST[o])}. Il fallait : ${p.lines[p.right].charAt(0).toLowerCase()}${p.lines[p.right].slice(1)}.`)}</p>
        <button className="btn gold wide" onClick={next}>{picks.length < run.length ? 'Passage suivant' : 'Franchir l’arrivée'}</button>
      </Modal>
    )
  }
  const p = run[picks.length]
  if (!p) return null
  return (
    <Modal key={'choix' + picks.length} label={`Ta descente : ${name}`} className="story descent" onClose={close}>
      {marks}
      <img className="story-img" src={contentImg(p.img)} alt="" />
      {fast && <Fuse onEnd={() => { haptic('light'); setLate(picks.length); e.pickLine(hesitate(p)) }} />}
      <h2>{fr(p.name)}</h2>
      <p>{fr(p.clue)}</p>
      <div className="choices">
        {p.lines.map((l, i) => <button key={l} className="choice" onClick={() => { haptic(judge(p, i) === 'juste' ? 'success' : 'light'); e.pickLine(i) }}><b>{fr(l)}</b></button>)}
      </div>
      {!picks.length && <button className="btn ghost wide" onClick={close}>Plus tard</button>}
    </Modal>
  )
}

/** Sur la fiche de piste : l'invitation, ou ce qui manque pour partir. */
export function DescentCall({ engine: e, id }: { engine: Engine; id: string }) {
  const s = e.state, n = descent(s, id).filter((p) => !p.meet).length, done = descentDone(s), clean = cleanOn(s, id)
  const rank = PILOT[pilotRank(s, id) - 1], goal = PILOT[pilotRank(s, id)]?.[0]
  const rival = !done && n >= 2 ? rivalToday(s) : null
  return (
    <div className={'shaper-idea' + (rival ? ' dared' : '')}>
      {rival && <img className="rival" src={contentImg('coureurs/' + rival.id)} alt="" />}
      <p><b>Ta descente</b>{clean > 0 && <span className="muted"> · {clean} sans faute{goal ? ` sur ${goal}` : ''}</span>}<br />
        {rank && !rival && <><b>{fr(rank[1])}.</b> {done && fr(rank[2])}<br /></>}
        {fr(done ? 'Tu as roulé aujourd’hui. Tes jambes demandent jusqu’à demain.' : n < 2 ? 'Pose au moins deux éléments, et tu pourras la descendre toi-même.' : rival ? `${rival.name} ${rival.again ? 'veut sa revanche' : 'te défie'} : « ${rival.dare} » +${RIVAL_GEMS} gemmes si tu fais mieux.` : `${n} passages, une rencontre, un chrono à battre. Jusqu’à 3 gemmes.`)}</p>
      {!done && n >= 2 && <button className="btn gold" onClick={() => { haptic('light'); e.openDescent(id) }}>Rouler</button>}
      {!done && n >= 2 && fastOpen(s) && (
        <div className="hard">
          <p className="muted small">{fr(`À fond : ${FAST_SECONDS} secondes par passage, sinon la piste choisit. Mêmes gemmes, mais un sans-faute compte double.`)}</p>
          <button className="btn ghost" onClick={() => { haptic('light'); e.openDescent(id, true) }}>À fond</button>
        </div>
      )}
    </div>
  )
}
