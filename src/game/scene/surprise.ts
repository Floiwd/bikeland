// L'objet inattendu au bord d'une piste : il ne bouge pas, brille un peu, et saute dans les bras de l'équipe quand on le touche.
import { Assets, Sprite, type Container, type Texture } from 'pixi.js'
import { surprise } from '../content/surprises'
import type { GameState } from '../state'
import type { Particles } from './particles'

const SIZE = 34 // plus grand côté, en unités du monde
const LEAVE = 0.45

export class SurpriseView {
  private sp = new Sprite()
  private shadow: Sprite
  private id = ''
  private base = 0
  private leave = 0
  private glint = 0

  constructor(depth: Container, shadowTex: Texture, private fx: Particles) {
    this.shadow = new Sprite(shadowTex)
    this.shadow.anchor.set(0.5)
    this.shadow.alpha = 0.45
    this.sp.anchor.set(0.5, 0.94)
    for (const o of [this.shadow, this.sp]) { o.eventMode = 'none'; o.visible = false; depth.addChild(o) }
  }

  update(dt: number, s: GameState) {
    const now = s.dayOver > 0 ? null : surprise(s)
    if (now) {
      const { x, y } = now.spot
      this.leave = LEAVE
      if (this.id !== now.item.id) this.load(now.item.id, now.item.size ?? 1)
      this.sp.position.set(x, y)
      this.sp.zIndex = y
      this.sp.scale.set(this.base)
      this.sp.alpha = 1
      this.shadow.position.set(x, y - 1)
      this.shadow.zIndex = y - 0.5
      this.shadow.width = SIZE
      this.shadow.height = SIZE * 0.36
      if ((this.glint += dt) > 2.2) {
        this.glint = 0
        this.fx.emit('eclat', x + (Math.random() - 0.5) * SIZE * 0.7, y - SIZE * (0.3 + Math.random() * 0.5), { vx: 0, vy: -3, size: 0.6 })
      }
    } else if (this.leave > 0) {
      this.leave = s.dayOver > 0 ? 0 : Math.max(0, this.leave - dt)
      const u = 1 - this.leave / LEAVE
      this.sp.y = this.shadow.y - u * 26
      this.sp.scale.set(this.base * (1 + u * 0.25))
      this.sp.alpha = 1 - u * u
    }
    this.sp.visible = this.leave > 0 && this.base > 0
    this.shadow.visible = this.sp.visible && !!now
  }

  private load(id: string, size: number) {
    this.id = id
    this.base = 0
    void Assets.load<Texture>({ src: `${import.meta.env.BASE_URL}art/surprises/${id}.png`, data: { autoGenerateMipmaps: true } }).then((t) => {
      if (!t || this.id !== id || this.sp.destroyed) return
      this.sp.texture = t
      this.base = (SIZE * size) / Math.max(t.width, t.height)
    }).catch((err) => console.warn(err)) // sans image, l'objet reste caché : la journée continue
  }
}
