// Voitures sur la route d'accès : elles arrivent surtout le matin et repartent le soir.
import { Container, Sprite, type Texture } from 'pixi.js'
import { ACCESS_ROAD, WORLD_ID, pathLength, pointDirAt, type Pt } from '../data'
import type { GameState } from '../state'
import type { Frames } from './atlas'

const CARS = ['suv', 'break', 'fourgon', 'combi']
const SCALE = 0.37
const LANE = 5.5 // écart au milieu de la route
/** Du bord de la carte jusqu'au parking. */
const ROADS: Record<typeof WORLD_ID, Pt[]> = {
  alpes: [{ x: 306, y: 1548 }, { x: 283, y: 1512 }, ...ACCESS_ROAD],
  canyon: [{ x: 405, y: 1548 }, { x: 403, y: 1470 }, { x: 398, y: 1400 }, { x: 384, y: 1345 }, { x: 350, y: 1290 }, { x: 318, y: 1258 }],
  ile: [{ x: 60, y: 1440 }, { x: 154, y: 1403 }, { x: 300, y: 1354 }, { x: 421, y: 1311 }, { x: 440, y: 1296 }, { x: 405, y: 1276 }, { x: 345, y: 1250 }],
}
interface Car { c: Container; body: Sprite; kind: string; in: boolean; d: number; v: number }

export class Traffic {
  private road = ROADS[WORLD_ID]
  private len = pathLength(this.road)
  private cars: Car[] = []
  private free: Car[] = []
  private next = 2

  constructor(private depth: Container, private frames: Frames, private shadowTex: Texture) {}

  update(dt: number, s: GameState, open: boolean) {
    this.next -= dt
    if (this.next <= 0) {
      const hour = s.time / 60
      // part des arrivées : presque toutes le matin, presque aucune en fin de journée
      const arrivals = open ? Math.max(0.06, Math.min(0.95, 1.3 - (hour - 9) * 0.14)) : 0
      this.start(Math.random() < arrivals)
      this.next = (open ? 4 : 2.2) + Math.random() * 5
    }
    for (let i = this.cars.length - 1; i >= 0; i--) {
      const car = this.cars[i]
      const left = this.len - car.d
      // on ralentit en approchant de l'aire de stationnement
      car.d += car.v * (car.in ? Math.min(1, 0.3 + left / 70) : Math.min(1, 0.3 + car.d / 70)) * dt
      if (car.d >= this.len) {
        car.c.visible = false
        this.free.push(car)
        this.cars.splice(i, 1)
        continue
      }
      const p = pointDirAt(this.road, car.in ? car.d : this.len - car.d)
      const way = car.in ? 1 : -1
      const dx = p.dx * way, dy = p.dy * way
      // on roule à droite
      car.c.position.set(p.x - dy * LANE, p.y + dx * LANE * 0.7)
      car.c.zIndex = car.c.y
      const f = this.frames[`${car.kind}-${dy < 0 ? 'dos' : 'face'}`]
      if (car.body.texture !== f) { car.body.texture = f; car.body.anchor.copyFrom(f.defaultAnchor!) }
      // de dos, les images vont vers la droite ; de face, vers la gauche
      const flip = dy < 0 ? dx < -0.25 : dx > 0.25
      car.body.scale.set(flip ? -SCALE : SCALE, SCALE)
      car.c.alpha = Math.max(0, Math.min(1, left / 14, car.d / 14)) // au parking comme au bord de la carte
    }
  }

  /** La voiture la plus proche d'un point, pour l'entendre passer. */
  nearest(x: number, y: number): { x: number; y: number } | null {
    let best: Container | null = null, d = Infinity
    for (const { c } of this.cars) { const k = Math.hypot(c.x - x, c.y - y); if (k < d) { d = k; best = c } }
    return best
  }

  private start(arrives: boolean) {
    let car = this.free.pop()
    if (!car) {
      const c = new Container()
      c.eventMode = 'none'
      const shadow = new Sprite(this.shadowTex)
      shadow.anchor.set(0.5)
      shadow.width = 34; shadow.height = 17
      shadow.position.set(2, -1)
      const body = new Sprite()
      c.addChild(shadow, body)
      this.depth.addChild(c)
      car = { c, body, kind: '', in: true, d: 0, v: 0 }
    }
    car.kind = CARS[Math.floor(Math.random() * CARS.length)]
    car.in = arrives
    car.d = 0
    car.v = 42 // toutes la même allure : personne ne rattrape personne
    car.c.visible = true
    this.cars.push(car)
  }
}
