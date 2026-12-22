// Ce qui a déplu aux riders : chaque point de satisfaction perdu est compté par cause, pour savoir quoi améliorer.
import { BUILDINGS, type BuildingId } from './data'
import type { DayStats } from './state'

export interface Woe { key: string; label: string; fix: string; building?: BuildingId; pts: number }
/** Causes de mécontentement, de la plus lourde à la plus légère (points perdus par visiteur en moyenne). */
export function topWoes(d: DayStats, max = 3): Woe[] {
  const n = Math.max(1, d.riders)
  return Object.entries(d.woes)
    .map(([key, total]) => ({ ...describe(key), key, pts: Math.round((total / n) * 10) / 10 }))
    .filter((w) => w.pts >= 0.3)
    .sort((a, b) => b.pts - a.pts)
    .slice(0, max)
}
function describe(key: string): { label: string; fix: string; building?: BuildingId } {
  const [kind, id] = key.split(':') as [string, BuildingId]
  const b = BUILDINGS[id]
  if (kind === 'file' && b) return { label: `Trop d’attente : ${b.name}`, building: id, fix: id === 'caisse' ? 'Ajoute des guichets ou vends en ligne (Gestion, Flux)' : id === 'navette' ? 'Ajoute des places ou de la vitesse' : 'Améliore le débit' }
  if (kind === 'manque' && b) return { label: `Pas de bâtiment : ${b.name}`, fix: 'Construis-le sur un emplacement libre' }
  if (kind === 'complet' && b) return { label: `Complet : ${b.name}`, building: id, fix: `Améliore « ${b.upgrades[0].name} »` }
  if (kind === 'chute') return { label: 'Des chutes', fix: 'Répare les pistes, construis ou améliore le poste de secours' }
  if (kind === 'prix') return { label: 'Forfait trop cher', fix: 'Baisse le prix ou active le tarif automatique' }
  if (kind === 'meteo') return { label: 'Le mauvais temps', fix: 'Les services couverts consolent les riders' }
  if (kind === 'ennui') return { label: 'Des pistes trop simples', fix: 'Aménage les pistes et cherche les combos' }
  return { label: 'Divers', fix: '' }
}
