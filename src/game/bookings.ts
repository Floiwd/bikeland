// Réservations de groupes : chaque matin, des groupes demandent à venir le lendemain. On accepte ce que le parc
// peut absorber ; un groupe bien reçu verse une prime, un groupe déçu fait baisser la réputation.
import { WORLD_ID, type Need, type WorldId } from './data'
import type { GameState } from './state'

export const BOOKING_LEVEL = 4
/** Groupes acceptés par jour. */
export const bookingMax = (s: GameState) => 2 + (s.gemPerks.groupes ?? 0)
export const BOOKING_BONUS = 0.6 // prime, en part du prix total
export interface Booking {
  id: number
  type: string
  size: number
  price: number // par personne
  minSat: number // satisfaction attendue
  day: number // jour de la venue (totalDays)
  arrived?: boolean
  left: number // riders affichés encore au parc
  seen: number // personnes reparties
  satSum: number
  woes?: Record<string, number> // points de satisfaction perdus par le groupe, par cause
}
export interface GroupDef { id: string; name: string; kind: 'debutant' | 'confirme'; hour: number; needs: Need[]; wants: string; share: number; price: number; minSat: number; level: number; world?: WorldId }
export const GROUPS: GroupDef[] = [
  { id: 'scolaire', name: 'Classe découverte', kind: 'debutant', hour: 10, needs: ['toilettes', 'faim'], wants: 'toilettes et snack', share: 0.1, price: 0.75, minSat: 55, level: 4 },
  { id: 'club', name: 'Club VTT régional', kind: 'confirme', hour: 9.5, needs: ['pause'], wants: 'café et pistes amusantes', share: 0.08, price: 0.95, minSat: 65, level: 4 },
  { id: 'famille', name: 'Réunion de famille', kind: 'debutant', hour: 11, needs: ['faim', 'pause', 'toilettes'], wants: 'snack, café et toilettes', share: 0.07, price: 0.9, minSat: 60, level: 5 },
  { id: 'entreprise', name: 'Séminaire d’entreprise', kind: 'debutant', hour: 13.5, needs: ['pause', 'shopping'], wants: 'café et boutique', share: 0.12, price: 1.3, minSat: 72, level: 7 },
  { id: 'agence', name: 'Agence de voyage', kind: 'confirme', hour: 10.5, needs: ['faim', 'shopping'], wants: 'snack et boutique', share: 0.18, price: 1, minSat: 70, level: 10 },
  { id: 'equipe', name: 'Équipe nationale en stage', kind: 'confirme', hour: 9.5, needs: ['reparation', 'pause'], wants: 'atelier, café et pistes au top', share: 0.06, price: 2, minSat: 82, level: 13 },
  { id: 'colonie', name: 'Colonie de vacances', kind: 'debutant', hour: 10.5, needs: ['faim', 'toilettes'], wants: 'snack et toilettes', share: 0.12, price: 0.7, minSat: 58, level: 6 },
  { id: 'aines', name: 'Club des aînés', kind: 'debutant', hour: 9.5, needs: ['pause', 'toilettes'], wants: 'café et toilettes', share: 0.07, price: 1.1, minSat: 66, level: 8 },
  { id: 'celibataire', name: 'Enterrement de vie de célibataire', kind: 'debutant', hour: 13, needs: ['faim', 'shopping'], wants: 'snack et boutique', share: 0.06, price: 1.5, minSat: 68, level: 9 },
  { id: 'secouristes', name: 'Secouristes en exercice', kind: 'confirme', hour: 9, needs: ['pause', 'faim'], wants: 'café, snack et pistes entretenues', share: 0.07, price: 1.2, minSat: 72, level: 11 },
  { id: 'handisport', name: 'Section handisport', kind: 'confirme', hour: 10, needs: ['toilettes', 'reparation'], wants: 'toilettes, atelier et pistes entretenues', share: 0.05, price: 1.6, minSat: 74, level: 12 },
  { id: 'guides', name: 'Guides de montagne', kind: 'confirme', hour: 9, needs: ['pause', 'reparation'], wants: 'café et atelier', share: 0.08, price: 1.1, minSat: 70, level: 7, world: 'alpes' },
  { id: 'fouilles', name: 'Équipe de fouilles', kind: 'debutant', hour: 14, needs: ['faim', 'pause'], wants: 'snack et café', share: 0.08, price: 1.1, minSat: 66, level: 7, world: 'canyon' },
  { id: 'croisiere', name: 'Escale de croisière', kind: 'debutant', hour: 11, needs: ['shopping', 'toilettes'], wants: 'boutique et toilettes', share: 0.14, price: 0.95, minSat: 66, level: 7, world: 'ile' },
]
export const groupDef = (b: Booking) => GROUPS.find((g) => g.id === b.type)!
export const bookingBonus = (b: Booking) => Math.round((b.size * b.price * BOOKING_BONUS) / 10) * 10

/** Nouvelles demandes du matin, à la taille du parc. */
export function rollBookings(s: GameState, level: number, riders: number, fair: number) {
  s.bookings.offers = []
  s.bookings.accepted = s.bookings.accepted.filter((b) => b.day >= s.totalDays)
  if (level < BOOKING_LEVEL) return
  const pool = GROUPS.filter((g) => level >= g.level && (!g.world || g.world === WORLD_ID)).sort(() => Math.random() - 0.5)
  const count = 1 + Math.floor(Math.random() * 3)
  s.bookings.offers = pool.slice(0, count).map((g, i) => ({
    id: s.totalDays * 10 + i, type: g.id, day: s.totalDays + 1, left: 0, seen: 0, satSum: 0,
    size: Math.max(8, Math.round(riders * g.share * (0.8 + Math.random() * 0.6))),
    price: Math.max(5, Math.round(fair * g.price)),
    minSat: g.minSat + Math.floor(Math.random() * 7),
  }))
}
export const acceptedFor = (s: GameState, day: number) => s.bookings.accepted.filter((b) => b.day === day)
export function acceptBooking(s: GameState, id: number): { ok: true } | { ok: false; reason: string } {
  const b = s.bookings.offers.find((x) => x.id === id)
  if (!b) return { ok: false, reason: 'Cette demande n’est plus disponible' }
  if (acceptedFor(s, b.day).length >= bookingMax(s)) return { ok: false, reason: `${bookingMax(s)} groupes par jour au maximum` }
  s.bookings.offers = s.bookings.offers.filter((x) => x.id !== id)
  s.bookings.accepted.push(b)
  return { ok: true }
}
