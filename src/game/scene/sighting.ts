// L'animal du jour, posé quelque part sur la carte : il respire, regarde autour de lui, et file dès qu'on l'a photographié.
import { Assets, Sprite, type Container, type Texture } from 'pixi.js'
import { sighting, type Animal } from '../content/animals'
import type { GameState } from '../state'
import type { Particles } from './particles'

const SIZE = 44 // plus grand côté, en unités du monde : un peu plus qu'un rider, pour être vu de loin
const FLEE = 0.7

export class Sighting {
  private sp = new Sprite()
  private shadow: Sprite
  private id = ''
  private base = 1
  private flee = 0
  private glint = 0

  constructor(depth: Container, shadowTex: Texture, private fx: Particles) {
    this.shadow = new Sprite(shadowTex)
    this.shadow.anchor.set(0.5)
    this.shadow.alpha = 0.4
    this.sp.anchor.set(0.5, 0.96)
    for (const o of [this.shadow, this.sp]) { o.eventMode = 'none'; o.visible = false; depth.addChild(o) }
  }

  update(dt: number, now: number, s: GameState) {
    const today = sighting(s)
    if (today && s.dayOver <= 0) {
      this.flee = FLEE
      if (this.id !== today.animal.id) this.load(today.animal)
      this.sp.position.set(today.spot.x, today.spot.y)
      this.sp.zIndex = today.spot.y
      this.shadow.position.set(today.spot.x, today.spot.y - 1)
      this.shadow.zIndex = today.spot.y - 0.5
      this.shadow.width = SIZE * 0.9
      this.shadow.height = SIZE * 0.32
      const side = now % 11 < 7.5 ? 1 : -1 // il se retourne de temps en temps
      this.sp.scale.set(this.base * side, this.base * (1 + Math.sin(now * 2.6) * 0.025))
      this.sp.alpha = 1
      // un éclat de temps en temps attire l'œil
      if ((this.glint += dt) > 2.8) {
        this.glint = 0
        this.fx.emit('eclat', today.spot.x + (Math.random() - 0.5) * SIZE * 0.7, today.spot.y - SIZE * (0.4 + Math.random() * 0.5), { vx: 0, vy: -3, size: 0.6 })
      }
    } else if (this.flee > 0) {
      // il part en trois bonds
      this.flee = s.dayOver > 0 ? 0 : Math.max(0, this.flee - dt)
      const u = 1 - this.flee / FLEE
      this.sp.x += dt * 70 * Math.sign(this.sp.scale.x || 1)
      this.sp.y = this.shadow.y - Math.abs(Math.sin(u * Math.PI * 3)) * 9
      this.sp.alpha = Math.min(1, this.flee * 4)
    }
    this.sp.visible = this.flee > 0 && this.sp.texture.width > 1
    this.shadow.visible = this.sp.visible && !!today
  }

  private load({ id, size = 1 }: Animal) {
    this.id = id
    this.sp.texture = this.shadow.texture
    this.base = 0
    void Assets.load<Texture>({ src: `${import.meta.env.BASE_URL}art/animaux/${id}.png`, data: { autoGenerateMipmaps: true } }).then((t) => {
      if (!t || this.id !== id || this.sp.destroyed) return
      this.sp.texture = t
      this.base = (SIZE * size) / Math.max(t.width, t.height)
    }).catch((err) => console.warn(err)) // sans image, l'animal reste caché : la journée continue
  }
}
