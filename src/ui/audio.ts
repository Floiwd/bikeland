// Sons et musique synthétisés avec Web Audio : aucun fichier à charger.
// Sur iPhone, l'audio ne démarre qu'après un premier toucher.
type Sfx = 'tap' | 'coin' | 'buy' | 'combo' | 'level' | 'error' | 'cheer'

let ctx: AudioContext | null = null
let master: GainNode, sfxBus: GainNode, musicBus: GainNode, ambBus: GainNode
let soundOn = localStorage.getItem('bikeland-sound') !== 'off'
let musicOn = localStorage.getItem('bikeland-music') !== 'off'
let night = false
let started = false

export const isSoundOn = () => soundOn
export const isMusicOn = () => musicOn
export function setSound(on: boolean) {
  soundOn = on
  localStorage.setItem('bikeland-sound', on ? 'on' : 'off')
  if (ctx) { sfxBus.gain.value = on ? 0.9 : 0; ambBus.gain.value = on ? 0.5 : 0 }
}
export function setMusic(on: boolean) {
  musicOn = on
  localStorage.setItem('bikeland-music', on ? 'on' : 'off')
  if (ctx) musicBus.gain.setTargetAtTime(on ? 0.5 : 0, ctx.currentTime, 0.3)
}

function init() {
  if (ctx) { if (ctx.state === 'suspended') void ctx.resume(); return }
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
  if (!AC) return
  ctx = new AC()
  master = ctx.createGain(); master.gain.value = 0.8; master.connect(ctx.destination)
  sfxBus = ctx.createGain(); sfxBus.gain.value = soundOn ? 0.9 : 0; sfxBus.connect(master)
  ambBus = ctx.createGain(); ambBus.gain.value = soundOn ? 0.5 : 0; ambBus.connect(master)
  musicBus = ctx.createGain(); musicBus.gain.value = musicOn ? 0.5 : 0; musicBus.connect(master)
  startAmbience()
  startMusic()
}
export function unlockAudio() {
  if (started && ctx?.state === 'running') return
  started = true
  init()
}
document.addEventListener('pointerdown', unlockAudio, { capture: true })
document.addEventListener('visibilitychange', () => {
  if (!ctx) return
  if (document.hidden) void ctx.suspend()
  else void ctx.resume()
})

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
let noiseBuf: AudioBuffer | null = null
function noise() {
  if (noiseBuf) return noiseBuf
  const c = ctx!
  noiseBuf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate)
  const d = noiseBuf.getChannelData(0)
  let last = 0
  for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5 } // bruit brun
  return noiseBuf
}
function burst(t0: number, dur: number, freq: number, vol: number) {
  const c = ctx!
  const src = c.createBufferSource()
  src.buffer = noise()
  const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 0.7
  const g = c.createGain()
  g.gain.setValueAtTime(0.0001, t0)
  g.gain.exponentialRampToValueAtTime(vol, t0 + dur * 0.25)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  src.connect(f).connect(g).connect(sfxBus)
  src.start(t0); src.stop(t0 + dur + 0.1)
}

export function sfx(kind: Sfx) {
  if (!ctx || !soundOn) return
  const t = ctx.currentTime
  switch (kind) {
    case 'tap': tone(900, t, 0.05, 'sine', 0.08, sfxBus, 600); break
    case 'coin': tone(1320, t, 0.08, 'square', 0.05, sfxBus); tone(1760, t + 0.07, 0.18, 'square', 0.05, sfxBus); break
    case 'buy': [523, 659, 784].forEach((f, i) => tone(f, t + i * 0.06, 0.22, 'triangle', 0.12, sfxBus)); break
    case 'error': tone(180, t, 0.18, 'sawtooth', 0.05, sfxBus, 120); break
    case 'combo':
      [523, 659, 784, 1047].forEach((f, i) => tone(f, t + i * 0.08, 0.35, 'triangle', 0.14, sfxBus))
      ;[1568, 2093, 2637].forEach((f, i) => tone(f, t + 0.35 + i * 0.05, 0.25, 'sine', 0.06, sfxBus))
      break
    case 'level':
      [392, 523, 659, 784, 1047].forEach((f, i) => tone(f, t + i * 0.1, 0.5, 'triangle', 0.13, sfxBus))
      break
    case 'cheer':
      for (let i = 0; i < 6; i++) burst(t + i * 0.12, 1.4, 900 + Math.random() * 1400, 0.12)
      break
  }
}

// ---------- Ambiance : vent, oiseaux le jour, grillons la nuit ----------
function startAmbience() {
  const c = ctx!
  const src = c.createBufferSource()
  src.buffer = noise(); src.loop = true
  const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 500
  const g = c.createGain(); g.gain.value = 0.05
  const lfo = c.createOscillator(); lfo.frequency.value = 0.08
  const lg = c.createGain(); lg.gain.value = 0.03
  lfo.connect(lg).connect(g.gain)
  src.connect(f).connect(g).connect(ambBus)
  src.start(); lfo.start()
  const loop = () => {
    if (ctx && soundOn && ctx.state === 'running') {
      const t = ctx.currentTime
      if (!night) {
        // gazouillis : petites glissades aiguës
        const base = 2200 + Math.random() * 1800
        const n = 2 + Math.floor(Math.random() * 4)
        for (let i = 0; i < n; i++) tone(base, t + i * 0.11, 0.08, 'sine', 0.02, ambBus, base * (1.2 + Math.random() * 0.3))
      } else {
        for (let i = 0; i < 8; i++) tone(4300, t + i * 0.045, 0.025, 'sine', 0.012, ambBus)
      }
    }
    setTimeout(loop, night ? 900 + Math.random() * 900 : 2500 + Math.random() * 5000)
  }
  setTimeout(loop, 2000)
}

// ---------- Musique douce générative (gamme pentatonique) ----------
function startMusic() {
  const c = ctx!
  const delay = c.createDelay(); delay.delayTime.value = 0.42
  const fb = c.createGain(); fb.gain.value = 0.32
  const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2200
  delay.connect(fb).connect(delay)
  delay.connect(lp).connect(musicBus)
  const dry = c.createGain(); dry.gain.value = 0.9; dry.connect(musicBus); dry.connect(delay)
  const scale = [0, 2, 4, 7, 9, 12, 14, 16]
  const chords = [[0, 4, 7], [-3, 0, 4], [-7, -3, 0], [-5, -1, 2]] // I vi IV V en do
  const hz = (semi: number, base = 261.63) => base * Math.pow(2, semi / 12)
  const beat = 60 / 72
  let step = 0
  let next = c.currentTime + 0.5
  const pad = (notes: number[], t: number) => {
    for (const n of notes) {
      const o = c.createOscillator(); o.type = 'sine'; o.frequency.value = hz(n - 12)
      const g = c.createGain()
      g.gain.setValueAtTime(0.0001, t)
      g.gain.linearRampToValueAtTime(0.035, t + 1.2)
      g.gain.linearRampToValueAtTime(0.0001, t + beat * 8)
      o.connect(g).connect(musicBus); o.start(t); o.stop(t + beat * 8 + 0.1)
    }
  }
  const tick = () => {
    if (!ctx) return
    while (next < ctx.currentTime + 1) {
      const bar = Math.floor(step / 8)
      if (step % 8 === 0) pad(chords[bar % chords.length], next)
      if (Math.random() < (night ? 0.35 : 0.55)) {
        const chord = chords[bar % chords.length]
        const n = Math.random() < 0.5 ? chord[Math.floor(Math.random() * 3)] + 12 : scale[Math.floor(Math.random() * scale.length)]
        tone(hz(n), next, beat * 1.6, 'triangle', 0.05, dry)
      }
      step++
      next += beat / 2
    }
    setTimeout(tick, 250)
  }
  tick()
}

export function setNight(n: boolean) { night = n }
