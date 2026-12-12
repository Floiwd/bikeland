// Données fixes du jeu : géométrie de la montagne, pistes, bâtiments, catalogue.
// Monde en coordonnées logiques 750 × 1334 (portrait iPhone), fond peint en ×2.

export type Pt = { x: number; y: number }
export const WORLD_W = 750
export const WORLD_H = 1334

const P = (x: number, y: number): Pt => ({ x, y })

import art from './art.json'

// Coordonnées du fond peint (1500×2668) ramenées au monde (÷2)
const H = (pts: number[][]): Pt[] => pts.map(([x, y]) => ({ x: x / 2, y: y / 2 }))
const BG = art.background

// ---------- Lieux du village ----------
export const SPOTS = {
  parking: P(262, 1200), // pied du sprite parking
  plaza: P(395, 1062),
  caisse: P(150, 984),
  caisseFront: P(196, 1004),
  location: P(410, 1118),
  cafe: P(585, 1174),
  cafeFront: P(530, 1150),
  navetteBase: P(604, 1004),
  navetteBoard: P(568, 1030),
  navetteTop: P(BG.summit[0] / 2, BG.summit[1] / 2 + 6),
  pisteArrival: P(BG.trailsMeet[0] / 2, BG.trailsMeet[1] / 2),
}

// Route de la navette (de la gare du bas jusqu'au sommet)
export const ROAD: Pt[] = [P(646, 990), ...H(BG.shuttleRoad.dense)]

// ---------- Pistes ----------
export type Level = 'verte' | 'bleue'
export interface PisteDef {
  id: string
  name: string
  level: Level
  path: Pt[]
  slots: number[] // positions des pastilles, en fraction de la longueur
  baseFun: number
  speed: number // px/s de descente
  unlockCost: number // 0 = ouverte au départ
}

export const PISTES: PisteDef[] = [
  {
    id: 'myrtilles',
    name: 'Les Myrtilles',
    level: 'verte',
    path: [...H(BG.trails.myrtilles.dense), SPOTS.pisteArrival],
    slots: [0.2, 0.45, 0.7, 0.88],
    baseFun: 5,
    speed: 62,
    unlockCost: 0,
  },
  {
    id: 'lac',
    name: 'Le Sentier du Lac',
    level: 'bleue',
    path: [...H(BG.trails.lac.dense), SPOTS.pisteArrival],
    slots: [0.22, 0.45, 0.68, 0.86],
    baseFun: 7,
    speed: 78,
    unlockCost: 0,
  },
  {
    id: 'foret',
    name: 'La Forestière',
    level: 'bleue',
    path: [...H(BG.trails.forestiere.dense), SPOTS.pisteArrival],
    slots: [0.2, 0.42, 0.62, 0.82],
    baseFun: 9,
    speed: 80,
    unlockCost: 3000,
  },
]

// ---------- Éléments d'aménagement (roue en deux taps) ----------
export interface ElementDef {
  id: string
  name: string
  cost: number
  fun: number
  levels: Level[]
}
export const ELEMENTS: ElementDef[] = [
  { id: 'virage', name: 'Virage relevé', cost: 250, fun: 2, levels: ['verte', 'bleue'] },
  { id: 'bosses', name: 'Bosses', cost: 400, fun: 3, levels: ['verte', 'bleue'] },
  { id: 'passerelle', name: 'Passerelle', cost: 700, fun: 4, levels: ['bleue'] },
  { id: 'table', name: 'Table de saut', cost: 900, fun: 5, levels: ['bleue'] },
]
export const elementById = (id: string) => ELEMENTS.find((e) => e.id === id)!

// ---------- Bâtiments et améliorations (3 axes max) ----------
export type BuildingId = 'caisse' | 'navette' | 'cafe'
export interface UpgradeDef {
  id: string
  name: string
  values: number[] // valeur par niveau (niveau 0 = départ)
  costs: number[] // coût pour passer au niveau suivant
  unit: string
}
export interface BuildingDef {
  id: BuildingId
  name: string
  desc: string
  upgrades: UpgradeDef[]
  managerCost?: number
  managerName?: string
}
export const BUILDINGS: Record<BuildingId, BuildingDef> = {
  caisse: {
    id: 'caisse',
    name: 'Caisse',
    desc: 'Vend les forfaits journée. La recette s’accumule dans le coffre.',
    upgrades: [
      { id: 'guichets', name: 'Guichets', values: [1, 2, 3, 4], costs: [400, 1200, 3000], unit: '' },
      { id: 'coffre', name: 'Coffre', values: [1200, 3000, 7000, 16000], costs: [500, 1500, 4000], unit: ' €' },
      { id: 'accueil', name: 'Accueil', values: [0, 4, 8, 12], costs: [600, 1800, 4500], unit: ' pts' },
    ],
    managerCost: 2000,
    managerName: 'Gérant de caisse',
  },
  navette: {
    id: 'navette',
    name: 'Navette',
    desc: 'Monte les riders au sommet. Le trajet est compris dans le forfait.',
    upgrades: [
      { id: 'places', name: 'Places', values: [10, 15, 20, 30], costs: [600, 1800, 5000], unit: ' places' },
      { id: 'vitesse', name: 'Vitesse', values: [1, 1.25, 1.5, 1.8], costs: [500, 1500, 4000], unit: '×' },
    ],
  },
  cafe: {
    id: 'cafe',
    name: 'Café',
    desc: 'Les riders y font une pause. Recette récoltée à la main ou par un gérant.',
    upgrades: [
      { id: 'places', name: 'Places assises', values: [4, 8, 12, 20], costs: [400, 1200, 3500], unit: ' places' },
      { id: 'qualite', name: 'Qualité', values: [5, 7, 9, 12], costs: [500, 1500, 4000], unit: ' € par client' },
      { id: 'caisse', name: 'Tiroir-caisse', values: [500, 1200, 3000, 8000], costs: [300, 1000, 3000], unit: ' €' },
    ],
    managerCost: 1500,
    managerName: 'Gérant du café',
  },
}

// ---------- Temps ----------
export const DAY_REAL_SECONDS = 240 // une journée = 4 min réelles
export const OPEN_MIN = 9 * 60
export const CLOSE_MIN = 18 * 60
export const LAST_ARRIVAL_MIN = 16 * 60
export const GAME_MIN_PER_SEC = (CLOSE_MIN - OPEN_MIN) / DAY_REAL_SECONDS
export const OFFLINE_MAX_SECONDS = 8 * 3600
export const OFFLINE_EFFICIENCY = 0.05 // part d'une journée gagnée par tranche de 4 min hors ligne

// ---------- Outils géométriques ----------
export function pathLength(path: Pt[]): number {
  let l = 0
  for (let i = 1; i < path.length; i++) l += Math.hypot(path[i].x - path[i - 1].x, path[i].y - path[i - 1].y)
  return l
}
export function pointAt(path: Pt[], dist: number): Pt {
  if (dist <= 0) return path[0]
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1], b = path[i]
    const seg = Math.hypot(b.x - a.x, b.y - a.y)
    if (dist <= seg) {
      const k = seg === 0 ? 0 : dist / seg
      return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k }
    }
    dist -= seg
  }
  return path[path.length - 1]
}
export const ROAD_LEN = pathLength(ROAD)
