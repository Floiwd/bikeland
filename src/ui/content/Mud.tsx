// Sous la boue, au lavage : on frotte du doigt un paquet de boue, avec un seul seau d'eau, puis on dit ce que c'est.
import { useEffect, useRef, useState } from 'react'
import { LUMPS_A_DAY, MUD, MUD_WRONG, SPONGE, WATER, WATER_HARD, finishMud, mudDone, mudWashed } from '../../game/content/mud'
import { STAFF } from '../../game/content/staff'
import type { Engine } from '../../game/engine'
import { haptic } from '../haptics'
import { Modal } from '../common/Modal'
import { PBar } from '../common/PBar'
import { Craft, Hard } from './Craft'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

const WHO = STAFF.lavage!.name
const SIDE = 480 // taille du calque de boue, en pixels
const MOVES: Record<string, [number, number]> = { ArrowLeft: [-0.06, 0], ArrowRight: [0.06, 0], ArrowUp: [0, -0.06], ArrowDown: [0, 0.06] }

export function Mud({ engine: e }: { engine: Engine }) {
  return e.washing ? <Wash engine={e} {...e.washing} /> : null
}

/** Le paquet : l'objet, et par-dessus la boue que l'éponge retire là où elle passe. */
function Lump({ img, water, onUse }: { img: string; water: number; onUse: (n: number) => void }) {
  const canvas = useRef<HTMLCanvasElement>(null), last = useRef<[number, number] | null>(null), left = useRef(water)
  const [ready, setReady] = useState(false) // l'objet reste caché tant que la boue n'est pas posée
  useEffect(() => {
    const g = canvas.current!.getContext('2d')!, mud = new Image()
    g.fillStyle = '#6d4526'; g.fillRect(0, 0, SIDE, SIDE)
    setReady(true)
    mud.onload = () => { g.globalCompositeOperation = 'source-atop'; g.drawImage(mud, 0, 0, SIDE, SIDE) } // garde les passages déjà frottés
    mud.src = `${import.meta.env.BASE_URL}art/boue.webp`
    return () => { mud.onload = null }
  }, [])
  const rub = (x: number, y: number) => {
    if (left.current <= 0) return
    const g = canvas.current!.getContext('2d')!, from = last.current ?? [x, y], far = Math.hypot(x - from[0], y - from[1])
    const k = far > left.current ? left.current / far : 1, to: [number, number] = [from[0] + (x - from[0]) * k, from[1] + (y - from[1]) * k]
    g.globalCompositeOperation = 'destination-out'; g.lineCap = 'round'
    for (const [w, a] of [[1, 0.35], [0.88, 0.6], [0.74, 1]]) { // un bord un peu flou, comme une vraie trace d'éponge
      g.globalAlpha = a; g.lineWidth = SPONGE * SIDE * w
      g.beginPath(); g.moveTo(from[0] * SIDE, from[1] * SIDE); g.lineTo(to[0] * SIDE + 0.01, to[1] * SIDE); g.stroke()
    }
    g.globalAlpha = 1
    const used = last.current ? far * k : 0.05 // poser l'éponge mouille aussi
    left.current = Math.max(0, left.current - used); last.current = to
    onUse(left.current)
  }
  const at = (ev: React.PointerEvent<HTMLElement>) => { const r = ev.currentTarget.getBoundingClientRect(); rub((ev.clientX - r.left) / r.width, (ev.clientY - r.top) / r.height) }
  const key = (ev: React.KeyboardEvent) => {
    const m = MOVES[ev.key]
    if (!m) return
    ev.preventDefault()
    const [x, y] = last.current ?? [0.5, 0.5]
    if (!last.current) rub(x, y)
    rub(Math.min(1, Math.max(0, x + m[0])), Math.min(1, Math.max(0, y + m[1])))
  }
  return (
    <div className="mud-lump" tabIndex={0} role="group" aria-label="Le paquet de boue. Frotte au doigt ou avec les flèches."
      onPointerDown={(ev) => { ev.currentTarget.setPointerCapture(ev.pointerId); last.current = null; haptic('light'); at(ev) }}
      onPointerMove={(ev) => { if (ev.currentTarget.hasPointerCapture(ev.pointerId)) at(ev) }} onKeyDown={key}>
      {ready && <img src={contentImg(img)} alt="" draggable={false} />}
      <canvas ref={canvas} width={SIDE} height={SIDE} />
    </div>
  )
}

function Wash({ engine: e, run, picks, shown }: NonNullable<Engine['washing']> & { engine: Engine }) {
  const full = e.hard ? WATER_HARD : WATER
  const [water, setWater] = useState(full)
  const [end, setEnd] = useState<ReturnType<typeof finishMud>>(null)
  const close = () => e.closeMud()
  const at = shown ? picks.length - 1 : picks.length
  const marks = (
    <ol className="descent-marks" aria-label={`Paquet ${Math.min(at + 1, run.length)} sur ${run.length}`}>
      {run.map((l, i) => <li key={i} className={i < picks.length ? (picks[i] === l.right ? 'juste' : 'rate') : i === at ? 'now' : ''}><img src={contentImg(i < picks.length ? 'objets/' + l.item.id : 'lavage')} alt="" /></li>)}
    </ol>
  )
  if (end) return (
    <Modal key="fin" label="Fin du lavage" className="story" onClose={close}>
      <img className="story-img portrait" src={contentImg('gerants/lavage')} alt="" />
      <h2>{end.good} objet{end.good > 1 ? 's' : ''} reconnu{end.good > 1 ? 's' : ''} sur {run.length}</h2>
      {marks}
      <p>{fr(`${WHO} : « ${end.text} »`)}</p>
      <p className="muted">{fr(`${end.gems ? `+${end.gems} gemme${end.gems > 1 ? 's' : ''}. ` : ''}Objets reconnus : ${mudWashed(e.state)}.`)}</p>
      <Craft s={e.state} id="lavage" good={end.good} hard={e.hard} />
      <button className="btn gold wide" onClick={close}>Continuer</button>
    </Modal>
  )
  const l = run[at]
  if (shown) {
    const good = picks[at] === l.right
    const next = () => {
      setWater(full)
      if (at + 1 < run.length) return e.nextLump()
      const r = e.endMud()
      if (r) setEnd(r); else close()
    }
    return (
      <Modal key={'rince' + at} label="Une fois rincé" className="story" onClose={close}>
        {marks}
        <img className="story-img mud-clean" src={contentImg('objets/' + l.item.id)} alt="" />
        <h2>{fr(good ? `${l.item.name} !` : `C’était ${l.item.name.charAt(0).toLowerCase()}${l.item.name.slice(1)}`)}</h2>
        <p>{fr(`${WHO} : « ${good ? MUD[l.item.id].said : MUD_WRONG[(at + e.state.totalDays) % MUD_WRONG.length]} »`)}</p>
        <button className="btn gold wide" onClick={next}>{at + 1 < run.length ? 'Paquet suivant' : 'Vider le seau'}</button>
      </Modal>
    )
  }
  return (
    <Modal key={'frotte' + at} label="Frotte la boue" className="story" onClose={close}>
      {marks}
      <h2>Qu’y a-t-il là-dessous ?</h2>
      <Lump key={at} img={'objets/' + l.item.id} water={full} onUse={setWater} />
      <div className="mud-water"><span>{water > 0 ? 'Ton seau' : 'Seau vide'}</span><PBar v={water / full} /></div>
      <div className="choices mud-names">
        {l.options.map((x, i) => <button key={x.id} className="choice" onClick={() => { haptic('light'); e.nameLump(i) }}><b>{fr(x.name)}</b></button>)}
      </div>
      {!at && <button className="btn ghost wide mud-later" onClick={close}>Plus tard</button>}
    </Modal>
  )
}

/** Sur la fiche de la station de lavage. */
export function MudCall({ engine: e }: { engine: Engine }) {
  const s = e.state, done = mudDone(s), n = mudWashed(s)
  return (
    <div className="shaper-idea">
      <p><b>Sous la boue</b>{n > 0 && <span className="muted"> · {n} objet{n > 1 ? 's' : ''} reconnu{n > 1 ? 's' : ''}</span>}<br />
        {fr(done ? 'Tout est propre et sèche au soleil. L’éponge aussi se repose.' : `${LUMPS_A_DAY} paquets de boue, un seau chacun. Qu’y a-t-il dessous ? Jusqu’à 3 gemmes.`)}</p>
      {!done && <button className="btn gold" onClick={() => { haptic('light'); e.openMud() }}>Frotter</button>}
      {!done && <Hard s={s} id="lavage" onOpen={() => e.openMud(true)} />}
    </div>
  )
}
