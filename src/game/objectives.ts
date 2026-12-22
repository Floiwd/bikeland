// Objectifs : une suite de missions qui guident la progression, avec argent et gemmes à la clé.
import { BUILDINGS, PISTES, WORLD_ID, type BuildingId } from './data'
import type { GameState } from './state'
import { isBuilt, parkLevel } from './sim'

export interface Objective {
  id: string
  title: string
  progress: (s: GameState) => [number, number]
  money: number
  gems: number
}

const built = (b: BuildingId) => (s: GameState): [number, number] => [isBuilt(s, b) ? 1 : 0, 1]
const elements = (s: GameState) => Object.values(s.pistes).reduce((a, p) => a + p.slots.filter(Boolean).length, 0)
const upgrades = (s: GameState) =>
  Object.values(s.buildings).reduce((a, b) => a + Object.values(b.levels).reduce((x, y) => x + y, 0), 0)
const managers = (s: GameState) => Object.values(s.buildings).filter((b) => b.manager).length
const dayRevenue = (s: GameState) => Math.max(s.stats.bestDay, s.today.forfaits + s.today.services)
const openPistes = (s: GameState) => PISTES.filter((p) => s.pistes[p.id].open).length

const ALL_OBJECTIVES: Objective[] = [
  { id: 'amenager1', title: 'Aménage une piste (touche une pastille +)', progress: (s) => [Math.min(1, elements(s)), 1], money: 200, gems: 3 },
  { id: 'recolte', title: 'Récolte la caisse (bulle jaune)', progress: (s) => [s.money > 1500 || s.stats.revenue > 0 ? 1 : 0, 1], money: 100, gems: 2 },
  { id: 'cafe', title: 'Achète un emplacement et construis un café', progress: built('cafe'), money: 300, gems: 5 },
  { id: 'toilettes', title: 'Construis des toilettes', progress: built('toilettes'), money: 300, gems: 5 },
  { id: 'amenager4', title: 'Aménage 4 emplacements de piste', progress: (s) => [Math.min(4, elements(s)), 4], money: 500, gems: 5 },
  { id: 'upgrade3', title: 'Fais 3 améliorations de bâtiments', progress: (s) => [Math.min(3, upgrades(s)), 3], money: 600, gems: 5 },
  { id: 'riders80', title: 'Accueille 80 riders en une journée', progress: (s) => [Math.min(80, Math.max(s.today.riders, s.lastDay?.riders ?? 0)), 80], money: 800, gems: 8 },
  { id: 'gerant', title: 'Engage un premier gérant', progress: (s) => [Math.min(1, managers(s)), 1], money: 500, gems: 8 },
  { id: 'niveau2', title: 'Atteins le niveau 2 du parc', progress: (s) => [Math.min(2, parkLevel(s)), 2], money: 500, gems: 10 },
  { id: 'foret', title: 'Ouvre La Forestière', progress: (s) => [s.pistes.foret?.open ? 1 : 0, 1], money: 1000, gems: 10 },
  { id: 'location', title: 'Construis la location de vélos', progress: built('location'), money: 800, gems: 8 },
  { id: 'snack', title: 'Construis le snack', progress: built('snack'), money: 800, gems: 8 },
  { id: 'atelier', title: 'Construis l’atelier', progress: built('atelier'), money: 900, gems: 8 },
  { id: 'sat80', title: 'Termine une journée à 80 % de satisfaction', progress: (s) => [Math.min(80, s.lastDay?.satisfaction ?? 0), 80], money: 1200, gems: 10 },
  { id: 'ca3000', title: 'Encaisse 3 000 € en une journée', progress: (s) => [Math.min(3000, dayRevenue(s)), 3000], money: 1500, gems: 12 },
  { id: 'boutique', title: 'Ouvre la boutique', progress: built('boutique'), money: 1500, gems: 10 },
  { id: 'secours', title: 'Construis le poste de secours', progress: built('secours'), money: 1500, gems: 10 },
  { id: 'managers3', title: 'Aie 3 gérants', progress: (s) => [Math.min(3, managers(s)), 3], money: 2000, gems: 12 },
  { id: 'rouge', title: 'Ouvre la piste rouge et son télésiège', progress: (s) => [s.pistes.rouge?.open ? 1 : 0, 1], money: 4000, gems: 20 },
  { id: 'hotel', title: 'Construis le chalet-hôtel', progress: built('hebergement'), money: 4000, gems: 15 },
  { id: 'riders200', title: 'Accueille 200 riders en une journée', progress: (s) => [Math.min(200, Math.max(s.today.riders, s.lastDay?.riders ?? 0)), 200], money: 5000, gems: 20 },
  { id: 'noire', title: 'Ouvre la piste noire et son téléski', progress: (s) => [s.pistes.noire?.open ? 1 : 0, 1], money: 8000, gems: 30 },
  { id: 'pistes5', title: 'Fais tourner les 5 pistes', progress: (s) => [openPistes(s), 5], money: 5000, gems: 20 },
  { id: 'ca15000', title: 'Encaisse 15 000 € en une journée', progress: (s) => [Math.min(15000, dayRevenue(s)), 15000], money: 10000, gems: 40 },
  { id: 'pique', title: 'Installe une aire de pique-nique', progress: built('piquenique'), money: 800, gems: 6 },
  { id: 'pump', title: 'Construis un pumptrack', progress: built('pumptrack'), money: 2000, gems: 10 },
  { id: 'ecole', title: 'Ouvre une école VTT', progress: built('ecole'), money: 4000, gems: 15 },
  { id: 'agrandir', title: 'Achète un terrain hors du parc', progress: (s) => [['l-x1','l-x2','l-x3','l-x4','l-x5','l-x6','l-x7'].filter((l) => s.lots[l]?.owned).length ? 1 : 0, 1], money: 3000, gems: 15 },
  { id: 'camping', title: 'Ouvre le camping', progress: built('camping'), money: 6000, gems: 20 },
  { id: 'saison2', title: 'Termine ta première saison', progress: (s) => [Math.min(2, s.year), 2], money: 8000, gems: 25 },
  { id: 'solaire', title: 'Construis la centrale solaire', progress: built('solaire'), money: 8000, gems: 25 },
  { id: 'ebike', title: 'Lance la location d’e-bikes', progress: built('ebike'), money: 12000, gems: 30 },
  { id: 'managers6', title: 'Aie 6 gérants', progress: (s) => [Math.min(6, managers(s)), 6], money: 12000, gems: 30 },
  { id: 'ca30000', title: 'Encaisse 30 000 € en une journée', progress: (s) => [Math.min(30000, dayRevenue(s)), 30000], money: 20000, gems: 50 },
  { id: 'niveau10', title: 'Atteins le niveau 10 : bike park de référence', progress: (s) => [Math.min(10, parkLevel(s)), 10], money: 20000, gems: 60 },
  { id: 'enfants', title: 'Ouvre le parc enfants', progress: built('parcenfants'), money: 15000, gems: 40 },
  { id: 'terrains7', title: 'Achète les 7 terrains autour du parc', progress: (s) => [['l-x1','l-x2','l-x3','l-x4','l-x5','l-x6','l-x7'].filter((l) => s.lots[l]?.owned).length, 7], money: 40000, gems: 80 },
  { id: 'upgrades60', title: 'Fais 60 améliorations de bâtiments', progress: (s) => [Math.min(60, upgrades(s)), 60], money: 40000, gems: 80 },
  { id: 'glacier', title: 'Installe un camion à glaces', progress: built('glacier'), money: 1000, gems: 6 },
  { id: 'photo', title: 'Ouvre le studio photo', progress: built('photo'), money: 3000, gems: 12 },
  { id: 'course3', title: 'Organise 3 compétitions', progress: (s) => [Math.min(3, s.content.counters.races ?? 0), 3], money: 8000, gems: 25 },
  { id: 'scene', title: 'Construis la scène de concert', progress: built('scene'), money: 8000, gems: 25 },
  { id: 'resto', title: 'Ouvre le restaurant panoramique', progress: built('resto'), money: 15000, gems: 35 },
  { id: 'chapitres6', title: 'Termine 6 chapitres avec les riders stars', progress: (s) => [Math.min(6, s.content.counters.chapters ?? 0), 6], money: 15000, gems: 40 },
  { id: 'spa', title: 'Construis le Spa des Cimes', progress: built('spa'), money: 30000, gems: 60 },
  { id: 'telecabine', title: 'Lance la télécabine panoramique', progress: built('telecabine'), money: 50000, gems: 90 },
  { id: 'saison5', title: 'Tiens 5 saisons', progress: (s) => [Math.min(6, s.year), 6], money: 60000, gems: 100 },
  { id: 'niveau16', title: 'Atteins le niveau 16 : légende du VTT', progress: (s) => [Math.min(16, parkLevel(s)), 16], money: 100000, gems: 200 },
]

const ALPES_ONLY = ['foret', 'rouge', 'noire', 'pistes5']
const open = (id: string) => (s: GameState): [number, number] => [s.pistes[id]?.open ? 1 : 0, 1]
export const OBJECTIVES: Objective[] = WORLD_ID === 'alpes' ? ALL_OBJECTIVES : ALL_OBJECTIVES.flatMap((o) => {
  if (o.id === 'foret') return [{ id: 'w-t2', title: `Ouvre ${PISTES[1].name}`, progress: open('t2'), money: 1500, gems: 10 }]
  if (o.id === 'rouge') return [{ id: 'w-t3', title: `Ouvre ${PISTES[2].name}`, progress: open('t3'), money: 6000, gems: 25 }]
  return ALPES_ONLY.includes(o.id) ? [] : [o]
})

/** Les 3 prochains objectifs non réclamés. */
export const activeObjectives = (s: GameState) => OBJECTIVES.filter((o) => s.objectives[o.id] !== 'claimed').slice(0, 3)
export const isDone = (s: GameState, o: Objective) => {
  const [a, b] = o.progress(s)
  return a >= b
}
export const claimable = (s: GameState) => activeObjectives(s).filter((o) => isDone(s, o)).length

export function claim(s: GameState, id: string): boolean {
  const o = OBJECTIVES.find((x) => x.id === id)
  if (!o || s.objectives[id] === 'claimed' || !isDone(s, o)) return false
  s.objectives[id] = 'claimed'
  s.money += o.money
  s.gems += o.gems
  return true
}

export { BUILDINGS }
