// Sons, ambiance et musique synthétisés avec Web Audio : aucun fichier à charger.
// Sur iPhone, l'audio ne démarre qu'après un premier toucher.
import { WORLD_ID } from '../game/data'

export type Sfx = 'tap' | 'coin' | 'buy' | 'combo' | 'level' | 'error' | 'cheer' | 'thunder' | 'jump' | 'land' | 'crash' | 'build' | 'bell' | 'start'

/** Ce que l'on voit à l'écran : l'ambiance s'y adapte. */
export interface SoundScene {
  weather: 'soleil' | 'nuageux' | 'pluie' | 'orage'
  /** 0 : on voit toute la montagne, 1 : on est au plus près */
  near: number
  /** riders qui roulent à l'écran */
  riding: number
  /** personnes à pied à l'écran */
  people: number
  race: boolean
  /** heure du parc, de 9 à 21 */
  hour: number
  /** endroit regardé de près : concert, repas, feu de camp ou eau */
  place: 'concert' | 'repas' | 'feu' | 'eau' | 'eolienne' | 'route' | null
  close: number
}

let ctx: AudioContext | null = null
let master: GainNode, sfxBus: GainNode, musicBus: GainNode, ambBus: GainNode, reverb: ConvolverNode
let soundOn = localStorage.getItem('bikeland-sound') !== 'off'
let musicOn = localStorage.getItem('bikeland-music') !== 'off'
let night = false
let scene: SoundScene = { weather: 'soleil', near: 0, riding: 0, people: 0, race: false, hour: 12, place: null, close: 0 }
const SFX_VOL = 0.9, AMB_VOL = 0.6, MUSIC_VOL = 0.5

export const isSoundOn = () => soundOn
export const isMusicOn = () => musicOn
export function setSound(on: boolean) {
  soundOn = on
  localStorage.setItem('bikeland-sound', on ? 'on' : 'off')
  if (ctx) { sfxBus.gain.value = on ? SFX_VOL : 0; ambBus.gain.value = on ? AMB_VOL : 0 }
}
export function setMusic(on: boolean) {
  musicOn = on
  localStorage.setItem('bikeland-music', on ? 'on' : 'off')
  if (ctx) musicBus.gain.setTargetAtTime(on ? MUSIC_VOL : 0, ctx.currentTime, 0.3)
}
export function setNight(n: boolean) { night = n }

function init() {
  // « interrupted » : état propre à Safari après un appel ou un passage en arrière-plan
  if (ctx) { if (ctx.state !== 'running') void ctx.resume(); return }
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
  if (!AC) return
  ctx = new AC()
  const limiter = ctx.createDynamicsCompressor()
  limiter.threshold.value = -14; limiter.ratio.value = 5; limiter.attack.value = 0.004; limiter.release.value = 0.2
  limiter.connect(ctx.destination)
  master = ctx.createGain(); master.gain.value = 0.85; master.connect(limiter)
  sfxBus = ctx.createGain(); sfxBus.gain.value = soundOn ? SFX_VOL : 0; sfxBus.connect(master)
  ambBus = ctx.createGain(); ambBus.gain.value = soundOn ? AMB_VOL : 0; ambBus.connect(master)
  musicBus = ctx.createGain(); musicBus.gain.value = musicOn ? MUSIC_VOL : 0; musicBus.connect(master)
  reverb = ctx.createConvolver(); reverb.buffer = impulse(1.8)
  const wet = ctx.createGain(); wet.gain.value = 0.35
  reverb.connect(wet).connect(musicBus)
  startAmbience()
  startMusic()
}
export function unlockAudio() { if (ctx?.state !== 'running') init() }
document.addEventListener('pointerdown', unlockAudio, { capture: true })
document.addEventListener('visibilitychange', () => {
  if (!ctx) return
  if (document.hidden) void ctx.suspend()
  else void ctx.resume()
})

// ---------- Briques ----------
function impulse(sec: number) {
  const c = ctx!
  const n = Math.floor(c.sampleRate * sec)
  const b = c.createBuffer(2, n, c.sampleRate)
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch)
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2)
  }
  return b
}
function tone(freq: number, t0: number, dur: number, type: OscillatorType, vol: number, bus: AudioNode, slideTo?: number) {
  const c = ctx!
  const o = c.createOscillator()
  const g = c.createGain()
  o.type = type
  o.frequency.setValueAtTime(freq, t0)
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur)
  g.gain.setValueAtTime(0.0001, t0)
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.01)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  o.connect(g).connect(bus)
  o.start(t0)
  o.stop(t0 + dur + 0.05)
}
const noises: Partial<Record<'brown' | 'white', AudioBuffer>> = {}
function noise(kind: 'brown' | 'white' = 'brown') {
  const c = ctx!
  if (noises[kind]) return noises[kind]!
  const b = c.createBuffer(1, c.sampleRate * 3, c.sampleRate)
  const d = b.getChannelData(0)
  let last = 0
  for (let i = 0; i < d.length; i++) {
    const w = Math.random() * 2 - 1
    last = (last + 0.02 * w) / 1.02
    d[i] = kind === 'brown' ? last * 3.5 : w * 0.6
  }
  return (noises[kind] = b)
}
function burst(t0: number, dur: number, freq: number, vol: number, o: { type?: BiquadFilterType; q?: number; attack?: number; bus?: AudioNode; to?: number; kind?: 'brown' | 'white' } = {}) {
  const c = ctx!
  const src = c.createBufferSource()
  src.buffer = noise(o.kind ?? 'white')
  const f = c.createBiquadFilter()
  f.type = o.type ?? 'bandpass'
  f.Q.value = o.q ?? 0.7
  f.frequency.setValueAtTime(freq, t0)
  if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, t0 + dur)
  const g = c.createGain()
  g.gain.setValueAtTime(0.0001, t0)
  g.gain.exponentialRampToValueAtTime(vol, t0 + (o.attack ?? 0.005))
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  src.connect(f).connect(g).connect(o.bus ?? sfxBus)
  src.start(t0, Math.random() * 2)
  src.stop(t0 + dur + 0.1)
}

// Corde pincée (Karplus-Strong) : un vrai son de guitare folk, calculé une fois par note
const strings = new Map<number, AudioBuffer>()
function stringBuffer(midi: number) {
  let b = strings.get(midi)
  if (b) return b
  const rate = 22050
  const period = Math.max(2, Math.round(rate / (440 * Math.pow(2, (midi - 69) / 12))))
  const n = Math.floor(rate * 2.2)
  b = ctx!.createBuffer(1, n, rate)
  const d = b.getChannelData(0)
  const ring = new Float32Array(period)
  let lp = 0
  for (let i = 0; i < period; i++) { lp += ((Math.random() * 2 - 1) - lp) * 0.55; ring[i] = lp }
  const decay = midi > 66 ? 0.994 : 0.997
  for (let i = 0; i < n; i++) {
    const j = i % period
    const v = ring[j]
    d[i] = v * Math.min(1, (n - i) / 3000)
    ring[j] = decay * 0.5 * (v + ring[(j + 1) % period])
  }
  strings.set(midi, b)
  return b
}
function pluck(midi: number, t: number, vol: number, out: AudioNode[]) {
  const c = ctx!
  const s = c.createBufferSource()
  s.buffer = stringBuffer(midi)
  const g = c.createGain()
  g.gain.value = vol
  s.connect(g)
  for (const o of out) g.connect(o)
  s.start(t)
}

// ---------- Effets ----------
const lastAt: Partial<Record<Sfx, number>> = {}
const MIN_GAP: Partial<Record<Sfx, number>> = { jump: 0.18, land: 0.18, crash: 0.4, build: 0.3, coin: 0.05, thunder: 3 }
/** vol : 0..1, pour les sons de la scène qui dépendent de la distance. */
export function sfx(kind: Sfx, vol = 1) {
  if (!ctx || !soundOn || ctx.state !== 'running' || vol <= 0.02) return
  const t = ctx.currentTime
  if (t - (lastAt[kind] ?? -9) < (MIN_GAP[kind] ?? 0)) return
  lastAt[kind] = t
  const v = (x: number) => Math.max(0.0002, x * vol)
  switch (kind) {
    case 'tap': tone(720, t, 0.05, 'sine', 0.09, sfxBus, 480); burst(t, 0.025, 2600, 0.05); break
    case 'coin': {
      const up = 1 + Math.random() * 0.06
      tone(1568 * up, t, 0.09, 'triangle', 0.13, sfxBus)
      tone(2093 * up, t + 0.06, 0.3, 'triangle', 0.13, sfxBus)
      tone(4186 * up, t + 0.06, 0.16, 'sine', 0.035, sfxBus)
      burst(t, 0.05, 6500, 0.05)
      break
    }
    case 'buy':
      burst(t, 0.07, 1800, 0.18); burst(t + 0.09, 0.08, 1200, 0.18)
      ;[67, 71, 74, 79].forEach((m, i) => pluck(m, t + 0.1 + i * 0.055, 0.5, [sfxBus]))
      break
    case 'build': for (let i = 0; i < 3; i++) { burst(t + i * 0.17, 0.06, 1500, v(0.22), { q: 3 }); tone(210, t + i * 0.17, 0.08, 'triangle', v(0.14), sfxBus, 140) } break
    case 'error': tone(196, t, 0.16, 'triangle', 0.14, sfxBus, 165); tone(147, t + 0.12, 0.22, 'triangle', 0.14, sfxBus, 131); break
    case 'combo':
      [67, 71, 74, 79, 83].forEach((m, i) => pluck(m, t + i * 0.07, 0.7, [sfxBus, reverb]))
      ;[1568, 2093, 2637, 3136].forEach((f, i) => tone(f, t + 0.35 + i * 0.05, 0.35, 'sine', 0.05, sfxBus))
      burst(t + 0.3, 0.5, 5000, 0.05, { attack: 0.2, to: 9000 })
      break
    case 'level':
      [55, 62, 67, 71, 74, 79].forEach((m, i) => pluck(m, t + i * 0.09, 0.75, [sfxBus, reverb]))
      ;[392, 494, 587, 784].forEach((f) => tone(f, t + 0.55, 1.1, 'triangle', 0.06, sfxBus))
      sfx('cheer', 0.6)
      break
    case 'cheer':
      for (let i = 0; i < 6; i++) burst(t + i * 0.1, 1.3, 800 + Math.random() * 1500, v(0.32), { attack: 0.3, q: 1.2 })
      for (let i = 0; i < 26; i++) burst(t + 0.2 + Math.random() * 1.5, 0.03, 1100 + Math.random() * 900, v(0.2), { q: 1.5 })
      break
    case 'bell': for (let i = 0; i < 4; i++) { tone(660, t + i * 0.16, 0.22, 'square', v(0.02), sfxBus); tone(1712, t + i * 0.16, 0.16, 'sine', v(0.035), sfxBus) } break
    case 'start': // trois bips, puis le long : la grille tombe
      for (let i = 0; i < 4; i++) { tone(i < 3 ? 784 : 1175, t + i * 0.45, i < 3 ? 0.16 : 0.7, 'triangle', v(0.16), sfxBus); if (i === 3) burst(t + i * 0.45, 0.2, 500, v(0.3), { type: 'lowpass', kind: 'brown' }) }
      break
    case 'jump': burst(t, 0.32, 500, v(0.28), { attack: 0.12, to: 1500, q: 1 }); break
    case 'land': burst(t, 0.13, 240, v(0.5), { type: 'lowpass', kind: 'brown' }); burst(t + 0.01, 0.16, 2200, v(0.07)); break
    case 'crash':
      burst(t, 0.35, 420, v(0.7), { type: 'lowpass', kind: 'brown' })
      for (let i = 0; i < 4; i++) { burst(t + i * 0.07, 0.09, 1200 + Math.random() * 1500, v(0.13), { q: 2 }); tone(1900 + Math.random() * 900, t + i * 0.08, 0.12, 'triangle', v(0.02), sfxBus) }
      break
    case 'thunder':
      burst(t + 0.35, 0.5, 900, 0.3, { type: 'lowpass', attack: 0.02, to: 160 })
      burst(t + 0.5, 3.6, 190, 1.2, { type: 'lowpass', attack: 0.25, to: 60, kind: 'brown' })
      break
  }
}

// ---------- Les quatre instruments du rappel, à la scène de concert ----------
export function playNote(who: 'accordeon' | 'flute' | 'harmonica' | 'ukulele') {
  if (!ctx || !soundOn || ctx.state !== 'running') return
  const t = ctx.currentTime
  if (who === 'accordeon') for (const f of [260.4, 262.9, 523.3]) tone(f, t, 0.5, 'sawtooth', 0.045, sfxBus) // do, deux lames un peu désaccordées
  if (who === 'harmonica') for (const f of [329.6, 392]) tone(f, t, 0.48, 'square', 0.035, sfxBus) // mi et sol, en soufflant
  if (who === 'ukulele') [67, 71].forEach((m, i) => pluck(m, t + i * 0.03, 0.8, [sfxBus, reverb])) // sol
  if (who === 'flute') { tone(1046.5, t, 0.45, 'sine', 0.13, sfxBus); burst(t, 0.3, 2100, 0.03, { attack: 0.03 }) } // do aigu
}

// ---------- Ambiance : vent, pluie, foule, pneus, oiseaux, grillons ----------
function bed(kind: 'brown' | 'white', type: BiquadFilterType, freq: number, q = 0.7) {
  const c = ctx!
  const src = c.createBufferSource()
  src.buffer = noise(kind); src.loop = true
  src.playbackRate.value = 0.9 + Math.random() * 0.2
  const f = c.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q
  const g = c.createGain(); g.gain.value = 0
  src.connect(f).connect(g).connect(ambBus)
  src.start(0, Math.random() * 2)
  return g.gain
}
let beds: Record<'wind' | 'rain' | 'drops' | 'crowd' | 'tires' | 'water' | 'motor', AudioParam> | null = null
function startAmbience() {
  const c = ctx!
  beds = {
    wind: bed('brown', 'lowpass', 480),
    rain: bed('white', 'highpass', 2400),
    drops: bed('brown', 'bandpass', 900),
    crowd: bed('brown', 'bandpass', 620, 1.1),
    tires: bed('brown', 'bandpass', 1500, 0.6),
    water: bed('white', 'bandpass', 900, 0.5),
    motor: bed('brown', 'lowpass', 210),
  }
  const lfo = c.createOscillator(); lfo.frequency.value = 0.07
  const lg = c.createGain(); lg.gain.value = 0.012
  lfo.connect(lg).connect(beds.wind)
  lfo.start()
  mix()
  const life = () => {
    if (ctx && soundOn && ctx.state === 'running') {
      const t = ctx.currentTime
      const wet = scene.weather === 'pluie' || scene.weather === 'orage'
      if (night) for (let i = 0; i < 8; i++) tone(4300, t + i * 0.045, 0.025, 'sine', 0.012, ambBus)
      else if (!wet) birdsong(t)
      // éclats de voix et cloches de vache, quand il y a du monde ou qu'on est dans les prés
      if (scene.race && Math.random() < 0.35) sfx('bell', 0.6)
    }
    setTimeout(life, night ? 900 + Math.random() * 900 : 1800 + Math.random() * 4200)
  }
  setTimeout(life, 2000)
  // roue libre : petit cliquetis quand un rider passe tout près
  const ticks = () => {
    if (ctx && soundOn && ctx.state === 'running' && scene.near > 0.35 && scene.riding > 0) {
      const n = 10, gap = 0.028 + Math.random() * 0.012
      for (let i = 0; i < n; i++) burst(ctx.currentTime + i * gap, 0.012, 3800, 0.05 * scene.near, { q: 4, bus: ambBus })
    }
    setTimeout(ticks, 700 + Math.random() * 1500)
  }
  ticks()
  // tout près : vaisselle en terrasse, crépitement du feu
  const around = () => {
    const { place, close, near } = scene
    const v = close * near
    if (ctx && soundOn && ctx.state === 'running' && v > 0.05) {
      const t = ctx.currentTime
      if (place === 'repas') for (let i = 0; i < 1 + Math.random() * 3; i++) tone(2300 + Math.random() * 1900, t + i * (0.07 + Math.random() * 0.12), 0.14, 'triangle', 0.1 * v, ambBus)
      if (place === 'eolienne') burst(t, 0.75, 260, 0.5 * v, { attack: 0.35, to: 520, kind: 'brown', bus: ambBus }) // une pale qui passe
      if (place === 'feu') for (let i = 0; i < 5; i++) burst(t + Math.random() * 0.5, 0.02 + Math.random() * 0.03, 900 + Math.random() * 2600, 0.65 * v, { q: 2, bus: ambBus })
    }
    setTimeout(around, scene.place === 'feu' ? 420 : scene.place === 'eolienne' ? 850 : 500 + Math.random() * 1300)
  }
  around()
}
/** Trois chants différents : pinson, mésange, coucou lointain. */
function birdsong(t: number) {
  const k = Math.random()
  if (k < 0.5) {
    const base = 2600 + Math.random() * 1400
    const n = 3 + Math.floor(Math.random() * 5)
    for (let i = 0; i < n; i++) tone(base * (1 - i * 0.02), t + i * 0.09, 0.07, 'sine', 0.02, ambBus, base * (1.15 + Math.random() * 0.3))
  } else if (k < 0.85) for (let i = 0; i < 3; i++) { tone(3900, t + i * 0.3, 0.12, 'sine', 0.016, ambBus); tone(3100, t + i * 0.3 + 0.14, 0.12, 'sine', 0.016, ambBus) }
  else for (let i = 0; i < 2; i++) { tone(660, t + i * 0.9, 0.2, 'sine', 0.02, ambBus); tone(523, t + i * 0.9 + 0.27, 0.32, 'sine', 0.02, ambBus) }
}
function mix() {
  if (!ctx || !beds) return
  const t = ctx.currentTime
  const { weather, near, riding, people } = scene
  const rain = weather === 'orage' ? 1 : weather === 'pluie' ? 0.65 : 0
  const set = (p: AudioParam, v: number) => p.setTargetAtTime(v, t, 0.6)
  set(beds.wind, 0.03 + (1 - near) * 0.035 + rain * 0.04)
  set(beds.rain, rain * 0.075)
  set(beds.drops, rain * 0.16)
  set(beds.crowd, Math.min(0.32, people * 0.006) * (0.25 + near * 0.75) * (scene.race ? 1.6 : 1))
  const { place, close } = scene
  set(beds.water, place === 'eau' ? 0.2 * close * near : 0)
  set(beds.motor, place === 'route' ? 0.18 * close * near : 0)
  set(beds.tires, Math.min(0.3, riding * 0.05) * near)
}
/** Appelé quelques fois par seconde par le rendu. */
export function setScene(next: SoundScene) { scene = next; mix() }

// ---------- Musique : guitare folk, basse, mélodie sifflée ; plus rythmée les jours de course ----------
type Chord = { bass: number; notes: number[] }
const G: Chord = { bass: 43, notes: [55, 59, 62, 67] }
const D: Chord = { bass: 38, notes: [54, 57, 62, 66] }
const Em: Chord = { bass: 40, notes: [55, 59, 64, 67] }
const C: Chord = { bass: 36, notes: [55, 60, 64, 67] }
const Am: Chord = { bass: 45, notes: [57, 60, 64, 69] }
const Bm: Chord = { bass: 47, notes: [54, 59, 62, 66] }
const F: Chord = { bass: 41, notes: [53, 57, 60, 65] }
interface Style { parts: Chord[][]; scale: number[]; tempo: number; night: number; race: number; feel: 'folk' | 'western' | 'tropical' }
/** Une couleur par montagne : folk dans les Alpes, western au canyon, îles au soleil sur le volcan. */
const STYLES: Record<typeof WORLD_ID, Style> = {
  alpes: {
    feel: 'folk', tempo: 84, night: 66, race: 112,
    scale: [67, 69, 71, 74, 76, 79, 81, 83], // sol majeur pentatonique
    parts: [
      [G, D, Em, C, G, D, C, C],
      [Em, C, G, D, Em, C, D, D],
      [Am, C, G, G, Am, C, D, D],
      [G, Bm, C, D, G, Bm, C, G],
    ],
  },
  canyon: {
    feel: 'western', tempo: 76, night: 60, race: 108,
    scale: [64, 67, 69, 71, 74, 76, 79, 81], // mi mineur pentatonique
    parts: [
      [Em, Em, G, D, Em, Em, C, D],
      [Em, G, D, Am, Em, G, D, Em],
      [Am, Am, Em, Em, C, D, Em, Em],
      [C, G, D, Em, C, G, Bm, Em],
    ],
  },
  ile: {
    feel: 'tropical', tempo: 92, night: 70, race: 116,
    scale: [72, 74, 76, 79, 81, 84, 86, 88], // do majeur pentatonique
    parts: [
      [C, F, G, C, C, F, G, G],
      [C, Am, F, G, C, Am, F, G],
      [F, G, C, Am, F, G, C, C],
      [Am, F, C, G, Am, F, G, C],
    ],
  },
}
const STYLE = STYLES[WORLD_ID]
const PICKS = [[0, 2, 1, 3, 2, 1, 3, 2], [0, 1, 2, 3, 2, 3, 1, 2], [0, 3, 2, 1, 3, 2, 1, 2]]
const SCALE = STYLE.scale
const RHYTHMS = [[0, 3, 4, 6], [0, 2, 3, 6], [2, 4, 5], [0, 4], [0, 1, 3, 6, 7]]

function whistle(midi: number, t: number, dur: number, vol: number) {
  const c = ctx!
  const f = 440 * Math.pow(2, (midi - 69) / 12)
  const o = c.createOscillator(); o.type = 'sine'
  o.frequency.setValueAtTime(f * 0.97, t)
  o.frequency.exponentialRampToValueAtTime(f, t + 0.06)
  const vib = c.createOscillator(); vib.frequency.value = 5.2
  const vg = c.createGain(); vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(f * 0.008, t + dur * 0.8)
  vib.connect(vg).connect(o.frequency)
  const g = c.createGain()
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + 0.05)
  g.gain.setValueAtTime(vol, t + dur * 0.6)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g); g.connect(musicBus); g.connect(reverb)
  o.start(t); vib.start(t); o.stop(t + dur + 0.05); vib.stop(t + dur + 0.05)
}

/** Nappe douce : l'accord tenu toute une mesure, pour le soir et les jours de pluie. */
function pad(notes: number[], t: number, dur: number, vol: number) {
  const c = ctx!
  const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900
  const g = c.createGain()
  g.gain.setValueAtTime(0.0001, t)
  g.gain.linearRampToValueAtTime(vol, t + dur * 0.4)
  g.gain.linearRampToValueAtTime(0.0001, t + dur * 1.15)
  f.connect(g); g.connect(musicBus); g.connect(reverb)
  notes.forEach((m, i) => {
    const o = c.createOscillator(); o.type = 'sawtooth'
    o.frequency.value = 440 * Math.pow(2, (m - 69) / 12)
    o.detune.value = i % 2 ? 6 : -6
    o.connect(f)
    o.start(t); o.stop(t + dur * 1.2)
  })
}

function marimba(midi: number, t: number, vol: number) {
  const f = 440 * Math.pow(2, (midi - 69) / 12)
  tone(f, t, 0.45, 'sine', vol, musicBus)
  tone(f * 4, t, 0.09, 'sine', vol * 0.35, musicBus)
  tone(f, t, 0.45, 'sine', vol * 0.6, reverb)
}

function startMusic() {
  const c = ctx!
  let step = 0 // croches
  let next = c.currentTime + 0.6
  let part = 0, pick = PICKS[0]
  let motif: { at: number; deg: number }[] = []
  let sing = false
  const newMotif = () => {
    let deg = 2 + Math.floor(Math.random() * 3)
    motif = [0, 1].flatMap((bar) => RHYTHMS[Math.floor(Math.random() * RHYTHMS.length)].map((r) => {
      deg = Math.max(0, Math.min(SCALE.length - 1, deg + [-2, -1, -1, 1, 1, 2][Math.floor(Math.random() * 6)]))
      return { at: bar * 8 + r, deg }
    }))
  }
  const tick = () => {
    if (!ctx) return
    // après une mise en veille, on repart du présent au lieu de rattraper le retard
    if (next < ctx.currentTime) next = ctx.currentTime + 0.1
    while (musicOn && next < ctx.currentTime + 1) {
      const race = scene.race && !night
      // la journée s'entend : matin dépouillé, après-midi entraînant, soirée chaude, pluie tranquille
      const wet = scene.weather === 'pluie' || scene.weather === 'orage'
      const morning = !race && !night && scene.hour < 10.5
      const evening = !race && !night && scene.hour >= 16.5
      const soft = night || (!race && (morning || wet))
      const eighth = 30 / (race ? STYLE.race : night ? STYLE.night : STYLE.tempo - (wet ? 8 : morning ? 5 : 0))
      const inPart = step % 64, bar = Math.floor(inPart / 8), pos = inPart % 8
      if (inPart === 0) {
        part = step === 0 ? 0 : Math.floor(Math.random() * STYLE.parts.length)
        pick = PICKS[Math.floor(Math.random() * PICKS.length)]
        sing = step > 0 && Math.random() < (evening ? 0.9 : morning ? 0.5 : 0.7)
        newMotif()
      }
      const chord = STYLE.parts[part][bar]
      const t = next + Math.random() * 0.012
      if (pos === 0 && !race && (evening || wet || night)) pad(chord.notes, t, eighth * 8, 0.022)
      // guitare en arpèges
      if (STYLE.feel === 'tropical') {
        // ukulélé à contretemps
        if (pos % 4 === 2 || (pos === 7 && !soft)) chord.notes.forEach((m, i) => pluck(m + 12, t + i * 0.012, pos === 7 ? 0.08 : 0.15, [musicBus, reverb]))
      } else if (!(soft && pos % 2)) pluck(chord.notes[pick[pos]], t, (pos === 0 ? 0.34 : 0.22) * (0.85 + Math.random() * 0.3), [musicBus, reverb])
      if (pos === 0 || (pos === 4 && !soft)) pluck(pos ? chord.bass + 7 : chord.bass, t, 0.42, [musicBus])
      // mélodie : un motif de deux mesures, répété puis conclu, pour que l'oreille le reconnaisse
      if (sing && bar % 4 !== 3) {
        const m = motif.find((x) => x.at === inPart % 16)
        if (m) {
          const deg = bar >= 4 && m.at > 8 ? Math.max(0, m.deg - 1) : m.deg
          if (STYLE.feel === 'tropical') marimba(SCALE[deg], t, night ? 0.07 : 0.1)
          else whistle(SCALE[deg], t, eighth * (STYLE.feel === 'western' ? 2.8 : 1.9), night ? 0.045 : 0.06)
        }
      }
      // percussions douces : œuf, et grosse caisse les jours de course
      if (!soft) burst(t, 0.045, 7000, pos % 2 ? 0.035 : 0.018, { type: 'highpass', bus: musicBus })
      if (!soft && STYLE.feel === 'western' && (pos % 4 === 0 || pos % 4 === 3)) burst(t, 0.05, pos % 4 ? 900 : 700, 0.12, { q: 6, bus: musicBus }) // sabots au pas
      if (!soft && STYLE.feel === 'tropical' && (pos === 3 || pos >= 6)) tone(pos === 7 ? 240 : 190, t, 0.16, 'sine', 0.16, musicBus, 130) // congas
      // près de la scène, la batterie du groupe se joint à la musique
      const drums = !race && scene.place === 'concert' ? scene.close * scene.near : 0
      if (drums > 0.05) {
        if (pos % 4 === 0) tone(105, t, 0.2, 'sine', 0.45 * drums, musicBus, 45)
        if (pos % 4 === 2) burst(t, 0.13, 1700, 0.2 * drums, { bus: musicBus })
        burst(t, 0.04, 8000, 0.07 * drums, { type: 'highpass', bus: musicBus })
      }
      if (race) {
        if (pos % 4 === 0) tone(105, t, 0.2, 'sine', 0.4, musicBus, 45)
        if (pos % 4 === 2) burst(t, 0.12, 1700, 0.14, { bus: musicBus })
      }
      step++
      // léger balancement
      next += eighth * (pos % 2 ? 0.94 : 1.06)
    }
    setTimeout(tick, 250)
  }
  tick()
}

// accès de test (développement seulement)
if (import.meta.env.DEV) Object.assign(window, { __audio: { sfx, setMusic, setScene, setNight, state: () => ({ ctx: ctx?.state, musicOn, beds: beds && Object.fromEntries(Object.entries(beds).map(([k, p]) => [k, p.value])) }) } })
