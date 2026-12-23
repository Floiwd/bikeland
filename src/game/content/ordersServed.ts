// Compteur à part : objectives.ts le lit, et ne doit pas charger la simulation.
import type { GameState } from '../state'

export const ordersServed = (s: GameState) => { const n = s.content.counters.commandes; return Number.isFinite(n) ? Math.max(0, n) : 0 }
