// Ce qui mérite l'attention du joueur, du plus urgent au moins urgent, avec l'action pour régler le problème.
import { BUILDINGS, PISTES } from '../game/data'
import { storiesReady } from '../game/content/stories'
import type { GameState } from '../game/state'
import * as sim from '../game/sim'
import { engine } from './context'
import { missingNeeds, queues } from './flow'
import { placeFor } from './goal'
import { goTo } from './goto'
import { openPanel } from './panels'
import { applyUpdate, isStandalone, markInstallSeen, pwaState } from './pwa'

export interface Alert { id: string; level: 'urgent' | 'conseil'; icon: string; text: string; action: string; run: () => void }

export function alerts(s: GameState): Alert[] {
  const out: Alert[] = []
  const full = sim.fullTills(s)
  if (full.length === 1) out.push({ id: 'coffre-' + full[0], level: 'urgent', icon: 'argent', text: `Coffre plein : ${BUILDINGS[full[0]].name}`, action: 'Récolter', run: () => { engine.collect(full[0]) } })
  else if (full.length) out.push({ id: 'coffres', level: 'urgent', icon: 'argent', text: `${full.length} coffres pleins`, action: 'Tout récolter', run: () => { engine.collectAll() } })
  for (const q of queues(s)) {
    if (q.load >= 1.5) out.push({ id: 'file-' + q.id, level: 'urgent', icon: 'chrono', text: `${q.waiting} riders en attente : ${q.name}`, action: 'Voir', run: () => goTo(engine, { to: 'building', id: q.id }) })
  }
  for (const p of PISTES) {
    const st = s.pistes[p.id]
    if (st.open && st.cond < 45) out.push({ id: 'etat-' + p.id, level: 'urgent', icon: 'upgrade-outils', text: `${p.name} : piste usée (${Math.round(st.cond)} %)`, action: 'Voir', run: () => engine.select({ type: 'piste', pisteId: p.id }) })
  }
  // un coffre déjà bien rempli et de quoi payer : le moment d'engager
  const hire = sim.fullTills(s, 0.5).filter((id) => s.money >= BUILDINGS[id].managerCost!).sort((a, b) => BUILDINGS[a].managerCost! - BUILDINGS[b].managerCost!)[0]
  if (hire) out.push({ id: 'gerant-' + hire, level: 'conseil', icon: 'gerant', text: `Un gérant peut récolter pour toi : ${BUILDINGS[hire].name}`, action: 'Voir', run: () => goTo(engine, { to: 'building', id: hire }) })
  const lvl = sim.parkLevel(s)
  const miss = missingNeeds(s)[0]
  if (miss && miss.count >= 4 && lvl >= (BUILDINGS[miss.building].build?.level ?? 1)) {
    out.push({ id: 'besoin-' + miss.need, level: 'conseil', icon: 'sat-moyen', text: `${miss.count} riders cherchent ${miss.label}`, action: 'Construire', run: () => goTo(engine, placeFor(s, miss.building)) })
  }
  if (storiesReady(s) > 0) {
    out.push({ id: 'star', level: 'conseil', icon: 'star', text: 'Un défi de rider star est réussi', action: 'Voir', run: () => openPanel('gestion', 'courses') })
  }
  if (!s.autoPrice && s.price > sim.fairPrice(s) * 1.25) {
    out.push({ id: 'prix', level: 'conseil', icon: 'forfait', text: 'Ton forfait est bien plus cher que le prix juste', action: 'Régler', run: () => openPanel('gestion', 'forfaits') })
  }
  const pwa = pwaState()
  if (pwa.update) out.push({ id: 'maj', level: 'conseil', icon: 'star', text: 'Une nouvelle version est prête', action: 'Mettre à jour', run: applyUpdate })
  if (!pwa.seen && !isStandalone() && s.totalDays >= 3) {
    out.push({ id: 'installer', level: 'conseil', icon: 'cloud', text: 'Installe BikeLand sur ton écran d’accueil', action: 'Voir', run: () => { markInstallSeen(); openPanel('menu') } })
  }
  return out
}
