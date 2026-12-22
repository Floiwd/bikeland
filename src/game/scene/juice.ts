// Petites réactions du décor : bâtiment terminé ou amélioré, aménagement posé.
import type { Sprite } from 'pixi.js'
import { sfx } from '../../ui/audio'
import { LOTS } from '../data'
import type { GameState } from '../state'
import type { Particles } from './particles'

const sum = (o: Record<string, number>) => Object.values(o).reduce((a, b) => a + b, 0)

export class Juice {
  private seen: Record<string, { levels: number; built: boolean }> | null = null
  private slots: Record<string, string> | null = null
  private pops: { sp: Sprite; t: number; sx: number; sy: number; y: number; drop: number }[] = []
  constructor(private fx: Particles) {}

  /** Rebond élastique ; drop : hauteur de chute au départ. */
  pop(sp: Sprite, drop = 0) { this.pops.push({ sp, t: 0, sx: sp.scale.x, sy: sp.scale.y, y: sp.y, drop }) }

  /** Compare l'état des bâtiments à celui du dernier dessin, et fête ce qui a changé. */
  buildings(s: GameState, spriteOf: (lotId: string) => Sprite | undefined) {
    const now: Record<string, { levels: number; built: boolean }> = {}
    for (const l of LOTS) {
      const st = s.lots[l.id]
      if (!st.building || st.building === 'parking') continue
      const cur = (now[l.id] = { levels: sum(s.buildings[st.building].levels), built: st.buildLeft <= 0 })
      const old = this.seen?.[l.id]
      if (!old) continue
      const sp = spriteOf(l.id)
      if (cur.built && !old.built) {
        this.fx.dustRing(l.x, l.y, 60, 12)
        this.fx.sparkle(l.x, l.y - 40, 60, 10)
        if (sp) this.pop(sp)
        sfx('combo', 0.7)
      } else if (cur.levels > old.levels) {
        this.fx.sparkle(l.x, l.y - 35, 55, 9)
        if (sp) this.pop(sp)
      }
    }
    this.seen = now
  }

  /** Vrai si l'aménagement vient d'être posé. */
  isNew(key: string, el: string) { return !!this.slots && this.slots[key] !== el }
  rememberSlots(slots: Record<string, string>) { this.slots = slots }
  /** Partie remplacée : rien à fêter au prochain dessin. */
  forget() { this.seen = this.slots = null }

  update(dt: number) {
    for (let i = this.pops.length - 1; i >= 0; i--) {
      const p = this.pops[i]
      if (p.sp.destroyed) { this.pops.splice(i, 1); continue }
      const before = p.t
      p.t += dt
      const fall = p.drop ? 0.22 : 0
      if (p.t < fall) {
        const k = p.t / fall
        p.sp.y = p.y - p.drop * (1 - k * k)
        continue
      }
      if (p.drop && before < fall) { this.fx.dustRing(p.sp.x, p.y, 16, 8); sfx('land') }
      const t = p.t - fall
      const wob = Math.exp(-t * 7) * Math.cos(t * 26) * 0.16
      p.sp.scale.set(p.sx * (1 + wob), p.sy * (1 - wob))
      p.sp.y = p.y
      if (t > 0.8) { p.sp.scale.set(p.sx, p.sy); this.pops.splice(i, 1) }
    }
  }
}
