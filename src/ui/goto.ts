// Emmène le joueur à l'endroit visé : la carte se place, puis la bonne fiche s'ouvre.
import { LOTS, PISTES, pathLength, pointAt } from '../game/data'
import type { Engine } from '../game/engine'
import * as sim from '../game/sim'
import type { Goal } from './goal'
import { closePanel, openPanel } from './panels'

/** Ouvre une place de piste : la carte vient se placer dessous (camera.ts centre à 42 % de la hauteur). */
export function openSlot(e: Engine, id: string, i: number) {
  const def = PISTES.find((p) => p.id === id)!
  const p = pointAt(def.path, pathLength(def.path) * def.slots[i])
  e.focusOn(p.x, p.y)
  e.select({ type: 'slot', pisteId: id, slot: i, sx: window.innerWidth / 2, sy: window.innerHeight * 0.42 })
}

export function goTo(e: Engine, g: Goal) {
  if (g.to === 'panel') return openPanel(g.panel)
  if (g.to === 'gestion') return openPanel('gestion', g.tab, g.at)
  closePanel()
  if (g.to === 'slot') return openSlot(e, g.pisteId, g.slot)
  if (g.to === 'piste') {
    const { path } = PISTES.find((p) => p.id === g.id)!
    const mid = path[Math.floor(path.length / 2)]
    e.focusOn(mid.x, mid.y)
    return e.select({ type: 'piste', pisteId: g.id })
  }
  const lot = g.to === 'lot' ? LOTS.find((l) => l.id === g.id) : sim.lotOf(e.state, g.id)
  if (lot) e.focusOn(lot.x, lot.y)
  e.select(g.to === 'lot' ? { type: 'lot', lotId: g.id, want: g.want } : { type: 'building', id: g.id })
}
