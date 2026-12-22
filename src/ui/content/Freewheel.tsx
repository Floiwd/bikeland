// Roue libre : une minute de pente, un doigt. On pèse dans les descentes, on s'allège dans les montées, et le vélo s'envole.
import { useEffect, useRef, useState } from 'react'
import { FIRE, METER, RUN_TIME, STEP, SUN_TIME, daylight, heightAt, meters, slopeAt, start, step, type Landing } from '../../game/content/freewheel'
import { DARE_GEMS, PASS_GEMS, POSTS, slopeToday, today, wheelDare, type Feat, type WheelDare, isPassed, nextPost, postName, wheelBest, wheelRuns, type WheelEnd } from '../../game/content/freewheelRun'
import { PUMPERS } from '../../game/content/pump'
import { SHAPERS } from '../../game/content/shapers'
import { WORLD_ID } from '../../game/data'
import type { Engine } from '../../game/engine'
import { sfx } from '../audio'
import { haptic } from '../haptics'
import { Modal } from '../common/Modal'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

const W = 640, H = 740 // taille du dessin, en pixels
const AT = 190, FLOOR = 505 // où se tient le vélo, et le sol sous lui
const BIKE = 132, SOIL = 400
/** La couleur de la terre : claire en surface, sombre en profondeur. */
const EARTH = { alpes: ['rgba(233,188,128,.62)', 'rgba(196,140,84,.5)', 'rgba(70,40,20,.62)'], canyon: ['rgba(238,150,92,.66)', 'rgba(206,98,52,.56)', 'rgba(96,34,20,.66)'], ile: ['rgba(150,128,112,.6)', 'rgba(84,72,74,.66)', 'rgba(26,22,34,.74)'] }[WORLD_ID]
const SAY: Record<Landing, string> = { parfait: 'Parfait !', bien: 'Posé', dur: 'Aïe !' }
const m = (n: number) => n.toLocaleString('fr-FR')

const load = (src: string) => { const i = new Image(); i.src = src; return i }
const ok = (i: HTMLImageElement) => i.complete && i.naturalWidth > 0

/** La meilleure descente du jour, tant que le jeu reste ouvert : elle roule à côté, en transparence. */
let ghost: { day: number; world: string; far: number; path: number[] } | null = null
const GHOST_EVERY = 6 // pas entre deux points

function Slope({ day, rider, best, dare, onEnd }: { day: number; rider: string; best: number; dare: WheelDare; onEnd: (feat: Feat) => void }) {
  const canvas = useRef<HTMLCanvasElement>(null), hold = useRef(false), end = useRef(onEnd)
  end.current = onEnd
  const [aim] = useState(dare)
  const [hud, setHud] = useState({ far: 0, left: RUN_TIME, row: 0 })
  const [say, setSay] = useState<{ n: number; text: string; good: boolean } | null>(null)
  const press = (on: boolean) => { hold.current = on }
  useEffect(() => {
    const up = () => press(false), names = ['pointerup', 'pointercancel', 'blur'] as const
    const key = (ev: KeyboardEvent) => { if (ev.key === ' ' || ev.key === 'ArrowDown') { ev.preventDefault(); press(ev.type === 'keydown') } }
    names.forEach((n) => window.addEventListener(n, up))
    window.addEventListener('keydown', key); window.addEventListener('keyup', key)
    return () => { names.forEach((n) => window.removeEventListener(n, up)); window.removeEventListener('keydown', key); window.removeEventListener('keyup', key) }
  }, [])
  useEffect(() => {
    const art = import.meta.env.BASE_URL + 'art/', g = canvas.current!.getContext('2d')!, land = slopeToday(day), b = start(land)
    const sky = load(`${art}thumb-${WORLD_ID}.webp`), soil = load(art + 'boue.webp'), bike = load(contentImg(`eleves/${rider}-roule`)), sign = load(contentImg('panneau')), star = load(contentImg('ico-star')), sun = load(contentImg('ico-soleil'))
    const faces = POSTS.map((p) => load(contentImg('coureurs/' + p.id)))
    const old = ghost && ghost.day === day && ghost.world === WORLD_ID ? ghost.path : null, path: number[] = [], caught = new Set<number>()
    let frame = 0, before = 0, owed = 0, steps = 0, zoom = 0.8, camY = b.y, tilt = 0, said = 0, shown = -1, post = 0, over = false, beaten = best === 0, won = aim.done
    const tell = (text: string, good: boolean) => setSay({ n: ++said, text, good })
    const draw = (dt: number) => {
      const under = heightAt(land, b.x), high = Math.max(0, under - b.y), ease = Math.min(1, dt * 4)
      const want = Math.max(0.36, Math.min(0.86, 1 - Math.hypot(b.vx, b.vy) / 2300, 420 / (high + 1)))
      zoom += (want - zoom) * ease
      camY += (under - Math.min(high, 420) * 0.35 - camY) * Math.min(1, dt * 7)
      const k = zoom, X = (x: number) => AT + (x - b.x) * k, Y = (y: number) => FLOOR + (y - camY) * k, ground = (px: number) => Y(heightAt(land, b.x + (px - AT) / k))
      g.clearRect(0, 0, W, H)
      if (ok(sky)) { const w = W * 1.45, h = w * (sky.naturalHeight / sky.naturalWidth), run = Math.min(1, b.x / (2000 * METER)); g.drawImage(sky, -run * (w - W), -40 - run * Math.max(0, h - H - 60), w, h) }
      g.save()
      g.beginPath(); g.moveTo(0, H + 5)
      for (let px = 0; px <= W + 4; px += 4) g.lineTo(px, ground(px))
      g.lineTo(W + 4, H + 5); g.closePath(); g.clip()
      if (ok(soil)) {
        const size = SOIL * k, x0 = X(Math.floor((b.x - AT / k) / SOIL) * SOIL), top = Math.floor((camY - FLOOR / k) / SOIL) * SOIL
        for (let x = x0; x < W; x += size) for (let y = Y(top); y < H; y += size) g.drawImage(soil, x, y, size + 1, size + 1)
      }
      const light = g.createLinearGradient(0, FLOOR - 150, 0, H)
      light.addColorStop(0, EARTH[0]); light.addColorStop(0.5, EARTH[1]); light.addColorStop(1, EARTH[2])
      g.fillStyle = light; g.fillRect(0, 0, W, H)
      g.lineJoin = 'round'
      for (const [width, color] of [[34, 'rgba(255,226,172,.28)'], [16, 'rgba(255,236,196,.45)'], [5, 'rgba(255,246,220,.8)']] as const) {
        g.beginPath()
        for (let px = -4; px <= W + 4; px += 4) g.lineTo(px, ground(px))
        g.lineWidth = width * k; g.strokeStyle = color; g.stroke()
      }
      g.restore()
      POSTS.forEach((p, i) => { // la photo du champion, clouée sur son panneau
        const px = X(p.at * METER)
        if (px < -120 || px > W + 120) return
        const s = Math.max(92, 190 * k), y = Y(heightAt(land, p.at * METER)) + s * 0.1, r = s * 0.27
        if (ok(sign)) g.drawImage(sign, px - s / 2, y - s, s, s)
        if (!ok(faces[i])) return
        g.save(); g.beginPath(); g.arc(px, y - s * 0.72, r, 0, 7); g.fillStyle = '#fffaf0'; g.fill(); g.clip()
        g.drawImage(faces[i], px - r, y - s * 0.72 - r, r * 2, r * 2); g.restore()
      })
      if (ok(sun)) for (let i = Math.max(0, b.seen - 3); i < land.suns.length; i++) { // les rayons encore à prendre
        const p = land.suns[i], px = X(p.x)
        if (px > W + 60) break
        if (caught.has(i) || px < -60) continue
        const s = Math.max(50, 92 * k) * (1 + 0.06 * Math.sin(steps / 22 + i))
        g.globalAlpha = i < b.seen ? 0.35 : 1; g.drawImage(sun, px - s / 2, Y(p.y) - s / 2, s, s); g.globalAlpha = 1
      }
      const size = Math.max(74, BIKE * k * 1.15)
      const ride = (x: number, y: number, turn: number, alpha: number) => {
        if (!ok(bike)) return
        g.save(); g.globalAlpha = alpha; g.translate(X(x), Y(y) + 2); g.rotate(turn); g.drawImage(bike, -size / 2, -size, size, size); g.restore()
      }
      if (old) { const i = Math.min(old.length / 2 - 1, Math.floor(steps / GHOST_EVERY)) * 2; if (X(old[i]) > -80 && X(old[i]) < W + 80) ride(old[i], old[i + 1], Math.atan(slopeAt(land, old[i])), 0.35) }
      if (b.row >= FIRE && ok(star)) for (let i = 1; i <= 3; i++) { g.globalAlpha = 0.75 - i * 0.18; g.drawImage(star, AT - size * 0.35 - i * 27, Y(b.y) - size * (0.45 + 0.16 * Math.sin(steps / 14 + i)) - 13, 26, 26) }
      g.globalAlpha = 1
      const lean = b.flying ? Math.atan2(b.vy, b.vx) * 0.8 : Math.atan(slopeAt(land, b.x))
      tilt += (lean - tilt) * Math.min(1, dt * 14)
      ride(b.x, b.y, tilt, 1)
      const dusk = Math.max(0, 1 - daylight(b) / (RUN_TIME * 0.45)) // la nuit tombe
      if (dusk > 0) { g.fillStyle = `rgba(34,28,82,${(0.58 * Math.min(1, dusk)).toFixed(3)})`; g.fillRect(0, 0, W, H) }
    }
    const tick = (now: number) => {
      const dt = before ? Math.min(0.05, (now - before) / 1000) : 0
      before = now; owed += dt
      while (owed >= STEP && !over) {
        owed -= STEP
        const up = b.flying, lit = b.sun, how = step(land, b, hold.current)
        if (steps++ % GHOST_EVERY === 0) path.push(b.x, b.y)
        if (!up && b.flying && hold.current === false) sfx('jump', 0.35)
        if (how) {
          tell(how === 'parfait' && b.row >= FIRE ? `En feu ! ×${b.row}` : SAY[how], how === 'parfait')
          sfx(how === 'parfait' ? 'land' : how === 'bien' ? 'tap' : 'crash', how === 'dur' ? 0.5 : 1); if (how !== 'bien') haptic(how === 'parfait' ? 'light' : 'success')
        }
        if (b.sun > lit) { caught.add(b.seen - 1); tell(`Soleil ! +${SUN_TIME} s`, true); sfx('coin'); haptic('light') }
        const far = meters(b)
        while (post < POSTS.length && far >= POSTS[post].at) { tell(`Photo dépassée : ${postName(POSTS[post].id)}`, true); sfx('bell', 0.7); post++ }
        if (!beaten && far > best) { beaten = true; tell('Nouveau record !', true); sfx('combo') }
        if (!won && steps % 12 === 0 && aim.met({ ...b, distance: far })) { won = true; tell('Défi réussi !', true); sfx('level') }
        if (!daylight(b)) over = true
      }
      draw(dt)
      const beat = Math.floor(b.time * 8)
      if (beat !== shown) { shown = beat; setHud({ far: meters(b), left: Math.ceil(daylight(b)), row: b.row }) }
      if (over) {
        const far = meters(b)
        if (!ghost || ghost.day !== day || ghost.world !== WORLD_ID || far > ghost.far) ghost = { day, world: WORLD_ID, far, path }
        return end.current({ distance: far, clean: b.clean, longest: b.longest, best: b.best, sun: b.sun })
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [day, rider, best, aim])
  return (
    <>
      <div className="pump-track wheel-slope" onPointerDown={() => press(true)}>
        <canvas ref={canvas} width={W} height={H} />
        <span className="pump-lap">{m(hud.far)} m</span>
        <span className={'pump-lap wheel-time' + (hud.left <= 10 ? ' late' : '')}>Nuit dans {hud.left} s</span>
        {say && <b key={say.n} className={'pump-say wheel-say' + (say.good ? ' bien' : '')} role="status">{fr(say.text)}</b>}
      </div>
      <button className="btn gold wide pump-go" onPointerDown={() => press(true)}>Appuie dans la descente</button>
    </>
  )
}

export function Freewheel({ engine: e }: { engine: Engine }) {
  return e.gliding ? <Session engine={e} /> : null
}
function Session({ engine: e }: { engine: Engine }) {
  const s = e.state, day = today(s), [run, setRun] = useState(0) // 0 : pas encore partie
  const [end, setEnd] = useState<WheelEnd | null>(null), [best, setBest] = useState(() => wheelBest(s))
  const rider = PUMPERS[(day + run) % PUMPERS.length], close = () => e.closeWheel(), next = nextPost(s), dare = wheelDare(s)
  const go = () => { haptic('light'); setBest(wheelBest(s)); setEnd(null); setRun(run + 1) }
  const goal = next ? `Prochaine photo : ${postName(next.id)}, à ${m(next.at)} mètres.` : 'Toutes les photos sont derrière toi.'
  if (end) return (
    <Modal key="fin" label="Fin de la descente" className="story" onClose={close}>
      {end.passed.length
        ? <img className="story-img portrait" src={contentImg('coureurs/' + end.passed[end.passed.length - 1].id)} alt="" />
        : <img className="story-img portrait" src={contentImg(`eleves/${rider.id}-${end.record ? 'diplome' : 'roule'}`)} alt="" />}
      <h2>{m(end.distance)} mètres{end.record ? ', record !' : ''}</h2>
      {end.passed.length > 0 && <p>{fr(`Au dos de la photo de ${end.passed[end.passed.length - 1].name} : « ${end.passed[end.passed.length - 1].say} »`)}</p>}
      <p>{fr(`${SHAPERS[WORLD_ID].name} : « ${end.text} »`)}</p>
      {end.dare && <p>{fr(end.dare.won ? `Défi du jour réussi, ${end.dare.text} : +${DARE_GEMS} gemmes.` : `Défi du jour : ${end.dare.text}. Cette fois : ${end.dare.score}.`)}</p>}
      <p className="muted">{fr(`${end.passed.length ? `${end.passed.length} photo${end.passed.length > 1 ? 's' : ''} de plus dans l’album : +${end.passed.length * PASS_GEMS} gemmes. ` : ''}${end.record ? '' : `Ton record : ${m(wheelBest(s))} mètres. `}${goal}`)}</p>
      <button className="btn gold wide" onClick={go}>Encore une !</button>
      <button className="btn ghost wide mud-later" onClick={close}>Rentrer au parc</button>
    </Modal>
  )
  if (run) return (
    <Modal key={'pente' + run} label="Roue libre" className="story pump" onClose={close}>
      <Slope day={day} rider={rider.id} best={best} dare={dare} onEnd={(feat) => { const r = e.endWheel(feat); if (r) setEnd(r); else close() }} />
    </Modal>
  )
  return (
    <Modal key="avant" label="Avant la descente" className="story" onClose={close}>
      <img className="story-img portrait" src={contentImg('shapers/' + WORLD_ID)} alt="" />
      <h2>Roue libre</h2>
      <p>{fr(`${SHAPERS[WORLD_ID].name} : « Une minute avant la nuit, et pas un coup de pédale. »`)}</p>
      <p>{fr('Garde le doigt appuyé dans les descentes, lève-le dans les montées. Vise la descente suivante, et attrape les soleils : chacun retarde la nuit.')}</p>
      <p><b>{fr(dare.done ? 'Défi du jour réussi. Le suivant demain.' : `Défi du jour : ${dare.text}, +${DARE_GEMS} gemmes.`)}</b></p>
      <p className="muted small">{fr(`${best ? `Ton record : ${m(best)} mètres. ` : ''}${goal} Le parc t’attend, en pause.`)}</p>
      <button className="btn gold wide" onClick={go}>C’est parti</button>
      <button className="btn ghost wide mud-later" onClick={close}>Plus tard</button>
    </Modal>
  )
}

/** Dans l'onglet Vie : elle se joue quand on veut, même le premier jour. */
export function FreewheelCall({ engine: e }: { engine: Engine }) {
  const s = e.state, best = wheelBest(s), dare = wheelDare(s), left = POSTS.filter((p) => !isPassed(s, p.id)).length
  return (
    <section className="dog games">
      <h3>Quand tu veux</h3>
      <ul>
        <li>
          <img src={contentImg('eleves/suzon-roule')} alt="" />
          <span><b>Roue libre</b><small>{fr(!wheelRuns(s) ? 'Une minute de pente, un doigt, et des sauts immenses.' : `Record : ${m(best)} mètres. ${!dare.done ? `Défi du jour : ${dare.text}.` : left ? `Encore ${left} photo${left > 1 ? 's' : ''} à dépasser.` : 'Tous les champions sont derrière toi.'}`)}</small></span>
          <button className="btn gold" aria-label="Rouler : Roue libre" onClick={() => { haptic('light'); e.openWheel() }}>Rouler</button>
        </li>
      </ul>
    </section>
  )
}
