// Remise des prix : après la course, les trois premiers montent sur le podium jusqu'à la fermeture.
import { Container, Sprite } from 'pixi.js'
import { sfx } from '../../ui/audio'
import { PISTES, WORLD_ID, pathLength, pointAt, type WorldId } from '../data'
import type { GameState } from '../state'
import type { Frames } from './atlas'
import type { Particles } from './particles'

export const PODIUM_SCALE = 0.5
/** dessus des marches, en pixels de l'image du podium, depuis son point au sol : 1er, 2e, 3e */
const STEPS_OF: Record<WorldId, [number, number][]> = {
  alpes: [[-8, -27], [-37, -24], [16, -13]],
  canyon: [[-5, -19], [-34, -17], [20, -5]],
  ile: [[-6, -26], [-44, -24], [25, -9]],
}
const STEPS = STEPS_OF[WORLD_ID]
const PARTY = 14 // secondes de confettis

/** Jour de course, avant comme après l'arrivée. */
export const raceDay = (s: GameState) => !!s.competition && s.competition.day === s.totalDays
export function podiumSpot(s: GameState) {
  const def = PISTES.find((p) => p.id === s.competition!.pisteId)!
  const near = pointAt(def.path, pathLength(def.path) - 40)
  return { x: near.x - 85, y: near.y + 34 }
}

export class Ceremony {
  private winners: { sp: Sprite; y: number }[] = []
  private spot = { x: 0, y: 0 }
  private party = 0
  get partying() { return this.party > 0 }
  private next = 0
  /** course en cours au dernier dessin : la fête ne part que si on a vu l'arrivée */
  private racing: GameState | null = null
  constructor(private depth: Container, private frames: Frames, private fx: Particles) {}

  rebuild(s: GameState) {
    for (const w of this.winners.splice(0)) w.sp.destroy({ children: true })
    const done = raceDay(s) && s.competition!.done
    if (done) {
      this.spot = podiumSpot(s)
      STEPS.forEach(([dx, dy], i) => {
        const f = this.frames[`podium${i + 1}`]
        const sp = new Sprite(f)
        sp.anchor.copyFrom(f.defaultAnchor!)
        sp.scale.set(0.23)
        const y = this.spot.y + dy * PODIUM_SCALE
        sp.position.set(this.spot.x + dx * PODIUM_SCALE, y)
        sp.zIndex = this.spot.y + 1 + i * 0.1
        sp.eventMode = 'none'
        this.depth.addChild(sp)
        this.winners.push({ sp, y })
      })
      if (this.racing === s) {
        this.party = PARTY
        sfx('level')
      }
    } else this.party = 0
    this.racing = raceDay(s) && !done ? s : null
  }

  update(dt: number, now: number, open: boolean) {
    this.winners.forEach((w, i) => {
      w.sp.visible = open
      w.sp.y = w.y - Math.max(0, Math.sin(now * 5 + i * 2)) * (this.party > 0 ? 3 : 0.8)
    })
    if (this.party <= 0 || !open) return
    this.party -= dt
    this.next -= dt
    if (this.next > 0) return
    this.next = 0.13
    const k = 1 + Math.floor(Math.random() * 4)
    this.fx.emit(`confetti${k}`, this.spot.x + (Math.random() - 0.5) * 110, this.spot.y - 42 - Math.random() * 25, { vx: (Math.random() - 0.5) * 24, vy: -14 - Math.random() * 14 })
  }
}
