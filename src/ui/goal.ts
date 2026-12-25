// « Y aller » : pour chaque objectif, conseil ou reproche, l'endroit du jeu où il se règle.
import { BUILDINGS, ELEMENTS, LOTS, PISTES, type BuildingId } from '../game/data'
import { ELEMENT_MAX } from '../game/progress'
import * as sim from '../game/sim'
import { suits } from '../game/spots'
import type { GameState } from '../game/state'
import type { GestionTab } from './panels'
import type { Unlock } from './unlocks'

export type Goal =
  | { to: 'building'; id: BuildingId }
  | { to: 'lot'; id: string; want: BuildingId }
  | { to: 'slot'; pisteId: string; slot: number }
  | { to: 'piste'; id: string }
  | { to: 'panel'; panel: 'construire' | 'pistes' }
  | { to: 'gestion'; tab: GestionTab; at?: string }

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
/** Après un élément posé : la place libre suivante de la même piste, si le joueur peut encore en payer un. */
export function nextSlot(s: GameState, pisteId: string, from: number): { slot: number; left: number } | null {
  const { slots } = s.pistes[pisteId], { level } = PISTES.find((p) => p.id === pisteId)!
  const left = slots.filter((x) => !x).length
  if (!left || !ELEMENTS.some((el) => el.levels.includes(level) && sim.parkLevel(s) >= (el.parkLevel ?? 1) && s.money >= el.cost)) return null
  for (let i = 1; ; i++) { const slot = (from + i) % slots.length; if (!slots[slot]) return { slot, left } }
}

const built = (s: GameState) => (Object.keys(BUILDINGS) as BuildingId[]).filter((b) => sim.isBuilt(s, b))
/** L'amélioration qui agrandit le coffre d'un bâtiment. */
export const tillOf = (b: BuildingId) => (b === 'caisse' ? 'coffre' : 'caisse')
/** La prochaine amélioration la moins chère d'un bâtiment ; rien quand tout est au maximum. */
export function cheapestUpgrade(s: GameState, b: BuildingId, skip: string[] = []): { id: string; cost: number } | null {
  const left = BUILDINGS[b].upgrades.filter((u) => !skip.includes(u.id)).map((u) => ({ id: u.id, cost: u.costs[s.buildings[b].levels[u.id]] })).filter((u) => u.cost !== undefined)
  return left.length ? left.reduce((a, u) => (u.cost < a.cost ? u : a)) : null
}
export const nextUpgrade = (s: GameState, b: BuildingId): number | null => cheapestUpgrade(s, b)?.cost ?? null
/** Le prochain achat utile d'un bâtiment : son gérant dès qu'on peut le payer, sinon l'amélioration la moins chère. */
export function nextStep(s: GameState, b: BuildingId): { upgrade?: string; cost: number } | null {
  const { manager } = s.buildings[b]
  // un gérant vide le coffre au fur et à mesure : l'agrandir ne sert plus, on le garde pour la fin
  const up = (manager && cheapestUpgrade(s, b, [tillOf(b)])) || cheapestUpgrade(s, b)
  const boss = manager ? undefined : BUILDINGS[b].managerCost
  if (boss !== undefined && (s.money >= boss || !up || boss < up.cost)) return { cost: boss }
  return up && { upgrade: up.id, cost: up.cost }
}
const cheapest = (list: { id: BuildingId; cost: number }[]): Goal | null => {
  const best = list.sort((a, b) => a.cost - b.cost)[0]
  return best ? { to: 'building', id: best.id } : null
}

const canBuild = (s: GameState, b: BuildingId) => sim.parkLevel(s) >= (BUILDINGS[b].build?.level ?? 1)

/** Où trouver un bâtiment : lui-même, son chantier, un terrain libre, ou un terrain à vendre. À chaque fois, d'abord un terrain dont l'atout lui convient. */
export function placeFor(s: GameState, b: BuildingId): Goal {
  if (sim.isBuilt(s, b)) return { to: 'building', id: b }
  const fit = (x: { id: string }, y: { id: string }) => Number(suits(b, y.id)) - Number(suits(b, x.id))
  const owned = LOTS.filter((l) => s.lots[l.id].owned).sort(fit)
  const sale = canBuild(s, b) ? LOTS.filter((l) => !s.lots[l.id].owned && sim.parkLevel(s) >= l.level).sort((x, y) => fit(x, y) || x.price - y.price) : []
  const lot = owned.find((l) => s.lots[l.id].building === b) ?? owned.find((l) => !s.lots[l.id].building) ?? sale[0]
  return lot ? { to: 'lot', id: lot.id, want: b } : { to: 'panel', panel: 'construire' }
}

/** Bâtiments ouverts dont le prochain achat est déjà payable. */
export const withinReach = (s: GameState) => built(s).filter((b) => { const x = nextStep(s, b); return !!x && x.cost <= s.money }).length

/** Où essayer ce qu'un niveau vient de débloquer ; rien quand il n'y a pas encore d'endroit à montrer. */
export function unlockGoal(s: GameState, u: Unlock): Goal | null {
  if (u.building) return placeFor(s, u.building)
  if (u.element) {
    const { levels } = ELEMENTS.find((x) => x.id === u.element)!
    const p = PISTES.find((x) => s.pistes[x.id].open && levels.includes(x.level) && s.pistes[x.id].slots.includes(null))
    return p ? { to: 'slot', pisteId: p.id, slot: s.pistes[p.id].slots.indexOf(null) } : { to: 'panel', panel: 'pistes' }
  }
  if (PISTES.some((p) => p.id === u.key)) return { to: 'piste', id: u.key }
  if (u.icon === 'competition') return { to: 'gestion', tab: 'courses', at: 'courses' }
  const at: Record<string, Goal> = {
    stars: { to: 'gestion', tab: 'courses', at: 'stars' }, groupes: { to: 'gestion', tab: 'courses', at: 'groupes' },
    nuit: { to: 'panel', panel: 'pistes' }, lots: { to: 'panel', panel: 'construire' },
  }
  return at[u.key] ?? null
}

/** Où reprendre une ligne de « Où tu en étais » (recap.ts) ; rien pour ce qui se passe tout seul sur la carte. */
export const RECAP_GOAL: Record<string, Goal> = {
  course: { to: 'gestion', tab: 'courses', at: 'courses' }, 'course-bientot': { to: 'gestion', tab: 'courses', at: 'courses' },
  star: { to: 'gestion', tab: 'courses', at: 'stars' }, groupe: { to: 'gestion', tab: 'courses', at: 'groupes' },
  projet: { to: 'gestion', tab: 'bilan' }, tresor: { to: 'gestion', tab: 'vie', at: 'tresor' }, minibus: { to: 'gestion', tab: 'vie', at: 'voyage' },
}

/** Où régler un reproche du bilan (clés de woes.ts) ; rien quand le joueur n'y peut rien tout de suite. */
export function woeGoal(s: GameState, key: string): Goal | null {
  const [kind, id] = key.split(':') as [string, BuildingId | undefined]
  if (id && BUILDINGS[id]) return sim.isBuilt(s, id) || canBuild(s, id) ? placeFor(s, id) : null
  if (kind === 'prix') return { to: 'gestion', tab: 'forfaits' }
  if (kind === 'ennui') return freeSlot(s)
  if (kind === 'chute') {
    const worn = PISTES.filter((p) => s.pistes[p.id].open).sort((a, b) => s.pistes[a.id].cond - s.pistes[b.id].cond)[0]
    return worn ? { to: 'piste', id: worn.id } : null
  }
  return null
}

/** Le mot du bouton qui y mène. */
export const goalVerb = (g: Goal) => (g.to === 'lot' ? 'Construire' : g.to === 'slot' ? 'Aménager' : g.to === 'gestion' ? 'Régler' : 'Voir')

/** Où se fait un objectif en ce moment ; rien pour ceux qui viennent tout seuls (niveaux, saisons…). */
export function goalOf(s: GameState, id: string): Goal | null {
  const b = AT_BUILDING[id]
  if (b) return placeFor(s, b)
  if (AT_TAB[id]) return { to: 'gestion', tab: AT_TAB[id] }
  if (SLOTS.includes(id)) return freeSlot(s)
  if (OPENS[id]) return { to: 'piste', id: OPENS[id] }
  if (id === 'agrandir' || id === 'terrains7') return { to: 'panel', panel: 'construire' }
  if (UPGRADES.includes(id)) {
    return cheapest(built(s).flatMap((id) => { const cost = nextUpgrade(s, id); return cost === null ? [] : [{ id, cost }] }))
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

const DAILY_TAB: Record<string, GestionTab> = {
  riders: 'flux', recette: 'flux', services: 'flux', sat: 'flux', sourires: 'flux', averse: 'flux', matin: 'flux',
  forfaits: 'forfaits', accueil: 'courses', reserver: 'courses', mascotte: 'vie', lecon: 'vie',
}
/** Où avancer le défi du jour ; rien quand il se joue en touchant la carte. */
export function dailyGoal(s: GameState, id: string): Goal | null {
  if (DAILY_TAB[id]) return { to: 'gestion', tab: DAILY_TAB[id] }
  if (id.startsWith('chez-')) return { to: 'building', id: id.slice(5) as BuildingId }
  if (id === 'travaux') return goalOf(s, 'upgrade3')
  if (id === 'pistes') {
    const worn = PISTES.filter((p) => s.pistes[p.id].open).sort((a, b) => s.pistes[a.id].cond - s.pistes[b.id].cond)[0]
    return worn ? { to: 'piste', id: worn.id } : null
  }
  return null
}
