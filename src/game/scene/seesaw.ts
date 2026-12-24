// Bascule : la planche attend côté montée, part sous le poids du vélo, tape le sol et revient.
import { Sprite, type Container } from 'pixi.js'
import type { Pt } from '../data'
import type { Frames } from './atlas'
import { ELEMENT_SCALE, anchorOf } from './lines'
import type { Particles } from './particles'
import type { RidersLayer } from './riders'

const REST = 0.29 // pente de la planche posée au sol, ajoutée à la perspective de l'image
const AXLE = [103, 39] // milieu du plateau, en pixels de l'image du socle
const HALF = 75 // demi-longueur de la planche, en pixels de l'image

interface Plank { sp: Sprite; pisteId: string; slot: number; flip: number; tilt: number; speed: number }

export class Seesaws {
  private list = new Map<string, Plank>()

  constructor(private frames: Frames, private riders: RidersLayer, private fx: Particles) {}

  /** Pose la planche sur son socle ; la carte détruit les deux ensemble quand les pistes changent. */
  add(layer: Container, key: string, pisteId: string, slot: number, at: Pt, base: Sprite): Sprite {
    const flip = base.scale.x < 0 ? -1 : 1, [ax, ay] = anchorOf('bascule')!, t = this.frames.planche
    const sp = new Sprite(t)
    sp.anchor.copyFrom(t.defaultAnchor!)
    sp.position.set(at.x + (AXLE[0] - ax) * ELEMENT_SCALE * flip, at.y + (AXLE[1] - ay) * ELEMENT_SCALE)
    sp.zIndex = base.zIndex + 0.5
    sp.eventMode = 'none'
    layer.addChild(sp)
    const p: Plank = { sp, pisteId, slot, flip, tilt: REST, speed: 0 }
    this.list.set(key, p)
    this.draw(p)
    return sp
  }

  update(dt: number) {
    for (const [key, p] of this.list) {
      if (p.sp.destroyed) { this.list.delete(key); continue }
      const load = this.riders.spots[p.pisteId]?.find((l) => l.i === p.slot)?.load ?? 0
      p.speed += (load > 0 ? -60 : load < 0 ? 40 : 9) * dt // à vide, elle revient doucement
      p.tilt += p.speed * dt
      if (Math.abs(p.tilt) > REST) {
        const side = Math.sign(p.tilt)
        p.tilt = side * REST
        if (Math.abs(p.speed) > 1.2) this.knock(p, side)
        p.speed *= Math.abs(p.speed) > 0.8 ? -0.28 : 0
      }
      this.draw(p)
    }
  }

  /** Le bout de la planche tape le sol. */
  private knock(p: Plank, side: number) {
    const at = { x: p.sp.x + side * HALF * ELEMENT_SCALE * p.flip, y: p.sp.y - side * 8 }
    if (side < 0) this.riders.sound('land', at)
    this.fx.emit('poussiere3', at.x, at.y, { vy: -3, size: 0.8 })
  }

  private draw(p: Plank) {
    const lean = Math.atan(p.tilt)
    p.sp.scale.set((ELEMENT_SCALE * p.flip) / Math.cos(lean), ELEMENT_SCALE)
    p.sp.skew.y = lean * p.flip
  }
}
