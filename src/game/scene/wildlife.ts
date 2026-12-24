// Vie du décor : aigle, hirondelles, papillons, marmottes, fumée des cheminées, reflets d'eau, volcan.
import { Container, Sprite, type Texture } from 'pixi.js'
import art from '../art.json'
import { LOTS, WORLD_ID } from '../data'
import { isLocalHouse } from '../houseArt'
import type { GameState } from '../state'
import type { Frames } from './atlas'
import type { Particles } from './particles'
import type { ViewRect } from './sky'

/** Cheminées : position dans l'image du bâtiment (fraction de la largeur et de la hauteur). */
const CHIMNEYS: Record<string, [number, number]> = {
  caisse: [0.53, 0.01], cafe: [0.53, 0.01], snack: [0.35, 0.01], hebergement: [0.61, 0.01],
  boutique: [0.66, 0.04], atelier: [0.36, 0.01], secours: [0.6, 0.01], ecole: [0.37, 0.02],
}
export const LAKE = WORLD_ID === 'alpes' ? { x: 375, y: 402, rx: 62, ry: 28 } : null
export const FALLS = WORLD_ID === 'ile' ? [{ x: -160, y: 335 }, { x: 336, y: 452 }, { x: 1010, y: 445 }, { x: -52, y: 1005 }] : []
const VOLCANO = WORLD_ID === 'ile' ? { x: 713, y: -352 } : null
const MARMOTS = WORLD_ID === 'alpes' ? [{ x: 130, y: 700 }, { x: 40, y: 860 }, { x: 250, y: 560 }, { x: 330, y: 905 }] : []

export class Wildlife {
  readonly air = new Container()
  private eagle: Sprite
  private eagleShadow: Sprite
  private swallows: { sp: Sprite; off: number }[] = []
  private butterflies: { sp: Sprite; x: number; y: number; seed: number }[] = []
  private marmots: { sp: Sprite; seed: number }[] = []
  private smoke = 0
  private sparkle = 0

  constructor(private frames: Frames, depth: Container, shadowTex: Texture, private fx: Particles, private buildingScale: number) {
    this.air.eventMode = 'none'
    const make = (key: string, scale: number, to: Container) => {
      const sp = new Sprite(frames[key])
      sp.anchor.copyFrom(frames[key].defaultAnchor!)
      sp.scale.set(scale)
      sp.eventMode = 'none'
      to.addChild(sp)
      return sp
    }
    this.eagleShadow = new Sprite(shadowTex)
    this.eagleShadow.anchor.set(0.5)
    this.eagleShadow.alpha = 0.35
    this.air.addChild(this.eagleShadow)
    this.eagle = make('aigle2', 0.42, this.air)
    for (let i = 0; i < 6; i++) this.swallows.push({ sp: make('hirondelle1', 0.17, this.air), off: i })
    for (let i = 0; i < 6; i++) this.butterflies.push({ sp: make('papillon1', 0.07, this.air), x: 60 + i * 110, y: 960 + (i % 3) * 90, seed: i * 9.7 })
    MARMOTS.forEach((m, i) => {
      const sp = make('marmotte1', 0.17, depth)
      sp.position.set(m.x, m.y)
      sp.zIndex = m.y
      this.marmots.push({ sp, seed: i * 17 })
    })
  }

  private flap(sp: Sprite, base: string, i: number) { sp.texture = this.frames[base + (1 + i)] }

  update(dt: number, now: number, s: GameState, view: ViewRect, night: number) {
    const wet = s.weather === 'pluie' || s.weather === 'orage'
    const calm = !wet && night < 0.4
    // aigle : grandes boucles autour du sommet, surtout en vol plané
    const a = now * 0.16
    const ex = 375 + Math.cos(a) * 330, ey = 330 + Math.sin(a) * 210
    this.eagle.position.set(ex, ey)
    const right = -Math.sin(a) > 0
    this.eagle.scale.x = (right ? -1 : 1) * 0.42
    this.eagle.rotation = Math.cos(a) * 0.12
    const beat = now % 7
    this.flap(this.eagle, 'aigle', beat < 1.6 ? [0, 1, 2, 1][Math.floor(beat * 7) % 4] : 3)
    this.eagleShadow.position.set(ex + 60, ey + 110)
    this.eagleShadow.scale.set(0.5)
    this.eagle.visible = this.eagleShadow.visible = calm

    // hirondelles : passages rapides au-dessus du village
    const t = (now % 26) / 9
    for (const { sp, off } of this.swallows) {
      sp.visible = calm && t < 1
      if (!sp.visible) continue
      const u = t + off * 0.012
      sp.position.set(900 - u * 1150 + (off % 3) * 16, 860 + Math.sin(u * 9 + off * 0.4) * 60 + off * 9)
      sp.rotation = -Math.cos(u * 9 + off * 0.4) * 0.35
      this.flap(sp, 'hirondelle', Math.floor(now * 14 + off * 1.7) % 4)
    }

    for (const b of this.butterflies) {
      b.sp.visible = calm
      if (!calm) continue
      const q = now * 0.35 + b.seed
      b.sp.position.set(b.x + Math.sin(q) * 40 + Math.sin(q * 3.1) * 9, b.y + Math.cos(q * 0.8) * 22 + Math.sin(now * 5 + b.seed) * 3)
      b.sp.scale.x = (Math.cos(q) > 0 ? -1 : 1) * 0.07
      b.sp.texture = this.frames[Math.floor(now * 9 + b.seed) % 2 ? 'papillon1' : 'papillon2']
    }

    // marmottes : elles sortent, se dressent, puis rentrent
    for (const m of this.marmots) {
      const c = (now + m.seed) % 34
      m.sp.visible = calm && c < 12
      if (!m.sp.visible) continue
      const up = Math.min(1, c * 3, (12 - c) * 3)
      m.sp.texture = this.frames[c > 3 && c < 8 ? 'marmotte1' : 'marmotte2']
      m.sp.anchor.copyFrom(m.sp.texture.defaultAnchor!)
      m.sp.scale.set(0.17, 0.17 * up)
    }

    // fumée des cheminées
    this.smoke += dt
    if (this.smoke > 0.55) {
      this.smoke = 0
      for (const lot of LOTS) {
        const st = s.lots[lot.id]
        const ch = st.building && st.buildLeft <= 0 && !isLocalHouse(st.building) ? CHIMNEYS[st.building] : undefined
        if (!ch || Math.random() < 0.35) continue
        if (lot.x < view.x - 100 || lot.x > view.x + view.w + 100 || lot.y < view.y - 50 || lot.y > view.y + view.h + 150) continue
        const d = art.sprites[st.building as keyof typeof art.sprites] as { w: number; h: number; footCenter: number[] }
        this.fx.emit('fumee1', lot.x + (ch[0] - 0.5) * d.w * this.buildingScale, lot.y + (ch[1] - d.footCenter[1]) * d.h * this.buildingScale, { vx: 4 + Math.random() * 3, vy: -9 - Math.random() * 3, size: 0.8 })
      }
      if (VOLCANO) this.fx.emit('fumee1', VOLCANO.x, VOLCANO.y, { vx: 6, vy: -10, size: 2.4, life: 6 })
      for (const f of FALLS) this.fx.emit('fumee1', f.x + (Math.random() - 0.5) * 24, f.y, { vx: 2, vy: -4, size: 1, life: 2.5 })
    }
    // reflets du soleil sur le lac
    if (LAKE && calm && s.weather === 'soleil') {
      this.sparkle += dt
      if (this.sparkle > 0.35) {
        this.sparkle = 0
        const q = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random())
        this.fx.emit('eclat', LAKE.x + Math.cos(q) * r * LAKE.rx, LAKE.y + Math.sin(q) * r * LAKE.ry, { vx: 0, vy: 0, size: 0.4 })
      }
    }
  }
}
