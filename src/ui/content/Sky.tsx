// La séance du ciel, à l'observatoire : retrouver une vraie constellation, étoile par étoile.
import { useMemo, useState } from 'react'
import { ALL_SKY, SKY, SKY_MISS, figure, skyCount, skyDots, skyWait, tonight, type SkyEnd } from '../../game/content/sky'
import { STAFF } from '../../game/content/staff'
import { WORLD_ID } from '../../game/data'
import type { Engine } from '../../game/engine'
import { sfx } from '../audio'
import { haptic } from '../haptics'
import { Modal } from '../common/Modal'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

const WHO = STAFF.observatoire!.name
const NEAR = 0.08 // un doigt vise l'étoile la plus proche, dans ce rayon
const size = (mag: number) => Math.max(9, 24 - mag * 3.6)

/** La page du carnet : la figure et ses traits. */
export function Figure({ id }: { id: string }) {
  const c = ALL_SKY.find((x) => x.id === id)!, pts = figure(c)
  return (
    <span className="sky-figure" aria-hidden="true">
      <svg viewBox="0 0 1 1">{c.links.map(([a, b]) => <line key={a + '-' + b} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} />)}</svg>
      {pts.map(([x, y], i) => <i key={i} className="sky-star" style={{ left: `${x * 100}%`, top: `${y * 100}%`, width: size(c.stars[i][2]) * 0.55, height: size(c.stars[i][2]) * 0.55 }} />)}
    </span>
  )
}

export function Sky({ engine: e }: { engine: Engine }) {
  return e.gazing ? <Session engine={e} /> : null
}

function Session({ engine: e }: { engine: Engine }) {
  const [day] = useState(e.state.totalDays), [c] = useState(() => tonight(e.state))
  const dots = useMemo(() => skyDots(c, day), [c, day])
  const [lit, setLit] = useState<number[]>([]), [wrong, setWrong] = useState<number[]>([])
  const [end, setEnd] = useState<SkyEnd | null>(null)
  const close = () => e.closeSky()
  const spot = (i: number) => {
    if (end || lit.includes(i) || wrong.includes(i)) return
    const good = dots[i].at >= 0, nextLit = good ? [...lit, i] : lit, nextWrong = good ? wrong : [...wrong, i]
    haptic(good ? 'success' : 'light'); sfx(good ? 'coin' : 'tap')
    setLit(nextLit); setWrong(nextWrong)
    if (nextLit.length === c.stars.length || nextWrong.length >= SKY_MISS) setEnd(e.endSky(nextWrong.length))
  }
  const aim = (ev: React.PointerEvent<HTMLElement>) => {
    const r = ev.currentTarget.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height
    const far = dots.map((d, k) => (lit.includes(k) || wrong.includes(k) ? 9 : Math.hypot(d.x - x, d.y - y))), i = far.indexOf(Math.min(...far))
    if (far[i] <= NEAR) spot(i)
  }
  const on = (at: number) => !!end || lit.some((i) => dots[i].at === at)
  const place = (at: number) => dots[at] // les étoiles de la figure viennent en premier, dans l'ordre
  return (
    <Modal label="La séance du ciel" className="story sky" onClose={close}>
      <h2>{fr(end ? (end.found ? `${c.name} !` : `C’était ${c.name.charAt(0).toLowerCase()}${c.name.slice(1)}`) : c.name)}</h2>
      {!end && <div className="sky-ask"><Figure id={c.id} /><p>{fr(c.hint)}<small>{fr(`Touche ses ${c.stars.length} étoiles. Le ciel a tourné depuis le dessin.`)}</small></p></div>}
      <div className="sky-dome" onPointerDown={aim}>
        <img src={`${import.meta.env.BASE_URL}art/thumb-${WORLD_ID}.webp`} alt="" draggable={false} />
        <svg viewBox="0 0 1 1" aria-hidden="true">{c.links.filter(([a, b]) => on(a) && on(b)).map(([a, b]) => <line key={a + '-' + b} x1={place(a).x} y1={place(a).y} x2={place(b).x} y2={place(b).y} />)}</svg>
        {dots.map((d, i) => <button key={i} className={'sky-star' + (d.at >= 0 && on(d.at) ? ' lit' : wrong.includes(i) ? ' wrong' : '')} aria-label={`Étoile ${i + 1}`} disabled={!!end} style={{ left: `${d.x * 100}%`, top: `${d.y * 100}%`, width: size(d.mag), height: size(d.mag) }} onClick={(ev) => { if (!ev.detail) spot(i) }} />)}
      </div>
      {end ? (
        <>
          <p>{fr(`${WHO} : « ${end.text} »`)}</p>
          <p className="muted">{fr(`${end.gems ? `+${end.gems} gemme${end.gems > 1 ? 's' : ''}. ` : ''}Constellations trouvées : ${skyCount(e.state)} sur ${SKY.length}.`)}</p>
          <button className="btn gold wide" onClick={close}>Continuer</button>
        </>
      ) : (
        <>
          <p className="muted small" role="status">{fr(`Trouvées : ${lit.length} sur ${c.stars.length}. ${wrong.length ? `Erreurs : ${wrong.length} sur ${SKY_MISS}.` : 'Trois erreurs, et la coupole se referme.'}`)}</p>
          {!lit.length && !wrong.length && <button className="btn ghost wide" onClick={close}>Plus tard</button>}
        </>
      )}
    </Modal>
  )
}

/** Sur la fiche de l'observatoire. */
export function SkyCall({ engine: e }: { engine: Engine }) {
  const s = e.state, wait = skyWait(s), n = skyCount(s)
  return (
    <div className="shaper-idea">
      <p><b>La séance du ciel</b>{n > 0 && <span className="muted"> · {n} sur {SKY.length}</span>}<br />
        {fr(wait ? `${WHO} nettoie les lentilles. Prochaine séance ${wait === 1 ? 'demain' : `dans ${wait} jours`}.` : 'Une vraie constellation à retrouver, étoile par étoile. Jusqu’à 4 gemmes.')}</p>
      {!wait && <button className="btn gold" onClick={() => { haptic('light'); e.openSky() }}>Lever la tête</button>}
    </div>
  )
}
/** Dans l'onglet Vie, les soirs de séance. */
export function SkyCard({ engine: e }: { engine: Engine }) {
  return (
    <section className="dog">
      <div className="dog-head"><img src={contentImg('histoires/telescope')} alt="" /><div><h3>La séance du ciel</h3><p>{fr(`${WHO} ouvre la coupole. Une constellation se cache parmi les étoiles.`)}</p></div></div>
      <button className="btn gold wide" onClick={() => { haptic('light'); e.openSky() }}>Lever la tête</button>
    </section>
  )
}
