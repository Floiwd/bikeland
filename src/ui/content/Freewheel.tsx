// Roue libre : une minute de pente, un doigt. On pèse dans les descentes, on s'allège dans les montées, et le vélo s'envole.
import { useEffect, useMemo, useRef, useState } from 'react'
import { FIRE, KNACKS, inWeather, METER, RUN_TIME, STEP, daylight, heightAt, meters, slopeAt, start, step, type Hills, type Landing } from '../../game/content/freewheel'
import { DARE_GEMS, PASS_GEMS, POSTS, SKY_SAYS, STARS_AT, RIDE_GEMS, elementName, rides, slopeOf, slopeToday, type Ride, today, wheelDare, type Feat, type WheelDare, isPassed, nextPost, postName, wheelBest, wheelRuns, type WheelEnd } from '../../game/content/freewheelRun'
import { PUMPERS } from '../../game/content/pump'
import { GHOST_EVERY, RACE_GEMS, RACE_M, raceBest, raceNext, raceSlope, raceTrace, type Race, type RaceEnd } from '../../game/content/wheelRaces'
import { dozers } from '../../game/content/wheelJumps'
import { RIDER_WAY, pickRider, riderBest, wheelRider, type WheelRider } from '../../game/content/wheelRiders'
import { SHAPERS } from '../../game/content/shapers'
import { WORLD_ID, type Weather } from '../../game/data'
import type { Engine } from '../../game/engine'
import { sfx } from '../audio'
import { haptic } from '../haptics'
import { Modal } from '../common/Modal'
import { contentImg } from './img'
import { fr } from './text'
import { WEATHER_ICON } from '../format'
import './content.css'

const W = 640, H = 740 // taille du dessin, en pixels
const AT = 190, FLOOR = 505 // où se tient le vélo, et le sol sous lui
const BIKE = 132, SOIL = 400
/** La couleur de la terre : claire en surface, sombre en profondeur. */
const EARTH = { alpes: ['rgba(233,188,128,.62)', 'rgba(196,140,84,.5)', 'rgba(70,40,20,.62)'], canyon: ['rgba(238,150,92,.66)', 'rgba(206,98,52,.56)', 'rgba(96,34,20,.66)'], ile: ['rgba(150,128,112,.6)', 'rgba(84,72,74,.66)', 'rgba(26,22,34,.74)'] }[WORLD_ID]
/** Le voile du temps gris, sur la pente du jour. */
const GREY: Record<Weather, string> = { soleil: '', nuageux: 'rgba(120,132,150,.16)', pluie: 'rgba(70,88,116,.3)', orage: 'rgba(48,52,84,.4)' }
const SAY: Record<Landing, string> = { parfait: 'Parfait !', bien: 'Posé', dur: 'Aïe !' }
const m = (n: number) => n.toLocaleString('fr-FR')

const load = (src: string) => { const i = new Image(); i.src = src; return i }
const ok = (i: HTMLImageElement) => i.complete && i.naturalWidth > 0

/** La meilleure descente de chaque relief, tant que le jeu reste ouvert : elle roule à côté, en transparence. */
const ghosts = new Map<string, { far: number; path: number[]; rider: string }>()

function Slope({ land, weather, race, onRace, ride, name, rider, best, dare, onEnd }: { land: Hills; weather: Weather | null; race: Race | null; onRace: (time: number | null, gap: number) => void; ride: Ride | null; name: string; rider: WheelRider; best: number; dare: WheelDare | null; onEnd: (feat: Feat) => void }) {
  const canvas = useRef<HTMLCanvasElement>(null), hold = useRef(false), end = useRef(onEnd), finish = useRef(onRace)
  end.current = onEnd; finish.current = onRace
  const [aim] = useState(dare)
  const [hud, setHud] = useState({ far: 0, left: RUN_TIME + KNACKS[rider].day, lead: 0 })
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
    const art = import.meta.env.BASE_URL + 'art/', g = canvas.current!.getContext('2d')!, b = start(land, weather ? inWeather(KNACKS[rider], weather) : KNACKS[rider])
    const sky = load(`${art}thumb-${WORLD_ID}.webp`), soil = load(art + 'boue.webp'), bike = load(contentImg(`eleves/${rider}-roule`)), sign = load(contentImg('panneau')), star = load(contentImg('ico-star')), sun = load(contentImg('ico-soleil')), arch = load(contentImg('arrivee'))
    const faces = POSTS.map((p) => load(contentImg('coureurs/' + p.id)))
    const built = ride?.elements.map((id) => ({ name: elementName(id), img: load(contentImg(id)) })) ?? []
    const naps = land.dozers.length ? dozers().map((d) => load(contentImg('animaux/' + d.id))) : [], foe = race && raceTrace(land, race.rank), face = race && load(contentImg('coureurs/' + race.id)), ghost = ghosts.get(name), old = foe?.path ?? ghost?.path, shade = load(contentImg(`eleves/${race ? (rider === 'bastien' ? 'aldebert' : 'bastien') : ghost?.rider ?? rider}-roule`)), path: number[] = [], caught = new Set<number>()
    let startled = { who: -1, at: 0 }
    let frame = 0, before = 0, owed = 0, steps = 0, zoom = 0.8, camY = b.y, tilt = 0, said = 0, shown = -1, post = 0, passed = 0, over = false, beaten = !!race || best === 0, won = !aim || aim.done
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
      for (let i = Math.max(0, b.mark - 2); i < land.marks.length; i++) { // l'élément de la piste, posé juste derrière sa crête
        const q = land.marks[i], px = X(q.x), s = Math.max(120, 250 * k), art = built[q.at].img
        if (px > W + 200) break
        if (px > -200 && ok(art)) { const h = (s * art.naturalHeight) / art.naturalWidth; g.drawImage(art, px - s / 2, Y(heightAt(land, q.x)) - h * 0.72, s, h) }
      }
      if (race) { // la ligne d'arrivée
        const px = X(RACE_M * METER), s = Math.max(150, 320 * k)
        if (px > -200 && px < W + 200 && ok(arch)) { const h = (s * arch.naturalHeight) / arch.naturalWidth; g.drawImage(arch, px - s / 2, Y(heightAt(land, RACE_M * METER)) - h * 0.92, s, h) }
      } else if (!ride) POSTS.forEach((p, i) => { // la photo du champion, clouée sur son panneau
        const px = X(p.at * METER)
        if (px < -120 || px > W + 120) return
        const s = Math.max(92, 190 * k), y = Y(heightAt(land, p.at * METER)) + s * 0.1, r = s * 0.27
        if (ok(sign)) g.drawImage(sign, px - s / 2, y - s, s, s)
        if (!ok(faces[i])) return
        g.save(); g.beginPath(); g.arc(px, y - s * 0.72, r, 0, 7); g.fillStyle = '#fffaf0'; g.fill(); g.clip()
        g.drawImage(faces[i], px - r, y - s * 0.72 - r, r * 2, r * 2); g.restore()
      })
      for (let i = Math.max(0, b.met - 2); i < land.dozers.length; i++) { // l'animal qui dort derrière la crête
        const d = land.dozers[i], px = X(d.x), art = naps[d.kind]
        if (px > W + 80) break
        if (px < -80 || !ok(art)) continue
        const s = Math.max(44, 78 * k), h = (s * art.naturalHeight) / art.naturalWidth, big = Math.min(1, s * 1.15 / h), since = (steps - startled.at) / 80
        const lift = i === startled.who && since < 1 ? Math.sin(Math.PI * since) * 110 * k : 0 // réveillé, il fait un bond de côté
        g.drawImage(art, px - (s * big) / 2, Y(heightAt(land, d.x)) - h * big * 0.94 - lift, s * big, h * big)
      }
      if (ok(sun)) for (let i = Math.max(0, b.seen - 3); i < land.suns.length; i++) { // les rayons encore à prendre
        const p = land.suns[i], px = X(p.x)
        if (px > W + 60) break
        if (caught.has(i) || px < -60) continue
        const s = Math.max(50, 92 * k) * (1 + 0.06 * Math.sin(steps / 22 + i))
        g.globalAlpha = i < b.seen ? 0.35 : 1; g.drawImage(sun, px - s / 2, Y(p.y) - s / 2, s, s); g.globalAlpha = 1
      }
      const size = Math.max(74, BIKE * k * 1.15)
      const bikeAt = (x: number, y: number, turn: number, alpha: number, img = bike) => {
        if (!ok(img)) return
        g.save(); g.globalAlpha = alpha; g.translate(X(x), Y(y) + 2); g.rotate(turn); g.drawImage(img, -size / 2, -size, size, size); g.restore()
      }
      if (old) { const i = Math.min(old.length / 2 - 1, Math.floor(steps / GHOST_EVERY)) * 2; if (X(old[i]) > -80 && X(old[i]) < W + 80) bikeAt(old[i], old[i + 1], Math.atan(slopeAt(land, old[i])), foe ? 1 : 0.35, shade); if (face && ok(face)) { const r = size * 0.25, x = Math.max(r + 6, Math.min(W - r - 6, X(old[i]))), y = Math.max(r + 70, Y(old[i + 1]) - size * 0.78); g.save(); g.beginPath(); g.arc(x, y, r + 3, 0, 7); g.fillStyle = '#fffaf0'; g.fill(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); g.drawImage(face, x - r, y - r, r * 2, r * 2); g.restore() } }
      if (b.row >= FIRE && ok(star)) for (let i = 1; i <= 3; i++) { g.globalAlpha = 0.75 - i * 0.18; g.drawImage(star, AT - size * 0.35 - i * 27, Y(b.y) - size * (0.45 + 0.16 * Math.sin(steps / 14 + i)) - 13, 26, 26) }
      g.globalAlpha = 1
      const lean = b.flying ? Math.atan2(b.vy, b.vx) * 0.8 : Math.atan(slopeAt(land, b.x))
      tilt += (lean - tilt) * Math.min(1, dt * 14)
      bikeAt(b.x, b.y, tilt, 1)
      if (weather && GREY[weather]) { g.fillStyle = GREY[weather]; g.fillRect(0, 0, W, H) }
      const dusk = race ? 0 : Math.max(0, 1 - daylight(b) / (RUN_TIME * 0.45)) // la nuit tombe
      if (dusk > 0) { g.fillStyle = `rgba(34,28,82,${(0.58 * Math.min(1, dusk)).toFixed(3)})`; g.fillRect(0, 0, W, H) }
    }
    const tick = (now: number) => {
      const dt = before ? Math.min(0.05, (now - before) / 1000) : 0
      before = now; owed += dt
      while (owed >= STEP && !over) {
        owed -= STEP
        const up = b.flying, lit = b.sun, jumped = b.over.length, met = b.met, how = step(land, b, hold.current)
        if (steps++ % GHOST_EVERY === 0) path.push(b.x, b.y)
        if (!up && b.flying && hold.current === false) sfx('jump', 0.35)
        if (how) {
          tell(how === 'parfait' && b.row >= FIRE ? `En feu ! ×${b.row}` : SAY[how], how === 'parfait')
          sfx(how === 'parfait' ? 'land' : how === 'bien' ? 'tap' : 'crash', how === 'dur' ? 0.5 : 1); if (how !== 'bien') haptic(how === 'parfait' ? 'light' : 'success')
        }
        if (b.met > met) { const d = dozers()[land.dozers[met].kind]; if (b.over.length > jumped) { tell(`Par-dessus ${d.over} !`, true); sfx('bell', 0.6); haptic('light') } else { startled = { who: met, at: steps }; tell('Pardon !', false); sfx('tap') } }
        if (b.sun > lit) { caught.add(b.seen - 1); tell(race ? 'Soleil ! De l’élan' : `Soleil ! +${m(b.knack.sun)} s`, true); sfx('coin'); haptic('light') }
        const far = meters(b)
        if (b.mark > passed) { passed = b.mark; tell(`${built[land.marks[b.mark - 1].at].name} !`, true) }
        while (!ride && !race && post < POSTS.length && far >= POSTS[post].at) { tell(`Photo dépassée : ${postName(POSTS[post].id)}`, true); sfx('bell', 0.7); post++ }
        if (!beaten && far > best) { beaten = true; tell('Nouveau record !', true); sfx('combo') }
        if (!won && steps % 12 === 0 && aim!.met({ ...b, distance: far })) { won = true; tell('Défi réussi !', true); sfx('level') }
        if (race ? far >= RACE_M || b.time >= foe!.time : !daylight(b)) over = true
      }
      draw(dt)
      const beat = Math.floor(b.time * 8)
      if (beat !== shown) { shown = beat; setHud({ far: meters(b), left: Math.ceil(daylight(b)), lead: old ? Math.round((b.x - old[Math.min(old.length / 2 - 1, Math.floor(steps / GHOST_EVERY)) * 2]) / METER) : 0 }) }
      if (over) {
        const far = meters(b)
        if (race) return finish.current(far >= RACE_M ? b.time : null, RACE_M - far)
        if (far > (ghosts.get(name)?.far ?? 0)) ghosts.set(name, { far, path, rider })
        return end.current({ distance: far, clean: b.clean, longest: b.longest, best: b.best, sun: b.sun, over: b.over })
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [land, weather, race, ride, name, rider, best, aim])
  return (
    <>
      <div className="pump-track wheel-slope" onPointerDown={() => press(true)}>
        <canvas ref={canvas} width={W} height={H} />
        <span className="pump-lap">{m(hud.far)} m</span>
        {race ? <span className={'pump-lap wheel-time' + (hud.lead < 0 ? ' late' : '')}>{hud.lead < 0 ? `Retard : ${-hud.lead} m` : `Avance : ${hud.lead} m`}</span>
          : <span className={'pump-lap wheel-time' + (hud.left <= 10 ? ' late' : '')}>Nuit dans {hud.left} s</span>}
        {say && <b key={say.n} className={'pump-say wheel-say' + (say.good ? ' bien' : '')} role="status">{fr(say.text)}</b>}
      </div>
      <button className="btn gold wide pump-go" onPointerDown={() => press(true)}>Appuie dans la descente</button>
    </>
  )
}

export function Freewheel({ engine: e }: { engine: Engine }) {
  return e.gliding ? <Session engine={e} /> : null
}
const Stars = ({ n }: { n: number }) => <span className="wheel-stars" role="img" aria-label={`${n} étoile${n > 1 ? 's' : ''} sur ${STARS_AT.length}`}>{STARS_AT.map((at, i) => <img key={at} className={i < n ? '' : 'off'} src={contentImg('ico-trophee-or')} alt="" />)}</span>

function Session({ engine: e }: { engine: Engine }) {
  const s = e.state, day = today(s), [run, setRun] = useState(0) // 0 : pas encore partie
  const [lines] = useState(() => rides(s)), [on, setOn] = useState<string | null>(null), ride = lines.find((r) => r.id === on) ?? null
  const [race, setRace] = useState<Race | null>(null), [duel, setDuel] = useState<RaceEnd | null>(null), foe = raceNext(s)
  const land = useMemo(() => (race ? raceSlope(race.rank) : on ? slopeOf(s, on) : slopeToday(day)), [s, on, race, day])
  const known = () => (on ? rides(s).find((r) => r.id === on)?.best ?? 0 : wheelBest(s)), stars = on ? rides(s).find((r) => r.id === on)?.stars ?? 0 : 0
  const [end, setEnd] = useState<WheelEnd | null>(null), [best, setBest] = useState(0)
  const [who, setWho] = useState(() => wheelRider(s)), close = () => e.closeWheel(), next = nextPost(s), dare = wheelDare(s)
  const go = () => { haptic('light'); setBest(known()); setEnd(null); setDuel(null); setRun(run + 1) }
  const goal = ride ? (stars < STARS_AT.length ? `Prochaine étoile à ${m(STARS_AT[stars])} mètres, +${RIDE_GEMS[stars]} gemmes.` : 'Trois étoiles : cette piste n’a plus de secret pour toi.')
    : next ? `Prochaine photo : ${postName(next.id)}, à ${m(next.at)} mètres.` : 'Toutes les photos sont derrière toi.'
  if (end) {
    const last = end.passed[end.passed.length - 1]
    return (
      <Modal key="fin" label="Fin de la descente" className="story" onClose={close}>
        <img className="story-img portrait" src={contentImg(last ? 'coureurs/' + last.id : end.page ? end.page.img : `eleves/${who}-${end.record ? 'diplome' : 'roule'}`)} alt="" />
        <h2>{m(end.distance)} mètres{end.record ? ', record !' : ''}</h2>
        {end.line && <Stars n={end.line.stars} />}
        {last && <p>{fr(`Au dos de la photo de ${last.name} : « ${last.say} »`)}</p>}
        {end.page ? <p>{fr(`Une page de plus au carnet, « ${end.page.title} » : ${end.page.text}`)}</p> : <p>{fr(`${SHAPERS[WORLD_ID].name} : « ${end.text} »`)}</p>}
        {end.dare && <p>{fr(end.dare.won ? `Défi du jour réussi, ${end.dare.text} : +${DARE_GEMS} gemmes.` : `Défi du jour : ${end.dare.text}. Cette fois : ${end.dare.score}.`)}</p>}
        <p className="muted">{fr(`${end.line?.fresh ? `${end.line.fresh > 1 ? `${end.line.fresh} étoiles` : 'Une étoile'} de plus : +${end.gems} gemmes. ` : ''}${end.passed.length ? `${end.passed.length} photo${end.passed.length > 1 ? 's' : ''} de plus dans l’album : +${end.passed.length * PASS_GEMS} gemmes. ` : ''}${end.record ? '' : `Ton record : ${m(known())} mètres. `}${goal}`)}</p>
        <button className="btn gold wide" onClick={go}>Encore une !</button>
        <button className="btn ghost wide mud-later" onClick={() => { haptic('light'); setEnd(null); setRun(0) }}>Changer de pente ou d’élève</button>
        <button className="btn ghost wide mud-later" onClick={close}>Rentrer au parc</button>
      </Modal>
    )
  }
  if (duel) return (
    <Modal key="coude" label="Fin de la course" className="story" onClose={close}>
      <img className="story-img portrait" src={contentImg('coureurs/' + duel.id)} alt="" />
      <h2>{duel.won ? 'Victoire !' : 'Pas cette fois'}</h2>
      <p>{fr(`${duel.won ? duel.name : SHAPERS[WORLD_ID].name} : « ${duel.text} »`)}</p>
      <p className="muted">{fr(`${duel.won ? `Ton temps : ${m(duel.time)} secondes${duel.record ? '' : `, ton meilleur : ${m(duel.best)}`}. ` : `Il te manquait ${duel.gap} mètre${duel.gap > 1 ? 's' : ''}.`}${duel.gems ? `+${duel.gems} gemmes. ` : ''}${duel.won && foe && !foe.again ? `Prochain champion : ${foe.name}.` : ''}`)}</p>
      <button className="btn gold wide" onClick={() => { if (duel.won) setRace(foe); go() }}>{duel.won && foe && !foe.again ? 'Course suivante' : 'Encore une !'}</button>
      <button className="btn ghost wide mud-later" onClick={() => { haptic('light'); setDuel(null); setRace(foe); setRun(0) }}>Changer de pente ou d’élève</button>
      <button className="btn ghost wide mud-later" onClick={close}>Rentrer au parc</button>
    </Modal>
  )
  if (run) return (
    <Modal key={'pente' + run} label="Roue libre" className="story pump" onClose={close}>
      <Slope land={land} weather={race || on ? null : s.weather} race={race} onRace={(time, gap) => { const r = race && e.endRace(race, time, gap); if (r) setDuel(r); else close() }} ride={ride} name={race ? '' : on ? `${WORLD_ID}:${on}:${ride!.elements.join()}` : `${WORLD_ID}:${day}`} rider={who} best={best} dare={on ? null : dare} onEnd={(feat) => { const r = e.endWheel(feat, on ?? undefined); if (r) setEnd(r); else close() }} />
    </Modal>
  )
  const choose = (id: WheelRider) => { haptic('light'); pickRider(s, id); setWho(id) }
  const pause = wheelRuns(s) < 3 ? ' Le parc t’attend, en pause.' : ''
  const pick = (id: string | null) => { haptic('light'); setRace(null); setOn(id) }
  return (
    <Modal key="avant" label="Avant la descente" className="story" onClose={close}>
      <h2>Roue libre</h2>
      <div className="wheel-riders" role="group" aria-label="Qui roule">
        {PUMPERS.map((p) => <button key={p.id} aria-pressed={who === p.id} className={who === p.id ? 'on' : ''} onClick={() => choose(p.id as WheelRider)}><img src={contentImg(`eleves/${p.id}-roule`)} alt="" /><small>{p.name}</small></button>)}
      </div>
      <p>{fr(`${RIDER_WAY[who]}${riderBest(s, who) ? ` Son record : ${m(riderBest(s, who))} mètres.` : ''}`)}</p>
      {wheelRuns(s) < 3 && <p>{fr('Garde le doigt appuyé dans les descentes, lève-le dans les montées. Vise la descente suivante, et attrape les soleils : chacun retarde la nuit.')}</p>}
      {(foe || (lines.length > 0 && wheelRuns(s) >= 3)) && (
        <div className="shelves wheel-lines" role="group" aria-label="Où rouler">
          <button aria-pressed={!on && !race} className={on || race ? '' : 'on'} onClick={() => pick(null)}>La pente du jour</button>
          {foe && <button aria-pressed={!!race} className={race ? 'on' : ''} onClick={() => { pick(null); setRace(foe) }}>Coude à coude</button>}
          {wheelRuns(s) >= 3 && lines.map((r) => <button key={r.id} aria-pressed={on === r.id} className={on === r.id ? 'on' : ''} onClick={() => pick(r.id)}>{r.name}</button>)}
        </div>
      )}
      {race
        ? <div className="wheel-foe"><img src={contentImg('coureurs/' + race.id)} alt="" /><p><b>{race.name}</b> {fr(`: « ${race.dare} »`)}</p></div>
        : ride
        ? <><Stars n={stars} /><p>{fr('Tes éléments font les bosses. Plus tu les renforces, plus ils te relancent.')}</p></>
        : <><div className="wheel-foe wheel-sky"><img src={contentImg('ico-' + WEATHER_ICON[s.weather])} alt="" /><p>{fr(SKY_SAYS[s.weather])}</p></div><p><b>{fr(dare.done ? 'Défi du jour réussi. Le suivant demain.' : `Défi du jour : ${dare.text}, +${DARE_GEMS} gemmes.`)}</b></p></>}
      <p className="muted small">{fr(race ? `Premier à ${RACE_M} mètres ; ici, un soleil donne de l’élan.${raceBest(s, race.id) ? ` Ton meilleur temps : ${m(raceBest(s, race.id) / 10)} secondes.` : ` +${RACE_GEMS} gemmes à la première victoire.`}${pause}` : `${known() ? `Ton record : ${m(known())} mètres. ` : ''}${goal}${pause}`)}</p>
      <button className="btn gold wide wheel-go" onClick={go}>C’est parti</button>
      <button className="btn ghost wide mud-later" onClick={close}>Plus tard</button>
    </Modal>
  )
}

/** Dans l'onglet Vie : elle se joue quand on veut, même le premier jour. */
export function FreewheelCall({ engine: e }: { engine: Engine }) {
  const s = e.state, best = wheelBest(s), dare = wheelDare(s), foe = raceNext(s), left = POSTS.filter((p) => !isPassed(s, p.id)).length
  return (
    <section className="dog games">
      <h3>Quand tu veux</h3>
      <ul>
        <li>
          <img src={contentImg('eleves/suzon-roule')} alt="" />
          <span><b>Roue libre</b><small>{fr(!wheelRuns(s) ? 'Une minute de pente, un doigt, et des sauts immenses.' : `Record : ${m(best)} mètres. ${!dare.done ? `Défi du jour : ${dare.text}.` : foe && !foe.again ? `Prochaine course : ${foe.name}.` : left ? `Encore ${left} photo${left > 1 ? 's' : ''} à dépasser.` : 'Tous les champions sont derrière toi.'}`)}</small></span>
          <button className="btn gold" aria-label="Rouler : Roue libre" onClick={() => { haptic('light'); e.openWheel() }}>Rouler</button>
        </li>
      </ul>
    </section>
  )
}
