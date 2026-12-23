import type { UpgradeDef } from '../game/data'

/** L'image dit ce que l'amélioration rapporte : argent, vitesse, affluence, sourires, équipe ou place pour les riders. */
export function upgradeIcon(u: Pick<UpgradeDef, 'id' | 'unit'>): string {
  if (u.id === 'coffre') return 'cadenas'
  if (u.unit.includes('€')) return 'argent'
  if (/m\/s|×| s entre/.test(u.unit)) return 'chrono'
  if (u.unit.includes('affluence')) return 'marketing'
  if (u.unit.includes('pts')) return 'sat-bon'
  return u.unit === '' ? 'personnel' : 'riders'
}
