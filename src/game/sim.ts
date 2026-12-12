// Simulation pure (sans affichage) : flux d'arrivées, files, navette, pistes, argent.
import {
  BUILDINGS, CLOSE_MIN, ELEMENTS, GAME_MIN_PER_SEC, LAST_ARRIVAL_MIN, OFFLINE_EFFICIENCY,
  OFFLINE_MAX_SECONDS, OPEN_MIN, PISTES, ROAD, ROAD_LEN, SPOTS, DAY_REAL_SECONDS,
  elementById, pathLength, pointAt, type BuildingId, type Pt,
} from './data'
import { emptyDay, type GameState, type Rider } from './state'

const JERSEYS = [0xe63946, 0xf4a261, 0x2a9d8f, 0x264653, 0xe9c46a, 0x8338ec, 0xff006e, 0x3a86ff, 0xfb5607, 0x06d6a0]
const WALK = 55
const CAISSE_SERVICE = 3.2 // s par client et par guichet
const CAFE_TIME = 9
const NAVETTE_SPEED = 120
const NAVETTE_MAX_WAIT = 7

// ---------- Lectures ----------
export const upgradeValue = (s: GameState, b: BuildingId, up: string): number => {
  const def = BUILDINGS[b].upgrades.find((u) => u.id === up)!
  return def.values[s.buildings[b].levels[up] ?? 0]
}

export function pisteFun(s: GameState, id: string): number {
  const def = PISTES.find((p) => p.id === id)!
  return def.baseFun + s.pistes[id].slots.reduce((a, e) => a + (e ? elementById(e).fun : 0), 0)
}

export function attractiveness(s: GameState): number {
  return PISTES.filter((p) => s.pistes[p.id].open).reduce((a, p) => a + pisteFun(s, p.id), 0)
}

/** Prix que les riders trouvent juste, selon l'intérêt du parc. */
export const fairPrice = (s: GameState) => Math.round(8 + attractiveness(s) * 0.6)

export function priceFactor(s: GameState): number {
  return Math.max(0.15, Math.min(1.3, 1.6 - (0.6 * s.price) / fairPrice(s)))
}

/** Riders attendus sur une journée complète. */
export function expectedRiders(s: GameState): number {
  return Math.round((20 + attractiveness(s) * 3) * (0.4 + s.reputation / 100) * priceFactor(s))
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
  if (s.pistes[pisteId].slots[slot]) return fail('Emplacement déjà aménagé')
  if (s.money < el.cost) return fail('Pas assez d’argent')
  s.money -= el.cost
  s.pistes[pisteId].slots[slot] = el.id
  return { ok: true }
}

export function unlockPiste(s: GameState, pisteId: string): Result {
  const piste = PISTES.find((p) => p.id === pisteId)!
  if (s.pistes[pisteId].open) return fail('Déjà ouverte')
  if (s.money < piste.unlockCost) return fail('Pas assez d’argent')
  s.money -= piste.unlockCost
  s.pistes[pisteId].open = true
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
  return { ok: true }
}

export function collect(s: GameState, b: BuildingId): number {
  const amount = Math.floor(s.buildings[b].pending)
  s.money += amount
  s.buildings[b].pending -= amount
  return amount
}

export function setPrice(s: GameState, price: number) {
  s.price = Math.max(5, Math.min(60, Math.round(price)))
}

/** Gains pendant l'absence : seulement les bâtiments qui ont un gérant, 8 h maximum. */
export function offlineGains(s: GameState, elapsedSec: number): number {
  const t = Math.min(elapsedSec, OFFLINE_MAX_SECONDS)
  if (t < 60) return 0
  let total = 0
  for (const b of Object.values(s.buildings)) {
    if (b.manager) total += b.lastDayRevenue * (t / DAY_REAL_SECONDS) * OFFLINE_EFFICIENCY
  }
  return Math.floor(total)
}

// ---------- Simulation ----------
const cafeCap = (s: GameState) => upgradeValue(s, 'cafe', 'caisse')
const caisseCap = (s: GameState) => upgradeValue(s, 'caisse', 'coffre')

function earn(s: GameState, b: BuildingId, amount: number, cap: number) {
  const bs = s.buildings[b]
  bs.todayRevenue += amount
  if (bs.manager) {
    s.money += amount
    return
  }
  const room = Math.max(0, cap - bs.pending)
  bs.pending += Math.min(room, amount)
  s.today.lost += Math.max(0, amount - room)
}

function walkTo(r: Rider, target: Pt, via?: Pt) {
  r.path = via ? [{ x: r.x, y: r.y }, via, target] : [{ x: r.x, y: r.y }, target]
  r.pathLen = pathLength(r.path)
  r.dist = 0
  r.speed = WALK * (0.85 + Math.random() * 0.3)
}

function spawnRider(s: GameState) {
  const r: Rider = {
    id: s.nextId++,
    kind: Math.random() < 0.5 ? 'debutant' : 'confirme',
    color: JERSEYS[Math.floor(Math.random() * JERSEYS.length)],
    phase: 'toCaisse',
    x: SPOTS.parking.x + (Math.random() - 0.5) * 120,
    y: SPOTS.parking.y + (Math.random() - 0.5) * 50,
    path: [], pathLen: 0, dist: 0, speed: WALK, timer: 0,
    runsLeft: 1 + Math.floor(Math.random() * 3),
    wantsCafe: Math.random() < 0.55,
    visitedCafe: false,
    sat: 70,
  }
  walkTo(r, { x: SPOTS.caisseFront.x - 30, y: SPOTS.caisseFront.y + 30 })
  s.riders.push(r)
  s.today.riders++
}

function leave(s: GameState, r: Rider) {
  r.phase = 'toParking'
  walkTo(r, { x: SPOTS.parking.x + (Math.random() - 0.5) * 120, y: SPOTS.parking.y + (Math.random() - 0.5) * 40 }, SPOTS.plaza)
}

function finishVisit(s: GameState, r: Rider) {
  r.phase = 'gone'
  const sat = Math.max(0, Math.min(100, r.sat))
  s.reputation = s.reputation * 0.94 + sat * 0.06
  s.today.satisfaction += sat
}

function choosePiste(s: GameState, r: Rider): string {
  const open = PISTES.filter((p) => s.pistes[p.id].open)
  const allowed = r.kind === 'debutant' ? open.filter((p) => p.level === 'verte') : open
  const list = allowed.length ? allowed : open
  const weights = list.map((p) => pisteFun(s, p.id) + (r.kind === 'confirme' && p.level === 'bleue' ? 4 : 0))
  let k = Math.random() * weights.reduce((a, b) => a + b, 0)
  for (let i = 0; i < list.length; i++) {
    k -= weights[i]
    if (k <= 0) return list[i].id
  }
  return list[list.length - 1].id
}

function afterRun(s: GameState, r: Rider) {
  r.runsLeft--
  if (r.runsLeft > 0) {
    // parfois une pause café entre deux descentes
    if (r.wantsCafe && !r.visitedCafe && Math.random() < 0.5) goCafe(s, r)
    else goNavette(r)
  } else if (r.wantsCafe && !r.visitedCafe) goCafe(s, r)
  else leave(s, r)
}

function goCafe(_s: GameState, r: Rider) {
  r.phase = 'toCafe'
  walkTo(r, SPOTS.cafeFront, SPOTS.plaza)
}
function goNavette(r: Rider) {
  r.phase = 'toNavette'
  walkTo(r, SPOTS.navetteBoard)
}

/** Avance la simulation de dt secondes réelles (déjà multipliées par la vitesse de jeu). */
export function tick(s: GameState, dt: number) {
  if (s.dayOver > 0) {
    s.dayOver -= dt
    if (s.dayOver <= 0) startDay(s)
    return
  }
  s.time += dt * GAME_MIN_PER_SEC

  // --- arrivées ---
  if (s.time < LAST_ARRIVAL_MIN) {
    const perSec = expectedRiders(s) / ((LAST_ARRIVAL_MIN - OPEN_MIN) / GAME_MIN_PER_SEC)
    // pic d'arrivées le matin
    const h = (s.time - OPEN_MIN) / 60
    const curve = h < 3 ? 1.5 : h < 5 ? 0.9 : 0.5
    s.spawnAcc += perSec * curve * dt
    while (s.spawnAcc >= 1 && s.riders.length < 220) {
      s.spawnAcc -= 1
      spawnRider(s)
    }
  }

  // --- riders ---
  const byId = new Map(s.riders.map((r) => [r.id, r]))
  for (const r of s.riders) {
    switch (r.phase) {
      case 'toCaisse': case 'toCafe': case 'toNavette': case 'toParking': case 'riding': {
        r.dist += r.speed * dt
        const p = pointAt(r.path, r.dist)
        r.x = p.x; r.y = p.y
        if (r.dist >= r.pathLen) arrive(s, r)
        break
      }
      case 'queueCaisse':
        r.timer += dt
        if (r.timer > 10) r.sat -= 0.25 * dt
        break
      case 'queueNavette':
        r.timer += dt
        if (r.timer > 15) r.sat -= 0.2 * dt
        break
    }
  }

  // --- caisse ---
  const guichets = upgradeValue(s, 'caisse', 'guichets')
  for (const sv of s.caisseServing) sv.t -= dt
  for (const sv of s.caisseServing.filter((x) => x.t <= 0)) {
    const r = byId.get(sv.id)
    if (!r) continue
    const fair = fairPrice(s)
    r.sat += Math.max(-30, Math.min(10, ((fair - s.price) / fair) * 40)) + upgradeValue(s, 'caisse', 'accueil')
    earn(s, 'caisse', s.price, caisseCap(s))
    s.today.forfaits += s.price
    goNavette(r)
  }
  s.caisseServing = s.caisseServing.filter((x) => x.t > 0)
  while (s.caisseServing.length < guichets && s.caisseQueue.length) {
    const id = s.caisseQueue.shift()!
    const r = byId.get(id)
    if (!r) continue
    r.phase = 'atCaisse'
    s.caisseServing.push({ id, t: CAISSE_SERVICE })
  }
  layoutQueue(s.caisseQueue, byId, SPOTS.caisseFront, { x: -11, y: 7 }, 18)

  // --- café ---
  for (const seat of s.cafeSeats) seat.t -= dt
  for (const seat of s.cafeSeats.filter((x) => x.t <= 0)) {
    const r = byId.get(seat.id)
    if (!r) continue
    r.sat += 4 + upgradeValue(s, 'cafe', 'qualite') * 0.4
    if (r.runsLeft > 0) goNavette(r)
    else leave(s, r)
  }
  s.cafeSeats = s.cafeSeats.filter((x) => x.t > 0)

  // --- navette ---
  const nav = s.navette
  const cap = upgradeValue(s, 'navette', 'places')
  const vit = upgradeValue(s, 'navette', 'vitesse')
  if (nav.phase === 'loading') {
    while (nav.passengers.length < cap && s.navetteQueue.length) {
      const id = s.navetteQueue.shift()!
      const r = byId.get(id)
      if (!r) continue
      r.phase = 'inNavette'
      nav.passengers.push(id)
    }
    if (nav.passengers.length) nav.wait += dt
    if (nav.passengers.length >= cap || (nav.passengers.length && nav.wait > NAVETTE_MAX_WAIT)) {
      nav.phase = 'up'; nav.dist = 0; nav.wait = 0
    }
  } else if (nav.phase === 'up') {
    nav.dist += NAVETTE_SPEED * vit * dt
    if (nav.dist >= ROAD_LEN) {
      for (const id of nav.passengers) {
        const r = byId.get(id)
        if (!r) continue
        const pid = choosePiste(s, r)
        const def = PISTES.find((p) => p.id === pid)!
        r.phase = 'riding'
        r.pisteId = pid
        r.path = [SPOTS.navetteTop, ...def.path]
        r.pathLen = pathLength(r.path)
        r.dist = -Math.random() * 40 // petit étalement au départ
        r.speed = def.speed * (r.kind === 'confirme' ? 1.15 : 0.9) * (0.9 + Math.random() * 0.2)
      }
      nav.passengers = []
      nav.phase = 'down'
    }
  } else {
    nav.dist -= NAVETTE_SPEED * vit * 1.4 * dt
    if (nav.dist <= 0) { nav.dist = 0; nav.phase = 'loading'; nav.wait = 0 }
  }
  for (const id of nav.passengers) {
    const r = byId.get(id)
    if (r) { const p = pointAt(ROAD, nav.dist); r.x = p.x; r.y = p.y }
  }
  layoutQueue(s.navetteQueue, byId, SPOTS.navetteBoard, { x: -6, y: 9 }, 22)

  // --- récolte automatique par les gérants : déjà directe dans earn() ---
  s.riders = s.riders.filter((r) => r.phase !== 'gone')

  if (s.time >= CLOSE_MIN) endDay(s)
}

function layoutQueue(queue: number[], byId: Map<number, Rider>, front: Pt, step: Pt, perRow: number) {
  queue.forEach((id, i) => {
    const r = byId.get(id)
    if (!r) return
    const row = Math.floor(i / perRow), col = i % perRow
    r.x = front.x + step.x * col + row * 9
    r.y = front.y + step.y * col + row * 4
  })
}

function arrive(s: GameState, r: Rider) {
  switch (r.phase) {
    case 'toCaisse':
      r.phase = 'queueCaisse'; r.timer = 0
      s.caisseQueue.push(r.id)
      break
    case 'toNavette':
      r.phase = 'queueNavette'; r.timer = 0
      s.navetteQueue.push(r.id)
      break
    case 'toCafe': {
      r.visitedCafe = true
      if (s.cafeSeats.length < upgradeValue(s, 'cafe', 'places')) {
        r.phase = 'inCafe'
        s.cafeSeats.push({ id: r.id, t: CAFE_TIME * (0.8 + Math.random() * 0.4) })
        const price = upgradeValue(s, 'cafe', 'qualite')
        earn(s, 'cafe', price, cafeCap(s))
        s.today.cafe += price
        r.x = SPOTS.cafe.x + (Math.random() - 0.5) * 70
        r.y = SPOTS.cafe.y + 28 + Math.random() * 16
      } else {
        r.sat -= 6 // café complet
        if (r.runsLeft > 0) goNavette(r)
        else leave(s, r)
      }
      break
    }
    case 'riding': {
      const fun = pisteFun(s, r.pisteId!)
      r.sat += fun * 1.2 - 3
      r.x = SPOTS.pisteArrival.x; r.y = SPOTS.pisteArrival.y
      afterRun(s, r)
      break
    }
    case 'toParking':
      finishVisit(s, r)
      break
  }
}

function endDay(s: GameState) {
  // tout le monde rentre
  for (const r of s.riders) if (r.phase !== 'gone') finishVisit(s, r)
  const n = s.today.riders
  s.today.satisfaction = n ? Math.round(s.today.satisfaction / n) : Math.round(s.reputation)
  s.lastDay = s.today
  for (const b of Object.values(s.buildings)) {
    b.lastDayRevenue = b.todayRevenue
    b.todayRevenue = 0
  }
  s.riders = []
  s.caisseQueue = []; s.caisseServing = []; s.navetteQueue = []; s.cafeSeats = []
  s.navette = { phase: 'loading', dist: 0, wait: 0, passengers: [] }
  s.time = CLOSE_MIN
  s.dayOver = 4
}

function startDay(s: GameState) {
  s.dayOver = 0
  s.day++
  s.time = OPEN_MIN
  s.spawnAcc = 0
  s.today = emptyDay(s.day)
}
