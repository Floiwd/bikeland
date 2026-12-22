// Défis quotidiens : un objectif par jour, avec des gemmes à la clé.
import type { GameState } from './state'

export interface DailyDef {
  id: string
  title: (t: number) => string
  /** valeur actuelle à comparer à l'objectif */
  value: (s: GameState) => number
  /** objectif adapté à la taille du parc */
  target: (s: GameState) => number
  gems: number
  /** compteur au départ de la journée, pour les défis « fais-en N aujourd'hui » */
  from?: (s: GameState) => number
}
const base = (s: GameState) => (s.lastDay ? s.lastDay.forfaits + s.lastDay.services : 400)
const riders = (s: GameState) => s.lastDay?.riders ?? 25
const eur = (n: number) => `${Math.round(n).toLocaleString('fr-FR')} €`

/** Tout ce qui a été aménagé : éléments posés, renforts et améliorations de bâtiments. */
const works = (s: GameState) =>
  Object.values(s.pistes).reduce((a, p) => a + p.slots.filter(Boolean).length + p.lv.reduce((x, y) => x + y, 0), 0) +
  Object.values(s.buildings).reduce((a, b) => a + Object.values(b.levels).reduce((x, y) => x + y, 0), 0)

export const DAILIES: DailyDef[] = [
  { id: 'riders', title: (t) => `Accueille ${t} riders aujourd’hui`, value: (s) => s.today.riders, target: (s) => Math.ceil(riders(s) * 1.1), gems: 4 },
  { id: 'recette', title: (t) => `Encaisse ${eur(t)} aujourd’hui`, value: (s) => s.today.forfaits + s.today.services, target: (s) => Math.ceil((base(s) * 1.12) / 10) * 10, gems: 5 },
  { id: 'services', title: (t) => `Fais ${eur(t)} de recette dans les services`, value: (s) => s.today.services, target: (s) => Math.max(50, Math.ceil(((s.lastDay?.services ?? 100) * 1.15) / 10) * 10), gems: 4 },
  { id: 'sat', title: (t) => `Garde la satisfaction au-dessus de ${t} % jusqu’au soir`, value: (s) => Math.round(s.reputation), target: (s) => Math.min(92, Math.round(s.reputation) + 3), gems: 6 },
  { id: 'pistes', title: () => 'Garde toutes tes pistes ouvertes au-dessus de 70 % d’état', value: (s) => Math.round(Math.min(...Object.values(s.pistes).filter((p) => p.open).map((p) => p.cond))), target: () => 70, gems: 4 },
  { id: 'forfaits', title: (t) => `Vends pour ${eur(t)} de forfaits`, value: (s) => s.today.forfaits, target: (s) => Math.max(100, Math.ceil(((s.lastDay?.forfaits ?? 250) * 1.12) / 10) * 10), gems: 4 },
  { id: 'sourires', title: (t) => `Renvoie tes visiteurs chez eux avec ${t} % de satisfaction en moyenne`, value: (s) => (s.today.visits ? Math.round(s.today.satisfaction / s.today.visits) : 0), target: (s) => Math.max(50, Math.min(88, (s.lastDay?.satisfaction ?? 65) + 2)), gems: 6 },
  { id: 'coffres', title: () => 'Récolte à temps : aucun coffre plein jusqu’au soir', value: (s) => (s.today.lost > 0 ? 0 : 1), target: () => 1, gems: 5 },
  { id: 'travaux', title: (t) => (t > 1 ? `Fais ${t} travaux aujourd’hui : élément, renfort ou amélioration` : 'Pose un élément ou améliore un bâtiment aujourd’hui'), value: (s) => Math.max(0, works(s) - (s.daily?.from ?? 0)), from: works, target: (s) => (s.totalDays < 4 ? 1 : 3), gems: 5 },
]

/** Les défis « jusqu'au soir », jugés à la fermeture. */
export const EVENING = new Set(['sat', 'pistes', 'sourires', 'coffres'])
export const dailyDef = (s: GameState) => DAILIES.find((d) => d.id === s.daily?.id)

/** Tire le défi du jour (appelé au début de chaque journée). */
export function rollDaily(s: GameState) {
  const d = DAILIES[Math.floor(Math.random() * DAILIES.length)]
  s.daily = { id: d.id, target: d.target(s), claimed: false, done: false, day: s.totalDays, from: d.from?.(s) }
}

/** Vérifie le défi en cours de journée. Les défis « jusqu'au soir » se valident à la fermeture. */
export function checkDaily(s: GameState, endOfDay = false) {
  const st = s.daily
  const d = dailyDef(s)
  if (!st || !d || st.done) return
  const ok = d.value(s) >= st.target
  if (EVENING.has(d.id)) {
    if (endOfDay && ok) st.done = true
  } else if (ok) st.done = true
}

export const dailyGems = (s: GameState) => dailyDef(s)?.gems ?? 0
export function claimDaily(s: GameState): boolean {
  const st = s.daily
  if (!st || !st.done || st.claimed) return false
  st.claimed = true
  s.gems += dailyGems(s)
  s.money += Math.round(base(s) * 0.25)
  return true
}
export const dailyMoney = (s: GameState) => Math.round(base(s) * 0.25)
