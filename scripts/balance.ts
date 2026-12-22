// Banc d'équilibrage : un joueur automatique (achète toujours le moins cher disponible) joue N jours.
// Lancer : npm run balance -- [jours] [graine]
import { BUILDINGS, CONSTRUCTIBLES, DAY_REAL_SECONDS, ELEMENTS, LIGHT_COST, LIGHT_LEVEL, LOTS, PISTES, type BuildingId } from '../src/game/data'
import { newGame, type GameState } from '../src/game/state'
import * as sim from '../src/game/sim'
import { OBJECTIVES, activeObjectives, claim, isDone } from '../src/game/objectives'
import { claimDaily } from '../src/game/daily'
import { COMPET_TIERS } from '../src/game/events'

const days = Number(process.argv[2] ?? 60)
let seed = Number(process.argv[3] ?? 1)
Math.random = () => {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

type Buy = { cost: number; name: string; go: () => sim.Result }
function options(s: GameState): Buy[] {
  const out: Buy[] = []
  const lvl = sim.parkLevel(s)
  for (const p of PISTES) {
    const st = s.pistes[p.id]
    if (!st.open) { if (lvl >= p.parkLevel) out.push({ cost: p.unlockCost, name: 'piste ' + p.id, go: () => sim.unlockPiste(s, p.id) }); continue }
    if (!st.lit && lvl >= LIGHT_LEVEL) out.push({ cost: LIGHT_COST[p.level], name: 'lumière ' + p.id, go: () => sim.lightPiste(s, p.id) })
    const slot = st.slots.findIndex((x) => !x)
    if (slot >= 0) {
      // le meilleur élément pour cet emplacement, combos compris
      let best = ELEMENTS[0], g = -1
      for (const el of ELEMENTS.filter((x) => x.levels.includes(p.level))) {
        st.slots[slot] = el.id
        const v = sim.pisteFun(s, p.id) / Math.sqrt(el.cost)
        if (v > g) { g = v; best = el }
      }
      st.slots[slot] = null
      out.push({ cost: best.cost, name: `élément ${best.id}`, go: () => sim.buyElement(s, p.id, slot, best.id) })
    }
  }
  const free = LOTS.find((l) => s.lots[l.id].owned && !s.lots[l.id].building)
  if (free) {
    for (const b of CONSTRUCTIBLES) if (!sim.lotOf(s, b.id) && lvl >= b.build.level) out.push({ cost: b.build.cost, name: 'bâtiment ' + b.id, go: () => sim.construct(s, free.id, b.id) })
  } else for (const l of LOTS) if (!s.lots[l.id].owned && lvl >= l.level) out.push({ cost: l.price, name: 'terrain ' + l.id, go: () => sim.buyLot(s, l.id) })
  for (const b of Object.values(BUILDINGS)) {
    const lift = PISTES.find((p) => p.lift === (b.id as string))
    if (!(sim.isBuilt(s, b.id) || (lift && s.pistes[lift.id].open))) continue
    for (const u of b.upgrades) {
      const l = s.buildings[b.id].levels[u.id]
      if (l < u.costs.length) out.push({ cost: u.costs[l], name: `amélioration ${b.id}.${u.id}`, go: () => sim.buyUpgrade(s, b.id, u.id) })
    }
    if (b.managerCost && !s.buildings[b.id].manager) out.push({ cost: b.managerCost, name: 'gérant ' + b.id, go: () => sim.hireManager(s, b.id) })
  }
  if (!s.crew) out.push({ cost: sim.CREW_COST, name: 'équipe', go: () => sim.hireCrew(s) })
  return out.sort((a, b) => a.cost - b.cost)
}

function play(s: GameState) {
  for (const id of Object.keys(s.buildings) as BuildingId[]) sim.collect(s, id)
  for (const o of activeObjectives(s)) if (isDone(s, o)) claim(s, o.id)
  claimDaily(s)
  for (let i = 0; i < 20; i++) {
    const o = options(s)[0]
    if (!o || s.money < o.cost || !o.go().ok) break
  }
  if (!s.crew) for (const p of PISTES) if (s.pistes[p.id].open && s.pistes[p.id].cond < 60) sim.repairPiste(s, p.id)
  if (!s.competition || s.competition.done) for (let t = COMPET_TIERS.length - 1; t >= 0; t--) {
    const p = PISTES.filter((x) => s.pistes[x.id].open && x.level !== 'verte').sort((a, b) => sim.pisteFun(s, b.id) - sim.pisteFun(s, a.id))[0]
    if (s.money > COMPET_TIERS[t].cost * 1.5 && sim.organizeCompetition(s, p.id, t).ok) break
  }
}

const s = newGame()
let clock = 0, next = 0, last = 0, maxed = false, peak = 0
const real = () => `${(clock / 3600).toFixed(1)} h`
console.log('jour | temps ×1 | niv | recette | riders | sat | argent | reste à acheter | objectifs')
while (s.totalDays <= days) {
  sim.tick(s, 0.1); clock += 0.1
  peak = Math.max(peak, s.riders.length)
  if (clock >= next) { play(s); next = clock + 15 }
  s.news = []
  if (s.totalDays !== last) {
    last = s.totalDays
    const o = options(s), d = s.lastDay
    if (last <= 5 || last % 5 === 0) console.log([last, real(), sim.parkLevel(s), d ? Math.round(d.forfaits + d.services) : 0, d?.riders ?? 0, Math.round(s.reputation), Math.round(s.money), o.length, `${OBJECTIVES.filter((x) => s.objectives[x.id]).length}/${OBJECTIVES.length}`].join(' | '))
    if (!o.length && !maxed) { maxed = true; console.log(`>>> plus rien à acheter au jour ${last}, ${real()} en ×1 (${(clock / 3600 / 4).toFixed(1)} h en ×4)`) }
  }
}
console.log(`pic de riders simultanés : ${peak} ; journée = ${DAY_REAL_SECONDS} s`)
