// Simulation pure (sans affichage) : flux d'arrivées, files, navette, pistes, services, argent,
// saison, météo, événements, progression.
import { pickStar } from './content/starInvite'
import { starArrives } from './content/starReturns'
import { DARE_WON, RACE_ENDS, STAR_BACK, STAR_SAYS } from './content/headlines'
import { inTurn } from './content/returning'
import { tip, tipWords } from './content/tips'
import { rogerSays } from './content/dares'
import { noteCare } from './content/care'
import { noteRepair, openLook } from './content/secondLook'
import { podiumImg } from './content/podiums'
import {
  WORLD, WORLD_ID, WORLDS, BUILDINGS, REVENUE_BUILDINGS, CLOSE_MIN, NIGHT_START, NIGHT_CLOSE, NIGHT_LAST_ARRIVAL, LIGHT_LEVEL, LIGHT_COST, ELEMENTS, EVENTS, GAME_MIN_PER_SEC, LAST_ARRIVAL_MIN, LOTS, MONTH_DEMAND,
  OFFLINE_EFFICIENCY, OPEN_MIN, PISTES, ROAD, ROAD_LEN, ROAD_PACE, SEASON_DAYS, SERVICE_BY_NEED, SPOTS,
  DAY_REAL_SECONDS, LIFTS, WEATHER, COMBOS, STYLE, STYLE_NAME, elementById, levelOf, pathLength, pointAt, pointDirAt, smooth,
  type BuildingId, type LiftId, type Need, type Pt, type Weather,
} from './data'
import { emptyDay, type GameState, type Rider } from './state'
import { campaignDays, offlineMaxSeconds, ELEMENT_BONUS, ELEMENT_MAX, MANAGER_MAX, buildTimeTalent, demandTalent, elementUpCost, managerCost, offlineTalent, revenueMult, talent, wearTalent, xpTalent } from './progress'
import { spotMult } from './spots'
import { groupWoe } from './woes'
import { groupLetter, happyTitle, letterImg } from './content/letters'
import { acceptedFor, bookingBonus, groupDef, rollBookings, type Booking } from './bookings'
import { rollContracts, settleContract } from './contracts'
import { checkDaily, claimDaily, dailyGems, dailyMoney, rollDaily } from './daily'
import { parkTeam } from './content/team'
import { ceremony, writePage } from './content/yearbook'
import { noteRecord, winningMark } from './content/records'
import { phoneCall, startList } from './content/coach'
import { announceSurprise } from './content/surprises'
import { checkFeat } from './content/feats'
import { nightMoment } from './content/nights'
import { firstDays } from './content/firstdays'
import { settleProno } from './content/pronos'
import { seatQueue } from './queue'
import { LIVE_END, bellThanks, finalOrder, startFinal } from './content/raceLive'
import { AUTOGRAPHS, proFace, signPodium } from './content/autographs'
import { welcomeAsker } from './content/askers'
import { promisePhoto } from './content/groupPhoto'
import { welcomeRegular } from './content/regulars'
import { racersMet } from './content/racerTalk'
import { announceFormat, closeSeason, courseFit, fitPrize, formatOf, raceAllowed, recordRace, runRace } from './content/races'
import { contentEndDay, contentStartDay, contentTick, rollEvent } from './content'
import { contentDemand, contentSat, count } from './content/state'
import { themeDemand, themeSat, themeWear } from './content/seasons'
import { COMPET_COOLDOWN, COMPET_TIERS, STAR_LEVEL, STAR_PERK, starDef } from './events'
import { starLooks, starReview } from './content/starReviews'

const WALK = 55
// Régler le flux : deux leviers gratuits, chacun payé par une part de la recette des forfaits.
export const FLOW_LEVEL = 4
export const ONLINE_SHARE = [0, 25, 50, 75] // % des riders qui achètent leur forfait en ligne
export const ONLINE_FEE = 0.1 // commission du site de vente
export const OFFPEAK_MIN = 11 * 60
export const OFFPEAK_CUT = 0.15 // remise pour les arrivées après 11 h
const CURVE = { normal: [1.5, 0.9, 0.5], offPeak: [1.1, 1.1, 0.9] } // arrivées : matin, midi, après-midi
export function setOnline(s: GameState, i: number): Result {
  if (parkLevel(s) < FLOW_LEVEL) return { ok: false, reason: `Se débloque au niveau ${FLOW_LEVEL}` }
  if (ONLINE_SHARE[i] === undefined) return { ok: false, reason: 'Choix inconnu' }
  s.flow.online = i
  return { ok: true }
}
export function setOffPeak(s: GameState, on: boolean): Result {
  if (parkLevel(s) < FLOW_LEVEL) return { ok: false, reason: `Se débloque au niveau ${FLOW_LEVEL}` }
  s.flow.offPeak = on
  return { ok: true }
}
const CAISSE_SERVICE = 3.2 // s par client et par guichet
const NAVETTE_SPEED = 160
const NAVETTE_MAX_WAIT = 7
export const CRASH_TIME = 2.4 // s au sol après une chute
const HALF_DAY_MIN = 13 * 60

// ---------- Lectures ----------
export const upgradeValue = (s: GameState, b: BuildingId, up: string): number => {
  const def = BUILDINGS[b].upgrades.find((u) => u.id === up)
  if (!def) return 0
  return def.values[s.buildings[b].levels[up] ?? 0]
}

/** Emplacement où ce bâtiment est posé (chantier compris), sinon undefined. */
export function lotOf(s: GameState, b: BuildingId) {
  return LOTS.find((l) => s.lots[l.id]?.building === b)
}
export const isBuilt = (s: GameState, b: BuildingId) => {
  const l = lotOf(s, b)
  return !!l && s.lots[l.id].buildLeft <= 0
}
const frontOf = (s: GameState, b: BuildingId): Pt => {
  const l = lotOf(s, b)!
  return { x: l.x - 38, y: l.y + 22 }
}

export const parkLevel = (s: GameState) => levelOf(s.xp)
export const capOf = (s: GameState, b: BuildingId) => (b === 'caisse' ? upgradeValue(s, 'caisse', 'coffre') : upgradeValue(s, b, 'caisse'))

export interface ComboHit { name: string; bonus: number; at?: number }
/** Tous les bonus d'enchaînement d'une piste (combos nommés, rythme, variété, piste complète). */
export function pisteCombos(s: GameState, id: string): ComboHit[] {
  const slots = s.pistes[id].slots
  const hits: ComboHit[] = []
  for (let i = 0; i < slots.length - 1; i++) {
    const a = slots[i], b = slots[i + 1]
    if (!a || !b) continue
    const c = COMBOS.find((x) => x.a.includes(a) && x.b.includes(b))
    if (c) hits.push({ name: c.name, bonus: c.bonus, at: i })
    else if (STYLE[a] === STYLE[b] && a !== b) hits.push({ name: `Rythme ${STYLE_NAME[STYLE[a]].toLowerCase()}`, bonus: 3, at: i })
  }
  const placed = slots.filter(Boolean) as string[]
  // chaînes : 3 combos d'affilée ou plus = ligne de rêve
  let run = 0, best = 0
  for (let i = 0; i < slots.length - 1; i++) {
    run = hits.some((h) => h.at === i) ? run + 1 : 0
    best = Math.max(best, run)
  }
  if (best >= 3) hits.push({ name: 'Ligne de rêve', bonus: 12 })
  else if (best === 2) hits.push({ name: 'Double enchaînement', bonus: 5 })
  const styles = new Set(placed.map((e) => STYLE[e]))
  if (styles.size === 3) hits.push({ name: 'Variété', bonus: 5 })
  if (placed.length >= 3 && new Set(placed).size === placed.length) hits.push({ name: 'Aucun doublon', bonus: 3 })
  return hits
}
/** Multiplicateur quand toute la piste est aménagée. */
export const fullBonus = (s: GameState, id: string) => (s.pistes[id].slots.every(Boolean) ? 1.2 : 1)

export function pisteFun(s: GameState, id: string): number {
  const def = PISTES.find((p) => p.id === id)!
  const st = s.pistes[id]
  const base = def.baseFun + st.slots.reduce((a, e, i) => a + (e ? elementById(e).fun * (1 + ELEMENT_BONUS * (st.lv[i] ?? 0)) : 0), 0)
  const combos = pisteCombos(s, id).reduce((a, c) => a + c.bonus, 0)
  const raw = (base + combos) * fullBonus(s, id)
  // une piste abîmée est moins amusante
  const wear = st.cond >= 60 ? 1 : 0.4 + (st.cond / 60) * 0.6
  return Math.round(raw * wear * 10) / 10
}

export function attractiveness(s: GameState): number {
  const pistes = PISTES.filter((p) => s.pistes[p.id].open).reduce((a, p) => a + pisteFun(s, p.id), 0)
  const services = (['cafe', 'snack', 'toilettes', 'atelier', 'boutique', 'location', 'secours', 'hebergement'] as BuildingId[]).filter((b) => isBuilt(s, b)).length * 1.5
  const extras = Object.values(BUILDINGS).filter((b) => b.perk && isBuilt(s, b.id)).length
  // au-delà de 80 points de fun, chaque point compte moitié moins (garde l'économie sous contrôle)
  const p = pistes <= 80 ? pistes : 80 + (pistes - 80) * 0.5
  return Math.round((p + services + extras) * 10) / 10
}

/** Prix que les riders trouvent juste, selon l'intérêt du parc. */
export function fairPrice(s: GameState): number {
  const a = attractiveness(s)
  return Math.round(8 + Math.min(a, 120) * 0.55 + Math.max(0, a - 120) * 0.2)
}
export const fairHalf = (s: GameState) => Math.round(fairPrice(s) * 0.65)

/** Affluence selon le rapport prix / prix juste. Bien trop cher : la demande baisse plus vite que le prix ne monte. */
export function demandAtPrice(ratio: number): number {
  const linear = 1.6 - 0.6 * ratio
  const knee = (1.6 - 0.15) / 0.6 // au-delà, la droite passerait sous 0,15
  return ratio <= knee ? Math.min(1.3, linear) : 0.15 * (knee / ratio) ** 2
}
export const priceFactor = (s: GameState) => demandAtPrice(s.price / fairPrice(s))
/** Après 13 h, les riders regardent le tarif demi-journée (ou nocturne, qui en dépend). */
const priceFactorNow = (s: GameState) => (s.time >= HALF_DAY_MIN ? demandAtPrice(s.priceHalf / fairHalf(s)) : priceFactor(s))

/** Avancement de la saison, de 0 (1er avril) à 7 (fin octobre). */
export const seasonTime = (s: GameState) => ((s.day - 1) / SEASON_DAYS) * 7
export const monthIndex = (s: GameState) => Math.min(6, Math.floor(((s.day - 1) / SEASON_DAYS) * 7))
export const eventDef = (s: GameState) => EVENTS.find((e) => e.id === s.event)

// ---------- Montagnes ----------
/** Meilleur niveau d'une sauvegarde : lancer un nouveau parc ne referme pas les autres montagnes. */
function savedLevel(raw: string): number {
  const d = JSON.parse(raw)
  return Math.max(levelOf(d.xp ?? 0), d.prestige?.bestLevel ?? 0)
}
/** Niveau atteint sur chaque montagne (lu dans les sauvegardes de l'appareil). */
export function worldLevels(): Record<string, number> {
  const out: Record<string, number> = {}
  if (typeof localStorage === 'undefined') return out
  for (const w of WORLDS) {
    try {
      const raw = localStorage.getItem(w.id === 'alpes' ? 'bikeland-save-v1' : `bikeland-save-${w.id}`)
      out[w.id] = raw ? savedLevel(raw) : 0
    } catch { out[w.id] = 0 }
  }
  return out
}
export function worldUnlocked(id: string, lv = worldLevels()): boolean {
  if (id === 'alpes') return true
  if (id === 'canyon') return (lv.alpes ?? 0) >= 10
  return (lv.canyon ?? 0) >= 8 || (lv.alpes ?? 0) >= 14
}
let bonusCache: number | null = null
/** Renommée : +15 % d'affluence pour chaque autre montagne au niveau 10 ou plus. */
export function worldBonus(): number {
  if (bonusCache !== null) return bonusCache
  const lv = worldLevels()
  bonusCache = 1 + 0.15 * WORLDS.filter((w) => w.id !== WORLD_ID && (lv[w.id] ?? 0) >= 10).length
  return bonusCache
}

// ---------- Nocturnes ----------
export const hasNight = (s: GameState) => PISTES.some((p) => s.pistes[p.id].open && s.pistes[p.id].lit)
export const closeMin = (s: GameState) => (hasNight(s) ? NIGHT_CLOSE : CLOSE_MIN)
export const isNight = (s: GameState) => s.time >= NIGHT_START
export const nightPrice = (s: GameState) => Math.round(s.priceHalf * 1.4)
export function lightPiste(s: GameState, pisteId: string): Result {
  const d = def(pisteId)
  const st = s.pistes[pisteId]
  if (!st.open) return fail('Ouvre d’abord la piste')
  if (st.lit) return fail('Déjà éclairée')
  if (parkLevel(s) < LIGHT_LEVEL) return fail(`Niveau ${LIGHT_LEVEL} du parc requis`)
  if (s.money < LIGHT_COST[d.level]) return fail('Pas assez d’argent')
  s.money -= LIGHT_COST[d.level]
  st.lit = true
  return { ok: true }
}

// ---------- Compétitions ----------
export const competToday = (s: GameState) => !!s.competition && s.competition.day === s.totalDays && !s.competition.done
export const competCooldown = (s: GameState) => Math.max(0, s.lastCompetition + COMPET_COOLDOWN - s.totalDays)
export function organizeCompetition(s: GameState, pisteId: string, tier: number, format = 'descente'): Result {
  const t = COMPET_TIERS[tier]
  if (!t) return fail('Inconnu')
  if (s.competition && !s.competition.done) return fail('Une course est déjà prévue')
  if (parkLevel(s) < t.level) return fail(`Niveau ${t.level} du parc requis`)
  if (competCooldown(s) > 0) return fail(`Prochaine course possible dans ${competCooldown(s)} jour(s)`)
  const no = raceAllowed(s, pisteId, format)
  if (no) return fail(no)
  if (s.money < t.cost) return fail('Pas assez d’argent')
  s.money -= t.cost
  s.competition = { pisteId, day: s.totalDays + 1, tier, format }
  return { ok: true }
}
export const competPrize = (s: GameState) => {
  const c = s.competition
  if (!c) return 0
  return Math.round(((2500 + pisteFun(s, c.pisteId) * 60) * COMPET_TIERS[c.tier].prize * fitPrize(courseFit(s, c.pisteId, c.format))) / 50) * 50
}
function finishCompetition(s: GameState) {
  const c = s.competition!
  const t = COMPET_TIERS[c.tier]
  const prize = competPrize(s)
  const gems = 5 * (c.tier + 1)
  s.money += prize
  s.gems += gems
  s.reputation = Math.min(100, s.reputation + 5 * (c.tier + 1))
  s.today.services += prize
  s.stats.races++
  s.lastCompetition = s.totalDays
  const order = finalOrder(s) ?? runRace(c.format, Math.random, parkTeam(s), startList(s))
  const thanks = bellThanks(s, order[0].name)
  const prono = settleProno(s, order) // avant de clore : le pronostic porte sur la course en cours
  c.done = true
  count(s, 'races')
  const mark = noteRecord(s, c.pisteId, c.format, order[0], winningMark(s, c.pisteId, c.format, order[0], c.tier))
  const { podium: [a, b, d], bonus, place, story, team } = recordRace(s, order, prize)
  const mine = place ? ` ${s.content.championship.sponsored}, que tu parraines : ${place === 1 ? '1re place' : `${place}e place`}${bonus ? `, +${bonus.toLocaleString('fr-FR')} €` : ''}.` : ''
  s.news.push({ title: `${formatOf(c.format).name}, ${t.name.toLowerCase()} : ${inTurn(RACE_ENDS, (s.content.counters.races ?? 1) - 1)}`, text: `1. ${a} · 2. ${b} · 3. ${d}. ${story} ${mark} Sponsors : +${prize.toLocaleString('fr-FR')} €, +${gems} gemmes, réputation en hausse.${mine}${team && ' ' + team}${thanks}`, img: podiumImg(formatOf(c.format).id) })
  if (prono) s.news.push({ ...prono, img: 'histoires/roger' })
  const call = phoneCall(s, order)
  announceFormat(s)
  if (call) s.news.push({ ...call, img: proFace(s.content.championship.sponsored!) ?? 'competition', minor: true })
  signPodium(s, [a, b, d])
}

/** Argent gagné par minute réelle de jeu (vitesse ×1), d'après la dernière journée complète. */
export function moneyPerMinute(s: GameState): number {
  const d = s.lastDay
  const rev = d ? d.forfaits + d.services : (s.today.forfaits + s.today.services) / Math.max(0.05, (s.time - OPEN_MIN) / (CLOSE_MIN - OPEN_MIN))
  return Math.round((rev * 60) / (DAY_REAL_SECONDS + 5))
}

// ---------- Effets passifs (bâtiments v0.4) ----------
const PERK_BUILDINGS = (Object.values(BUILDINGS)).filter((b) => b.perk)
const perkVal = (s: GameState, b: BuildingId, v: string | number) => (typeof v === 'number' ? v : upgradeValue(s, b, v))
export function demandPerk(s: GameState): number {
  let m = 1
  for (const b of PERK_BUILDINGS) if (b.perk!.demand !== undefined && isBuilt(s, b.id)) m *= 1 + (perkVal(s, b.id, b.perk!.demand) * spotMult(s, b.id)) / 100
  return m
}
export function satPerk(s: GameState): number {
  let n = 0
  for (const b of PERK_BUILDINGS) if (b.perk!.sat !== undefined && isBuilt(s, b.id)) n += perkVal(s, b.id, b.perk!.sat) * spotMult(s, b.id)
  return n
}

/** Riders attendus sur une journée complète. */
export function expectedRiders(s: GameState, atPrice = priceFactor(s)): number {
  const bikes = (isBuilt(s, 'location') ? 1.15 : 1) * (isBuilt(s, 'hebergement') ? 1.12 : 1)
  const season = MONTH_DEMAND[monthIndex(s)]
  const weather = WEATHER[s.weather].demand
  const ev = eventDef(s)?.demand ?? 1
  const boost = s.boost > 0 ? 1.5 : 1
  // la montagne sature : au-delà d’un certain intérêt, le bouche-à-oreille porte de moins en moins
  const raw = (20 + attractiveness(s) * 3) * demandPerk(s)
  const base = raw <= 400 ? raw : 400 * Math.sqrt(raw / 400)
  const race = competToday(s) ? 1.4 + 0.5 * s.competition!.tier : 1
  return Math.round(
    base * (0.4 + s.reputation / 100) * atPrice * bikes * season * weather * ev * boost * race * WORLD.demand * worldBonus() * demandTalent(s) * contentDemand(s) * themeDemand(s),
  )
}

// ---------- Actions du joueur ----------
export type Result = { ok: true } | { ok: false; reason: string }
const fail = (reason: string): Result => ({ ok: false, reason })

export function buyElement(s: GameState, pisteId: string, slot: number, elementId: string): Result {
  const piste = PISTES.find((p) => p.id === pisteId)
  const el = ELEMENTS.find((e) => e.id === elementId)
  if (!piste || !el) return fail('Inconnu')
  if (!s.pistes[pisteId].open) return fail('Piste fermée')
  if (!el.levels.includes(piste.level)) return fail('Pas sur une piste ' + piste.level)
  if (parkLevel(s) < (el.parkLevel ?? 1)) return fail(`Niveau ${el.parkLevel} du parc requis`)
  if (s.pistes[pisteId].slots[slot] === elementId) return fail('Cet élément est déjà là')
  if (s.money < el.cost) return fail('Pas assez d’argent')
  s.money -= el.cost
  s.pistes[pisteId].slots[slot] = el.id
  s.pistes[pisteId].lv[slot] = 0 // remplacer un élément repart du niveau de base
  return { ok: true }
}

/** Ce qu'il y avait à cette place avant une pose, pour pouvoir revenir en arrière. */
export interface Undo { el: string; prev: string | null; lv: number }
/** Annule une pose : l'élément d'avant revient avec son renfort, et le prix est rendu. Rien si la place a changé depuis. */
export function undoElement(s: GameState, pisteId: string, slot: number, u: Undo): number {
  const st = s.pistes[pisteId]
  if (st?.slots[slot] !== u.el || st.lv[slot]) return 0
  const { cost } = elementById(u.el)
  st.slots[slot] = u.prev
  st.lv[slot] = u.lv
  s.money += cost
  return cost
}

/** Renforce un élément posé : plus de fun, sans changer les combos. */
export function upgradeElement(s: GameState, pisteId: string, slot: number): Result {
  const st = s.pistes[pisteId]
  const el = st?.slots[slot]
  if (!el) return fail('Rien à renforcer ici')
  const lv = st.lv[slot] ?? 0
  if (lv >= ELEMENT_MAX) return fail('Niveau maximum')
  const cost = elementUpCost(el, lv)
  if (s.money < cost) return fail('Pas assez d’argent')
  s.money -= cost
  st.lv[slot] = lv + 1
  return { ok: true }
}

export function unlockPiste(s: GameState, pisteId: string): Result {
  const piste = PISTES.find((p) => p.id === pisteId)!
  if (s.pistes[pisteId].open) return fail('Déjà ouverte')
  if (parkLevel(s) < piste.parkLevel) return fail(`Niveau ${piste.parkLevel} du parc requis`)
  if (s.money < piste.unlockCost) return fail('Pas assez d’argent')
  s.money -= piste.unlockCost
  s.pistes[pisteId].open = true
  return { ok: true }
}

export const repairCost = (s: GameState, pisteId: string) => Math.ceil((100 - s.pistes[pisteId].cond) * 6)
export function repairPiste(s: GameState, pisteId: string): Result {
  const cost = repairCost(s, pisteId)
  if (cost <= 0) return fail('Piste en parfait état')
  if (s.money < cost) return fail('Pas assez d’argent')
  s.money -= cost
  s.pistes[pisteId].cond = 100
  noteRepair(s, pisteId)
  noteCare(s, pisteId)
  return { ok: true }
}
export const CREW_COST = 2500
export const CREW_DAILY = 120
export function hireCrew(s: GameState): Result {
  if (s.crew) return fail('Déjà engagée')
  if (s.money < CREW_COST) return fail('Pas assez d’argent')
  s.money -= CREW_COST
  s.crew = true
  return { ok: true }
}

export function buyUpgrade(s: GameState, b: BuildingId, up: string): Result {
  const def = BUILDINGS[b].upgrades.find((u) => u.id === up)!
  const lvl = s.buildings[b].levels[up]
  if (lvl >= def.costs.length) return fail('Niveau maximum')
  const cost = def.costs[lvl]
  if (s.money < cost) return fail('Pas assez d’argent')
  s.money -= cost
  s.buildings[b].levels[up] = lvl + 1
  return { ok: true }
}

export function hireManager(s: GameState, b: BuildingId): Result {
  const cost = BUILDINGS[b].managerCost
  if (!cost) return fail('Pas de gérant ici')
  if (s.buildings[b].manager) return fail('Déjà engagé')
  if (s.money < cost) return fail('Pas assez d’argent')
  s.money -= cost
  s.buildings[b].manager = true
  // le gérant encaisse aussi ce qui attendait
  s.money += Math.floor(s.buildings[b].pending)
  s.buildings[b].pending = 0
  return { ok: true }
}

/** Forme un gérant : +6 % de recettes dans son bâtiment à chaque niveau. */
export function trainManager(s: GameState, b: BuildingId): Result {
  const base = BUILDINGS[b].managerCost
  const st = s.buildings[b]
  if (!base || !st.manager) return fail('Engage d’abord un gérant')
  if (st.mlv >= MANAGER_MAX) return fail('Niveau maximum')
  const cost = managerCost(base, st.mlv)
  if (s.money < cost) return fail('Pas assez d’argent')
  s.money -= cost
  st.mlv++
  return { ok: true }
}

export function buyLot(s: GameState, lotId: string): Result {
  const def = LOTS.find((l) => l.id === lotId)
  if (!def) return fail('Inconnu')
  if (s.lots[lotId].owned) return fail('Déjà acheté')
  if (parkLevel(s) < def.level) return fail(`Niveau ${def.level} du parc requis`)
  if (s.money < def.price) return fail('Pas assez d’argent')
  s.money -= def.price
  s.lots[lotId].owned = true
  return { ok: true }
}

export function construct(s: GameState, lotId: string, b: BuildingId): Result {
  const lot = s.lots[lotId]
  const def = BUILDINGS[b].build
  if (!lot || !def) return fail('Inconnu')
  if (!lot.owned) return fail('Achète d’abord le terrain')
  if (lot.building) return fail('Terrain occupé')
  if (lotOf(s, b)) return fail('Déjà construit ailleurs')
  if (parkLevel(s) < def.level) return fail(`Niveau ${def.level} du parc requis`)
  if (s.money < def.cost) return fail('Pas assez d’argent')
  s.money -= def.cost
  lot.building = b
  lot.buildLeft = def.time * buildTimeTalent(s)
  return { ok: true }
}

/** Range un bâtiment : l'emplacement se libère, ses améliorations et son gérant l'attendent pour une reconstruction. */
export function storeBuilding(s: GameState, b: BuildingId): Result {
  const l = lotOf(s, b)
  if (!l || l.initial) return fail('Ce bâtiment ne se range pas')
  if (s.lots[l.id].buildLeft > 0) return fail('Attends la fin du chantier')
  collect(s, b)
  s.lots[l.id].building = null
  // les riders qui y étaient ou qui y allaient reprennent leur journée
  delete s.serviceSlots[b]
  for (const r of s.riders) {
    if (r.service === b && (r.phase === 'toService' || r.phase === 'atService')) { r.needs.shift(); next(s, r) }
    else if (b === 'location' && (r.phase === 'toLocation' || r.phase === 'atLocation')) goRide(s, r)
  }
  return { ok: true }
}

/** Déménage un bâtiment sur un autre terrain acheté, gratuitement ; s'il est occupé, les deux échangent leur place. */
export function moveBuilding(s: GameState, b: BuildingId, lotId: string): Result {
  const from = lotOf(s, b), to = LOTS.find((l) => l.id === lotId)
  if (!from || from.initial || !to || to.initial || to.id === from.id) return fail('Déménagement impossible')
  const a = s.lots[from.id], z = s.lots[to.id]
  if (!z.owned) return fail('Achète d’abord le terrain')
  if (a.buildLeft > 0 || z.buildLeft > 0) return fail('Attends la fin du chantier')
  ;[a.building, z.building] = [z.building, a.building]
  // les clients en route ou sur place suivent leur bâtiment
  for (const r of s.riders) {
    const goal = r.phase === 'toService' || r.phase === 'atService' ? r.service : r.phase === 'toLocation' ? 'location' : undefined
    if (!goal || (goal !== a.building && goal !== z.building)) continue
    const at = frontOf(s, goal)
    if (r.phase === 'atService') { r.tx = at.x; r.ty = at.y } else walkTo(r, at)
  }
  return { ok: true }
}

export const rushCost = (s: GameState, lotId: string) => Math.max(1, Math.ceil(s.lots[lotId].buildLeft / 8))
export function rushBuild(s: GameState, lotId: string): Result {
  const lot = s.lots[lotId]
  if (!lot || lot.buildLeft <= 0) return fail('Rien à accélérer')
  const cost = rushCost(s, lotId)
  if (s.gems < cost) return fail('Pas assez de gemmes')
  s.gems -= cost
  lot.buildLeft = 0
  return { ok: true }
}

export const BOOST_GEMS = 15
export function buyBoost(s: GameState): Result {
  if (s.gems < BOOST_GEMS) return fail('Pas assez de gemmes')
  s.gems -= BOOST_GEMS
  s.boost += campaignDays(s)
  return { ok: true }
}
export const cashForGems = (s: GameState) =>
  Math.max(500, Math.round(((s.lastDay ? s.lastDay.forfaits + s.lastDay.services : 1000) * 0.3) / 50) * 50)
export function exchangeGems(s: GameState): Result {
  if (s.gems < 10) return fail('Pas assez de gemmes')
  s.gems -= 10
  s.money += cashForGems(s)
  return { ok: true }
}

/** Bâtiments sans gérant dont le coffre est rempli à cette part au moins (0 : tout ce qui contient de l'argent). */
export const fullTills = (s: GameState, part = 0.9) =>
  REVENUE_BUILDINGS.filter((id) => isBuilt(s, id) && !s.buildings[id].manager && BUILDINGS[id].managerCost && s.buildings[id].pending >= Math.max(1, capOf(s, id) * part))

export function collect(s: GameState, b: BuildingId): number {
  const amount = Math.floor(s.buildings[b].pending)
  s.money += amount
  s.buildings[b].pending -= amount
  return amount
}

export function setPrice(s: GameState, price: number) {
  s.price = Math.max(5, Math.min(400, Math.round(price)))
}
export function setPriceHalf(s: GameState, price: number) {
  s.priceHalf = Math.max(3, Math.min(300, Math.round(price)))
}

/** Gains pendant l'absence : seulement les bâtiments qui ont un gérant, 8 h maximum (plus avec l'équipe de nuit). */
export function offlineGains(s: GameState, elapsedSec: number): number {
  const t = Math.min(elapsedSec, offlineMaxSeconds(s))
  if (t < 60) return 0
  let total = 0
  for (const b of Object.values(s.buildings)) {
    if (b.manager) total += (b.avgRevenue || b.lastDayRevenue) * (t / DAY_REAL_SECONDS) * OFFLINE_EFFICIENCY
  }
  return Math.floor(total * offlineTalent(s))
}

const def = (id: string) => PISTES.find((p) => p.id === id)!

// ---------- Simulation ----------
/** Encaisse une vente et renvoie la recette réelle (multiplicateurs compris). */
function earn(s: GameState, b: BuildingId, base: number, clients = 1): number {
  if (base <= 0) return 0
  const amount = base * revenueMult(s, b) * spotMult(s, b)
  const bs = s.buildings[b]
  bs.todayRevenue += amount
  count(s, 'clients:' + b, clients)
  if (bs.manager) {
    s.money += amount
    return amount
  }
  const room = Math.max(0, capOf(s, b) - bs.pending)
  bs.pending += Math.min(room, amount)
  s.today.lost += Math.max(0, amount - room)
  return amount
}

function walkTo(r: Rider, target: Pt, via?: Pt) {
  const raw = via ? [{ x: r.x, y: r.y }, via, target] : [{ x: r.x, y: r.y }, target]
  r.path = smooth(raw, 3)
  r.pathLen = pathLength(r.path)
  r.dist = 0
  r.speed = WALK * (0.85 + Math.random() * 0.3)
}

/** Riders affichés par jour au maximum : au-delà, chaque rider à l'écran représente plusieurs personnes. */
export const CROWD_SPRITES = 240
export const crowdSize = (s: GameState, expected = expectedRiders(s)) => Math.max(1, expected / CROWD_SPRITES)
/** Personnes présentes dans le parc en ce moment. */
export const visitors = (s: GameState) => s.riders.reduce((a, r) => a + (r.n ?? 1), 0)

/** Mécontente un rider et note pourquoi. */
function upset(s: GameState, r: Rider, why: string, pts: number) {
  pts *= pickiness(s, why)
  r.sat -= pts
  s.today.woes[why] = (s.today.woes[why] ?? 0) + pts * (r.n ?? 1)
  const b = r.book ? s.bookings.accepted.find((x) => x.id === r.book) : undefined
  if (b) b.woes = { ...b.woes, [why]: (b.woes?.[why] ?? 0) + pts * (r.n ?? 1) }
}
// Un parc célèbre est attendu au tournant : à partir du niveau 8, les riders arrivent un peu plus exigeants
// et ce que le joueur peut éviter (attente, service absent, chute, piste trop simple) les agace davantage.
export const FAME_LEVEL = 8
const FAME_STEP = 1.4
const FAME_MAX = 12
const FAME_WOE = 0.05 // agacement en plus par niveau
const FAME_WOE_MAX = 0.5
const fame = (s: GameState) => Math.max(0, parkLevel(s) - FAME_LEVEL + 1)
/** Points de satisfaction retirés d'avance, parce qu'on attend mieux d'un parc de ce niveau. */
export const expectations = (s: GameState) => Math.min(15, parkLevel(s) * 0.4) + Math.min(FAME_MAX, fame(s) * FAME_STEP)
/** Poids des reproches évitables ; la météo et le prix gardent toujours le même. */
export const pickiness = (s: GameState, why = '') => (why === 'meteo' || why === 'prix' ? 1 : 1 + Math.min(FAME_WOE_MAX, fame(s) * FAME_WOE))
/** Humeur à l'arrivée : les équipements aident de moins en moins, et un parc connu est attendu au tournant. */
export function arrivalSat(s: GameState): number {
  const perk = satPerk(s)
  const base = 70 + (25 * perk) / (perk + 25) - expectations(s)
  return Math.max(20, Math.min(100, base + contentSat(s) + themeSat(s) + (eventDef(s)?.sat ?? 0))) // décisions et événement du jour
}
/** Place prise par un rider dans les files, la navette et les services : un groupe nombreux en prend plus. */
const loadOf = (r: Rider) => Math.pow(r.n ?? 1, 0.3)

function spawnRider(s: GameState, kind?: 'debutant' | 'confirme', crowd = 1) {
  const half = s.time >= HALF_DAY_MIN
  const k = kind ?? (Math.random() < 0.5 ? 'debutant' : 'confirme')
  const needs: Need[] = []
  // besoins de la visite (ordre au hasard, la boutique en dernier)
  if (Math.random() < 0.4) needs.push('toilettes')
  if (!half && s.time < 12.5 * 60 && Math.random() < 0.45) needs.push('faim')
  if (Math.random() < 0.5) needs.push('pause')
  needs.sort(() => Math.random() - 0.5)
  if (Math.random() < 0.3) needs.push('shopping')
  const r: Rider = {
    id: s.nextId++,
    kind: k,
    phase: 'toCaisse',
    x: SPOTS.parking.x + (Math.random() - 0.5) * 120,
    y: SPOTS.parking.y + (Math.random() - 0.5) * 50,
    path: [], pathLen: 0, dist: 0, speed: WALK, timer: 0,
    runsLeft: half ? 1 + Math.floor(Math.random() * 2) : 1 + Math.floor(Math.random() * 3) + (k === 'confirme' ? 1 : 0),
    needs,
    n: Math.floor(crowd + Math.random()),
    rents: k === 'debutant' && Math.random() < 0.6,
    half,
    online: Math.random() * 100 < ONLINE_SHARE[s.flow.online],
    offPeak: s.flow.offPeak && s.time >= OFFPEAK_MIN,
    sat: arrivalSat(s),
    lane: (Math.random() - 0.5) * 10,
    cur: 0,
    tx: 0,
    ty: 0,
  }
  walkTo(r, { x: SPOTS.caisseFront.x - 30, y: SPOTS.caisseFront.y + 30 })
  // jour de course : chaque visiteur achète aussi un billet spectateur
  if (competToday(s)) {
    const ticket = Math.round((4 + 4 * s.competition!.tier) * formatOf(s.competition!.format).crowd)
    s.today.forfaits += earn(s, 'caisse', ticket * r.n!, r.n)
  }
  // ventes des bâtiments à effet (école, lavage, e-bike…)
  for (const b of PERK_BUILDINGS) {
    const sale = b.perk!.sale
    if (!sale || !isBuilt(s, b.id)) continue
    if (Math.random() * 100 < upgradeValue(s, b.id, sale.chance) * (sale.weather?.[s.weather] ?? 1)) {
      const price = upgradeValue(s, b.id, sale.price)
      s.today.services += earn(s, b.id, price * r.n!, r.n)
    }
  }
  s.riders.push(r)
  s.today.riders += r.n!
  return r
}

function leave(_s: GameState, r: Rider) {
  r.phase = 'toParking'
  walkTo(r, { x: SPOTS.parking.x + (Math.random() - 0.5) * 120, y: SPOTS.parking.y + (Math.random() - 0.5) * 40 }, SPOTS.plaza)
}

/** Un membre du groupe repart ; le dernier déclenche le bilan de la réservation. */
function leaveGroup(s: GameState, r: Rider, satSum: number, n: number) {
  const b = s.bookings.accepted.find((x) => x.id === r.book)
  if (!b) return
  b.left--
  b.seen += n
  b.satSum += satSum
  if (b.left <= 0) settleGroup(s, b)
}
function settleGroup(s: GameState, b: Booking) {
  s.bookings.accepted = s.bookings.accepted.filter((x) => x !== b)
  const sat = Math.round(b.seen ? b.satSum / b.seen : s.reputation)
  const name = groupDef(b).name
  if (sat >= b.minSat) {
    const bonus = Math.round(bookingBonus(b) * revenueMult(s))
    s.money += bonus
    s.today.services += bonus
    s.gems += 2
    s.stats.groups++
    s.reputation = Math.min(100, s.reputation + 1)
    s.news.push({ title: `${name} : ${happyTitle(s, b.type)}`, text: `${sat} % de satisfaction (${b.minSat} attendus). Prime : +${bonus.toLocaleString('fr-FR')} € et +2 gemmes.${groupLetter(s, b.type, true)}`, img: letterImg(b.type), minor: true })
  } else {
    s.reputation = Math.max(0, s.reputation - 3)
    s.news.push({ title: `${name} : déçus`, text: `${sat} % de satisfaction (${b.minSat} attendus) : pas de prime, réputation −3.${groupWoe(b.woes)}${groupLetter(s, b.type, false)}`, img: letterImg(b.type), minor: true })
  }
}
function spawnGroup(s: GameState, b: Booking) {
  const g = groupDef(b)
  b.arrived = true
  b.left = Math.min(12, b.size)
  promisePhoto(s, b.type)
  for (let i = 0; i < b.left; i++) {
    const r = spawnRider(s, g.kind)
    s.today.riders -= r.n!
    r.n = Math.floor(b.size / b.left) + (i < b.size % b.left ? 1 : 0)
    s.today.riders += r.n
    r.book = b.id
    r.needs = [...g.needs]
    r.runsLeft = 3
  }
}

function finishVisit(s: GameState, r: Rider) {
  r.phase = 'gone'
  if (r.pro) return
  if (r.star) {
    const rev = starReview(s, r.star)
    const perk = STAR_PERK[r.star]
    const st = s.stars[r.star] ?? { visits: 0 }
    s.stars[r.star] = { visits: st.visits + 1, review: rev.text, day: s.totalDays }
    if (rev.good) {
      s.reputation = Math.min(100, s.reputation + perk.rep)
      s.boost += perk.boost ?? 0
      s.gems += perk.gems ?? 0
    } else s.reputation = Math.max(0, s.reputation - 2)
    const extra = rev.good ? [perk.boost ? `Affluence en hausse ${perk.boost} jour${perk.boost > 1 ? 's' : ''}` : '', perk.gems ? `+${perk.gems} gemmes` : '', `+${perk.rep} réputation`].filter(Boolean).join(', ') : 'Réputation −2'
    const hint = rev.worn ? ` ${openLook(s, r.star, rev.worn)}` : ''
    s.news.push({ title: inTurn(STAR_SAYS, Object.values(s.stars).reduce((n, x) => n + x.visits, 0)).replace('{x}', starDef(r.star).name), text: `« ${rev.text} » ${extra}.${hint}`, img: 'portraits/' + r.star })
  }
  const sat = Math.max(0, Math.min(100, r.sat))
  s.reputation = s.reputation * 0.95 + sat * 0.05
  const n = r.n ?? 1
  s.today.satisfaction += sat * n
  s.today.visits += n
  if (r.book) leaveGroup(s, r, sat * n, n)
  const xp = Math.round((sat / 10) * n * xpTalent(s))
  s.xp += xp
  s.today.xp += xp
  s.stats.riders += n
}

function choosePisteNavette(s: GameState, r: Rider): string {
  return choosePiste(s, r, true)
}

function choosePiste(s: GameState, r: Rider, navetteOnly = false): string {
  if (r.pro && s.competition) return s.competition.pisteId
  const open = PISTES.filter((p) => s.pistes[p.id].open && (!navetteOnly || !p.lift) && (!isNight(s) || s.pistes[p.id].lit))
  if (!open.length) return ''
  const allowed = r.kind === 'debutant' ? open.filter((p) => p.level === 'verte' || (p.level === 'bleue' && r.runsLeft < 2 && Math.random() < 0.3)) : open
  const list = allowed.length ? allowed : open
  const weights = list.map((p) => pisteFun(s, p.id) + (r.kind === 'confirme' && p.level !== 'verte' ? 4 : 0))
  let k = Math.random() * weights.reduce((a, b) => a + b, 0)
  for (let i = 0; i < list.length; i++) {
    k -= weights[i]
    if (k <= 0) return list[i].id
  }
  return list[list.length - 1].id
}

/** Étape suivante : un besoin à satisfaire, une autre descente, ou le retour au parking. */
function next(s: GameState, r: Rider) {
  r.service = undefined
  const urgent = r.needs[0] === 'reparation'
  if (r.needs.length && (urgent || r.runsLeft <= 0 || Math.random() < 0.45)) goService(s, r, r.needs[0])
  else if (r.runsLeft > 0) goRide(s, r)
  else leave(s, r)
}

function goService(s: GameState, r: Rider, need: Need) {
  const b = SERVICE_BY_NEED[need]
  if (!isBuilt(s, b)) {
    r.needs.shift()
    upset(s, r, 'manque:' + b, BUILDINGS[b].service!.missing)
    if (need === 'reparation') r.runsLeft = 0 // vélo cassé et pas d'atelier : il rentre
    next(s, r)
    return
  }
  r.phase = 'toService'
  r.service = b
  walkTo(r, frontOf(s, b), SPOTS.plaza)
}

/** Choisit la prochaine piste et se dirige vers la navette ou la remontée qui la dessert. */
function goRide(s: GameState, r: Rider) {
  const pid = choosePiste(s, r)
  if (!pid) { leave(s, r); return } // la nuit, seules les pistes éclairées restent ouvertes
  r.pisteId = pid
  const lift = def(r.pisteId).lift
  if (lift) {
    r.phase = 'toLift'
    walkTo(r, LIFTS[lift].bottom, SPOTS.plaza)
  } else {
    r.phase = 'toNavette'
    walkTo(r, SPOTS.navetteBoard)
  }
}

function startRun(s: GameState, r: Rider, pisteId: string, from: Pt) {
  const d = def(pisteId)
  r.phase = 'riding'
  r.pisteId = pisteId
  r.path = [from, ...d.path]
  r.pathLen = pathLength(r.path)
  r.dist = -Math.random() * 40 // petit étalement au départ
  r.cur = 0
  r.speed = d.speed * (r.kind === 'confirme' ? 1.15 : 0.9) * (0.9 + Math.random() * 0.2)
  // chute : plus fréquente sur piste abîmée et pour les débutants sur piste difficile
  const crash = (s.pistes[pisteId].cond < 30 ? 0.15 : 0.03) + (r.kind === 'debutant' && d.level !== 'verte' ? 0.05 : 0)
  r.crashAt = Math.random() < crash ? r.pathLen * (0.2 + Math.random() * 0.65) : undefined
  r.fell = false
  r.told = false
  r.down = 0
}

function afterRun(s: GameState, r: Rider) {
  r.runsLeft--
  count(s, 'descentes:' + r.pisteId)
  const st = s.pistes[r.pisteId!]
  st.cond = Math.max(0, st.cond - 0.35 * (eventDef(s)?.wear ?? 1) * themeWear(s) * wearTalent(s))
  const fun = pisteFun(s, r.pisteId!)
  const secours = isBuilt(s, 'secours')
  const joy = (16 * fun) / (fun + 40) - 3
  const sky = WEATHER[s.weather].sat
  if (joy < 0) upset(s, r, 'ennui', -joy)
  if (sky < 0) upset(s, r, 'meteo', -sky)
  r.sat += Math.max(0, joy) + Math.max(0, sky) + (r.night ? 4 : 0) + (secours ? (0.5 + upgradeValue(s, 'secours', 'quad') * 0.3) * spotMult(s, 'secours') : 0)
  // chute tirée au départ de la descente (startRun)
  if (r.crashAt !== undefined) upset(s, r, 'chute', secours ? 8 / (1 + upgradeValue(s, 'secours', 'equipe')) : 10)
  if (Math.random() < (st.cond < 40 ? 0.14 : 0.07)) r.needs.unshift('reparation')
  next(s, r)
}

/** Avance la simulation de dt secondes réelles (déjà multipliées par la vitesse de jeu). */
/** Tarif automatique : un peu au-dessus du prix juste, le meilleur compromis recette / satisfaction. */
export function applyAutoPrice(s: GameState) {
  if (!s.autoPrice) return
  s.price = Math.max(5, Math.round(fairPrice(s) * 1.05))
  s.priceHalf = Math.max(3, Math.round(fairHalf(s) * 1.05))
}

export function tick(s: GameState, dt: number) {
  applyAutoPrice(s)
  if (!s.daily) rollDaily(s)
  else checkDaily(s)
  for (const lot of Object.values(s.lots)) if (lot.buildLeft > 0) lot.buildLeft = Math.max(0, lot.buildLeft - dt)

  if (s.dayOver > 0) {
    s.dayOver -= dt
    if (s.dayOver <= 0) startDay(s)
    return
  }
  s.time += dt * GAME_MIN_PER_SEC
  contentTick(s)

  // --- arrivées ---
  if (s.time < LAST_ARRIVAL_MIN) {
    const expected = expectedRiders(s, priceFactorNow(s))
    const crowd = crowdSize(s, expected)
    const perSec = expected / crowd / ((LAST_ARRIVAL_MIN - OPEN_MIN) / GAME_MIN_PER_SEC)
    const h = (s.time - OPEN_MIN) / 60
    const curve = CURVE[s.flow.offPeak ? 'offPeak' : 'normal'][h < 3 ? 0 : h < 5 ? 1 : 2] // pic d'arrivées le matin
    s.spawnAcc += perSec * curve * dt
    while (s.spawnAcc >= 1 && s.riders.length < 240) {
      s.spawnAcc -= 1
      const r = spawnRider(s, undefined, crowd)
      welcomeRegular(s, r)
      welcomeAsker(s, r)
    }
    s.spawnAcc = Math.min(s.spawnAcc, 5) // parc plein : ceux qui attendent renoncent
    const g = eventDef(s)?.group
    if (g && !s.groupDone && s.time >= g.at) {
      s.groupDone = true
      // un groupe aussi regarde le prix : trop cher, une partie reste chez elle
      const size = Math.round(g.size * Math.min(1, priceFactorNow(s)))
      for (let i = 0; i < size; i++) {
        const r = spawnRider(s, g.kind)
        if (g.skin) r.skin = g.skin + (1 + (i % 3))
      }
    }
  }

  // --- groupes réservés ---
  for (const b of acceptedFor(s, s.totalDays)) if (!b.arrived && s.time >= groupDef(b).hour * 60) spawnGroup(s, b)

  // --- coureurs de la compétition (10 h) ---
  if (competToday(s) && s.time >= 10 * 60 && !s.riders.some((x) => x.pro) && s.time < 15 * 60) {
    const t = COMPET_TIERS[s.competition!.tier]
    for (let i = 0; i < t.pros; i++) {
      const r = spawnRider(s, 'confirme')
      s.today.riders--
      r.pro = true
      r.skin = 'pro' + (1 + (i % 3))
      r.needs = []
      r.runsLeft = 99
      r.x += (Math.random() - 0.5) * 60
      goRide(s, r)
    }
    if (racersMet(s) < AUTOGRAPHS.length && tip(s, 'coureurs')) s.news.push({ ...tipWords(s, 'coureurs'), img: 'competition', hint: true })
  }
  startFinal(s)
  firstDays(s)
  nightMoment(s)
  checkFeat(s)
  announceSurprise(s)
  if (competToday(s) && s.time >= LIVE_END) {
    for (const r of s.riders) if (r.pro && r.phase !== 'gone') r.runsLeft = 0
    finishCompetition(s)
  }
  // --- rider star du jour (11 h) ---
  if (s.starToday && s.time >= 11 * 60 && s.stars[s.starToday]?.day !== s.totalDays) {
    const id = s.starToday
    s.stars[id] = { ...(s.stars[id] ?? { visits: 0 }), day: s.totalDays, here: true } // « here » disparaît avec son avis
    const r = spawnRider(s, 'confirme')
    r.star = id
    r.skin = starDef(id).sprite ?? id
    r.runsLeft = 4
    r.needs = ['pause']
    starLooks(s)
    const known = starArrives(s, id)
    const care = tip(s, 'accueil') ? ' Soigne son accueil : Gestion, onglet Vie.' : ''
    s.news.push({ title: known ? inTurn(STAR_BACK, s.totalDays).replace('{x}', starDef(id).name) : `${starDef(id).name} est au parc !`, text: (known ? `${known} Spécialité : ${STAR_PERK[id].text}.` : `${starDef(id).bio[0].toUpperCase()}${starDef(id).bio.slice(1)}. Spécialité : ${STAR_PERK[id].text}. Son avis compte. Touche son vélo sur la carte pour faire connaissance.`) + care, img: 'portraits/' + id })
  }

  // --- arrivées des nocturnes ---
  if (isNight(s) && s.time < NIGHT_LAST_ARRIVAL && hasNight(s)) {
    const lit = PISTES.filter((p) => s.pistes[p.id].open && s.pistes[p.id].lit).reduce((a, p) => a + pisteFun(s, p.id), 0)
    const all = PISTES.filter((p) => s.pistes[p.id].open).reduce((a, p) => a + pisteFun(s, p.id), 0) || 1
    const expected = expectedRiders(s, priceFactorNow(s))
    const crowd = crowdSize(s, expected)
    const perSec = ((expected / crowd) * 0.35 * (lit / all)) / ((NIGHT_LAST_ARRIVAL - NIGHT_START) / GAME_MIN_PER_SEC)
    s.spawnAcc += perSec * dt
    while (s.spawnAcc >= 1 && s.riders.length < 240) {
      s.spawnAcc -= 1
      const r = spawnRider(s, 'confirme', crowd)
      r.night = true
      r.half = true
      r.runsLeft = 2 + Math.floor(Math.random() * 2)
      r.needs = r.needs.filter((n) => n !== 'faim')
    }
  }

  // --- riders ---
  const byId = new Map(s.riders.map((r) => [r.id, r]))
  for (const r of s.riders) {
    switch (r.phase) {
      case 'toCaisse': case 'toService': case 'toLocation': case 'toNavette': case 'toLift': case 'inLift': case 'toParking': case 'riding': {
        // chute : le rider reste au sol un instant avant de repartir
        if (r.phase === 'riding' && r.crashAt !== undefined && !r.fell && r.dist >= r.crashAt) { r.fell = true; r.down = CRASH_TIME; r.cur = 0 }
        if (r.down) { r.down = Math.max(0, r.down - dt); break }
        let target = r.speed
        if (r.phase === 'riding' && r.dist > 0) {
          // ralentit dans les virages serrés, accélère dans les lignes droites
          const a = pointDirAt(r.path, r.dist), b = pointDirAt(r.path, r.dist + 22)
          const turn = 1 - (a.dx * b.dx + a.dy * b.dy)
          target *= Math.max(0.5, Math.min(1.2, 1.2 - turn * 3))
        }
        r.cur += (target - r.cur) * Math.min(1, dt * (r.phase === 'riding' ? 2.5 : 4))
        r.dist += r.cur * dt
        const p = pointDirAt(r.path, r.dist)
        const edge = Math.min(1, Math.max(0, r.dist) / 30, Math.max(0, r.pathLen - r.dist) / 30)
        r.x = p.x - p.dy * r.lane * edge
        r.y = p.y + p.dx * r.lane * edge
        if (r.dist >= r.pathLen) arrive(s, r)
        break
      }
      case 'atService':
        approach(r, dt)
        break
      case 'atLocation':
        r.timer -= dt
        if (r.timer <= 0) goRide(s, r)
        break
      case 'queueCaisse':
        approach(r, dt)
        r.timer += dt
        if (r.timer > 15 && r.timer < 60) upset(s, r, 'file:caisse', 0.4 * dt)
        break
      case 'queueLift':
        approach(r, dt)
        r.timer += dt
        if (r.timer > 15 && r.timer < 60) upset(s, r, 'file:' + def(r.pisteId!).lift, 0.4 * dt)
        break
      case 'queueNavette':
        approach(r, dt)
        r.timer += dt
        if (r.timer > 15 && r.timer < 60) upset(s, r, 'file:navette', 0.4 * dt)
        break
    }
  }

  // --- caisse ---
  const guichets = upgradeValue(s, 'caisse', 'guichets')
  for (const sv of s.caisseServing) sv.t -= dt
  for (const sv of s.caisseServing.filter((x) => x.t <= 0)) {
    const r = byId.get(sv.id)
    if (!r) continue
    payTicket(s, r)
  }
  s.caisseServing = s.caisseServing.filter((x) => x.t > 0)
  while (s.caisseServing.length < guichets && s.caisseQueue.length) {
    const id = s.caisseQueue.shift()!
    const r = byId.get(id)
    if (!r) continue
    r.phase = 'atCaisse'
    s.caisseServing.push({ id, t: CAISSE_SERVICE * loadOf(r) })
  }
  seatQueue(s.caisseQueue.flatMap((id) => byId.get(id) ?? []))

  // --- services ---
  for (const [b, slots] of Object.entries(s.serviceSlots) as [BuildingId, { id: number; t: number; load?: number }[]][]) {
    for (const slot of slots) slot.t -= dt
    for (const slot of slots.filter((x) => x.t <= 0)) {
      const r = byId.get(slot.id)
      if (!r) continue
      const def = BUILDINGS[b].service!
      r.sat += def.gain * spotMult(s, b) + (def.bonus ? upgradeValue(s, b, def.bonus) : 0) + (def.price ? Math.min(8, upgradeValue(s, b, def.price) * 0.07) : 0)
      r.needs.shift()
      next(s, r)
    }
    s.serviceSlots[b] = slots.filter((x) => x.t > 0)
  }

  // --- remontées ---
  for (const id of Object.keys(LIFTS) as LiftId[]) {
    const q = s.liftQueues[id]
    if (!q) continue
    const L = LIFTS[id]
    s.liftTimers[id] = (s.liftTimers[id] ?? 0) - dt
    if (s.liftTimers[id] <= 0 && q.length) {
      s.liftTimers[id] = upgradeValue(s, id, 'debit')
      for (let i = 0; i < L.seat && q.length; i++) {
        const r = byId.get(q.shift()!)
        if (!r) continue
        r.phase = 'inLift'
        r.path = [L.bottom, L.top]
        r.pathLen = pathLength(r.path)
        r.dist = 0
        r.lane = (i - (L.seat - 1) / 2) * 3
        r.speed = r.cur = upgradeValue(s, id, 'vitesse') * 0.6
      }
    }
    layoutQueue(q, byId, { x: L.bottom.x + 10, y: L.bottom.y + 18 }, { x: 11, y: 8 }, 7, { x: -20, y: 8 })
  }

  // --- navette ---
  const nav = s.navette
  const cap = upgradeValue(s, 'navette', 'places')
  const vit = upgradeValue(s, 'navette', 'vitesse')
  if (nav.phase === 'loading') {
    let aboard = nav.passengers.reduce((a, id) => a + (byId.has(id) ? loadOf(byId.get(id)!) : 0), 0)
    while (aboard + 0.5 <= cap && s.navetteQueue.length) {
      const id = s.navetteQueue.shift()!
      const r = byId.get(id)
      if (!r) continue
      r.phase = 'inNavette'
      nav.passengers.push(id)
      aboard += loadOf(r)
    }
    if (nav.passengers.length) nav.wait += dt
    if (aboard + 0.5 > cap || (nav.passengers.length && nav.wait > NAVETTE_MAX_WAIT)) {
      nav.phase = 'up'; nav.dist = 0; nav.wait = 0
    }
  } else if (nav.phase === 'up') {
    nav.dist += NAVETTE_SPEED * ROAD_PACE * vit * dt
    if (nav.dist >= ROAD_LEN) {
      for (const id of nav.passengers) {
        const r = byId.get(id)
        if (!r) continue
        const pid = (r.pisteId && !def(r.pisteId).lift && s.pistes[r.pisteId].open && (!isNight(s) || s.pistes[r.pisteId].lit) ? r.pisteId : choosePisteNavette(s, r)) || choosePiste(s, { ...r, kind: 'confirme' }, false) || r.pisteId!
        startRun(s, r, pid, SPOTS.navetteTop)
      }
      nav.passengers = []
      nav.phase = 'down'
    }
  } else {
    nav.dist -= NAVETTE_SPEED * ROAD_PACE * vit * 1.4 * dt
    if (nav.dist <= 0) { nav.dist = 0; nav.phase = 'loading'; nav.wait = 0 }
  }
  for (const id of nav.passengers) {
    const r = byId.get(id)
    if (r) { const p = pointAt(ROAD, nav.dist); r.x = p.x; r.y = p.y }
  }
  layoutQueue(s.navetteQueue, byId, SPOTS.navetteBoard, { x: -12, y: 9 }, 7, { x: 24, y: 8 })

  s.riders = s.riders.filter((r) => r.phase !== 'gone')
  if (s.time >= closeMin(s)) endDay(s)
}

function layoutQueue(queue: number[], byId: Map<number, Rider>, front: Pt, step: Pt, perRow: number, rowStep: Pt = { x: 9, y: 4 }) {
  queue.forEach((id, i) => {
    const r = byId.get(id)
    if (!r) return
    const row = Math.floor(i / perRow)
    // la file serpente : une rangée sur deux repart en sens inverse
    const col = row % 2 ? perRow - 1 - (i % perRow) : i % perRow
    r.tx = front.x + step.x * col + row * rowStep.x
    r.ty = front.y + step.y * col + row * rowStep.y
  })
}

/** Avance doucement vers la place cible (file d'attente, terrasse) au lieu de s'y téléporter. */
function approach(r: Rider, dt: number) {
  const dx = r.tx - r.x, dy = r.ty - r.y
  const d = Math.hypot(dx, dy)
  if (d < 0.3) { r.x = r.tx; r.y = r.ty; return }
  const step = Math.min(d, WALK * 0.8 * dt)
  r.x += (dx / d) * step
  r.y += (dy / d) * step
}

/** Le rider règle son forfait (au guichet ou en ligne), puis part vers la location ou les pistes. */
function payTicket(s: GameState, r: Rider) {
  const book = r.book ? s.bookings.accepted.find((x) => x.id === r.book) : undefined
  const price = book ? book.price : r.night ? nightPrice(s) : r.half ? s.priceHalf : s.price
  const fair = r.night ? Math.round(fairHalf(s) * 1.4) : r.half ? fairHalf(s) : fairPrice(s)
  const deal = book ? 0 : Math.max(-30, Math.min(10, ((fair - price) / fair) * 40))
  if (deal < 0) upset(s, r, 'prix', -deal)
  r.sat += Math.max(0, deal) + (r.online && !book ? 0 : upgradeValue(s, 'caisse', 'accueil'))
  const cut = book ? 1 : (r.online ? 1 - ONLINE_FEE : 1) * (r.offPeak ? 1 - OFFPEAK_CUT : 1)
  s.today.forfaits += earn(s, 'caisse', Math.round(price * cut) * (r.n ?? 1), r.n)
  if (r.rents && isBuilt(s, 'location') && s.rentalsToday < upgradeValue(s, 'location', 'flotte')) {
    r.phase = 'toLocation'
    walkTo(r, frontOf(s, 'location'), SPOTS.plaza)
  } else goRide(s, r)
}

function arrive(s: GameState, r: Rider) {
  switch (r.phase) {
    case 'toCaisse':
      if (r.online && !r.book) { payTicket(s, r); break }
      r.phase = 'queueCaisse'; r.timer = 0
      r.tx = r.x; r.ty = r.y
      s.caisseQueue.push(r.id)
      break
    case 'toLocation': {
      r.phase = 'atLocation'
      r.timer = 2.5
      s.rentalsToday += r.n ?? 1
      const price = upgradeValue(s, 'location', 'tarif')
      s.today.services += earn(s, 'location', price * (r.n ?? 1), r.n)
      r.sat += 3
      break
    }
    case 'toNavette':
      r.phase = 'queueNavette'; r.timer = 0
      r.tx = r.x; r.ty = r.y
      s.navetteQueue.push(r.id)
      break
    case 'toService': {
      const b = r.service!
      const def = BUILDINGS[b].service!
      const slots = (s.serviceSlots[b] ??= [])
      const used = slots.reduce((a, x) => a + (x.load ?? 1), 0)
      if (used + 0.5 <= upgradeValue(s, b, 'places')) {
        r.phase = 'atService'
        slots.push({ id: r.id, load: loadOf(r), t: def.duration * (0.8 + Math.random() * 0.4) })
        const price = def.price ? upgradeValue(s, b, def.price) : 0
        s.today.services += earn(s, b, price * (r.n ?? 1), r.n)
        const l = lotOf(s, b)!
        r.tx = l.x + 18 + (Math.random() - 0.5) * 56
        r.ty = l.y + 6 + Math.random() * 14
      } else {
        upset(s, r, 'complet:' + b, 4)
        r.needs.shift()
        next(s, r)
      }
      break
    }
    case 'toLift': {
      const lift = def(r.pisteId!).lift!
      r.phase = 'queueLift'; r.timer = 0
      r.tx = r.x; r.ty = r.y
      ;(s.liftQueues[lift] ??= []).push(r.id)
      break
    }
    case 'inLift':
      r.lane = (Math.random() - 0.5) * 10
      startRun(s, r, r.pisteId!, LIFTS[def(r.pisteId!).lift!].top)
      break
    case 'riding':
      afterRun(s, r)
      break
    case 'toParking':
      finishVisit(s, r)
      break
  }
}

function rollWeather(s: GameState): Weather {
  const m = monthIndex(s)
  const summer = m >= 2 && m <= 4
  // le canyon est sec, l'île plus orageuse
  const x = WORLD_ID === 'canyon' ? Math.random() * 0.75 : WORLD_ID === 'ile' ? Math.min(0.999, Math.random() * 1.1) : Math.random()
  if (x < (summer ? 0.5 : 0.35)) return 'soleil'
  if (x < (summer ? 0.78 : 0.65)) return 'nuageux'
  if (x < (summer ? 0.92 : 0.9)) return 'pluie'
  return 'orage'
}

/** Combien de visiteurs du jour restent le soir : une part de l'affluence, plus grande quand le parc plaît. */
const sleepers = (s: GameState, b: BuildingId, share: string) =>
  Math.round(s.today.riders * (upgradeValue(s, b, share) / 100) * Math.min(1, 0.3 + s.reputation / 120))

function endDay(s: GameState) {
  for (const r of s.riders) if (r.phase !== 'gone') finishVisit(s, r)
  for (const b of acceptedFor(s, s.totalDays)) settleGroup(s, b) // groupe perdu par un rechargement de la page
  checkDaily(s, true)
  checkFeat(s, 'soir')
  const n = s.today.riders
  // moyenne sur les visites terminées (des riders disparaissent si la page est rechargée en pleine journée)
  s.today.satisfaction = s.today.visits ? Math.round(s.today.satisfaction / s.today.visits) : Math.round(s.reputation)
  s.lastDay = s.today
  if (isBuilt(s, 'hebergement')) {
    const nights = sleepers(s, 'hebergement', 'chambres')
    const amount = nights * upgradeValue(s, 'hebergement', 'nuit')
    s.today.services += earn(s, 'hebergement', amount, nights)
  }
  for (const b of PERK_BUILDINGS) {
    if (!isBuilt(s, b.id)) continue
    const { nightly, daily } = b.perk!
    if (nightly) {
      const count = sleepers(s, b.id, nightly.count)
      const amount = count * upgradeValue(s, b.id, nightly.price)
      s.today.services += earn(s, b.id, amount, count)
    }
    if (daily) {
      const amount = upgradeValue(s, b.id, daily) * revenueMult(s) * spotMult(s, b.id) * (b.id === 'solaire' ? (s.weather === 'soleil' ? 1.2 : s.weather === 'nuageux' ? 0.9 : 0.6) : 1)
      s.money += Math.round(amount)
      s.buildings[b.id].todayRevenue += Math.round(amount)
      s.today.services += Math.round(amount)
    }
  }
  contentEndDay(s)
  const revenue = s.today.forfaits + s.today.services
  s.history = [...s.history, { day: s.totalDays, revenue, riders: n, sat: s.today.satisfaction }].slice(-28)
  s.stats.revenue += revenue
  s.prestige.runRevenue += revenue
  settleContract(s)
  s.stats.bestDay = Math.max(s.stats.bestDay, revenue)
  for (const b of Object.values(s.buildings)) {
    b.lastDayRevenue = b.todayRevenue
    // un jour d'orage ou de course ne décide pas à lui seul des gains hors ligne
    b.avgRevenue = b.avgRevenue ? b.avgRevenue * 0.7 + b.todayRevenue * 0.3 : b.todayRevenue
    b.todayRevenue = 0
  }
  // équipe d'entretien : remet les pistes en état la nuit
  if (s.crew) {
    s.money -= CREW_DAILY
    for (const p of Object.values(s.pistes)) p.cond = Math.min(100, p.cond + 35)
  }
  if (s.boost > 0) s.boost--
  s.riders = []
  s.caisseQueue = []; s.caisseServing = []; s.navetteQueue = []; s.serviceSlots = {}; s.liftQueues = {}; s.liftTimers = {}
  s.navette = { phase: 'loading', dist: 0, wait: 0, passengers: [] }
  s.time = closeMin(s)
  s.dayOver = 5
}

function startDay(s: GameState) {
  // défi réussi mais pas encore réclamé (certains se valident à la fermeture) : on verse la récompense
  const roger = rogerSays(s)
  if (claimDaily(s)) s.news.push({ title: inTurn(DARE_WON, s.totalDays), text: `${roger ? `« ${roger} » ` : ''}Récompense versée : +${dailyGems(s)} gemmes${dailyMoney(s) > 0 ? `, +${dailyMoney(s).toLocaleString('fr-FR')} €` : ''}.`, img: 'partenaires/roger' })
  s.dayOver = 0
  s.day++
  s.totalDays++
  if (s.day > SEASON_DAYS) {
    // nouvelle saison : bonus de gemmes, les pistes sont refaites pendant l'hiver
    s.day = 1
    closeSeason(s, s.year)
    const page = writePage(s)
    if (page) s.news.push({ title: page.title, text: `Saison ${page.year} : ${page.text} Une page de plus dans le livre du parc.`, img: page.img.startsWith('ico-') ? 'histoires/carnet' : page.img })
    if (page?.awards?.length) s.news.push({ title: ceremony(s), text: `${page.awards[0].prize} : ${page.awards[0].winner}. Tout le palmarès est dans le livre du parc (Gestion, onglet Vie).`, img: 'histoires/casques-or' })
    s.year++
    s.gems += 20
    for (const p of Object.values(s.pistes)) p.cond = 100
  }
  s.time = OPEN_MIN
  s.spawnAcc = 0
  s.rentalsToday = 0
  s.groupDone = false
  s.weather = s.forecast
  s.forecast = rollWeather(s)
  s.event = rollEvent(s)
  contentStartDay(s)
  s.today = emptyDay(s.day)
  s.gems += talent(s, 'mecene')
  rollContracts(s)
  rollBookings(s, parkLevel(s), Math.max(30, s.lastDay?.riders ?? 0), fairPrice(s))
  rollDaily(s)
  s.starToday = null
  if (parkLevel(s) >= STAR_LEVEL && Math.random() < 0.1 + s.reputation / 800 + Math.min(0.15, attractiveness(s) / 1500)) {
    s.starToday = pickStar(s)
  }
}
