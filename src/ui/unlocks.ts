// Ce que débloque un niveau du parc, pour l'annoncer au bon moment.
import { CONSTRUCTIBLES, LIGHT_LEVEL, LOTS, PISTES, type BuildingId } from '../game/data'
import { BOOKING_LEVEL } from '../game/bookings'
import { PRESTIGE_LEVEL } from '../game/progress'
import { COMPET_TIERS, STAR_LEVEL } from '../game/events'

export interface Unlock { key: string; name: string; kind: string; building?: BuildingId; icon?: string }

/** Nouveautés des niveaux from+1 à to. */
export function unlocksBetween(from: number, to: number): Unlock[] {
  const hit = (l: number) => l > from && l <= to
  const lots = LOTS.filter((l) => !l.initial && hit(l.level)).length
  return [
    ...PISTES.filter((p) => p.unlockCost > 0 && hit(p.parkLevel)).map((p) => ({ key: p.id, name: p.name, kind: 'Piste', icon: 'pistes' })),
    ...CONSTRUCTIBLES.filter((b) => hit(b.build.level)).map((b) => ({ key: b.id, name: b.name, kind: 'Bâtiment', building: b.id })),
    ...COMPET_TIERS.filter((t) => hit(t.level)).map((t) => ({ key: t.name, name: t.name, kind: 'Compétition', icon: 'competition' })),
    ...(hit(STAR_LEVEL) ? [{ key: 'stars', name: 'Riders stars', kind: 'Visites', icon: 'star' }] : []),
    ...(hit(BOOKING_LEVEL) ? [{ key: 'groupes', name: 'Groupes', kind: 'Réservations', icon: 'calendrier' }] : []),
    ...(hit(PRESTIGE_LEVEL) ? [{ key: 'parc', name: 'Nouveau parc', kind: 'Renommée', icon: 'reputation' }] : []),
    ...(hit(LIGHT_LEVEL) ? [{ key: 'nuit', name: 'Nocturnes', kind: 'Éclairage', icon: 'nuit' }] : []),
    ...(lots ? [{ key: 'lots', name: lots > 1 ? `${lots} terrains` : '1 terrain', kind: 'À vendre', icon: 'construire' }] : []),
  ]
}
