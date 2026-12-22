// Les saisons sur la carte : fleurs et dernières neiges au printemps, feuillage roux en automne, feuilles au vent.
import { Container, Sprite } from 'pixi.js'
import { WORLD_ID } from '../data'
import places from '../saisons.json'
import { seasonTime } from '../sim'
import type { GameState } from '../state'
import type { Frames } from './atlas'
import type { Particles } from './particles'
import type { ViewRect } from './sky'

/** Hasard stable : chaque plante garde sa taille et sa date. */
const hash = (n: number) => { const v = Math.sin(n * 91.7 + 13.1) * 43758.5; return v - Math.floor(v) }

const PLANTS = {
  alpes: { spring: ['fleurs1', 'fleurs2'], autumn: ['myrtille', 'feuilles'] },
  canyon: { spring: ['cactus'], autumn: ['genet'] },
  ile: { spring: ['hibiscus'], autumn: ['croton'] },
}[WORLD_ID]
/** Teinte de la montagne : [mois, rouge, vert, bleu]. L'île reste verte toute l'année. */
const TINTS: [number, number, number, number][] = WORLD_ID === 'ile' ? [[0, 255, 255, 255]]
  : [[0, 246, 252, 255], [1.5, 255, 255, 255], [4.4, 255, 255, 255], [5.6, 255, 240, 214], [7, 255, 228, 192]]

interface Plant { sp: Sprite; at: number; size: number; kind: 'bas' | 'neige' | 'arbre'; tree?: string }

export class Seasons {
  /** plantes basses et neige : au sol, sous les bâtiments et les riders */
  readonly ground = new Container()
  tint = 0xffffff
  private plants: Plant[] = []
  private day = -1
  private leaf = 0

  constructor(depth: Container, private frames: Frames, private fx: Particles) {
    this.ground.eventMode = 'none'
    const p = places[WORLD_ID]
    const add = (kind: Plant['kind'], list: number[][], size: number, to: Container, seed: number) => list.forEach(([x, y], i) => {
      const at = hash(seed + i)
      const sp = new Sprite()
      sp.eventMode = 'none'
      sp.position.set(x, y)
      sp.zIndex = y
      to.addChild(sp)
      this.plants.push({ sp, at, size: size * (0.8 + hash(seed + i + 500) * 0.45), kind, tree: kind === 'arbre' ? (i % 3 === 1 ? 'erable' : 'meleze') : undefined })
    })
    add('neige', p.neige, 0.5, this.ground, 1000)
    add('bas', p.bas, 0.3, this.ground, 2000)
    add('arbre', p.arbres, 0.4, depth, 3000)
  }

  /** Vrai quand un nouveau jour a changé le décor (et la teinte de la montagne). */
  update(dt: number, now: number, s: GameState, view: ViewRect): boolean {
    const t = seasonTime(s)
    // feuilles et pétales portés par le vent
    const autumn = t > 4.8
    if (autumn && WORLD_ID !== 'ile') {
      this.leaf += dt * (1.2 + Math.max(0, Math.sin(now * 0.4)) * 3) // rafales
      while (this.leaf > 1) {
        this.leaf -= 1
        this.fx.emit(Math.random() < 0.5 ? 'feuille1' : 'feuille2', view.x + Math.random() * view.w * 1.2, view.y + Math.random() * view.h * 0.6, { vx: -10 - Math.random() * 14, vy: 14 + Math.random() * 10 })
      }
    }
    if (s.day === this.day) return false
    this.day = s.day
    for (const p of this.plants) this.dress(p, t)
    this.tint = tintAt(t)
    return true
  }

  private dress(p: Plant, t: number) {
    let key: string, k = 1
    if (p.tree) key = t > 4.5 + p.at ? p.tree : p.tree + '-ete'
    else if (p.kind === 'neige') {
      key = p.at < 0.5 ? 'neige1' : 'neige2'
      k = 1 - t / (0.6 + p.at * 0.8) // la neige fond jour après jour
    } else if (t > 4) {
      key = PLANTS.autumn[Math.floor(p.at * 7) % PLANTS.autumn.length]
      k = (t - 4.3 - p.at * 0.9) * 2
    } else {
      key = PLANTS.spring[Math.floor(p.at * 7) % PLANTS.spring.length]
      k = Math.min((t + 0.5 - p.at * 0.8) * 2, (2.6 + p.at * 1.3 - t) * 2) // éclosion, puis fin de floraison
    }
    p.sp.visible = k > 0.1
    if (!p.sp.visible) return
    p.sp.texture = this.frames[key]
    p.sp.anchor.copyFrom(this.frames[key].defaultAnchor!)
    p.sp.scale.set(p.size * Math.min(1, 0.45 + k * 0.55))
    if (p.at > 0.5) p.sp.scale.x *= -1
  }
}

function tintAt(t: number) {
  let i = TINTS.findIndex((q) => q[0] > t)
  if (i < 0) i = TINTS.length
  const a = TINTS[Math.max(0, i - 1)], b = TINTS[Math.min(TINTS.length - 1, i)]
  const k = b[0] > a[0] ? (t - a[0]) / (b[0] - a[0]) : 0
  return [1, 2, 3].reduce((c, n) => (c << 8) | Math.round(a[n] + (b[n] - a[n]) * k), 0)
}
