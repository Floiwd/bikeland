// Banc d'équilibrage : un joueur automatique (achète toujours le moins cher disponible) joue N jours.
// Lancer : npm run balance -- [jours] [graine] [sans] (« sans » = ne jamais lancer de nouveau parc)
// ATTENTIF=1 : améliore d'abord le bâtiment dont la file déplaît. DEBUT=1 : détaille les 10 premiers jours de chaque nouveau parc.
// GEMMES=12 : ajoute des gemmes chaque jour (activités jouées à la main). ECHANGE=1 : échange toutes les gemmes contre de l’argent.
// PARTS=1 : part de chaque bâtiment dans la recette de la veille.
// HASARD=1 : ne déménage jamais un bâtiment vers un terrain qui lui convient mieux.
// CHOIX=0, 1, 2 ou alea : répond aux décisions (toujours le même rang, ou au hasard) ; sans CHOIX, elles restent sans réponse.
import { BUILDINGS, CONSTRUCTIBLES, DAY_REAL_SECONDS, ELEMENTS, LIGHT_COST, LIGHT_LEVEL, LOTS, PISTES, type BuildingId } from '../src/game/data'
import { newGame, type GameState } from '../src/game/state'
import * as sim from '../src/game/sim'
import { OBJECTIVES, activeObjectives, claim, isDone } from '../src/game/objectives'
import { GEM_PERKS, buyGemPerk, gemPerk, ELEMENT_MAX, MANAGER_MAX, TALENTS, TROPHIES, applyPrestige, buyTalent, canPrestige, claimTrophy, elementUpCost, managerCost, prestigeStars, talent } from '../src/game/progress'
import { acceptBooking } from '../src/game/bookings'
import { topWoes } from '../src/game/woes'
import { signContract } from '../src/game/contracts'
import { suits } from '../src/game/spots'
import { claimDaily } from '../src/game/daily'
import { COMPET_TIERS } from '../src/game/events'
import { dilemmaById, resolveDilemma } from '../src/game/content/dilemmas'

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
    st.slots.forEach((el, i) => {
      if (el && st.lv[i] < ELEMENT_MAX) out.push({ cost: elementUpCost(el, st.lv[i]), name: 'renfort', go: () => sim.upgradeElement(s, p.id, i) })
    })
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
  const vacant = LOTS.filter((l) => s.lots[l.id].owned && !s.lots[l.id].building)
  if (vacant.length) {
    const pick = (b: BuildingId) => vacant.find((l) => suits(b, l.id)) ?? vacant[0]
    for (const b of CONSTRUCTIBLES) if (!sim.lotOf(s, b.id) && lvl >= b.build.level) out.push({ cost: b.build.cost, name: 'bâtiment ' + b.id, go: () => sim.construct(s, pick(b.id).id, b.id) })
  } else for (const l of LOTS) if (!s.lots[l.id].owned && lvl >= l.level) out.push({ cost: l.price, name: 'terrain ' + l.id, go: () => sim.buyLot(s, l.id) })
  for (const b of Object.values(BUILDINGS)) {
    const lift = PISTES.find((p) => p.lift === (b.id as string))
    if (!(sim.isBuilt(s, b.id) || (lift && s.pistes[lift.id].open))) continue
    for (const u of b.upgrades) {
      const l = s.buildings[b.id].levels[u.id]
      if (l < u.costs.length) out.push({ cost: u.costs[l], name: `amélioration ${b.id}.${u.id}`, go: () => sim.buyUpgrade(s, b.id, u.id) })
    }
    if (b.managerCost && s.buildings[b.id].manager && s.buildings[b.id].mlv < MANAGER_MAX) out.push({ cost: managerCost(b.managerCost, s.buildings[b.id].mlv), name: 'formation', go: () => sim.trainManager(s, b.id) })
    if (b.managerCost && !s.buildings[b.id].manager) out.push({ cost: b.managerCost, name: 'gérant ' + b.id, go: () => sim.hireManager(s, b.id) })
  }
  if (!s.crew) out.push({ cost: sim.CREW_COST, name: 'équipe', go: () => sim.hireCrew(s) })
  return out.sort((a, b) => a.cost - b.cost)
}

/** Une fois par jour : règle les leviers de flux selon ce qui a déplu la veille. */
function tuneFlow(s: GameState) {
  const d = s.lastDay
  if (!d || process.argv.includes('sansflux')) return
  const pts = (k: string) => (d.woes[k] ?? 0) / Math.max(1, d.riders)
  const lifts = Object.keys(d.woes).filter((k) => k.startsWith('file:') && k !== 'file:caisse').reduce((a, k) => a + pts(k), 0)
  if (pts('file:caisse') > 4) sim.setOnline(s, Math.min(3, s.flow.online + 1))
  else if (pts('file:caisse') < 0.5 && lifts > 4) sim.setOnline(s, Math.max(0, s.flow.online - 1))
  sim.setOffPeak(s, lifts + pts('file:caisse') > (s.flow.offPeak ? 3 : 8))
}
/** Une fois par jour : échange deux bâtiments si plus d'entre eux se retrouvent bien placés (HASARD=1 : ne déménage jamais). */
function tidy(s: GameState) {
  if (process.env.HASARD) return
  const mine = LOTS.filter((l) => !l.initial && s.lots[l.id].owned && s.lots[l.id].buildLeft <= 0)
  const well = (b: string | null, id: string) => (b && suits(b as BuildingId, id) ? 1 : 0)
  for (const a of mine) for (const z of mine) {
    const x = s.lots[a.id].building, y = s.lots[z.id].building
    if (x && well(x, z.id) + well(y, a.id) > well(x, a.id) + well(y, z.id)) sim.moveBuilding(s, x as BuildingId, z.id)
  }
}
const CHOIX = process.env.CHOIX
let asked = 0, spent = 0
const seen = new Set<string>()
function decide(s: GameState) {
  const d = dilemmaById(s.content.dilemma)
  if (!d || CHOIX === undefined) return
  const n = d.choices.length
  const first = CHOIX === 'alea' ? Math.floor(Math.random() * n) : Math.min(Number(CHOIX), n - 1)
  // trop cher : on essaie les autres réponses
  for (let i = 0; i < n; i++) {
    const r = resolveDilemma(s, (first + i) % n)
    if (r) { asked++; seen.add(d.id); spent += r.cost; return }
  }
}

/** Le bâtiment dont la file a le plus déplu, hier ou aujourd'hui (ATTENTIF=1 : amélioré en premier). */
function worst(s: GameState): string {
  const pts = (k: string) => [s.lastDay, s.today].reduce((a, d) => Math.max(a, d ? (d.woes[k] ?? 0) / Math.max(1, d.riders) : 0), 0)
  const k = [...new Set([...Object.keys(s.lastDay?.woes ?? {}), ...Object.keys(s.today.woes)])].filter((x) => x.startsWith('file:') && pts(x) > 3).sort((x, y) => pts(y) - pts(x))[0]
  return k ? k.slice(5) : ''
}
function play(s: GameState) {
  decide(s)
  for (const id of Object.keys(s.buildings) as BuildingId[]) sim.collect(s, id)
  for (const o of activeObjectives(s)) if (isDone(s, o)) claim(s, o.id)
  claimDaily(s)
  if (s.contract.offers.length) signContract(s, s.contract.offers[0].kind)
  if (process.env.ECHANGE) while (sim.exchangeGems(s).ok);
  const perk = GEM_PERKS.filter((p) => gemPerk(s, p.id) < p.max).sort((a, b) => a.cost(gemPerk(s, a.id)) - b.cost(gemPerk(s, b.id)))[0]
  if (perk) buyGemPerk(s, perk.id)
  for (const o of [...s.bookings.offers]) if (s.reputation >= o.minSat) acceptBooking(s, o.id)
  for (const t of TROPHIES) while (claimTrophy(s, t.id).ok);
  for (;;) {
    const t = TALENTS.filter((x) => talent(s, x.id) < x.max).sort((a, b) => a.cost(talent(s, a.id)) - b.cost(talent(s, b.id)))[0]
    if (!t || !buyTalent(s, t.id).ok) break
  }
  for (let i = 0; i < 20; i++) {
    const list = options(s)
    const o = (process.env.ATTENTIF && list.find((x) => x.name.startsWith(`amélioration ${worst(s)}.`) && !/\.(accueil|coffre|caisse)$/.test(x.name))) || list[0]
    if (!o || s.money < o.cost || !o.go().ok) break
  }
  if (!s.crew) for (const p of PISTES) if (s.pistes[p.id].open && s.pistes[p.id].cond < 60) sim.repairPiste(s, p.id)
  if (!s.competition || s.competition.done) for (let t = COMPET_TIERS.length - 1; t >= 0; t--) {
    const p = PISTES.filter((x) => s.pistes[x.id].open && x.level !== 'verte').sort((a, b) => sim.pisteFun(s, b.id) - sim.pisteFun(s, a.id))[0]
    if (s.money > COMPET_TIERS[t].cost * 1.5 && sim.organizeCompetition(s, p.id, t).ok) break
  }
}

const prestige = !process.argv.includes('sans')
const s = newGame()
const bought: Record<string, number> = {}
let since = 0
const sats: number[] = [] // satisfaction de chaque journée
let clock = 0, next = 0, last = 0, maxed = false, peak = 0
const real = () => `${(clock / 3600).toFixed(1)} h`
console.log('jour | temps ×1 | niv | recette | riders | sat | argent | reste à acheter | objectifs')
while (s.totalDays <= days) {
  sim.tick(s, 0.1); clock += 0.1
  peak = Math.max(peak, s.riders.length)
  if (clock >= next) { play(s); next = clock + 15 }
  s.news = []
  // nouveau parc dès que les étoiles gagnées doublent presque le total (au moins 12)
  if (prestige && canPrestige(s).ok && prestigeStars(s) >= Math.max(12, s.prestige.earned * 0.7)) {
    console.log(`>>> nouveau parc n° ${s.prestige.count + 1} au jour ${s.totalDays}, ${real()} : +${prestigeStars(s)} étoiles`)
    applyPrestige(s, newGame())
    since = s.totalDays
  }
  if (s.totalDays !== last) {
    last = s.totalDays
    s.gems += Number(process.env.GEMMES ?? 0) // activités jouées à la main, que le banc ne joue pas
    tuneFlow(s)
    tidy(s)
    const o = options(s), d = s.lastDay
    if (d?.riders) sats.push(d.satisfaction)
    if (process.env.DEBUT && s.prestige.count && s.totalDays - since <= 10 && d?.riders) console.log(`début parc ${s.prestige.count}, jour ${s.day - 1}`, d.riders, 'riders', Math.round(d.satisfaction), '%', topWoes(d, 2).map((w) => `${w.label} −${w.pts}`).join(', '))
    if (last <= 5 || last % (days > 60 ? 10 : 5) === 0) console.log([last, real(), sim.parkLevel(s), d ? Math.round(d.forfaits + d.services) : 0, d?.riders ?? 0, Math.round(s.reputation), Math.round(s.money), o.length, `${OBJECTIVES.filter((x) => s.objectives[x.id]).length}/${OBJECTIVES.length}`, d ? topWoes(d, 2).map((w) => `${w.label} −${w.pts}`).join(', ') : ''].join(' | '))
    if (process.env.PARTS && d && (last <= 10 || last % 5 === 0)) {
      const rev = Object.entries(s.buildings).map(([b, x]) => [b, x.lastDayRevenue] as const).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1])
      const sum = rev.reduce((a, x) => a + x[1], 0)
      console.log(`   prix ${s.price} €, parts : ${rev.map(([b, x]) => `${b} ${Math.round((x / sum) * 100)}`).join(', ')}`)
    }
    if (!o.length && !maxed) { maxed = true; console.log(`>>> plus rien à acheter au jour ${last}, ${real()} en ×1 (${(clock / 3600 / 4).toFixed(1)} h en ×4)`) }
  }
}
console.log('objectifs ratés :', OBJECTIVES.filter((o) => s.objectives[o.id] !== 'claimed').slice(0, 12).map((o) => o.id).join(' '))
console.log('objectifs en cours :', activeObjectives(s).map((o) => o.title).join(' ; '))
const part = (f: (x: number) => boolean) => `${Math.round((sats.filter(f).length / Math.max(1, sats.length)) * 100)} %`
console.log(`jours à 95 % de satisfaction ou plus : ${part((x) => x >= 95)}, sous 70 % : ${part((x) => x < 70)}`)
console.log(`contrats réussis : ${s.stats.contracts}, étoiles gagnées : ${s.prestige.earned}`)
if (CHOIX !== undefined) console.log(`décisions : ${asked} (${seen.size} différentes), ${Math.round(spent)} € dépensés`)
console.log(`pic de riders simultanés : ${peak} ; journée = ${DAY_REAL_SECONDS} s`)
