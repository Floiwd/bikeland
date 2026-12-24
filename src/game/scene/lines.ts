// La vraie ligne de chaque aménagement : où passent les roues, où l'on décolle, où l'on retombe.
import { pointAt, pointDirAt, type Pt } from '../data'

/** Taille des aménagements sur la carte (image de l'atlas : 200 pixels de large). */
export const ELEMENT_SCALE = 0.3
export type Kind = 'jump' | 'berm' | 'bump' | 'wood' | 'roll' | 'tunnel'
interface Shape {
  type: Kind
  /** passage des roues, en pixels de l'image : [x, y du sol sous le vélo, hauteur au-dessus du sol] */
  pts: [number, number, number][]
  /** saut : point d'envol (indice dans pts), réception au-delà de la sortie et hauteur gagnée (unités du monde) */
  lip?: number; land?: number; air?: number
  trick?: boolean; splash?: boolean
  /** bascule : point (indice dans pts) où la planche bascule sous le poids */
  tip?: number
}
/** Relevé sur les images, dans le sens de la descente. */
export const SHAPES: Record<string, Shape> = {
  table: { type: 'jump', pts: [[38, 28, 0], [66, 42, 30], [101, 60, 31], [158, 90, 0]], lip: 2, land: 20, air: 15, trick: true },
  gap: { type: 'jump', pts: [[162, 35, 0], [147, 46, 28], [122, 63, 31], [78, 94, 30], [38, 122, 0]], lip: 2, land: 10, air: 19, trick: true },
  stepdown: { type: 'jump', pts: [[42, 85, 78], [62, 98, 90], [119, 137, 92], [155, 160, 0]], lip: 2, land: 16, air: 8 },
  drop: { type: 'jump', pts: [[40, 85, 74], [55, 94, 87], [125, 136, 87], [155, 154, 0]], lip: 2, land: 24, air: 8, trick: true },
  quarter: { type: 'jump', pts: [[45, 70, 50], [55, 76, 59], [78, 88, 58], [152, 128, 0]], lip: 2, land: 16, air: 11, trick: true },
  rampe: { type: 'jump', pts: [[162, 60, 44], [150, 67, 54], [126, 82, 58], [48, 128, 0]], lip: 2, land: 12, air: 12, trick: true },
  hip: { type: 'jump', pts: [[42, 42, 0], [74, 60, 33], [92, 70, 38], [155, 105, 0]], lip: 2, land: 18, air: 17, trick: true },
  arete: { type: 'jump', pts: [[36, 43, 0], [90, 72, 48], [100, 77, 54], [158, 108, 0]], lip: 2, land: 22, air: 15, trick: true },
  tremplin: { type: 'jump', pts: [[38, 28, 0], [66, 47, 6], [110, 76, 14], [160, 110, 0]], lip: 2, land: 16, air: 12 },
  bosses: { type: 'bump', pts: [[30, 32, 0], [50, 43, 20], [71, 54, 5], [92, 65, 21], [110, 75, 5], [128, 84, 20], [160, 100, 0]] },
  passerelle: { type: 'wood', pts: [[28, 32, 0], [69, 48, 37], [138, 74, 30], [172, 87, 0]] },
  northshore: { type: 'wood', pts: [[168, 80, 68], [104, 117, 70], [38, 157, 70], [22, 166, 0]] },
  spirale: { type: 'wood', pts: [[118, 115, 70], [94, 122, 70], [62, 108, 68], [80, 80, 66], [115, 70, 62], [148, 88, 58], [156, 112, 50], [172, 124, 0]] },
  rondin: { type: 'wood', pts: [[50, 42, 12], [62, 49, 28], [150, 103, 28], [166, 112, 0]] },
  pont: { type: 'wood', pts: [[30, 30, 0], [48, 41, 0], [76, 61, 0], [110, 80, 0], [140, 92, 0], [165, 103, 0]] },
  wallride: { type: 'berm', pts: [[34, 90, 0], [64, 92, 26], [96, 103, 46], [124, 122, 50], [142, 142, 30], [144, 160, 0]] },
  virage: { type: 'berm', pts: [[36, 48, 0], [80, 40, 8], [122, 54, 12], [144, 76, 9], [136, 98, 3], [116, 110, 0]] },
  bol: { type: 'berm', pts: [[44, 44, 0], [62, 72, 0], [98, 92, 0], [138, 82, 0], [160, 98, 0]] },
  toboggan: { type: 'berm', pts: [[42, 26, 0], [64, 48, 0], [96, 76, 0], [130, 94, 0], [162, 110, 0]] },
  dalle: { type: 'roll', pts: [[38, 38, 0], [66, 54, 28], [95, 71, 26], [125, 92, 14], [155, 112, 0]] },
  baleine: { type: 'roll', pts: [[172, 48, 0], [138, 52, 25], [105, 70, 28], [75, 86, 18], [38, 104, 0]] },
  bascule: { type: 'roll', pts: [[178, 18, 5], [103, 66, 27], [85, 77.5, 32], [55, 96.7, 13], [28, 114, 5]], tip: 2 },
  escalier: { type: 'bump', pts: [[142, 56, 28], [124, 74, 44], [106, 84, 32], [100, 88, 32], [84, 98, 18], [78, 102, 17], [60, 114, 4], [42, 124, 0]] },
  gue: { type: 'bump', pts: [[42, 44, 0], [80, 64, 8], [95, 72, 3], [110, 80, 8], [124, 87, 3], [138, 94, 8], [166, 106, 0]], splash: true },
  racines: { type: 'bump', pts: [[44, 48, 0], [66, 58, 5], [84, 66, 1], [102, 74, 5], [120, 82, 1], [138, 90, 5], [160, 100, 0]] },
  rockgarden: { type: 'bump', pts: [[52, 44, 0], [78, 58, 9], [94, 68, 3], [108, 78, 12], [122, 90, 4], [136, 104, 10], [156, 122, 0]] },
  tunnel: { type: 'tunnel', pts: [[48, 48, 0], [90, 72, 0], [130, 96, 0], [166, 118, 0]] },
  cascade: { type: 'tunnel', pts: [[38, 44, 0], [84, 72, 0], [126, 104, 0], [166, 134, 0]], splash: true },
}
/** Sens naturel de l'image : 1 si on y descend vers la droite. */
export const naturalDir = (el: string): 1 | -1 => { const q = SHAPES[el]?.pts; return q && q[q.length - 1][0] < q[0][0] ? -1 : 1 }
/** Point de l'image à poser sur le tracé : le milieu de la ligne de passage. */
export function anchorOf(el: string): [number, number] | null {
  const q = SHAPES[el]?.pts
  return q ? [(q[0][0] + q[q.length - 1][0]) / 2, (q[0][1] + q[q.length - 1][1]) / 2] : null
}
const IN = 32, OUT = 32 // distance pour rejoindre puis quitter la ligne de l'aménagement
const CLIMB = 22 // élan pour monter sur une plateforme

interface Node extends Pt { z: number; d: number }
export interface Line extends Omit<Shape, 'pts' | 'lip' | 'land' | 'air' | 'tip'> {
  i: number; from: number; to: number; nodes: Node[]
  /** distances d'envol et de réception, pour les sauts */
  up: number; down: number; air: number
  start: Pt; end: Pt
  /** profondeur à dépasser pour être dessiné devant l'aménagement */
  z: number
  /** bascule : distance où la planche part, et côté chargé à cette image (-1 montée, 1 descente, 0 personne) */
  tip?: number; load: -1 | 0 | 1
}
/** Où est le vélo : décalage par rapport au tracé, hauteur, avancement du vol (0..1, -1 au sol) et part de la trajectoire imposée par l'aménagement (0..1). */
export interface Ride { ox: number; oy: number; h: number; fly: number; inside: boolean; on: number }

/** Pose la ligne d'un aménagement sur un tracé. at : distance de l'emplacement . */
export function lineOf(el: string, i: number, path: Pt[], at: number): Line | null {
  const s = SHAPES[el]
  if (!s) return null
  const c = pointDirAt(path, at), [ax, ay] = anchorOf(el)!, flip = c.dx * naturalDir(el) < 0 ? -1 : 1
  let d = 0
  const nodes = s.pts.map(([px, py, pz], k): Node => {
    const x = c.x + (px - ax) * ELEMENT_SCALE * flip, y = c.y + (py - ay) * ELEMENT_SCALE
    if (k) { const [qx, qy] = s.pts[k - 1]; d += Math.hypot(px - qx, py - qy) * ELEMENT_SCALE }
    return { x, y, z: pz * ELEMENT_SCALE, d }
  })
  const from = at - d / 2, to = at + d / 2
  for (const n of nodes) n.d += from
  const a = pointAt(path, from), b = pointAt(path, to), z = nodes[nodes.length - 1]
  return {
    type: s.type, trick: s.trick, splash: s.splash, i, from, to, nodes, z: c.y - 25,
    tip: s.tip === undefined ? undefined : nodes[s.tip].d, load: 0,
    up: s.lip === undefined ? Infinity : nodes[s.lip].d, down: s.lip === undefined ? -Infinity : to + s.land!, air: s.air ?? 0,
    start: { x: nodes[0].x - a.x, y: nodes[0].y - a.y }, end: { x: z.x - b.x, y: z.y - b.y },
  }
}
const ease = (t: number) => t * t * (3 - 2 * t)
export const near = (l: Line, d: number) => d > l.from - IN && d < Math.max(l.down + 8, l.to + OUT)

/** power : amplitude du saut (débutant ou confirmé). */
export function rideAt(l: Line, path: Pt[], d: number, power: number): Ride {
  let ox: number, oy: number, h: number, on = 1
  if (d <= l.from) {
    const k = ease(Math.max(0, 1 - (l.from - d) / IN))
    on = k
    ox = l.start.x * k; oy = l.start.y * k
    h = l.nodes[0].z * ease(Math.max(0, 1 - (l.from - d) / CLIMB))
  } else if (d >= l.to) {
    const k = ease(Math.max(0, 1 - (d - l.to) / OUT))
    on = k
    ox = l.end.x * k; oy = l.end.y * k
    h = 0
  } else {
    let i = 1
    while (l.nodes[i].d < d) i++
    const a = l.nodes[i - 1], b = l.nodes[i], t = (d - a.d) / (b.d - a.d), q = pointAt(path, d)
    ox = a.x + (b.x - a.x) * t - q.x
    oy = a.y + (b.y - a.y) * t - q.y
    h = a.z + (b.z - a.z) * (l.type === 'wood' ? t : ease(t))
  }
  let fly = -1
  if (d >= l.up && d <= l.down) {
    fly = (d - l.up) / (l.down - l.up)
    const z = l.nodes.find((n) => n.d === l.up)!.z
    // chute libre depuis la hauteur de l'envol, plus l'impulsion
    h = Math.max(h, z * (1 - fly * fly) + 4 * fly * (1 - fly) * l.air * power)
  }
  return { ox, oy, h, fly, inside: d >= l.from && d <= l.to, on }
}

// ---------- Trajectoire dans les virages ----------
const PAS = 5, LARGE = 5 // pas du relevé, écart maximal vers l'intérieur
/** Relevé d'un tracé : virage signé (positif à droite dans le sens de la descente) et placement conseillé. */
export interface Bends { turn: Float32Array; side: Float32Array }
export function bendsOf(path: Pt[], len: number): Bends {
  const n = Math.ceil(len / PAS) + 1, turn = new Float32Array(n), side = new Float32Array(n)
  for (let i = 0; i < n; i++) {
    const a = tangent(path, i * PAS - 9), b = tangent(path, i * PAS + 9)
    turn[i] = Math.atan2(a.x * b.y - a.y * b.x, a.x * b.x + a.y * b.y)
  }
  // on entre large, on coupe à la corde, on ressort large
  for (let i = 0; i < n; i++) {
    const at = (k: number) => turn[Math.max(0, Math.min(n - 1, i + k))]
    const here = (at(-1) + at(0) + at(1)) / 3, around = (at(-6) + at(-5) + at(5) + at(6)) / 4
    side[i] = Math.max(-LARGE, Math.min(LARGE, (here - around * 0.6) * 9))
  }
  return { turn, side }
}
export function sample(a: Float32Array, d: number) {
  const x = Math.max(0, Math.min(a.length - 1.001, d / PAS)), i = Math.floor(x)
  return a[i] + (a[i + 1] - a[i]) * (x - i)
}
/** Direction du tracé, adoucie de part et d'autre du point. */
export function tangent(path: Pt[], d: number): Pt {
  const a = pointAt(path, d - 6), b = pointAt(path, d + 6), l = Math.hypot(b.x - a.x, b.y - a.y) || 1
  return { x: (b.x - a.x) / l, y: (b.y - a.y) / l }
}
