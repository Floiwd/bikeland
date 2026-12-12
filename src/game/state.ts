import { BUILDINGS, OPEN_MIN, PISTES, type BuildingId, type Pt } from './data'

export type Phase =
  | 'toCaisse' | 'queueCaisse' | 'atCaisse'
  | 'toCafe' | 'inCafe'
  | 'toNavette' | 'queueNavette' | 'inNavette'
  | 'riding' | 'toParking' | 'gone'

export interface Rider {
  id: number
  kind: 'debutant' | 'confirme'
  color: number
  phase: Phase
  x: number
  y: number
  path: Pt[]
  pathLen: number
  dist: number
  speed: number
  timer: number
  runsLeft: number
  wantsCafe: boolean
  visitedCafe: boolean
  sat: number
  pisteId?: string
}

export interface BuildingState {
  levels: Record<string, number>
  pending: number // argent à récolter
  manager: boolean
  lastDayRevenue: number
  todayRevenue: number
}

export interface PisteState {
  open: boolean
  slots: (string | null)[]
}

export interface DayStats {
  day: number
  riders: number
  forfaits: number
  cafe: number
  lost: number // recette perdue (coffre plein)
  satisfaction: number
}

export interface GameState {
  version: 1
  money: number
  day: number
  time: number // minutes de la journée
  dayOver: number // > 0 : pause de fin de journée (secondes restantes)
  reputation: number // satisfaction du parc 0..100
  price: number // forfait journée
  buildings: Record<BuildingId, BuildingState>
  pistes: Record<string, PisteState>
  spawnAcc: number
  today: DayStats
  lastDay: DayStats | null
  savedAt: number
  // runtime (non sauvegardé)
  riders: Rider[]
  nextId: number
  caisseQueue: number[]
  caisseServing: { id: number; t: number }[]
  navetteQueue: number[]
  navette: { phase: 'loading' | 'up' | 'down'; dist: number; wait: number; passengers: number[] }
  cafeSeats: { id: number; t: number }[]
}

const building = (id: BuildingId): BuildingState => ({
  levels: Object.fromEntries(BUILDINGS[id].upgrades.map((u) => [u.id, 0])),
  pending: 0,
  manager: false,
  lastDayRevenue: 0,
  todayRevenue: 0,
})

export const emptyDay = (day: number): DayStats => ({ day, riders: 0, forfaits: 0, cafe: 0, lost: 0, satisfaction: 0 })

export function newGame(): GameState {
  return {
    version: 1,
    money: 1500,
    day: 1,
    time: OPEN_MIN,
    dayOver: 0,
    reputation: 70,
    price: 15,
    buildings: { caisse: building('caisse'), navette: building('navette'), cafe: building('cafe') },
    pistes: Object.fromEntries(PISTES.map((p) => [p.id, { open: p.unlockCost === 0, slots: p.slots.map(() => null) }])),
    spawnAcc: 0,
    today: emptyDay(1),
    lastDay: null,
    savedAt: Date.now(),
    riders: [],
    nextId: 1,
    caisseQueue: [],
    caisseServing: [],
    navetteQueue: [],
    navette: { phase: 'loading', dist: 0, wait: 0, passengers: [] },
    cafeSeats: [],
  }
}

// ---------- Sauvegarde locale ----------
const KEY = 'bikeland-save-v1'
const RUNTIME_KEYS = ['riders', 'nextId', 'caisseQueue', 'caisseServing', 'navetteQueue', 'navette', 'cafeSeats'] as const

export function serialize(s: GameState): string {
  const copy: Record<string, unknown> = { ...s, savedAt: Date.now() }
  for (const k of RUNTIME_KEYS) delete copy[k]
  return JSON.stringify(copy)
}

export function deserialize(json: string): GameState | null {
  try {
    const data = JSON.parse(json)
    if (!data || data.version !== 1) return null
    const base = newGame()
    const s: GameState = { ...base, ...data }
    // fusion prudente pour les champs ajoutés plus tard
    for (const id of Object.keys(base.buildings) as BuildingId[]) {
      s.buildings[id] = { ...base.buildings[id], ...(data.buildings?.[id] ?? {}) }
      s.buildings[id].levels = { ...base.buildings[id].levels, ...(data.buildings?.[id]?.levels ?? {}) }
    }
    for (const id of Object.keys(base.pistes)) s.pistes[id] = { ...base.pistes[id], ...(data.pistes?.[id] ?? {}) }
    // la journée en cours reprend à l'ouverture, sans riders
    s.riders = []
    s.caisseQueue = []
    s.caisseServing = []
    s.navetteQueue = []
    s.navette = { phase: 'loading', dist: 0, wait: 0, passengers: [] }
    s.cafeSeats = []
    return s
  } catch {
    return null
  }
}

export function saveLocal(s: GameState) {
  try {
    localStorage.setItem(KEY, serialize(s))
  } catch {
    /* stockage indisponible : on continue sans sauvegarde */
  }
}
export function loadLocal(): GameState | null {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? deserialize(raw) : null
  } catch {
    return null
  }
}
export function clearLocal() {
  try {
    localStorage.removeItem(KEY)
  } catch {
    /* rien */
  }
}
