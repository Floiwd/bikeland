// Attente à la caisse : une vraie file devant le guichet, et les autres patientent en petits groupes sur la place.
import { LOTS, PISTES, SPOTS, pathLength, pointAt, type Pt } from './data'

/** Pied de l'arbre des fêtes, sur la place : personne ne s'y installe. */
export const TREE = { x: SPOTS.caisse.x + 118, y: SPOTS.caisse.y - 22 }
const LANE = 8, LANES = 2
export const LINE = LANE * LANES // places dans la file
const STEP = { x: 14, y: 7 }, NEXT = { x: 22, y: -11 }

/** Une place : dir 1 regarde à gauche, -1 à droite. */
export interface WaitSpot extends Pt { dir: 1 | -1 }

const hash = (n: number) => { const x = Math.sin(n * 53.7) * 43758.5453; return x - Math.floor(x) }
const wobble = (n: number, by: number) => Math.round((hash(n) - 0.5) * by * 10) / 10

/** La file serpente sur deux couloirs, sans alignement parfait. */
export const LINE_SPOTS: WaitSpot[] = Array.from({ length: LINE }, (_, i) => {
  const row = Math.floor(i / LANE)
  const col = row % 2 ? LANE - 1 - (i % LANE) : i % LANE
  return { x: SPOTS.caisseFront.x + STEP.x * col + NEXT.x * row + wobble(i, 3), y: SPOTS.caisseFront.y + STEP.y * col + NEXT.y * row + wobble(i + 40, 2), dir: row % 2 ? -1 : 1 }
})

const MEMBERS = [[-10, 1], [10, -1], [1, 9], [-2, -8]]
const TRAIL = PISTES.flatMap((p) => { const n = Math.floor(pathLength(p.path) / 12); return Array.from({ length: n + 1 }, (_, i) => pointAt(p.path, i * 12)) })
/** Vrai si l'endroit n'est ni sur un terrain, ni sur une piste, ni dans la file. */
export function free(x: number, y: number): boolean {
  if (LOTS.some((l) => Math.abs(l.x - x) / 78 + Math.abs(l.y - y) / 46 < 1)) return false
  if (Math.abs(TREE.x - x) < 44 && y > TREE.y - 95 && y < TREE.y + 20) return false
  if (LINE_SPOTS.some((q) => Math.hypot(q.x - x, (q.y - y) * 1.5) < 30)) return false
  return !TRAIL.some((q) => Math.hypot(q.x - x, q.y - y) < 24)
}
/** Places des petits groupes, de la plus proche de la caisse à la plus lointaine. */
export const GROUP_SPOTS: WaitSpot[] = (() => {
  const { x, y } = SPOTS.caisseFront
  const all: Pt[] = []
  for (let i = 0; i < 1400; i++) all.push({ x: x - 45 + hash(i) * 330, y: y - 100 + hash(i + 1000) * 215 })
  all.sort((a, b) => Math.hypot(a.x - x - 60, (a.y - y) * 1.5) - Math.hypot(b.x - x - 60, (b.y - y) * 1.5))
  const centers: Pt[] = []
  for (const c of all) if (centers.length < 20 && free(c.x, c.y) && !centers.some((o) => Math.hypot(o.x - c.x, (o.y - c.y) * 1.4) < 43)) centers.push(c)
  return centers.flatMap((c, g) => MEMBERS.slice(0, 2 + Math.floor(hash(g + 7) * 3)).map(([dx, dy], m) => ({
    x: Math.round((c.x + dx + wobble(g * 4 + m, 4)) * 10) / 10, y: Math.round((c.y + dy + wobble(g * 4 + m + 90, 3)) * 10) / 10, dir: dx > 0 ? 1 : -1,
  })))
})()
const key = (x: number, y: number) => x * 100000 + y
const WHERE = new Map(GROUP_SPOTS.map((q, i) => [key(q.x, q.y), i]))

/** Place où se tient quelqu'un qui attend, d'après sa cible ; rien s'il est encore dans la file. */
export const groupSpot = (x: number, y: number): WaitSpot | undefined => GROUP_SPOTS[WHERE.get(key(x, y)) ?? -1]

/** Donne à chacun sa place : les premiers font la queue, les autres gardent leur coin jusqu'à leur tour. */
export function seatQueue(waiting: { tx: number; ty: number }[]) {
  const used = new Set<number>()
  const later = waiting.slice(LINE)
  for (const r of later) { const i = WHERE.get(key(r.tx, r.ty)); if (i !== undefined) used.add(i) }
  waiting.slice(0, LINE).forEach((r, i) => { r.tx = LINE_SPOTS[i].x; r.ty = LINE_SPOTS[i].y })
  let next = 0
  for (const r of later) {
    if (WHERE.has(key(r.tx, r.ty))) continue
    while (used.has(next)) next++
    // place comble : on se glisse dans un groupe déjà formé
    const q = GROUP_SPOTS[next] ?? GROUP_SPOTS[Math.floor(hash(next) * GROUP_SPOTS.length)]
    used.add(next)
    r.tx = q.x; r.ty = q.y
  }
}
