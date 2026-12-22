// Ciel et lumière : teinte selon l'heure et la météo, ombres de nuages, pluie, brume, éclairs.
import { Container, Graphics, Sprite, Texture } from 'pixi.js'
import { MAP, WORLD_ID } from '../data'
import type { GameState } from '../state'
import { closeMin } from '../sim'
import type { Frames } from './atlas'
import type { Particles } from './particles'

type RGB = [number, number, number]
export interface ViewRect { x: number; y: number; w: number; h: number }

/** Couleur de la lumière au fil de la journée (minutes, couleur multipliée sur la scène). */
const LIGHT: [number, RGB][] = [
  [9 * 60, [255, 236, 214]],
  [10.25 * 60, [255, 255, 255]],
  [15.5 * 60, [255, 255, 255]],
  [17 * 60, [255, 226, 180]],
  [17.8 * 60, [255, 190, 140]],
  [18.4 * 60, [206, 148, 160]],
  [19.2 * 60, [104, 112, 172]],
  [21 * 60, [78, 90, 156]],
]
const WEATHER_LIGHT: Record<GameState['weather'], RGB> = {
  soleil: [255, 255, 255],
  nuageux: [228, 234, 242],
  pluie: [180, 193, 210],
  orage: [142, 154, 186],
}

function lightAt(min: number): RGB {
  if (min <= LIGHT[0][0]) return LIGHT[0][1]
  for (let i = 1; i < LIGHT.length; i++) {
    const [t1, b] = LIGHT[i]
    if (min > t1) continue
    const [t0, a] = LIGHT[i - 1]
    const k = (min - t0) / (t1 - t0)
    return [0, 1, 2].map((c) => a[c] + (b[c] - a[c]) * k) as RGB
  }
  return LIGHT[LIGHT.length - 1][1]
}

function rainTexture(): Texture {
  const cv = document.createElement('canvas')
  cv.width = 4; cv.height = 64
  const g = cv.getContext('2d')!
  const gr = g.createLinearGradient(0, 0, 0, 64)
  gr.addColorStop(0, 'rgba(214,230,245,0)')
  gr.addColorStop(1, 'rgba(228,240,252,0.85)')
  g.fillStyle = gr
  g.fillRect(1, 0, 2, 64)
  return Texture.from(cv)
}

export class Sky {
  /** ombres de nuages : sous les bâtiments et les riders */
  readonly shadows = new Container()
  /** voile de lumière et brume : au-dessus de la scène, sous les étiquettes */
  readonly tint = new Container()
  /** pluie et éclairs : à l'écran, au-dessus de tout le monde */
  readonly screen = new Container()
  /** 0 en plein jour, 1 en pleine nuit */
  night = 0
  onThunder: (() => void) | null = null

  private veil = new Graphics()
  private flash = new Graphics()
  private color: RGB = [255, 255, 255]
  private clouds: { sp: Sprite; speed: number; kind: 'shadow' | 'cloud' | 'mist' }[] = []
  private drops: { sp: Sprite; v: number }[] = []
  private rain = 0
  private flashT = 0
  private nextFlash = 6
  private splash = 0
  /** force du vent, 1 par beau temps */
  wind = 1
  private bolt: Sprite
  private rainbow: Sprite
  private devil: Sprite
  private devilT = 12
  private wasWet = false
  private rainbowT = 0

  constructor(frames: Frames, private fx: Particles) {
    for (const c of [this.shadows, this.tint, this.screen]) c.eventMode = 'none'
    const add = (kind: 'shadow' | 'cloud' | 'mist', i: number, scale: number, y: number, speed: number, to: Container) => {
      const sp = new Sprite(frames[`nuage${i}`])
      sp.anchor.set(0.5)
      sp.scale.set(scale * (i % 2 ? 1 : -1), scale)
      if (kind === 'mist') sp.alpha = 0
      sp.position.set(MAP.x + Math.random() * MAP.w, y)
      to.addChild(sp)
      this.clouds.push({ sp, speed, kind })
    }
    for (let i = 0; i < 6; i++) add('shadow', 1 + i, 1.5 + (i % 3) * 0.4, MAP.y + MAP.h * (0.28 + i * 0.125), 9 + (i % 3) * 3, this.shadows)
    for (const c of this.clouds) c.sp.tint = 0x0d1a2a
    // les vrais nuages passent dans le ciel, en haut de la carte
    for (let i = 0; i < 5; i++) add('cloud', 1 + ((i * 2) % 5), 0.42 + (i % 3) * 0.14, MAP.y + 40 + i * 42, 4 + i * 1.4, this.shadows)
    this.veil.rect(MAP.x, MAP.y, MAP.w, MAP.h).fill(0xffffff)
    this.veil.blendMode = 'multiply'
    this.tint.addChild(this.veil)
    for (let i = 0; i < 5; i++) add('mist', 6, 2.6 + (i % 2), MAP.y + MAP.h * (0.2 + i * 0.17), 12 + i * 3, this.tint)

    const tex = rainTexture()
    for (let i = 0; i < 110; i++) {
      const sp = new Sprite(tex)
      const near = Math.random()
      sp.scale.set(0.5 + near * 0.5, 0.45 + near * 0.75)
      sp.alpha = 0.3 + near * 0.4
      sp.rotation = 0.16
      sp.position.set(Math.random() * 500, Math.random() * 900)
      this.screen.addChild(sp)
      this.drops.push({ sp, v: 620 + near * 520 })
    }
    this.flash.rect(0, 0, 4000, 4000).fill(0xdfe8ff)
    this.flash.alpha = 0
    this.screen.addChild(this.flash)
    const make = (key: string, to: Container) => {
      const sp = new Sprite(frames[key])
      sp.anchor.copyFrom(frames[key].defaultAnchor!)
      sp.visible = false
      to.addChild(sp)
      return sp
    }
    this.bolt = make('eclair', this.screen)
    this.rainbow = make('arcenciel', this.shadows)
    this.rainbow.position.set(MAP.x + MAP.w * 0.5, 210)
    this.rainbow.scale.set(4)
    this.devil = make('tourbillon', this.tint)
  }

  update(dt: number, s: GameState, view: ViewRect, W: number, H: number) {
    // après la fermeture, le soir continue de tomber jusqu'au lendemain
    const min = s.dayOver > 0 ? Math.max(s.time, closeMin(s)) + (5 - s.dayOver) * 14 : s.time
    const day = lightAt(min), w = WEATHER_LIGHT[s.weather]
    const k = Math.min(1, dt * 1.6)
    for (let c = 0; c < 3; c++) this.color[c] += ((day[c] * w[c]) / 255 - this.color[c]) * k
    const [r, g, b] = this.color.map(Math.round)
    this.veil.tint = (r << 16) | (g << 8) | b
    this.veil.visible = r + g + b < 755
    const target = Math.max(0, Math.min(1, (min - 17.9 * 60) / 70))
    this.night += (target - this.night) * k

    const wet = s.weather === 'pluie' || s.weather === 'orage'
    const cover = s.weather === 'soleil' ? 0.1 : s.weather === 'nuageux' ? 0.17 : 0.08
    for (const c of this.clouds) {
      c.sp.x += c.speed * dt
      const half = Math.abs(c.sp.width) / 2
      if (c.sp.x - half > MAP.x + MAP.w) c.sp.x = MAP.x - half
      const a = c.kind === 'shadow' ? cover * (1 - this.night) : c.kind === 'cloud' ? 0.8 : wet ? 0.2 : 0
      c.sp.alpha += (a - c.sp.alpha) * Math.min(1, dt)
      c.sp.visible = c.sp.alpha > 0.01
    }

    // arc-en-ciel quand la pluie vient de laisser place au beau temps
    if (this.wasWet && !wet) this.rainbowT = 45
    this.wasWet = wet
    this.rainbowT = wet ? 0 : Math.max(0, this.rainbowT - dt)
    this.rainbow.alpha = 0.75 * Math.min(1, this.rainbowT / 8, (45 - this.rainbowT) / 4) * (1 - this.night)
    this.rainbow.visible = this.rainbow.alpha > 0.01

    // tourbillon de sable qui traverse le canyon
    if (WORLD_ID === 'canyon') {
      this.devilT -= dt
      const u = -this.devilT / 16
      if (u > 1) this.devilT = 25 + Math.random() * 30
      this.devil.visible = u > 0 && u < 1 && !wet && this.night < 0.4
      if (this.devil.visible) {
        const now = -this.devilT
        this.devil.position.set(-120 + u * 960, 1330 + Math.sin(now * 0.7) * 50)
        this.devil.scale.set((Math.floor(now * 7) % 2 ? 1 : -1) * 0.42, 0.42 + Math.sin(now * 5) * 0.03)
        this.devil.skew.x = Math.sin(now * 1.7) * 0.12
        this.devil.alpha = 0.85 * Math.min(1, u * 8, (1 - u) * 8)
        if (Math.random() < dt * 5) this.fx.emit('poussiere3', this.devil.x, this.devil.y, { vx: -14, vy: -4 })
      }
    }

    // pluie, couchée par le vent quand l'orage gronde
    this.wind += ((s.weather === 'orage' ? 3 : wet ? 1.7 : 1) - this.wind) * Math.min(1, dt)
    const slant = 0.08 + this.wind * 0.08
    this.rain += ((wet ? (s.weather === 'orage' ? 1 : 0.65) : 0) - this.rain) * Math.min(1, dt * 1.5)
    const active = Math.round(this.rain * this.drops.length)
    this.drops.forEach((d, i) => {
      d.sp.visible = i < active
      if (i >= active) return
      d.sp.y += d.v * dt
      d.sp.x -= d.v * slant * dt
      d.sp.rotation = slant
      if (d.sp.y > H) { d.sp.y = -60 - Math.random() * 60; d.sp.x = Math.random() * (W + H * slant) }
    })
    if (this.rain > 0.2) {
      this.splash += dt * 14 * this.rain
      while (this.splash > 1) {
        this.splash -= 1
        this.fx.emit('eau', view.x + Math.random() * view.w, view.y + Math.random() * view.h, { vx: 0, vy: 0, size: 0.55 })
      }
    }

    // éclairs : double flash, puis le tonnerre
    if (s.weather === 'orage' && s.dayOver <= 0) {
      this.nextFlash -= dt
      if (this.nextFlash <= 0) { this.nextFlash = 7 + Math.random() * 12; this.flashT = 0.5; this.onThunder?.()
        // l'éclair tombe à l'écran, du haut jusque vers le milieu
        const size = (H * (0.4 + Math.random() * 0.2)) / this.bolt.texture.height
        this.bolt.scale.set(Math.random() < 0.5 ? size : -size, size)
        this.bolt.position.set(W * (0.15 + Math.random() * 0.7), -10)
      }
    }
    this.flashT = Math.max(0, this.flashT - dt)
    const f = 0.5 - this.flashT
    this.flash.alpha = this.flashT <= 0 ? 0 : f < 0.08 ? 0.4 : f < 0.16 ? 0.08 : f < 0.22 ? 0.3 : Math.max(0, 0.25 - (f - 0.22))
    this.flash.visible = this.flash.alpha > 0
    this.bolt.alpha = Math.min(1, this.flash.alpha * 3.2)
    this.bolt.visible = this.flash.visible
  }
}
