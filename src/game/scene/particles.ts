// Particules peintes : poussière, terre, boue, eau, fumée, feuilles, éclats. Un seul bassin réutilisé.
import { Container, Sprite } from 'pixi.js'
import type { Frames } from './atlas'
import { SOIL, isEarth } from './soil'

interface Kind { life: number; from: number; to: number; alpha: number; gravity: number; spin: number }
const KINDS: Record<string, Kind> = {
  poussiere1: { life: 0.8, from: 0.1, to: 0.3, alpha: 0.6, gravity: 0, spin: 0.6 },
  poussiere2: { life: 1, from: 0.1, to: 0.34, alpha: 0.7, gravity: 0, spin: 0.4 },
  poussiere3: { life: 1.2, from: 0.16, to: 0.36, alpha: 0.4, gravity: 0, spin: 0.3 },
  terre: { life: 0.5, from: 0.14, to: 0.26, alpha: 0.95, gravity: 60, spin: 0 },
  boue: { life: 0.5, from: 0.1, to: 0.22, alpha: 0.9, gravity: 40, spin: 0 },
  eau: { life: 0.45, from: 0.06, to: 0.16, alpha: 0.8, gravity: 0, spin: 0 },
  fumee1: { life: 4.5, from: 0.08, to: 0.42, alpha: 0.42, gravity: 0, spin: 0.25 },
  fumee2: { life: 4.5, from: 0.12, to: 0.4, alpha: 0.32, gravity: 0, spin: 0.15 },
  feuille1: { life: 7, from: 0.12, to: 0.12, alpha: 1, gravity: 0, spin: 1.6 },
  feuille2: { life: 7, from: 0.12, to: 0.12, alpha: 1, gravity: 0, spin: 1.9 },
  piece: { life: 0.75, from: 0.1, to: 0.1, alpha: 1, gravity: 190, spin: 4 },
  confetti1: { life: 2.8, from: 0.15, to: 0.24, alpha: 1, gravity: 26, spin: 1.2 },
  confetti2: { life: 3.2, from: 0.15, to: 0.24, alpha: 1, gravity: 22, spin: 1.5 },
  confetti3: { life: 3, from: 0.14, to: 0.14, alpha: 1, gravity: 24, spin: 2.4 },
  confetti4: { life: 3, from: 0.14, to: 0.14, alpha: 1, gravity: 24, spin: 2.4 },
  note1: { life: 2.2, from: 0.1, to: 0.2, alpha: 0.95, gravity: 0, spin: 0 },
  note2: { life: 2.4, from: 0.1, to: 0.2, alpha: 0.95, gravity: 0, spin: 0 },
  eclat: { life: 0.9, from: 0.1, to: 0.4, alpha: 1, gravity: 0, spin: 1.5 },
}
const MAX = 260

interface P { sp: Sprite; kind: Kind; life: number; max: number; vx: number; vy: number; spin: number; size: number }

export class Particles {
  readonly layer = new Container()
  private list: P[] = []
  private free: P[] = []

  constructor(private frames: Frames) { this.layer.eventMode = 'none' }

  emit(name: string, x: number, y: number, opt: { vx?: number; vy?: number; size?: number; life?: number } = {}) {
    const kind = KINDS[name]
    if (!kind || this.list.length >= MAX) return
    let p = this.free.pop()
    if (!p) {
      const sp = new Sprite()
      this.layer.addChild(sp)
      p = { sp, kind, life: 0, max: 0, vx: 0, vy: 0, spin: 0, size: 1 }
    }
    const tex = this.frames[name]
    p.sp.texture = tex
    p.sp.tint = isEarth(name) ? SOIL.dust : 0xffffff
    p.sp.anchor.copyFrom(tex.defaultAnchor!)
    p.sp.position.set(x, y)
    p.sp.rotation = kind.spin ? Math.random() * Math.PI * 2 : 0
    p.sp.visible = true
    p.kind = kind
    p.life = p.max = opt.life ?? kind.life * (0.8 + Math.random() * 0.4)
    p.vx = opt.vx ?? (Math.random() - 0.5) * 10
    p.vy = opt.vy ?? -3 - Math.random() * 6
    p.spin = (Math.random() - 0.5) * 2 * kind.spin
    p.size = opt.size ?? 1
    this.place(p)
    this.list.push(p)
  }

  /** Gerbe de pièces quand on récolte. */
  coins(x: number, y: number, n: number) {
    for (let i = 0; i < n; i++) this.emit('piece', x + (Math.random() - 0.5) * 14, y, { vx: (Math.random() - 0.5) * 130, vy: -80 - Math.random() * 70, size: 1.3 + Math.random() * 0.6 })
    this.sparkle(x, y, 10, 3)
  }
  sparkle(x: number, y: number, radius: number, n: number) {
    for (let i = 0; i < n; i++) this.emit('eclat', x + (Math.random() - 0.5) * 2 * radius, y + (Math.random() - 0.5) * radius, { vy: -14 - Math.random() * 14, life: 0.5 + Math.random() * 0.7 })
  }
  /** Nuage de poussière en anneau : chantier terminé, élément posé. */
  dustRing(x: number, y: number, radius: number, n: number) {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2
      this.emit('poussiere2', x + Math.cos(a) * radius, y + Math.sin(a) * radius * 0.5, { vx: Math.cos(a) * 26, vy: Math.sin(a) * 13 - 4 })
    }
  }

  private place(p: P) {
    const t = 1 - p.life / p.max
    const s = (p.kind.from + (p.kind.to - p.kind.from) * (1 - (1 - t) * (1 - t))) * p.size
    p.sp.scale.set(s)
    p.sp.alpha = p.kind.alpha * Math.min(1, t * 8) * Math.min(1, (1 - t) * 2)
  }

  update(dt: number) {
    for (let i = this.list.length - 1; i >= 0; i--) {
      const p = this.list[i]
      p.life -= dt
      if (p.life <= 0) {
        p.sp.visible = false
        this.free.push(p)
        this.list[i] = this.list[this.list.length - 1]
        this.list.pop()
        continue
      }
      p.vy += p.kind.gravity * dt
      p.sp.x += p.vx * dt
      p.sp.y += p.vy * dt
      p.sp.rotation += p.spin * dt
      this.place(p)
    }
  }
}
