// La bonne photo, au studio : on pose le viseur sur le sujet demandé, on déclenche, et le tirage sort.
import { useState } from 'react'
import { STAFF } from '../../game/content/staff'
import { HALF, SHOTS_A_DAY, finishPhotos, framed, keepIn, missed, photosDone, photosTaken, type Point, type Shot } from '../../game/content/photos'
import type { Engine } from '../../game/engine'
import { haptic } from '../haptics'
import { Modal } from '../common/Modal'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

const WHO = STAFF.photo!.name
const MOVES: Record<string, [number, number]> = { ArrowLeft: [-4, 0], ArrowRight: [4, 0], ArrowUp: [0, -4], ArrowDown: [0, 4] }

export function Photos({ engine: e }: { engine: Engine }) {
  return e.shooting ? <Session engine={e} {...e.shooting} /> : null
}

/** Le tirage : exactement ce qui était dans le viseur. */
function Print({ shot, at }: { shot: Shot; at: Point }) {
  const p = keepIn(at, shot.scene.ratio), span = 2 * HALF, high = span / shot.scene.ratio
  return (
    <span className="photo-print" role="img" aria-label="Ta photo" style={{
      backgroundImage: `url(${contentImg(shot.scene.img)})`,
      backgroundSize: `${10000 / span}% ${10000 / high}%`,
      backgroundPosition: `${((p.x - HALF) / (100 - span)) * 100}% ${((p.y - high / 2) / (100 - high)) * 100}%`,
    }} />
  )
}

/** `taken` : où l'on a visé, photo après photo. `shown` : le dernier tirage est encore dans la main. */
function Session({ engine: e, run, taken, shown }: NonNullable<Engine['shooting']> & { engine: Engine }) {
  const [aim, setAim] = useState<Point>({ x: 50, y: 50 })
  const [end, setEnd] = useState<ReturnType<typeof finishPhotos>>(null)
  const close = () => e.closePhotos()
  const at = shown ? taken.length - 1 : taken.length
  const marks = (
    <ol className="descent-marks" aria-label={`Photo ${Math.min(at + 1, run.length)} sur ${run.length}`}>
      {run.map((r, i) => <li key={i} className={i < taken.length ? (framed(r, taken[i]) ? 'juste' : 'rate') : i === at ? 'now' : ''}><img src={contentImg('photo')} alt="" /></li>)}
    </ol>
  )
  if (end) return (
    <Modal key="fin" label="Fin de la séance" className="story" onClose={close}>
      <h2>{end.good} belle{end.good > 1 ? 's' : ''} photo{end.good > 1 ? 's' : ''} sur {run.length}</h2>
      <div className="photo-wall">{run.map((r, i) => <Print key={i} shot={r} at={taken[i]} />)}</div>
      <p>{fr(`${WHO} : « ${end.text} »`)}</p>
      <p className="muted">{fr(`${end.gems ? `+${end.gems} gemme${end.gems > 1 ? 's' : ''}. ` : ''}Photos réussies : ${photosTaken(e.state)}.`)}</p>
      <button className="btn gold wide" onClick={close}>Continuer</button>
    </Modal>
  )
  const shot = run[at]
  if (shown) {
    const good = framed(shot, taken[at])
    const next = () => {
      setAim({ x: 50, y: 50 })
      if (at + 1 < run.length) return e.nextPhoto()
      const r = e.endPhotos()
      if (r) setEnd(r); else close()
    }
    return (
      <Modal key={'tirage' + at} label="Le tirage" className="story" onClose={close}>
        {marks}
        <div className="photo-wall big"><Print shot={shot} at={taken[at]} /></div>
        <h2>{fr(good ? `« ${shot.subject.title} »` : 'À refaire')}</h2>
        <p>{fr(good ? `${WHO} écrit le titre au dos et range la photo avec les bonnes.` : missed(shot, taken[at]))}</p>
        <button className="btn gold wide" onClick={next}>{at + 1 < run.length ? 'Photo suivante' : 'Rendre l’appareil'}</button>
      </Modal>
    )
  }
  const ratio = shot.scene.ratio, p = keepIn(aim, ratio)
  const point = (ev: React.PointerEvent<HTMLDivElement>) => {
    const r = ev.currentTarget.getBoundingClientRect()
    setAim(keepIn({ x: ((ev.clientX - r.left) / r.width) * 100, y: ((ev.clientY - r.top) / r.height) * 100 }, ratio))
  }
  const key = (ev: React.KeyboardEvent) => {
    const m = MOVES[ev.key]
    if (!m) return
    ev.preventDefault()
    setAim(keepIn({ x: p.x + m[0], y: p.y + m[1] }, ratio))
  }
  return (
    <Modal key={'vise' + at} label="Cadre la photo" className="story" onClose={close}>
      {marks}
      <p className="photo-ask">{fr(`${WHO} : « ${shot.subject.say} »`)}</p>
      <div className="photo-scene" style={{ aspectRatio: `1 / ${ratio}`, maxWidth: `calc(44dvh / ${ratio})` }} tabIndex={0} role="group" aria-label="La scène. Déplace le viseur au doigt ou avec les flèches."
        onPointerDown={(ev) => { ev.currentTarget.setPointerCapture(ev.pointerId); point(ev) }}
        onPointerMove={(ev) => { if (ev.currentTarget.hasPointerCapture(ev.pointerId)) point(ev) }} onKeyDown={key}>
        <img src={contentImg(shot.scene.img)} alt="" draggable={false} />
        <i className="photo-aim" style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${2 * HALF}%` }} />
      </div>
      <p className="muted">Fais glisser le viseur, le sujet bien au milieu.</p>
      <button className="btn gold wide" onClick={() => { haptic('light'); e.takePhoto(p) }}>Déclencher</button>
      {!at && <button className="btn ghost wide" onClick={close}>Plus tard</button>}
    </Modal>
  )
}

/** Sur la fiche du studio photo. */
export function PhotosCall({ engine: e }: { engine: Engine }) {
  const s = e.state, done = photosDone(s), n = photosTaken(s)
  return (
    <div className="shaper-idea">
      <p><b>La bonne photo</b>{n > 0 && <span className="muted"> · {n} réussie{n > 1 ? 's' : ''}</span>}<br />
        {fr(done ? 'La pellicule est finie. Les tirages sèchent, on ne souffle pas dessus.' : `${SHOTS_A_DAY} sujets à trouver et à cadrer. Jusqu’à 3 gemmes.`)}</p>
      {!done && <button className="btn gold" onClick={() => { haptic('light'); e.openPhotos() }}>Cadrer</button>}
    </div>
  )
}
