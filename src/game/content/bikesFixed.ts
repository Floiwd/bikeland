// Compteurs à part : objectives.ts les lit, et ne doit pas charger la simulation.
import type { GameState } from '../state'

export const FIXED = { atelier: 'velos-soignes', secours: 'bons-gestes' }
export const bikesFixed = (s: GameState, id: keyof typeof FIXED = 'atelier') => { const n = s.content.counters[FIXED[id]]; return Number.isFinite(n) ? Math.max(0, n) : 0 }
