// Les jours de course : Papi Roger au micro près de l'arche, et un caméraman qui filme le podium.
import { Container, Sprite, type Texture } from 'pixi.js'
import { PISTES, pathLength, pointAt } from '../data'
import type { GameState } from '../state'
import type { Frames } from './atlas'
import { raceDay } from './ceremony'

const SCALE = 0.25

export class Speaker {
  private roger: Sprite | null = null
  private all: Container[] = []
  private joy = 0
  constructor(private depth: Container, private frames: Frames, private shadowTex: Texture) {}

  private add(key: string, x: number, y: number): Sprite {
    const c = new Container()
    c.eventMode = 'none'
    const shadow = new Sprite(this.shadowTex)
    shadow.anchor.set(0.5)
    shadow.scale.set(0.2)
    shadow.x = 2
    const body = new Sprite(this.frames[key])
    body.anchor.copyFrom(this.frames[key].defaultAnchor!)
    body.scale.set(SCALE)
    c.addChild(shadow, body)
    c.position.set(x, y)
    c.zIndex = y
    this.depth.addChild(c)
    this.all.push(c)
    return body
  }

  rebuild(s: GameState) {
    for (const c of this.all.splice(0)) c.destroy({ children: true, context: true })
    this.roger = null
    if (!raceDay(s)) return
    const path = PISTES.find((p) => p.id === s.competition!.pisteId)!.path
    const line = pointAt(path, pathLength(path) - 40)
    this.roger = this.add('roger1', line.x + 36, line.y + 28)
    this.add('cameraman', line.x - 27, line.y + 48)
  }

  /** live : le peloton est en piste ; finish : un coureur vient de passer la ligne ou la fête bat son plein. */
  update(dt: number, now: number, open: boolean, live: boolean, finish: boolean) {
    for (const c of this.all) c.visible = open
    if (!this.roger || !open) return
    this.joy = finish ? 1 : Math.max(0, this.joy - dt * 0.5)
    const beat = Math.floor(now / 1.7) % 3
    const pose = this.joy > 0.3 ? (Math.floor(now * 1.6) % 2 ? 4 : 3) : live ? (beat ? 2 : 3) : beat ? 1 : 2
    const t = this.frames[`roger${pose}`]
    if (this.roger.texture !== t) { this.roger.texture = t; this.roger.anchor.copyFrom(t.defaultAnchor!) }
    // il parle : tout le corps suit la voix ; à l'arrivée, il saute
    this.roger.y = pose === 4 ? -Math.abs(Math.sin(now * 1.6 * Math.PI)) * 8 : -Math.abs(Math.sin(now * 5)) * (live ? 1.2 : 0.5)
  }
}
