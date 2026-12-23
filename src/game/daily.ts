// Défis quotidiens : un objectif par jour, avec des gemmes à la clé.
import { acceptedFor } from './bookings'
import { levelOf, type BuildingId } from './data'
import { sighting } from './content/animals'
import { regularDay, regularToday } from './content/regulars'
import { freshDare, noteDare } from './content/dares'
import { caredToday, hasDog } from './content/dog'
import { lessonsDone, lessonWaiting } from './content/pupils'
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
  /** jours où le défi a un sens (sinon il n'est pas tiré) */
  when?: (s: GameState) => boolean
}
const base = (s: GameState) => (s.lastDay ? s.lastDay.forfaits + s.lastDay.services : 400)
const riders = (s: GameState) => s.lastDay?.riders ?? 25
/** Affluence moyenne de la semaine. */
const usual = (s: GameState) => { const h = s.history.slice(-7); return h.reduce((a, d) => a + d.riders, 0) / Math.max(1, h.length) }
const eur = (n: number) => `${Math.round(n).toLocaleString('fr-FR')} €`

/** Tout ce qui a été aménagé : éléments posés, renforts et améliorations de bâtiments. */
const works = (s: GameState) =>
  Object.values(s.pistes).reduce((a, p) => a + p.slots.filter(Boolean).length + p.lv.reduce((x, y) => x + y, 0), 0) +
  Object.values(s.buildings).reduce((a, b) => a + Object.values(b.levels).reduce((x, y) => x + y, 0), 0)

const greeted = (s: GameState) => s.content.counters.saluts ?? 0
const today = (key: string) => (s: GameState) => (s.content.counters[key] === s.totalDays ? 1 : 0)
/** Une journée consacrée à un service : battre sa recette d'hier. */
const shop = (id: BuildingId, title: (t: string) => string): DailyDef => ({
  id: 'chez-' + id, gems: 5,
  title: (t) => title(eur(t)),
  value: (s) => Math.floor(s.buildings[id].todayRevenue),
  target: (s) => Math.max(40, Math.ceil((s.buildings[id].lastDayRevenue * 1.12) / 10) * 10),
  when: (s) => s.buildings[id].lastDayRevenue >= 40,
})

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
  { id: 'accueil', title: () => 'Un groupe arrive aujourd’hui : renvoie-le ravi', value: (s) => Math.max(0, s.stats.groups - (s.daily?.from ?? 0)), from: (s) => s.stats.groups, target: () => 1, gems: 6, when: (s) => acceptedFor(s, s.totalDays).length > 0 },
  { id: 'reserver', title: () => 'Accepte un groupe pour demain', value: (s) => acceptedFor(s, s.totalDays + 1).length, target: () => 1, gems: 3, when: (s) => s.bookings.offers.length > 0 },
  { id: 'histoire', title: () => 'Une histoire t’attend dans la journée : prends une décision', value: (s) => Math.max(0, (s.content.counters.decisions ?? 0) - (s.daily?.from ?? 0)), from: (s) => s.content.counters.decisions ?? 0, target: () => 1, gems: 3, when: (s) => !!s.content.dilemmaNext },
  { id: 'averse', title: (t) => `Accueille ${t} courageux malgré la météo`, value: (s) => s.today.riders, target: (s) => Math.max(10, Math.ceil(usual(s) * (s.weather === 'orage' ? 0.45 : 0.72))), gems: 6, when: (s) => (s.weather === 'pluie' || s.weather === 'orage') && s.history.length >= 3 },
  { id: 'matin', title: (t) => `Accueille ${t} lève-tôt avant midi`, value: (s) => (s.time < 12 * 60 || s.daily?.done ? s.today.riders : 0), target: (s) => Math.max(8, Math.ceil(riders(s) * 0.46)), gems: 5, when: (s) => s.totalDays > 2 },
  // sur le terrain : des gestes à faire sur la carte ou dans l'onglet Vie
  { id: 'bonjour', title: (t) => `Dis bonjour à ${t} riders : touche-les sur la carte`, value: (s) => Math.max(0, greeted(s) - (s.daily?.from ?? 0)), from: greeted, target: (s) => Math.min(12, Math.max(5, Math.round(riders(s) * 0.15))), gems: 5, when: (s) => s.totalDays > 1 },
  { id: 'cliche', title: () => 'Photographie l’animal du jour : il se cache sur la carte', value: today('animal-jour'), target: () => 1, gems: 5, when: (s) => !!sighting(s) },
  { id: 'trouvaille', title: () => 'Ramasse l’objet posé au bord d’une piste, à partir de 10 h', value: today('surprise:jour'), target: () => 1, gems: 5, when: (s) => levelOf(s.xp) >= 3 && s.totalDays % 2 === 1 },
  { id: 'habitue', title: () => 'Parle à l’habitué du jour : un cœur flotte au-dessus de sa tête', value: today(regularDay), target: () => 1, gems: 4, when: (s) => !!regularToday(s) },
  { id: 'mascotte', title: () => 'Occupe-toi de la mascotte (Gestion, onglet Vie)', value: (s) => (caredToday(s) ? 1 : 0), target: () => 1, gems: 3, when: hasDog },
  { id: 'lecon', title: () => 'Donne son cours à ton élève (Gestion, onglet Vie)', value: (s) => Math.max(0, lessonsDone(s) - (s.daily?.from ?? 0)), from: lessonsDone, target: () => 1, gems: 4, when: lessonWaiting },
  shop('cafe', (t) => `Fais ${t} au café aujourd’hui`),
  shop('snack', (t) => `Fais ${t} au snack aujourd’hui`),
  shop('boutique', (t) => `Fais ${t} à la boutique aujourd’hui`),
]

/** Les défis « jusqu'au soir », jugés à la fermeture. */
export const EVENING = new Set(['sat', 'pistes', 'sourires', 'coffres'])
export const dailyDef = (s: GameState) => DAILIES.find((d) => d.id === s.daily?.id)

/** Tire le défi du jour (appelé au début de chaque journée). */
export function rollDaily(s: GameState) {
  const open = DAILIES.filter((d) => !d.when || d.when(s))
  const fresh = open.filter((d) => freshDare(s, d.id)), list = fresh.length ? fresh : open
  const d = list[Math.floor(Math.random() * list.length)]
  s.daily = { id: d.id, target: d.target(s), claimed: false, done: false, day: s.totalDays, from: d.from?.(s) }
  noteDare(s, d.id)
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
