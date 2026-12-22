// Compteur à part : objectives.ts le lit, et ne doit pas charger la simulation.
import type { GameState } from '../state'

export const bikesFixed = (s: GameState) => { const n = s.content.counters['velos-soignes']; return Number.isFinite(n) ? Math.max(0, n) : 0 }
