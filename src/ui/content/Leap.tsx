// Le grand saut, à l'airbag : on appuie au bord du tremplin, on garde le doigt posé pour tourner, on lâche pour se poser à plat.
import { useEffect, useRef, useState } from 'react'
import { LEAPS, SPIN, GRACE, airTime, bestOf, finishLeaps, landing, leapBest, leapTurns, leapWait, leaper, takeoff, type Landing, type Leap as Jump } from '../../game/content/leap'
import { KEEPERS } from '../../game/content/keepers'
import { WORLD_ID } from '../../game/data'
import type { Engine } from '../../game/engine'
import { sfx } from '../audio'
import { haptic } from '../haptics'
import { Modal } from '../common/Modal'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

const WHO = KEEPERS.airbag!.name
const SAY: Record<Landing, string> = { net: 'Bien posé !', travers: 'De travers', plat: 'Sur le dos !' }
const W = 640, H = 420 // taille du dessin, en pixels
const BASE = 372 // le sol, à l'écran
const START = -820, SPEED = 340 // départ de l'élan (le bord du tremplin est à 0), et vitesse, en pixels par seconde
const HILL = 190, LIP = 104, FOOT = 270 // hauteur du départ, du bord, et longueur du tremplin
const BAG = 476, BAG_W = 560, BAG_H = 223, SOFT = 112 // le coussin : milieu, taille, et hauteur où l'on se pose
const FALL = 620 // la pesanteur
const BIKE = 160
const PAUSE = 1.5 // secondes pour lire la note

export function Leap({ engine: e }: { engine: Engine }) {
  return e.leaping ? <Session engine={e} /> : null
}
const load = (src: string) => { const i = new Image(); i.src = src; return i }
const ok = (i: HTMLImageElement) => i.complete && i.naturalWidth > 0
/** La hauteur du sol : la butte de départ, le creux, puis le tremplin. */
const groundAt = (x: number) => {
  if (x > 0) return 0
  if (x > -FOOT) return LIP * ((x + FOOT) / FOOT) ** 1.8
  return HILL * (1 - Math.cos(Math.PI * Math.min(1, (-FOOT - x) / 430))) / 2
}

/** Les trois sauts, dessinés image par image. */
function Air({ rider, onEnd }: { rider: string; onEnd: (jumps: Jump[]) => void }) {
  const canvas = useRef<HTMLCanvasElement>(null), end = useRef(onEnd)
  end.current = onEnd
  const run = useRef({ x: START, down: false, gap: null as number | null, air: -1, push: 0, turns: 0, rest: 0, jumps: [] as Jump[] })
  const [note, setNote] = useState<{ n: number; how: Landing; note: number } | null>(null)
  const [turn, setTurn] = useState(0)
  const press = () => {
    const r = run.current
    r.down = true
    if (r.rest || r.gap !== null) return
    const gap = r.air >= 0 ? -r.air : -r.x / SPEED
    if (gap > 1 || gap < -GRACE) return // bien trop tôt : on ne compte pas ; trop tard : on tourne seulement
    r.gap = gap
    if (r.air >= 0) r.push = takeoff(gap)
    haptic('light')
  }
  useEffect(() => {
    const up = () => { run.current.down = false }
    const names = ['pointerup', 'pointercancel', 'keyup', 'blur'] as const
    names.forEach((n) => window.addEventListener(n, up))
    return () => names.forEach((n) => window.removeEventListener(n, up))
  }, [])
  useEffect(() => {
    const art = import.meta.env.BASE_URL + 'art/', g = canvas.current!.getContext('2d')!
    const sky = load(`${art}thumb-${WORLD_ID}.webp`), soil = load(art + 'boue.webp'), bag = load(art + 'coussin.webp')
    const bike = load(contentImg(`eleves/${rider}-roule`)), fall = load(contentImg(`eleves/${rider}-chute`)), joy = load(contentImg(`eleves/${rider}-diplome`))
    let frame = 0, before = 0
    const height = (t: number, push: number) => { const T = airTime(push); return LIP + (FALL * T / 2 + (SOFT - LIP) / T) * t - FALL * t * t / 2 }
    const draw = () => {
      const r = run.current, flying = r.air >= 0 && !r.rest
      const h = r.rest ? SOFT : flying ? height(r.air, r.push) : groundAt(r.x)
      const lift = Math.max(0, h - 175), px = (x: number) => 215 + x - r.x, py = (y: number) => BASE - y + lift
      g.clearRect(0, 0, W, H)
      if (ok(sky)) { const w = W * 1.6, k = (r.x - START) / (BAG + 200 - START); g.drawImage(sky, -k * (w - W), -40 + lift * 0.15, w, w * (sky.naturalHeight / sky.naturalWidth)) }
      // la terre battue, comme au pumptrack
      g.save()
      g.beginPath(); g.moveTo(0, H)
      for (let sx = 0; sx <= W; sx += 4) g.lineTo(sx, py(groundAt(r.x + sx - 215)))
      g.lineTo(W, H); g.closePath(); g.clip()
      const slide = (((r.x - START) % 400) + 400) % 400
      if (ok(soil)) for (let k = 0; k < 3; k++) for (let j = 0; j < 2; j++) g.drawImage(soil, k * 400 - slide, 60 + lift + j * 400, 401, 401)
      const light = g.createLinearGradient(0, py(HILL), 0, py(-60))
      light.addColorStop(0, 'rgba(233,188,128,.62)'); light.addColorStop(0.6, 'rgba(196,140,84,.5)'); light.addColorStop(1, 'rgba(70,40,20,.6)')
      g.fillStyle = light; g.fillRect(0, 0, W, H)
      g.lineJoin = 'round'
      for (const [width, color] of [[26, 'rgba(255,226,172,.28)'], [12, 'rgba(255,236,196,.45)'], [4, 'rgba(255,246,220,.8)']] as const) {
        g.beginPath()
        for (let sx = -4; sx <= W + 4; sx += 4) g.lineTo(sx, py(groundAt(r.x + sx - 215)))
        g.lineWidth = width; g.strokeStyle = color; g.stroke()
      }
      g.restore()
      // le coussin s'enfonce à l'arrivée, puis se regonfle
      const sink = r.rest ? 0.26 * Math.exp(-3.2 * r.rest) * Math.cos(9 * r.rest) : 0
      if (ok(bag)) g.drawImage(bag, px(BAG) - (BAG_W * (1 + sink * 0.12)) / 2, py(-34) - BAG_H * (1 - sink), BAG_W * (1 + sink * 0.12), BAG_H * (1 - sink))
      const last = r.rest ? landing(r.jumps[r.jumps.length - 1]) : null, who = last ? (last.how !== 'net' ? fall : last.note >= 9 ? joy : bike) : bike
      const y = r.rest ? SOFT - sink * 130 : h
      const slope = flying ? -0.6 * (1 - r.air / airTime(r.push)) - r.turns * 2 * Math.PI : r.rest ? 0 : Math.atan2(groundAt(r.x - 38) - groundAt(Math.min(0, r.x + 38)), 76)
      if (ok(who)) {
        g.save(); g.translate(px(r.x), py(y) - BIKE / 2); g.rotate(slope)
        g.drawImage(who, -BIKE / 2, -BIKE / 2, BIKE, BIKE); g.restore()
      }
    }
    const tick = (now: number) => {
      const dt = before ? Math.min(0.05, (now - before) / 1000) : 0, r = run.current
      before = now
      if (r.rest) {
        r.rest += dt
        if (r.rest > PAUSE) {
          if (r.jumps.length >= LEAPS) return end.current(r.jumps)
          Object.assign(r, { x: START, gap: null, air: -1, push: 0, turns: 0, rest: 0 })
          setNote(null); setTurn(r.jumps.length)
        }
      } else {
        r.x += SPEED * dt
        if (r.air >= 0) {
          r.air += dt
          if (r.down) r.turns += SPIN * dt
          if (r.air >= airTime(r.push)) {
            r.jumps.push({ push: r.push, turns: r.turns }); r.rest = 0.001
            const l = landing(r.jumps[r.jumps.length - 1])
            setNote({ n: r.jumps.length, how: l.how, note: l.note })
            sfx(l.note >= 9 ? 'cheer' : 'land'); haptic(l.how === 'net' ? 'success' : 'light')
          }
        } else if (r.x >= 0) { r.air = r.x / SPEED; r.push = takeoff(r.gap); sfx('jump') }
      }
      draw()
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [rider])
  return (
    <>
      <div className="pump-track" onPointerDown={press}>
        <canvas ref={canvas} width={W} height={H} />
        <span className="pump-lap">Saut {turn + 1} sur {LEAPS}</span>
        {note && <b key={note.n} className={'pump-say ' + (note.how === 'net' ? 'bien' : '')} role="status">{SAY[note.how]} Cri : {note.note}</b>}
      </div>
      <button className="btn gold wide pump-go" onPointerDown={press} onKeyDown={(ev) => { if (!ev.repeat && (ev.key === ' ' || ev.key === 'Enter')) { ev.preventDefault(); press() } }}>Saute, et garde le doigt !</button>
    </>
  )
}

function Session({ engine: e }: { engine: Engine }) {
  const [who] = useState(() => leaper(e.state)) // le même du premier saut au dernier mot
  const [going, setGoing] = useState(false)
  const [end, setEnd] = useState<(NonNullable<ReturnType<typeof finishLeaps>> & { notes: number[] }) | null>(null)
  const close = () => e.closeLeap()
  if (end) return (
    <Modal key="fin" label="Fin des trois sauts" className="story" onClose={close}>
      <img className="story-img portrait" src={contentImg(`eleves/${who.id}-${end.best >= 9 ? 'diplome' : end.best >= 4 ? 'roule' : 'chute'}`)} alt="" />
      <h2>Un cri à {end.best} sur 10</h2>
      <p>{fr(`${WHO} : « ${end.text} »`)}</p>
      <p className="muted">{fr(`${end.gems ? `+${end.gems} gemme${end.gems > 1 ? 's' : ''}. ` : ''}Les trois cris : ${end.notes.join(', ')}. ${end.record ? 'Nouveau record !' : `Ton record : ${leapBest(e.state)}.`}`)}</p>
      <button className="btn gold wide" onClick={close}>Continuer</button>
    </Modal>
  )
  if (going) return (
    <Modal key="saut" label="Le grand saut" className="story pump" onClose={close}>
      <Air rider={who.id} onEnd={(jumps) => { const r = e.endLeap(jumps); if (r) setEnd({ ...r, notes: jumps.map((j) => landing(j).note) }); else close() }} />
    </Modal>
  )
  return (
    <Modal key="avant" label="Avant de sauter" className="story" onClose={close}>
      <img className="story-img portrait" src={contentImg(`eleves/${who.id}-debut`)} alt="" />
      <h2>{fr(`${who.name} regarde le coussin`)}</h2>
      <p>{fr(`« ${who.hello} »`)}</p>
      <p>{fr('Appuie juste au bord du tremplin, garde le doigt posé pour tourner, et lâche quand le vélo est droit.')}</p>
      <p className="muted small">{fr(`${LEAPS} sauts. ${WHO} note le cri, de un à dix, et garde le meilleur.${bestOf(e.state, who.id) ? ` Celui de ${who.name}, pour l’instant : ${bestOf(e.state, who.id)}.` : ''}`)}</p>
      <button className="btn gold wide" onClick={() => { haptic('light'); setGoing(true) }}>C’est parti</button>
      <button className="btn ghost wide mud-later" onClick={close}>Plus tard</button>
    </Modal>
  )
}

/** Sur la fiche de l'airbag. */
export function LeapCall({ engine: e }: { engine: Engine }) {
  const s = e.state, wait = leapWait(s), n = leapTurns(s)
  return (
    <div className="shaper-idea">
      <p><b>Le grand saut</b>{leapBest(s) > 0 && <span className="muted"> · record : {leapBest(s)} sur 10</span>}{n > 0 && <span className="muted"> · {n} tour{n > 1 ? 's' : ''} en l’air</span>}<br />
        {fr(wait ? `${WHO} regonfle le coussin. Prochaine séance ${wait === 1 ? 'demain' : `dans ${wait} jours`}.` : 'Trois sauts à guider du doigt, et un cri à noter. Jusqu’à 4 gemmes.')}</p>
      {!wait && <button className="btn gold" onClick={() => { haptic('light'); e.openLeap() }}>Sauter</button>}
    </div>
  )
}
/** Dans l'onglet Vie, les jours de séance. */
export function LeapCard({ engine: e }: { engine: Engine }) {
  return (
    <section className="dog">
      <div className="dog-head"><img src={contentImg('histoires/airbag')} alt="" /><div><h3>Le grand saut</h3><p>{fr(`Le coussin est gonflé, ${leaper(e.state).name} aussi. ${WHO} a taillé son crayon.`)}</p></div></div>
      <button className="btn gold wide" onClick={() => { haptic('light'); e.openLeap() }}>Sauter</button>
    </section>
  )
}
