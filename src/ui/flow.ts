// Lecture du flux de visiteurs : qui attend où, combien de temps, et ce qui bloque.
import { BUILDINGS, PISTES, SERVICE_BY_NEED, type BuildingId, type Need } from '../game/data'
import type { GameState, Rider } from '../game/state'
import * as sim from '../game/sim'

export interface Stage {
  id: BuildingId
  name: string
  waiting: number
  /** attente moyenne constatée, en secondes */
  wait: number
  /** 0..1 et plus : à 1 l'étape est saturée */
  load: number
  /** ce qui augmente la capacité de l'étape */
  fix: string
}

const NEED_NAME: Record<Need, string> = { pause: 'une pause', faim: 'de quoi manger', toilettes: 'des toilettes', reparation: 'un atelier', shopping: 'une boutique' }

function queueStage(id: BuildingId, queue: number[], byId: Map<number, Rider>, comfortable: number, fix: string): Stage {
  const waits = queue.map((q) => byId.get(q)?.timer ?? 0)
  return {
    id, name: BUILDINGS[id].name, waiting: queue.length,
    wait: waits.length ? waits.reduce((a, b) => a + b, 0) / waits.length : 0,
    load: queue.length / comfortable, fix,
  }
}

export function queues(s: GameState): Stage[] {
  const byId = new Map(s.riders.map((r) => [r.id, r]))
  const out = [
    // au-delà de 15 s d'attente, les riders perdent patience (sim.ts)
    queueStage('caisse', s.caisseQueue, byId, 4 * sim.upgradeValue(s, 'caisse', 'guichets'), 'Ajoute des guichets ou vends en ligne'),
    queueStage('navette', s.navetteQueue, byId, 2 * sim.upgradeValue(s, 'navette', 'places'), 'Ajoute des places ou de la vitesse'),
  ]
  for (const p of PISTES) if (p.lift && s.pistes[p.id].open) out.push(queueStage(p.lift, s.liftQueues[p.lift] ?? [], byId, 16, 'Améliore le débit'))
  return out
}

export interface ServiceLoad { id: BuildingId; name: string; used: number; places: number }
export function services(s: GameState): ServiceLoad[] {
  return (Object.keys(BUILDINGS) as BuildingId[])
    .filter((id) => BUILDINGS[id].service && sim.isBuilt(s, id))
    .map((id) => ({ id, name: BUILDINGS[id].name, used: Math.round((s.serviceSlots[id] ?? []).reduce((a, x) => a + (x.load ?? 1), 0)), places: sim.upgradeValue(s, id, 'places') }))
}

/** Besoins des riders présents auxquels aucun bâtiment ne répond. */
export function missingNeeds(s: GameState): { need: Need; label: string; building: BuildingId; count: number }[] {
  const count: Partial<Record<Need, number>> = {}
  for (const r of s.riders) for (const n of new Set(r.needs)) count[n] = (count[n] ?? 0) + 1
  return (Object.entries(count) as [Need, number][])
    .filter(([n]) => !sim.lotOf(s, SERVICE_BY_NEED[n])) // un chantier en cours compte déjà comme une réponse
    .map(([need, c]) => ({ need, label: NEED_NAME[need], building: SERVICE_BY_NEED[need], count: c }))
    .sort((a, b) => b.count - a.count)
}

export type Whereabout = 'arrivent' | 'attendent' | 'montent' | 'roulent' | 'services' | 'repartent'
export function whereOf(r: Pick<Rider, 'phase'>): Whereabout {
  if (r.phase === 'toCaisse') return 'arrivent'
  if (r.phase === 'queueCaisse' || r.phase === 'atCaisse' || r.phase === 'queueNavette' || r.phase === 'queueLift') return 'attendent'
  if (r.phase === 'inNavette' || r.phase === 'inLift' || r.phase === 'toNavette' || r.phase === 'toLift') return 'montent'
  if (r.phase === 'riding') return 'roulent'
  return r.phase === 'toParking' ? 'repartent' : 'services'
}
export function whereabouts(s: GameState) {
  const at: Record<Whereabout, number> = { arrivent: 0, attendent: 0, montent: 0, roulent: 0, services: 0, repartent: 0 }
  for (const r of s.riders) at[whereOf(r)] += r.n ?? 1
  return at
}

/** Ce que chaque bâtiment a encaissé hier (ou aujourd'hui, le premier jour), du plus au moins rentable. */
export const earners = (s: GameState) =>
  (Object.keys(BUILDINGS) as BuildingId[])
    .map((id) => ({ id, sum: s.lastDay ? s.buildings[id].lastDayRevenue : s.buildings[id].todayRevenue }))
    .filter((x) => x.sum >= 1 && sim.isBuilt(s, x.id))
    .sort((a, b) => b.sum - a.sum)
