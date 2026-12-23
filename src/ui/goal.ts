// « Y aller » : pour chaque objectif, l'endroit du jeu où il se fait.
import { BUILDINGS, LOTS, PISTES, type BuildingId } from '../game/data'
import { ELEMENT_MAX } from '../game/progress'
import * as sim from '../game/sim'
import type { GameState } from '../game/state'
import type { GestionTab } from './panels'

export type Goal =
  | { to: 'building'; id: BuildingId }
  | { to: 'lot'; id: string; want: BuildingId }
  | { to: 'slot'; pisteId: string; slot: number }
  | { to: 'piste'; id: string }
  | { to: 'panel'; panel: 'construire' | 'pistes' }
  | { to: 'gestion'; tab: GestionTab }

/** Bâtiment à construire, ou dans lequel l'objectif se joue. */
export const AT_BUILDING: Record<string, BuildingId> = {
  cafe: 'cafe', toilettes: 'toilettes', location: 'location', snack: 'snack', atelier: 'atelier', boutique: 'boutique', secours: 'secours',
  hotel: 'hebergement', pique: 'piquenique', pump: 'pumptrack', ecole: 'ecole', camping: 'camping', solaire: 'solaire', ebike: 'ebike',
  enfants: 'parcenfants', glacier: 'glacier', photo: 'photo', scene: 'scene', resto: 'resto', observatoire: 'observatoire', spa: 'spa', telecabine: 'telecabine',
  recolte: 'caisse', velos15: 'atelier', carnet45: 'atelier', commandes15: 'snack', serviettes24: 'snack', gestes15: 'secours', secours30: 'secours',
  photos15: 'photo', boue15: 'lavage', dates15: 'musee', rythme15: 'pumptrack', ciel6: 'observatoire', sauts12: 'airbag', rappel20: 'scene',
  range24: 'parcenfants', colis20: 'tyrolienne', tablees12: 'resto', camps12: 'camping', coffres12: 'hebergement', casiers12: 'spa',
  panneaux12: 'solaire', bancales12: 'piquenique', mots36: 'bureau', parfums12: 'glacier',
}
/** Onglet de Gestion où l'objectif se suit. */
export const AT_TAB: Record<string, GestionTab> = {
  riders80: 'flux', sat80: 'flux', ca3000: 'flux', riders200: 'flux', ca15000: 'flux', ca30000: 'flux', riders1000: 'flux', sat90: 'flux', ca100000: 'flux', ca1000000: 'flux',
  course3: 'courses', course15: 'courses', champion: 'courses', record1: 'courses', equipe1: 'courses', equipe10: 'courses', prono1: 'courses', ecurie: 'courses',
  groupe1: 'courses', groupes15: 'courses', fidele1: 'courses', fideles6: 'courses', fideles12: 'courses', chapitres6: 'courses', dedicaces9: 'courses',
  pub3: 'forfaits', projets5: 'bilan',
}
const SLOTS = ['amenager1', 'amenager4', 'elements6', 'combo1', 'ligne']
const UPGRADES = ['upgrade3', 'upgrades60', 'upgrades120']
const MANAGERS = ['gerant', 'managers3', 'managers6']
const OPENS: Record<string, string> = { foret: 'foret', rouge: 'rouge', noire: 'noire', 'w-t2': 't2', 'w-t3': 't3' }

const freeSlot = (s: GameState): Goal => {
  for (const p of PISTES) {
    const slot = s.pistes[p.id].open ? s.pistes[p.id].slots.indexOf(null) : -1
    if (slot >= 0) return { to: 'slot', pisteId: p.id, slot }
  }
  return { to: 'panel', panel: 'pistes' }
}
const built = (s: GameState) => (Object.keys(BUILDINGS) as BuildingId[]).filter((b) => sim.isBuilt(s, b))
const cheapest = (list: { id: BuildingId; cost: number }[]): Goal | null => {
  const best = list.sort((a, b) => a.cost - b.cost)[0]
  return best ? { to: 'building', id: best.id } : null
}

/** Où se fait un objectif en ce moment ; rien pour ceux qui viennent tout seuls (niveaux, saisons…). */
export function goalOf(s: GameState, id: string): Goal | null {
  const b = AT_BUILDING[id]
  if (b) {
    if (sim.isBuilt(s, b)) return { to: 'building', id: b }
    const lots = LOTS.filter((l) => s.lots[l.id].owned)
    const lot = lots.find((l) => s.lots[l.id].building === b) ?? lots.find((l) => !s.lots[l.id].building)
    return lot ? { to: 'lot', id: lot.id, want: b } : { to: 'panel', panel: 'construire' }
  }
  if (AT_TAB[id]) return { to: 'gestion', tab: AT_TAB[id] }
  if (SLOTS.includes(id)) return freeSlot(s)
  if (OPENS[id]) return { to: 'piste', id: OPENS[id] }
  if (id === 'agrandir' || id === 'terrains7') return { to: 'panel', panel: 'construire' }
  if (UPGRADES.includes(id)) {
    return cheapest(built(s).flatMap((x) => BUILDINGS[x].upgrades.map((u) => ({ id: x, cost: u.costs[s.buildings[x].levels[u.id]] })).filter((u) => u.cost !== undefined)))
  }
  if (MANAGERS.includes(id)) {
    return cheapest(built(s).filter((x) => BUILDINGS[x].managerCost && !s.buildings[x].manager).map((x) => ({ id: x, cost: BUILDINGS[x].managerCost! }))) ?? { to: 'panel', panel: 'construire' }
  }
  const open = PISTES.filter((p) => s.pistes[p.id].open)
  if (id === 'pistes5') { const p = PISTES.find((x) => !s.pistes[x.id].open); return p ? { to: 'piste', id: p.id } : null }
  if (id === 'lumiere5') { const p = open.find((x) => !s.pistes[x.id].lit); return p ? { to: 'piste', id: p.id } : { to: 'panel', panel: 'pistes' } }
  if (['descente5', 'descente-or5', 'champions6'].includes(id)) return { to: 'panel', panel: 'pistes' }
  if (id === 'renfort5') {
    for (const p of open) {
      const slot = s.pistes[p.id].slots.findIndex((el, i) => el && (s.pistes[p.id].lv[i] ?? 0) < ELEMENT_MAX)
      if (slot >= 0) return { to: 'slot', pisteId: p.id, slot }
    }
    return freeSlot(s)
  }
  return null
}
