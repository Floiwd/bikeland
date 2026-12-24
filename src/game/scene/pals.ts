// Copains de descente : quand un rider représente un petit groupe, un ou deux autres le suivent à la trace.
import { Container, Sprite, type Texture } from 'pixi.js'
import type { Frames } from './atlas'

const GAP = 19 // écart entre deux vélos, le long du tracé (unités du monde)
export const HUB = 11 // hauteur du centre du vélo : les figures tournent autour
const DOWN = new Set(['chute', 'releve', 'enselle'])
const STEP = 1.5
const MAX = 36 // copains affichés en même temps

interface Mark { d: number; x: number; y: number; h: number; dir: number; tilt: number; spin: number; pose: string }
interface Pal { c: Container; body: Sprite; shadow: Sprite; char: string; pose: string; alpha: number }
interface Group { marks: Mark[]; pals: Pal[]; live: boolean }
/** Ce que le meneur montre à cette image. */
export interface Lead extends Omit<Mark, 'd'> { id: number; dist: number; n: number; scale: number }

export class Pals {
  private groups = new Map<number, Group>()
  private free: Pal[] = []
  private count = 0

  constructor(private depth: Container, private frames: Frames, private shadowTex: Texture, private chars: string[]) {}

  /** Début d'image : les groupes qui ne sont pas suivis d'ici la fin s'effacent. */
  begin() { for (const g of this.groups.values()) g.live = false }

  follow(l: Lead) {
    let g = this.groups.get(l.id)
    const marks = g?.marks
    // nouvelle descente : la trace précédente ne vaut plus rien
    if (g && marks!.length && l.dist < marks![marks!.length - 1].d - 1) { this.drop(l.id, g); g = undefined }
    if (!g) {
      const want = l.n >= 5 ? 2 : 1
      if (this.count + want > MAX) return
      g = { marks: [], pals: Array.from({ length: want }, (_, i) => this.take(this.chars[(l.id + 1 + i * 2) % this.chars.length])), live: true }
      this.groups.set(l.id, g)
    }
    g.live = true
    const last = g.marks[g.marks.length - 1]
    if (!last || l.dist - last.d >= STEP) {
      const m = g.marks.length > (GAP * 2) / STEP + 6 ? g.marks.shift()! : ({} as Mark)
      m.d = l.dist; m.x = l.x; m.y = l.y; m.h = l.h; m.dir = l.dir; m.tilt = l.tilt; m.spin = DOWN.has(l.pose) ? 0 : l.spin
      m.pose = DOWN.has(l.pose) ? 'roule1' : l.pose // le copain s'arrête derrière, il ne tombe pas
      g.marks.push(m)
    }
    g.pals.forEach((p, i) => this.place(p, g.marks, l.dist - GAP * (i + 1), l.scale, (i ? -1 : 1) * (l.id % 2 ? 4 : -4)))
  }

  end(dt: number) {
    for (const [id, g] of this.groups) {
      if (g.live) continue
      for (const p of g.pals) { p.alpha -= dt * 4; p.c.alpha = Math.max(0, p.alpha) }
      if (g.pals.every((p) => p.alpha <= 0)) this.drop(id, g)
    }
  }

  private place(p: Pal, marks: Mark[], d: number, scale: number, side: number) {
    let i = marks.length - 1
    while (i > 0 && marks[i].d > d) i--
    const a = marks[i], b = marks[Math.min(i + 1, marks.length - 1)]
    p.c.visible = a.d <= d
    if (!p.c.visible) return
    const k = b.d > a.d ? Math.min(1, (d - a.d) / (b.d - a.d)) : 0
    const h = a.h + (b.h - a.h) * k
    if (p.pose !== a.pose) {
      p.pose = a.pose
      const t = this.frames[`${p.char}-${a.pose}`] ?? this.frames[`${p.char}-whip`]
      p.body.texture = t
      p.body.anchor.copyFrom(t.defaultAnchor!)
    }
    p.c.position.set(a.x + (b.x - a.x) * k + side, a.y + (b.y - a.y) * k)
    p.c.zIndex = p.c.y
    p.body.scale.set(a.dir * scale, scale)
    p.body.rotation = a.tilt + a.spin
    p.body.position.set(-HUB * Math.sin(a.spin), -h - HUB * (1 - Math.cos(a.spin)))
    p.shadow.position.set(1.5 + h * 0.45, h * 0.3)
    p.shadow.scale.set(0.34 * (1 - Math.min(0.45, h / 60)))
    p.alpha = Math.min(1, p.alpha + 0.08)
    p.c.alpha = p.alpha
  }

  private take(char: string): Pal {
    let p = this.free.pop()
    if (!p) {
      const c = new Container()
      c.eventMode = 'none'
      const shadow = new Sprite(this.shadowTex)
      shadow.anchor.set(0.5)
      const body = new Sprite()
      c.addChild(shadow, body)
      this.depth.addChild(c)
      p = { c, body, shadow, char, pose: '', alpha: 0 }
    }
    this.count++
    p.char = char; p.pose = ''; p.alpha = 0
    p.c.visible = false
    return p
  }

  private drop(id: number, g: Group) {
    for (const p of g.pals) { p.c.visible = false; this.free.push(p); this.count-- }
    this.groups.delete(id)
  }
}
