// Compteur à part : objectives.ts le lit, et ne doit pas charger la simulation.
import type { GameState } from '../state'

export const pumpLaps = (s: GameState) => { const n = s.content.counters['tours-pompes']; return Number.isFinite(n) ? Math.max(0, n) : 0 }
