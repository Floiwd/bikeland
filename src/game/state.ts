import { CONTRACTS, type ActiveContract, type ContractOffer } from './contracts'
import { mergeContent, newContent, type ContentState } from './content/state'
import { STARS } from './events'
import { GROUPS, type Booking } from './bookings'
import { GEM_PERKS, ELEMENT_MAX, MANAGER_MAX, STAR_RESCALE, TALENTS } from './progress'
import { BUILDINGS, ELEMENTS, LOTS, OPEN_MIN, PISTES, SEASON_DAYS, WEATHER, type BuildingId, type Need, type Pt, type Weather } from './data'

export type Phase =
  | 'toCaisse' | 'queueCaisse' | 'atCaisse'
  | 'toService' | 'atService'
  | 'toLocation' | 'atLocation'
  | 'toNavette' | 'queueNavette' | 'inNavette'
  | 'toLift' | 'queueLift' | 'inLift'
  | 'riding' | 'toParking' | 'gone'

export interface Rider {
  id: number
  kind: 'debutant' | 'confirme'
  phase: Phase
  x: number
  y: number
  path: Pt[]
  pathLen: number
  dist: number
  speed: number
  timer: number
  runsLeft: number
  needs: Need[] // besoins à satisfaire pendant la visite, dans l'ordre
  service?: BuildingId // service en cours
  rents: boolean
  half: boolean // forfait demi-journée
  night?: boolean // forfait nocturne
  skin?: string // sprite particulier (pro, star)
  pro?: boolean // coureur d'une compétition
  star?: string // rider star
  online?: boolean // forfait acheté en ligne : passe devant la caisse
  offPeak?: boolean // arrivé aux heures creuses : forfait réduit
  asks?: boolean // a une question à poser (content/askers.ts)
  regular?: string // habitué du jour (content/regulars.ts)
  hi?: boolean // déjà salué par le joueur
  book?: number // réservation de groupe
  n?: number // personnes représentées par ce rider quand l'affluence dépasse l'affichage (1 par défaut)
  sat: number
  pisteId?: string
  crashAt?: number // distance de la chute pendant cette descente
  fell?: boolean // chute déjà passée
  told?: boolean // a déjà raconté sa chute (content/excuses.ts)
  down?: number // secondes restantes au sol
  lane: number // décalage latéral sur le tracé
  cur: number // vitesse actuelle (lissée)
  tx: number // cible quand le rider se place (file, terrasse)
  ty: number
}

export interface BuildingState {
  levels: Record<string, number>
  pending: number // argent à récolter
  manager: boolean
  mlv: number // formation du gérant (0 = embauché)
  lastDayRevenue: number
  avgRevenue: number // recette lissée sur plusieurs jours (gains hors ligne)
  todayRevenue: number
}

export interface PisteState {
  open: boolean
  slots: (string | null)[]
  lv: number[] // renforcement de l'élément de chaque emplacement
  cond: number // état de la piste 0..100 (usure)
  lit?: boolean // éclairage installé : ouverte en nocturne
}

export interface LotState {
  owned: boolean
  building: BuildingId | 'parking' | null
  buildLeft: number // secondes de chantier restantes
}

export interface DayStats {
  day: number
  riders: number
  woes: Record<string, number> // points de satisfaction perdus, par cause
  visits: number // visites terminées (base de la satisfaction moyenne)
  forfaits: number
  services: number
  lost: number // recette perdue (coffre plein)
  satisfaction: number
  xp: number
}

export interface GameState {
  version: 2
  money: number
  gems: number
  xp: number
  year: number
  day: number // jour de la saison, 1..SEASON_DAYS
  totalDays: number
  time: number // minutes de la journée
  dayOver: number // > 0 : pause de fin de journée (secondes restantes)
  reputation: number // satisfaction du parc 0..100
  price: number // forfait journée
  priceHalf: number // forfait demi-journée (après 13 h)
  weather: Weather
  forecast: Weather
  event: string | null
  boost: number // jours restants de boost d'affluence (gemmes)
  crew: boolean // équipe d'entretien des pistes
  flow: { online: number; offPeak: boolean } // vente en ligne (indice de ONLINE_SHARE) et tarif heures creuses
  autoPrice: boolean // tarif automatique (suit le prix juste)
  competition: { pisteId: string; day: number; tier: number; format?: string; done?: boolean } | null // course prévue
  lastCompetition: number // jour de la dernière course
  stars: Record<string, { visits: number; review?: string; day?: number; here?: boolean }> // riders stars venus au parc
  starToday: string | null // star présente aujourd'hui
  news: { title: string; text: string; img?: string; minor?: boolean; hint?: boolean }[] // hint : fait découvrir un geste, jamais regroupée et espacée des autres ; annonces à afficher (vidées par le moteur) ; minor : regroupée en premier s'il y en a trop
  daily: { id: string; target: number; claimed: boolean; done: boolean; day: number; from?: number } | null // défi du jour
  buildings: Record<BuildingId, BuildingState>
  pistes: Record<string, PisteState>
  lots: Record<string, LotState>
  rentalsToday: number
  spawnAcc: number
  groupDone: boolean
  today: DayStats
  lastDay: DayStats | null
  history: { day: number; revenue: number; riders: number; sat: number }[]
  objectives: Record<string, 'claimed'>
  stats: { riders: number; revenue: number; bestDay: number; races: number; groups: number; contracts: number }
  content: ContentState // histoires, décisions, journal (voir content/)
  prestige: { count: number; stars: number; earned: number; runRevenue: number; unit: number; bestLevel: number; talents: Record<string, number> } // label et talents
  trophies: Record<string, number> // paliers obtenus
  contract: { offers: ContractOffer[]; active: ActiveContract | null } // contrat en cours et propositions
  gemPerks: Record<string, number> // avantages permanents achetés en gemmes
  bookings: { offers: Booking[]; accepted: Booking[] } // réservations de groupes
  savedAt: number
  // runtime (non sauvegardé)
  riders: Rider[]
  nextId: number
  caisseQueue: number[]
  caisseServing: { id: number; t: number }[]
  navetteQueue: number[]
  navette: { phase: 'loading' | 'up' | 'down'; dist: number; wait: number; passengers: number[] }
  serviceSlots: Partial<Record<BuildingId, { id: number; t: number; load?: number }[]>>
  liftQueues: Record<string, number[]>
  liftTimers: Record<string, number>
}

const building = (id: BuildingId): BuildingState => ({
  levels: Object.fromEntries(BUILDINGS[id].upgrades.map((u) => [u.id, 0])),
  pending: 0,
  manager: false,
  mlv: 0,
  lastDayRevenue: 0,
  avgRevenue: 0,
  todayRevenue: 0,
})

export const emptyDay = (day: number): DayStats => ({ day, woes: {}, riders: 0, visits: 0, forfaits: 0, services: 0, lost: 0, satisfaction: 0, xp: 0 })

export function newGame(): GameState {
  return {
    version: 2,
    money: 1500,
    gems: 25,
    xp: 0,
    year: 1,
    day: 1,
    totalDays: 1,
    time: OPEN_MIN,
    dayOver: 0,
    reputation: 70,
    price: 15,
    priceHalf: 10,
    weather: 'soleil',
    forecast: 'nuageux',
    event: null,
    boost: 0,
    crew: false,
    autoPrice: true,
    flow: { online: 0, offPeak: false },
    daily: null,
    competition: null,
    lastCompetition: -99,
    stars: {},
    starToday: null,
    news: [],
    buildings: Object.fromEntries((Object.keys(BUILDINGS) as BuildingId[]).map((id) => [id, building(id)])) as Record<BuildingId, BuildingState>,
    pistes: Object.fromEntries(PISTES.map((p) => [p.id, { open: p.unlockCost === 0, slots: p.slots.map(() => null), lv: p.slots.map(() => 0), cond: 100 }])),
    lots: Object.fromEntries(LOTS.map((l) => [l.id, { owned: !!l.initial, building: l.initial ?? null, buildLeft: 0 }])),
    rentalsToday: 0,
    spawnAcc: 0,
    groupDone: false,
    today: emptyDay(1),
    lastDay: null,
    history: [],
    objectives: {},
    stats: { riders: 0, revenue: 0, bestDay: 0, races: 0, groups: 0, contracts: 0 },
    content: newContent(),
    prestige: { count: 0, stars: 0, earned: 0, runRevenue: 0, unit: 2, bestLevel: 1, talents: {} },
    trophies: {},
    gemPerks: {},
    contract: { offers: [], active: null },
    bookings: { offers: [], accepted: [] },
    savedAt: Date.now(),
    riders: [],
    nextId: 1,
    caisseQueue: [],
    caisseServing: [],
    navetteQueue: [],
    navette: { phase: 'loading', dist: 0, wait: 0, passengers: [] },
    serviceSlots: {},
    liftQueues: {},
    liftTimers: {},
  }
}

// ---------- Nettoyage d'une partie chargée ----------
const num = (v: unknown, fallback: number, min = 0, max = Infinity) =>
  typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback

/** Remplace tout ce que le jeu ne connaît pas (élément, bâtiment ou niveau d'une autre version, nombre invalide). */
function sanitize(s: GameState, base: GameState) {
  for (const id of Object.keys(s.buildings) as BuildingId[]) {
    const b = s.buildings[id]
    b.levels = Object.fromEntries(BUILDINGS[id].upgrades.map((u) => [u.id, Math.floor(num(b.levels[u.id], 0, 0, u.costs.length))]))
    b.pending = num(b.pending, 0)
    b.lastDayRevenue = num(b.lastDayRevenue, 0)
    b.avgRevenue = num(b.avgRevenue, 0) || b.lastDayRevenue // parties d'avant la moyenne
    b.todayRevenue = num(b.todayRevenue, 0)
    b.mlv = Math.floor(num(b.mlv, 0, 0, MANAGER_MAX))
    b.manager = b.manager === true
  }
  for (const p of PISTES) {
    const st = s.pistes[p.id]
    const saved = Array.isArray(st.slots) ? st.slots : []
    st.slots = p.slots.map((_, i) => (ELEMENTS.some((e) => e.id === saved[i]) ? saved[i] : null))
    st.lv = st.slots.map((e, i) => (e ? Math.floor(num(st.lv[i], 0, 0, ELEMENT_MAX)) : 0))
    st.cond = num(st.cond, 100, 0, 100)
    st.open = st.open === true || p.unlockCost === 0
  }
  const seen = new Set<string>()
  for (const l of LOTS) {
    const lot = s.lots[l.id]
    lot.buildLeft = num(lot.buildLeft, 0)
    const b = lot.building
    // bâtiment inconnu ou en double : l'emplacement redevient libre
    if (b && b !== 'parking' && (!BUILDINGS[b] || seen.has(b))) { lot.building = null; lot.buildLeft = 0 }
    if (l.initial) { lot.owned = true; lot.building = l.initial; lot.buildLeft = 0 }
    if (lot.building) seen.add(lot.building)
  }
  s.flow = { online: [0, 1, 2, 3].includes(s.flow?.online) ? s.flow.online : 0, offPeak: s.flow?.offPeak === true }
  const okContract = (c: ContractOffer | null) => !!c && c.kind in CONTRACTS && Number.isFinite(c.target) && Number.isFinite(c.money) && Number.isFinite(c.gems)
  s.contract = { offers: Array.isArray(s.contract.offers) ? s.contract.offers.filter(okContract) : [], active: s.contract.active ?? null }
  const ac = s.contract.active
  if (ac && !(okContract(ac) && Number.isFinite(ac.until) && Number.isFinite(ac.base) && Number.isFinite(ac.days))) s.contract.active = null
  const pr = s.prestige
  for (const k of ['count', 'stars', 'earned', 'runRevenue'] as const) pr[k] = num(pr[k], 0)
  pr.unit = 2
  pr.bestLevel = num(pr.bestLevel, 1, 1)
  pr.talents = Object.fromEntries(TALENTS.map((t) => [t.id, Math.floor(num(pr.talents[t.id], 0, 0, t.max))]).filter(([, l]) => l))
  s.gemPerks = Object.fromEntries(GEM_PERKS.map((p) => [p.id, Math.floor(num(s.gemPerks[p.id], 0, 0, p.max))]).filter(([, l]) => l))
  s.trophies = Object.fromEntries(Object.entries(s.trophies).map(([id, l]) => [id, Math.floor(num(l, 0))]))
  if (s.day >= 1) s.day = Math.min(SEASON_DAYS, Math.floor(s.day)) // en dessous de 1, save.ts refuse la copie et en prend une autre
  for (const k of ['weather', 'forecast'] as const) if (!Object.hasOwn(WEATHER, s[k])) s[k] = base[k]
  if (!STARS.some((x) => x.id === s.starToday)) s.starToday = null
  for (const d of [s.today, s.lastDay]) if (d && (!d.woes || typeof d.woes !== 'object')) d.woes = {}
  for (const d of [s.today, s.lastDay]) if (d) for (const k of ['riders', 'visits', 'forfaits', 'services', 'lost', 'satisfaction', 'xp'] as const) if (!Number.isFinite(d[k])) d[k] = 0
  s.time = num(s.time, base.time, OPEN_MIN)
  s.reputation = num(s.reputation, base.reputation, 0, 100)
  s.history = Array.isArray(s.history) ? s.history.filter((h) => h && [h.day, h.revenue, h.riders, h.sat].every(Number.isFinite)) : []
  if (!Array.isArray(s.news)) s.news = []
  if (!Array.isArray(s.bookings.offers) || !Array.isArray(s.bookings.accepted)) s.bookings = base.bookings
  for (const k of ['offers', 'accepted'] as const) s.bookings[k] = s.bookings[k].filter((b) => b && GROUPS.some((g) => g.id === b.type) && Number.isFinite(b.size) && Number.isFinite(b.price))
  // un groupe présent au moment de la fermeture de la page a disparu avec elle
  for (const b of s.bookings.accepted) b.left = 0
  // star encore au parc à la fermeture de la page : elle revient, sa visite n'est pas perdue
  s.stars = Object.fromEntries(Object.entries(s.stars).filter(([, st]) => st && typeof st === 'object').map(([id, st]) => [id, { ...st, visits: Math.floor(num(st.visits, 0, 0)) }]))
  for (const st of Object.values(s.stars)) if (st.here) { delete st.here; delete st.day }
  if (s.competition && !PISTES.some((p) => p.id === s.competition!.pisteId)) s.competition = null
}

// ---------- Sérialisation (le stockage lui-même est dans save.ts) ----------
const RUNTIME_KEYS = ['riders', 'nextId', 'caisseQueue', 'caisseServing', 'navetteQueue', 'navette', 'serviceSlots', 'liftQueues', 'liftTimers'] as const

export function serialize(s: GameState): string {
  const copy: Record<string, unknown> = { ...s, savedAt: Date.now() }
  for (const k of RUNTIME_KEYS) delete copy[k]
  return JSON.stringify(copy)
}

export function deserialize(json: string): GameState | null {
  try {
    const data = JSON.parse(json)
    if (!data || !(Number.isInteger(data.version) && data.version >= 1)) return null
    const base = newGame()
    const s: GameState = { ...base, ...data, version: 2 }
    // un champ du mauvais type (copie abîmée, ancienne version) reprend sa valeur par défaut
    for (const k of Object.keys(base) as (keyof GameState)[]) {
      const b = base[k], v = data[k]
      if (v === undefined) continue
      if (typeof b === 'number' && !(typeof v === 'number' && Number.isFinite(v))) (s as unknown as Record<string, unknown>)[k] = b
      else if (typeof b === 'boolean' && typeof v !== 'boolean') (s as unknown as Record<string, unknown>)[k] = b
      else if (b !== null && typeof b === 'object' && (v === null || typeof v !== 'object')) (s as unknown as Record<string, unknown>)[k] = b
    }
    // fusion prudente : les champs ajoutés depuis gardent leur valeur par défaut
    s.buildings = { ...base.buildings }
    for (const id of Object.keys(base.buildings) as BuildingId[]) {
      s.buildings[id] = { ...base.buildings[id], ...(data.buildings?.[id] ?? {}) }
      s.buildings[id].levels = { ...base.buildings[id].levels, ...(data.buildings?.[id]?.levels ?? {}) }
    }
    s.pistes = { ...base.pistes }
    for (const id of Object.keys(base.pistes)) {
      const p = (s.pistes[id] = { ...base.pistes[id], ...(data.pistes?.[id] ?? {}) })
      if (!Array.isArray(p.slots)) p.slots = base.pistes[id].slots
      p.lv = p.slots.map((_: unknown, i: number) => data.pistes?.[id]?.lv?.[i] ?? 0)
    }
    s.lots = { ...base.lots }
    if (data.lots) for (const id of Object.keys(data.lots)) if (base.lots[id]) s.lots[id] = { ...base.lots[id], ...data.lots[id] }
    if (data.version === 1) {
      s.lots['l-sud-est'] = { owned: true, building: 'cafe', buildLeft: 0 } // le café existait déjà
      s.day = ((data.day - 1) % 28) + 1
      s.totalDays = data.day
    }
    s.content = mergeContent(data.content)
    s.today = { ...emptyDay(s.day), ...(data.today ?? {}) }
    s.stats = { ...base.stats, ...(data.stats ?? {}) }
    // parties d'avant le label : tout ce qui a été gagné compte pour le premier
    s.prestige = { ...base.prestige, runRevenue: s.stats.revenue, ...(data.prestige ?? {}) }
    s.prestige.talents = { ...(data.prestige?.talents ?? {}) }
    // recettes comptées avec l'ancien barème des étoiles : converties, pour que le parc en cours garde ses étoiles
    if (data.prestige?.unit === undefined) s.prestige.runRevenue *= STAR_RESCALE
    s.lastDay = data.lastDay ? { ...emptyDay(0), ...data.lastDay } : null
    // anciennes parties : pas de compteur de visites, on repart du nombre de riders du jour
    if (data.today && data.today.visits === undefined) s.today.visits = s.today.riders
    sanitize(s, base)
    s.riders = []
    s.caisseQueue = []
    s.caisseServing = []
    s.navetteQueue = []
    s.navette = { phase: 'loading', dist: 0, wait: 0, passengers: [] }
    s.serviceSlots = {}
    s.liftQueues = {}
    s.liftTimers = {}
    return s
  } catch {
    return null
  }
}
