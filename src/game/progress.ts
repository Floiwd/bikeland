// Progression longue : label (prestige) et talents permanents, trophées à paliers, niveaux de gérants,
// renforcement des éléments de piste. Ce fichier ne dépend que des données et de l'état.
import { WORLD_ID, OFFLINE_MAX_SECONDS, elementById, levelOf, type BuildingId } from './data'
import type { GameState } from './state'

type Result = { ok: true } | { ok: false; reason: string }
const fail = (reason: string): Result => ({ ok: false, reason })

// ---------- Talents (achetés avec les étoiles du label, gardés pour toujours) ----------
export type TalentId = 'partenaires' | 'renom' | 'fonds' | 'equipe' | 'traces' | 'chantiers' | 'nuit' | 'formation' | 'entretien' | 'mecene'
export interface TalentDef {
  id: TalentId
  name: string
  max: number
  cost: (lvl: number) => number // étoiles pour passer de lvl à lvl + 1
  effect: (lvl: number) => string
}
const FUNDS = [0, 5000, 20000, 60000, 150000, 400000, 1000000]
export const TALENTS: TalentDef[] = [
  { id: 'partenaires', name: 'Partenaires fidèles', max: 50, cost: (l) => Math.round((l + 1) ** 1.6), effect: (l) => `+${l * 15} % sur toutes les recettes` },
  { id: 'renom', name: 'Renom', max: 50, cost: (l) => Math.round((l + 1) ** 1.6), effect: (l) => `+${l * 8} % d’affluence` },
  { id: 'fonds', name: 'Fonds de départ', max: 6, cost: (l) => 1 + l * 2, effect: (l) => `${(1500 + FUNDS[l]).toLocaleString('fr-FR')} € au début d’un nouveau parc` },
  { id: 'equipe', name: 'Équipe qui te suit', max: 2, cost: (l) => 3 + l * 7, effect: (l) => ['Aucun gérant ne te suit', 'Le gérant de caisse et l’équipe d’entretien te suivent', 'Tous tes gérants te suivent'][l] },
  { id: 'traces', name: 'Plans des pistes', max: 1, cost: () => 12, effect: (l) => (l ? 'Les éléments posés sont gardés dans le nouveau parc' : 'Les pistes repartent sans éléments') },
  { id: 'chantiers', name: 'Chantiers rapides', max: 5, cost: (l) => 1 + l, effect: (l) => `Chantiers ${l * 15} % plus courts` },
  { id: 'nuit', name: 'Gestion à distance', max: 10, cost: (l) => 2 + l, effect: (l) => `Gains hors ligne +${l * 40} %` },
  { id: 'formation', name: 'Bouche-à-oreille', max: 10, cost: (l) => 1 + l, effect: (l) => `+${l * 10} % d’XP` },
  { id: 'entretien', name: 'Terre stabilisée', max: 5, cost: (l) => 2 + l, effect: (l) => `Usure des pistes −${l * 12} %` },
  { id: 'mecene', name: 'Mécène', max: 5, cost: (l) => 4 + l * 3, effect: (l) => `+${l} gemme${l > 1 ? 's' : ''} chaque jour` },
]
export const talent = (s: GameState, id: TalentId) => s.prestige.talents[id] ?? 0
export function buyTalent(s: GameState, id: TalentId): Result {
  const t = TALENTS.find((x) => x.id === id)
  if (!t) return fail('Inconnu')
  const l = talent(s, id)
  if (l >= t.max) return fail('Niveau maximum')
  if (s.prestige.stars < t.cost(l)) return fail('Pas assez d’étoiles')
  s.prestige.stars -= t.cost(l)
  s.prestige.talents[id] = l + 1
  return { ok: true }
}

// ---------- Avantages permanents (achetés en gemmes, gardés pour toujours) ----------
export type PerkId = 'horsligne' | 'groupes' | 'campagne' | 'sponsor'
export interface GemPerkDef { id: PerkId; name: string; max: number; cost: (lvl: number) => number; effect: (lvl: number) => string }
export const GEM_PERKS: GemPerkDef[] = [
  { id: 'horsligne', name: 'Équipe de nuit', max: 8, cost: (l) => 40 + l * 30, effect: (l) => `Gains hors ligne pendant ${8 + l * 2} h au maximum` },
  { id: 'sponsor', name: 'Sponsor maillot', max: 10, cost: (l) => 50 * (l + 1), effect: (l) => `+${l * 5} % sur toutes les recettes` },
  { id: 'campagne', name: 'Agence de pub', max: 3, cost: (l) => 60 * (l + 1), effect: (l) => `Une campagne de pub dure ${2 + l} jours` },
  { id: 'groupes', name: 'Service réservations', max: 2, cost: (l) => 120 + l * 180, effect: (l) => `${2 + l} groupes acceptés par jour` },
]
export const gemPerk = (s: GameState, id: PerkId) => s.gemPerks[id] ?? 0
export function buyGemPerk(s: GameState, id: PerkId): Result {
  const p = GEM_PERKS.find((x) => x.id === id)
  if (!p) return fail('Inconnu')
  const l = gemPerk(s, id)
  if (l >= p.max) return fail('Niveau maximum')
  if (s.gems < p.cost(l)) return fail('Pas assez de gemmes')
  s.gems -= p.cost(l)
  s.gemPerks[id] = l + 1
  return { ok: true }
}
export const offlineMaxSeconds = (s: GameState) => OFFLINE_MAX_SECONDS + gemPerk(s, 'horsligne') * 2 * 3600
export const campaignDays = (s: GameState) => 2 + gemPerk(s, 'campagne')

// ---------- Label (prestige) ----------
export const PRESTIGE_LEVEL = 15
/** Recettes d'un parc qui valent 10 étoiles. Avant que les services rapportent vraiment, c'était 6 M€. */
const STAR_BASE = 14_000_000
export const STAR_RESCALE = STAR_BASE / 6_000_000
/** Étoiles gagnées si on lance un nouveau parc maintenant. */
export const prestigeStars = (s: GameState) => Math.floor(10 * Math.pow(s.prestige.runRevenue / STAR_BASE, 0.6))
export function canPrestige(s: GameState): Result {
  if (levelOf(s.xp) < PRESTIGE_LEVEL) return fail(`Niveau ${PRESTIGE_LEVEL} du parc requis`)
  if (prestigeStars(s) < 1) return fail('Pas encore assez de recettes')
  return { ok: true }
}
/** Le parc repart de zéro ; étoiles, talents, gemmes, trophées, objectifs et stars restent. */
export function applyPrestige(s: GameState, fresh: GameState): Result {
  const ok = canPrestige(s)
  if (!ok.ok) return ok
  const gain = prestigeStars(s)
  const eq = talent(s, 'equipe')
  const old = { buildings: s.buildings, pistes: s.pistes }
  const crew = s.crew
  s.prestige = {
    ...s.prestige, count: s.prestige.count + 1, stars: s.prestige.stars + gain, earned: s.prestige.earned + gain,
    runRevenue: 0, bestLevel: Math.max(s.prestige.bestLevel, levelOf(s.xp)),
  }
  const RESET = [
    'xp', 'year', 'day', 'time', 'dayOver', 'reputation', 'price', 'priceHalf', 'weather', 'forecast', 'event', 'crew', 'daily',
    'competition', 'bookings', 'contract', 'starToday', 'buildings', 'pistes', 'lots', 'rentalsToday', 'spawnAcc', 'groupDone', 'today', 'lastDay', 'history',
    'riders', 'caisseQueue', 'caisseServing', 'navetteQueue', 'navette', 'serviceSlots', 'liftQueues', 'liftTimers',
  ] as const
  for (const k of RESET) (s as unknown as Record<string, unknown>)[k] = fresh[k]
  s.totalDays++
  s.lastCompetition = -99
  s.money = fresh.money + FUNDS[talent(s, 'fonds')]
  for (const [id, b] of Object.entries(old.buildings)) {
    if (!b.manager || !(eq >= 2 || (eq >= 1 && id === 'caisse'))) continue
    s.buildings[id as BuildingId].manager = true
    s.buildings[id as BuildingId].mlv = b.mlv
  }
  if (eq >= 1) s.crew = crew
  if (talent(s, 'traces')) for (const id of Object.keys(s.pistes)) {
    s.pistes[id].slots = [...old.pistes[id].slots]
    s.pistes[id].lv = [...old.pistes[id].lv]
  }
  return { ok: true }
}

// ---------- Gérants : formation ----------
export const MANAGER_MAX = 10
export const MANAGER_BONUS = 0.06
export const managerCost = (base: number, mlv: number) => Math.round((base * 4 * Math.pow(2.6, mlv)) / 100) * 100

// ---------- Éléments de piste : renforcement ----------
export const ELEMENT_MAX = 8
export const ELEMENT_BONUS = 0.25 // fun en plus par niveau
export const elementUpCost = (id: string, lv: number) => Math.round((elementById(id).cost * 5 * Math.pow(2.9, lv)) / 50) * 50

// ---------- Trophées à paliers ----------
export interface TrophyDef { id: string; name: string; what: string; value: (s: GameState) => number; tiers: number[]; money?: boolean }
// le canyon et l'île n'ont que 15 places d'élément, soit 135 niveaux au plus (22 places aux Alpes)
const SHAPER_TIERS = WORLD_ID === 'alpes' ? [4, 12, 22, 50, 90, 140, 190] : [4, 10, 15, 35, 65, 100, 130]
export const TROPHIES: TrophyDef[] = [
  { id: 'riders', name: 'Accueil', what: 'riders accueillis', value: (s) => s.stats.riders, tiers: [500, 2500, 10000, 40000, 150000, 500000, 2e6, 1e7] },
  { id: 'recette', name: 'Trésorerie', what: 'de recette totale', value: (s) => s.stats.revenue, tiers: [5e4, 5e5, 3e6, 1.5e7, 7.5e7, 4e8, 2e9, 1e10], money: true },
  { id: 'journee', name: 'Journée record', what: 'en une journée', value: (s) => s.stats.bestDay, tiers: [1e4, 4e4, 1e5, 3e5, 1e6, 4e6, 1.5e7, 6e7], money: true },
  { id: 'jours', name: 'Fidélité', what: 'jours d’ouverture', value: (s) => s.totalDays, tiers: [7, 28, 84, 168, 336, 700, 1400, 2800] },
  { id: 'niveau', name: 'Réputation du parc', what: 'niveau du parc', value: (s) => Math.max(s.prestige.bestLevel, levelOf(s.xp)), tiers: [5, 10, 15, 20, 25, 30, 40, 50] },
  { id: 'ameliorations', name: 'Bâtisseur', what: 'améliorations de bâtiments', value: (s) => Object.values(s.buildings).reduce((a, b) => a + Object.values(b.levels).reduce((x, y) => x + y, 0), 0), tiers: [10, 30, 60, 120, 200, 300, 400] },
  { id: 'elements', name: 'Shaper', what: 'niveaux d’éléments de piste', value: (s) => Object.values(s.pistes).reduce((a, p) => a + p.slots.reduce((x, e, i) => x + (e ? 1 + (p.lv[i] ?? 0) : 0), 0), 0), tiers: SHAPER_TIERS },
  { id: 'gerants', name: 'Équipe soudée', what: 'niveaux de gérants', value: (s) => Object.values(s.buildings).reduce((a, b) => a + (b.manager ? 1 + b.mlv : 0), 0), tiers: [1, 5, 10, 25, 50, 80, 120] },
  { id: 'courses', name: 'Organisateur', what: 'courses organisées', value: (s) => s.stats.races, tiers: [1, 5, 15, 40, 100, 200] },
  { id: 'groupes', name: 'Bon accueil', what: 'groupes ravis', value: (s) => s.stats.groups, tiers: [1, 5, 20, 60, 150, 400] },
  { id: 'contrats', name: 'Partenaire de confiance', what: 'contrats réussis', value: (s) => s.stats.contracts, tiers: [1, 3, 8, 20, 50] },
  { id: 'vedettes', name: 'Repaire de stars', what: 'visites de stars', value: (s) => Object.values(s.stars).reduce((a, x) => a + x.visits, 0), tiers: [1, 5, 15, 40, 100, 250] },
  { id: 'labels', name: 'Bâtisseur de légende', what: 'nouveaux parcs lancés', value: (s) => s.prestige.count, tiers: [1, 3, 6, 10, 20, 35, 50] },
]
export const TROPHY_BONUS = 0.01 // recettes en plus par palier obtenu
export const trophyTier = (s: GameState, id: string) => s.trophies[id] ?? 0
export const trophyCount = (s: GameState) => TROPHIES.reduce((a, t) => a + trophyTier(s, t.id), 0)
export const trophyGems = (tier: number) => 5 + tier * 5
export const trophyReady = (s: GameState, t: TrophyDef) => trophyTier(s, t.id) < t.tiers.length && t.value(s) >= t.tiers[trophyTier(s, t.id)]
export const trophiesReady = (s: GameState) => TROPHIES.filter((t) => trophyReady(s, t)).length
export function claimTrophy(s: GameState, id: string): Result {
  const t = TROPHIES.find((x) => x.id === id)
  if (!t || !trophyReady(s, t)) return fail('Palier pas encore atteint')
  s.gems += trophyGems(trophyTier(s, id))
  s.trophies[id] = trophyTier(s, id) + 1
  return { ok: true }
}

/** Prend tous les paliers atteints, même plusieurs pour un seul trophée. */
export function claimAllTrophies(s: GameState) {
  const { gems } = s
  let n = 0
  for (const t of TROPHIES) while (claimTrophy(s, t.id).ok) n++
  return { n, gems: s.gems - gems }
}

// ---------- Multiplicateurs ----------
/** Recettes : talents et trophées (partout), formation du gérant (dans son bâtiment). */
export const revenueMult = (s: GameState, b?: BuildingId) =>
  (1 + 0.15 * talent(s, 'partenaires')) * (1 + 0.05 * gemPerk(s, 'sponsor')) * (1 + TROPHY_BONUS * trophyCount(s)) * (b && s.buildings[b].manager ? 1 + MANAGER_BONUS * s.buildings[b].mlv : 1)
export const demandTalent = (s: GameState) => 1 + 0.08 * talent(s, 'renom')
export const offlineTalent = (s: GameState) => 1 + 0.4 * talent(s, 'nuit')
export const xpTalent = (s: GameState) => 1 + 0.1 * talent(s, 'formation')
export const buildTimeTalent = (s: GameState) => 1 - 0.15 * talent(s, 'chantiers')
export const wearTalent = (s: GameState) => 1 - 0.12 * talent(s, 'entretien')
