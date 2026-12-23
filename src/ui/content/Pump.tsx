// En rythme, au pumptrack : la piste défile, et on crie « Pousse ! » quand l'élève arrive dans un creux.
import { useEffect, useRef, useState } from 'react'
import { BUMPS, FROM, HOLLOWS, LAPS, LAP_NEED, TO, finishPump, goodLaps, heightAt, lapAt, pumpDone, pumpLaps, pumper, push, speedAt, type Push } from '../../game/content/pump'
import { bestStreak, nextDare, streak } from '../../game/content/pumpStreak'
import { KEEPERS } from '../../game/content/keepers'
import { WORLD_ID } from '../../game/data'
import type { Engine } from '../../game/engine'
import { sfx } from '../audio'
import { haptic } from '../haptics'
import { Modal } from '../common/Modal'
import { Craft, Hard } from './Craft'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

const WHO = KEEPERS.pumptrack!.name
const SAY: Record<Push, string> = { bien: 'Oui !', tot: 'Trop tôt', tard: 'Trop tard' }
const W = 640, H = 420 // taille du dessin, en pixels
const STEP = 270 // largeur d'une bosse
const BASE = 330, RISE = 92 // le fond des creux, et la hauteur des bosses
const AT = 235 // où se tient le vélo à l'écran
const BIKE = 176

export function Pump({ engine: e }: { engine: Engine }) {
  return e.pumping ? <Laps engine={e} /> : null
}

const load = (src: string) => { const i = new Image(); i.src = src; return i }
const ok = (i: HTMLImageElement) => i.complete && i.naturalWidth > 0

/** La piste, dessinée image par image tant que l'élève roule. */
function Track({ rider, hard, from, onEnd }: { rider: string; hard: boolean; from: number; onEnd: (hits: number[]) => void }) {
  const canvas = useRef<HTMLCanvasElement>(null), x = useRef(FROM), used = useRef(new Set<number>()), hits = useRef<number[]>([]), pressed = useRef(0)
  const end = useRef(onEnd)
  end.current = onEnd
  const [say, setSay] = useState<{ n: number; say: Push } | null>(null)
  const [lap, setLap] = useState(0)
  const [run, setRun] = useState(from) // la série en cours, commencée parfois un autre jour
  const shout = () => {
    const r = push(x.current, hard)
    pressed.current = 1
    if (!r || used.current.has(r.n)) return // un seul cri par creux
    used.current.add(r.n)
    if (r.say === 'bien') hits.current.push(r.n)
    setRun((k) => (r.say === 'bien' ? k + 1 : 0))
    sfx(r.say === 'bien' ? 'land' : 'tap')
    haptic(r.say === 'bien' ? 'success' : 'light')
    setSay(r)
  }
  useEffect(() => {
    const art = import.meta.env.BASE_URL + 'art/', g = canvas.current!.getContext('2d')!
    const sky = load(`${art}thumb-${WORLD_ID}.webp`), soil = load(art + 'boue.webp'), bike = load(contentImg(`eleves/${rider}-roule`)), star = load(contentImg('ico-star'))
    let frame = 0, before = 0, shown = 0, passed = 0
    const ground = (px: number) => BASE - RISE * heightAt(x.current + (px - AT) / STEP)
    const draw = () => {
      g.clearRect(0, 0, W, H)
      if (ok(sky)) { const w = W * 1.5; g.drawImage(sky, -((x.current - FROM) / (TO - FROM)) * (w - W), 0, w, w * (sky.naturalHeight / sky.naturalWidth)) }
      g.save()
      g.beginPath(); g.moveTo(0, H)
      for (let px = 0; px <= W; px += 5) g.lineTo(px, ground(px))
      g.lineTo(W, H); g.closePath(); g.clip()
      const slide = ((x.current - FROM) * STEP) % 400
      if (ok(soil)) for (let k = 0; k < 3; k++) for (let j = 0; j < 2; j++) g.drawImage(soil, k * 400 - slide, 150 + j * 400, 401, 401)
      // la terre battue, claire en surface et plus sombre en profondeur
      const light = g.createLinearGradient(0, BASE - RISE, 0, H)
      light.addColorStop(0, 'rgba(233,188,128,.62)'); light.addColorStop(0.55, 'rgba(196,140,84,.5)'); light.addColorStop(1, 'rgba(70,40,20,.6)')
      g.fillStyle = light; g.fillRect(0, 0, W, H)
      g.lineJoin = 'round'
      for (const [width, color] of [[26, 'rgba(255,226,172,.28)'], [12, 'rgba(255,236,196,.45)'], [4, 'rgba(255,246,220,.8)']] as const) {
        g.beginPath()
        for (let px = -5; px <= W + 5; px += 5) g.lineTo(px, ground(px))
        g.lineWidth = width; g.strokeStyle = color; g.stroke()
      }
      g.restore()
      // une étoile par creux : attrapée si l'élève a poussé au bon moment
      if (ok(star)) for (let n = Math.max(1, Math.floor(x.current - 1)); n <= Math.min(HOLLOWS, x.current + 2); n++) {
        if (hits.current.includes(n)) continue
        const px = AT + (n - x.current) * STEP
        g.globalAlpha = used.current.has(n) || n < x.current - 0.3 ? 0.3 : 1
        g.drawImage(star, px - 23, BASE - 62, 46, 46)
        g.globalAlpha = 1
      }
      const slope = Math.atan2(ground(AT + 42) - ground(AT - 42), 84), low = pressed.current * 0.12
      if (ok(bike)) {
        g.save(); g.translate(AT, (ground(AT - 42) + ground(AT + 42)) / 2 + 2); g.rotate(slope)
        g.drawImage(bike, -BIKE / 2, -BIKE * (1 - low), BIKE, BIKE * (1 - low)); g.restore()
      }
    }
    const tick = (now: number) => {
      const dt = before ? Math.min(0.05, (now - before) / 1000) : 0
      before = now
      x.current += speedAt(x.current, hard) * dt
      pressed.current = Math.max(0, pressed.current - dt * 4)
      const gone = Math.min(HOLLOWS, Math.floor(x.current - 0.5)) // un creux laissé passer coupe la série
      if (gone > passed) { passed = gone; if (!used.current.has(gone)) setRun(0) }
      const at = lapAt(x.current)
      if (at !== shown) { shown = at; setLap(at) }
      if (x.current >= TO) return end.current(hits.current)
      draw()
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [rider, hard])
  return (
    <>
      <div className="pump-track" onPointerDown={shout}>
        <canvas ref={canvas} width={W} height={H} />
        <span className="pump-lap">Tour {lap + 1} sur {LAPS}</span>
        {run > 1 && <span className="pump-lap pump-run">Série : {run}</span>}
        {say && <b key={say.n} className={'pump-say ' + say.say} role="status">{SAY[say.say]}</b>}
      </div>
      <button className="btn gold wide pump-go" onPointerDown={shout} onKeyDown={(ev) => { if (!ev.repeat && (ev.key === ' ' || ev.key === 'Enter')) { ev.preventDefault(); shout() } }}>Pousse !</button>
    </>
  )
}

function Laps({ engine: e }: { engine: Engine }) {
  const rider = pumper(e.state), dare = nextDare(e.state), known = bestStreak(e.state) > 0 // la règle la première fois, le défi ensuite
  const [rolling, setRolling] = useState(false)
  const [end, setEnd] = useState<(NonNullable<ReturnType<typeof finishPump>> & { laps: boolean[]; hits: number }) | null>(null)
  const close = () => e.closePump()
  if (end) return (
    <Modal key="fin" label="Fin des trois tours" className="story" onClose={close}>
      <img className="story-img portrait" src={contentImg(`eleves/${rider.id}-${end.good === LAPS ? 'diplome' : end.good ? 'roule' : 'chute'}`)} alt="" />
      <h2>{end.good} tour{end.good > 1 ? 's' : ''} en rythme sur {LAPS}</h2>
      <ol className="descent-marks" aria-label="Les trois tours">{end.laps.map((x, i) => <li key={i} className={x ? 'juste' : 'rate'}><img src={contentImg('pumptrack')} alt="" /></li>)}</ol>
      <p>{fr(`${WHO} : « ${end.text} »`)}</p>
      <p className="muted">{fr(`${end.gems ? `+${end.gems} gemme${end.gems > 1 ? 's' : ''}. ` : ''}Creux réussis : ${end.hits} sur ${HOLLOWS}. ${end.streak.record ? `Nouveau record : ${end.streak.best} de suite.` : `Ta meilleure série : ${end.streak.best}.`}`)}</p>
      {end.streak.beaten && <p className="dog-trick">{fr(`Tu bats la série de Capucine ! « ${end.streak.beaten.beaten} » +${end.streak.beaten.gems} gemmes.`)}</p>}
      <Craft s={e.state} id="pumptrack" good={end.good} hard={e.hard} />
      <button className="btn gold wide" onClick={close}>Continuer</button>
    </Modal>
  )
  if (rolling) return (
    <Modal key="roule" label="En rythme" className="story pump" onClose={close}>
      <Track rider={rider.id} hard={e.hard} from={streak(e.state)} onEnd={(hits) => { const r = e.endPump(hits); if (r) setEnd({ ...r, laps: goodLaps(hits), hits: hits.length }); else close() }} />
    </Modal>
  )
  return (
    <Modal key="avant" label="Avant de partir" className="story" onClose={close}>
      <img className="story-img portrait" src={contentImg(`eleves/${rider.id}-debut`)} alt="" />
      <h2>{fr(`${rider.name} compte sur toi`)}</h2>
      <p>{fr(`« ${rider.hello} »`)}</p>
      <p>{fr(`Ici, on ne pédale pas : on pousse sur le vélo dans chaque creux. Touche l’écran quand ${rider.name} passe sur une étoile.`)}</p>
      {!known && <p className="muted small">{fr(`Un tour compte avec ${LAP_NEED} creux réussis sur ${BUMPS}. Ça accélère un peu à chaque tour.`)}</p>}
      {dare && known && <p className="muted small">{fr(`Capucine, onze ans : « ${dare.dare} »`)}</p>}
      <button className="btn gold wide" onClick={() => { haptic('light'); setRolling(true) }}>C’est parti</button>
      <button className="btn ghost wide mud-later" onClick={close}>Plus tard</button>
    </Modal>
  )
}

/** Sur la fiche du pumptrack. */
export function PumpCall({ engine: e }: { engine: Engine }) {
  const s = e.state, done = pumpDone(s), n = pumpLaps(s)
  return (
    <div className="shaper-idea">
      <p><b>En rythme</b>{n > 0 && <span className="muted"> · {n} tour{n > 1 ? 's' : ''} sans pédaler</span>}{bestStreak(s) > 1 && <span className="muted"> · {bestStreak(s)} creux de suite</span>}<br />
        {fr(done ? `${WHO} balaie. Les bosses se reposent, et tes oreilles aussi.` : `Guide ${pumper(s).name} pendant ${LAPS} tours, sans un coup de pédale. Jusqu’à 3 gemmes.`)}</p>
      {!done && <button className="btn gold" onClick={() => { haptic('light'); e.openPump() }}>Guider</button>}
      {!done && <Hard s={s} id="pumptrack" onOpen={() => e.openPump(true)} />}
    </div>
  )
}
