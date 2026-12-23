// « Roue libre » : une minute de descente sans pédaler, autant de fois que l'on veut. On pèse de tout son poids dans les descentes,
// on s'allège dans les montées, et le vélo s'envole. Ici, seulement la physique : rien n'y touche à la sauvegarde (freewheelRun.ts).

import type { Style, Weather, WorldId } from '../data'

export const RUN_TIME = 60 // secondes avant la nuit
export const METER = 25 // pixels par mètre
const G = 1150, HEAVY = 2.5 // pesanteur, et ce qu'elle devient quand on appuie
const DRAG = 0.25, DRAG_FIRE = 0.1 // ce que le vent reprend, par seconde
const SLOW = 150, FAST = 1500 // le vélo ne s'arrête jamais, et ne dépasse jamais cela
const CLEAN = 0.3 // écart d'angle, en radians, pour une réception parfaite
const HARD = 0.85 // au-delà, la réception casse l'élan
const FLOAT = 0.3 // secondes en l'air pour qu'une réception compte
const BOOST = 45 // l'élan gagné par une réception parfaite
export const FIRE = 3 // réceptions parfaites de suite pour rouler « en feu »
export const STEP = 1 / 120
export const SUN_TIME = 2 // secondes de jour gagnées par rayon attrapé
export const SUN_REACH = 85 // à quelle distance on l'attrape

const dice = (n: number) => { const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x) }
export interface Hills { xs: number[]; ys: number[]; suns: { x: number; y: number }[]; marks: { x: number; at: number; push: number }[]; gust?: number; dozers: { x: number; kind: number }[] } // dozers : les animaux assoupis sur la pente ;  gust : l'élan que donne un soleil, dans une course où le temps ne manque pas ; marks : les éléments d'une piste, sur leur crête ; suns : les rayons de soleil, suspendus au-dessus de la pente
/** Le caractère de chaque montagne : la largeur d'une demi-bosse, ce qui la fait varier, et sa hauteur. */
const RELIEF: Record<WorldId, { half: number; vary: number; tall: number }> = {
  alpes: { half: 190, vary: 150, tall: 55 }, // des alpages réguliers
  canyon: { half: 180, vary: 260, tall: 62 }, // des mesas : du très court, puis du très long
  ile: { half: 200, vary: 100, tall: 54 }, // des vagues de lave, serrées
}
/** Une piste du parc : le caractère de ses éléments, l'élan que donne chacun, et ce que son niveau ajoute aux bosses. */
export interface Line { styles: Style[]; pushes: number[]; lift: number }
const SHAPE: Record<Style, { wide: number; tall: number }> = { flow: { wide: 1.25, tall: 1.05 }, saut: { wide: 1.12, tall: 1.4 }, technique: { wide: 0.72, tall: 0.62 } }
const EVERY = 6 // demi-bosses d'un élément au suivant
/** Le relief du jour : une crête, un creux, une crête… y grandit vers le bas, et la montagne descend toujours un peu. */
export function hills(day: number, world: WorldId = 'alpes', line?: Line): Hills {
  const land = RELIEF[world]
  const xs = [-600, 0], ys = [-60, 0]
  const marks: Hills['marks'] = []
  let base = 0
  for (let i = 0; xs[xs.length - 1] < 120000; i++) {
    const grow = Math.min(1, i / 14), on = line && i >= 3 && i % EVERY >= 2 && i % EVERY <= 3 ? Math.floor(i / EVERY) % line.styles.length : -1
    const shape = on >= 0 ? SHAPE[line!.styles[on]] : null, half = (land.half + 90 * grow + land.vary * dice(day * 7 + i * 3)) * (shape?.wide ?? 1) // de plus en plus ample
    base += half * 0.03
    const down = i % 2 === 0, tall = (land.tall + 45 * grow) * (0.7 + 0.7 * dice(day * 11 + i * 5)) * (shape?.tall ?? 1) * (line?.lift ?? 1)
    xs.push(xs[xs.length - 1] + half)
    ys.push(base + (down ? tall : -tall))
    if (on >= 0 && !down) marks.push({ x: xs[xs.length - 1], at: on, push: line!.pushes[on] })
  }
  const suns: Hills['suns'] = []
  for (let i = 7; i < xs.length; i += 5 + 2 * Math.floor(1.99 * dice(day * 3 + i))) suns.push({ x: xs[i] - 20, y: ys[i] - 175 - 45 * dice(day * 17 + i) }) // crêtes et creux à tour de rôle : les uns se cueillent en passant, les autres demandent un grand saut
  return { xs, ys, suns, marks, dozers: [] }
}
export const HOP = 42 // hauteur à laquelle on passe au-dessus d'un animal
const HOP_PUSH = 40, BUMP = 70 // l'élan gagné en sautant, perdu en freinant pour le laisser passer
/** Des animaux dorment juste derrière certaines crêtes : qui s'envole leur passe par-dessus. */
export function withDozers(h: Hills, day: number, kinds: number): Hills {
  const dozers: Hills['dozers'] = []
  for (let i = 7; i < h.xs.length - 1; i += 6 + 2 * Math.floor(1.99 * dice(day * 5 + i))) dozers.push({ x: h.xs[i] + (h.xs[i + 1] - h.xs[i]) * 0.42, kind: (day + dozers.length) % kinds })
  return { ...h, dozers }
}
const at = (h: Hills, x: number) => { let a = 0, b = h.xs.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (h.xs[m] <= x) a = m; else b = m } return a }
export function heightAt(h: Hills, x: number): number {
  const i = at(h, x), t = Math.max(0, Math.min(1, (x - h.xs[i]) / (h.xs[i + 1] - h.xs[i])))
  return h.ys[i] + ((h.ys[i + 1] - h.ys[i]) * (1 - Math.cos(Math.PI * t))) / 2
}
export function slopeAt(h: Hills, x: number): number {
  const i = at(h, x), w = h.xs[i + 1] - h.xs[i], t = (x - h.xs[i]) / w
  return t < 0 || t > 1 ? 0 : ((h.ys[i + 1] - h.ys[i]) * Math.PI * Math.sin(Math.PI * t)) / (2 * w)
}

/** Ce qui change d'un élève à l'autre : le poids quand il appuie, la légèreté en l'air, la marge d'une réception parfaite, le temps en plus, et s'il garde sa série en se posant à peu près ; puis ce que le temps du jour y ajoute : le vent, les soleils, la terre. */
export interface Knack { heavy: number; float: number; clean: number; day: number; reach: number; steady: boolean; drag: number; sun: number; soft: number }
export const PLAIN: Knack = { heavy: HEAVY, float: 1, clean: CLEAN, day: 0, reach: SUN_REACH, steady: false, drag: 1, sun: SUN_TIME, soft: 1 }
export const KNACKS = {
  suzon: { ...PLAIN, float: 0.72, heavy: 2.65 },
  bastien: { ...PLAIN, heavy: 2.85, clean: 0.2 },
  fanny: { ...PLAIN, clean: 0.55 },
  aldebert: { ...PLAIN, steady: true, clean: 0.34 },
  honorine: { ...PLAIN, day: 3, reach: 120, heavy: 2.2 },
} satisfies Record<string, Knack>

/** Le temps qu'il fait au parc, sur la pente du jour. */
export const inWeather = (k: Knack, w: Weather): Knack => ({ ...k, ...{
  soleil: { sun: SUN_TIME + 0.5 },
  nuageux: { drag: 0.92 },
  pluie: { soft: 1.6, drag: 1.04, clean: k.clean + 0.12 },
  orage: { float: k.float * 0.85 },
}[w] })

export type Landing = 'parfait' | 'bien' | 'dur'
/** `vx`, `vy` : la vitesse ; `air` : secondes depuis l'envol ; `row` : réceptions parfaites de suite. */
export interface Bike { x: number; y: number; vx: number; vy: number; flying: boolean; air: number; row: number; time: number; clean: number; longest: number; best: number; sun: number; seen: number; mark: number; knack: Knack; met: number; over: number[] } // met : animaux croisés ; over : ceux que l'on a sautés ; sun : rayons attrapés ; seen : le prochain à croiser ; mark : éléments de piste passés ; best : la plus longue série de réceptions parfaites
export const start = (h: Hills, knack: Knack = PLAIN): Bike => ({ x: 0, y: heightAt(h, 0), vx: 260, vy: 0, flying: false, air: 0, row: 0, time: 0, clean: 0, longest: 0, best: 0, sun: 0, seen: 0, mark: 0, knack, met: 0, over: [] })
/** Secondes avant la nuit. */
export const daylight = (b: Bike) => Math.max(0, RUN_TIME + b.knack.day + b.sun * b.knack.sun - b.time)
const shove = (b: Bike, push: number) => { const v = Math.max(1, Math.hypot(b.vx, b.vy)), k = Math.max(SLOW, Math.min(FAST, v + push)) / v; b.vx *= k; b.vy *= k }
/** Un pas de temps. Rend la réception, s'il y en a eu une vraie. */
export function step(h: Hills, b: Bike, heavy: boolean): Landing | null {
  const how = roll(h, b, heavy), s = h.suns[b.seen]
  if (Math.hypot(b.x - s.x, b.y - 50 - s.y) < b.knack.reach) { b.sun++; b.seen++; if (h.gust) shove(b, h.gust) } else if (b.x > s.x + b.knack.reach) b.seen++
  const d = h.dozers[b.met]
  if (d && b.x > d.x) { b.met++; if (heightAt(h, b.x) - b.y > HOP) { b.over = [...b.over, d.kind]; shove(b, HOP_PUSH) } else shove(b, -BUMP) }
  const m = h.marks[b.mark]
  if (m && b.x > m.x) { shove(b, m.push); b.mark++ } // un élément bien bâti relance
  return how
}
function roll(h: Hills, b: Bike, heavy: boolean): Landing | null {
  const g = G * (heavy ? b.knack.heavy : b.flying ? b.knack.float : 1)
  b.time += STEP
  if (!b.flying) {
    const a = Math.atan(slopeAt(h, b.x))
    let v = b.vx * Math.cos(a) + b.vy * Math.sin(a)
    v += (g * Math.sin(a) - v * (b.row >= FIRE ? DRAG_FIRE : DRAG) * b.knack.drag) * STEP
    v = Math.max(SLOW, Math.min(FAST, v))
    b.vx = v * Math.cos(a); b.vy = v * Math.sin(a)
    const x = b.x + b.vx * STEP, free = b.y + b.vy * STEP + (g * STEP * STEP) / 2, floor = heightAt(h, x)
    b.x = x
    if (free < floor - 0.01) { b.flying = true; b.air = 0; b.y = free; b.vy += g * STEP } else b.y = floor
    return null
  }
  b.air += STEP
  b.vy += g * STEP
  b.x += b.vx * STEP; b.y += b.vy * STEP
  const floor = heightAt(h, b.x)
  if (b.y < floor) return null
  const a = Math.atan(slopeAt(h, b.x)), off = Math.abs(Math.atan2(b.vy, b.vx) - a), real = b.air >= FLOAT
  let v = b.vx * Math.cos(a) + b.vy * Math.sin(a), how: Landing | null = null
  if (real) {
    b.longest = Math.max(b.longest, b.air)
    how = off <= b.knack.clean ? 'parfait' : off <= HARD * b.knack.soft ? 'bien' : 'dur'
    if (how === 'parfait') { b.row++; b.clean++; b.best = Math.max(b.best, b.row); v += BOOST } else if (how === 'dur' || !b.knack.steady) b.row = 0
  }
  v = Math.max(SLOW, Math.min(FAST, v))
  b.y = floor; b.vx = v * Math.cos(a); b.vy = v * Math.sin(a); b.flying = false; b.air = 0
  return how
}
export const meters = (b: Bike) => Math.max(0, Math.floor(b.x / METER))
