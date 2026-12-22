// L'arbre des fêtes à l'entrée du parc, du 15 décembre au 3 janvier : sapin, cactus ou palmier selon la montagne.
import { Assets, Sprite, type Container, type Texture } from 'pixi.js'
import { giftIndex, giftWaiting } from '../content/holidays'
import { SPOTS, WORLD_ID } from '../data'
import type { GameState } from '../state'
import type { Particles } from './particles'

const HEIGHT = 92 // en unités du monde
export const TREE = { x: SPOTS.caisse.x + 118, y: SPOTS.caisse.y - 22 }

export class HolidayTree {
  private sp?: Sprite
  private shadow?: Sprite
  private glint = 0
  private check = 0
  private on = false
  private waiting = false

  constructor(private depth: Container, private shadowTex: Texture, private fx: Particles) {}

  update(dt: number, s: GameState) {
    if ((this.check -= dt) <= 0) {
      this.check = 2
      const now = new Date()
      this.on = giftIndex(now) >= 0
      this.waiting = giftWaiting(s, now)
      if (this.on && !this.sp) this.load()
    }
    if (!this.sp || !this.shadow) return
    this.sp.visible = this.shadow.visible = this.on
    // tant que le paquet du jour attend, l'arbre scintille davantage
    if (this.on && (this.glint += dt) > (this.waiting ? 0.35 : 1.6)) {
      this.glint = 0
      const up = Math.random()
      this.fx.emit('eclat', TREE.x + (Math.random() - 0.5) * 46 * (1.1 - up), TREE.y - 6 - up * HEIGHT * 0.85, { vx: 0, vy: -2, size: 0.55 })
    }
  }
  /** Le doigt touche l'arbre ou les paquets. */
  hit(x: number, y: number): boolean {
    return this.on && !!this.sp && Math.abs(x - TREE.x) < 32 && y < TREE.y + 10 && y > TREE.y - HEIGHT
  }

  private load() {
    const sp = (this.sp = new Sprite()), shadow = (this.shadow = new Sprite(this.shadowTex))
    sp.anchor.set(0.5, 0.95)
    sp.position.set(TREE.x, TREE.y)
    sp.zIndex = TREE.y
    shadow.anchor.set(0.5)
    shadow.alpha = 0.45
    shadow.position.set(TREE.x, TREE.y - 3)
    shadow.width = 62
    shadow.height = 22
    shadow.zIndex = TREE.y - 0.5
    for (const o of [shadow, sp]) { o.eventMode = 'none'; this.depth.addChild(o) }
    void Assets.load<Texture>({ src: `${import.meta.env.BASE_URL}art/noel/${WORLD_ID}.png`, data: { autoGenerateMipmaps: true } }).then((t) => {
      if (!t || sp.destroyed) return
      sp.texture = t
      sp.scale.set(HEIGHT / t.height)
    }).catch((err) => { console.warn(err); this.on = false; sp.visible = shadow.visible = false })
  }
}
