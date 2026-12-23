// La finale sur la piste : pendant le direct, un peloton descend deux fois, dans l'ordre annoncé au micro.
import { sfx } from '../../ui/audio'
import { LIVE_END, LIVE_START, followed, liveOrders } from '../content/raceLive'
import { racerSkin } from '../content/races'
import { PISTES, pathLength, pointDirAt, type Pt } from '../data'
import type { GameState, Rider } from '../state'
import type { Particles } from './particles'
import { GAP, LINE, cast, leadAt, moment } from './peloton'
import type { RidersLayer } from './riders'

interface Racer { r: Rider; name: string; back: number; line: boolean; call: number }

export class Finale {
  /** coureurs du peloton, dessinés avec les autres riders */
  readonly riders: Rider[] = []
  /** le premier, que la caméra peut suivre */
  leader: Pt | null = null
  /** vrai juste après un passage sur la ligne */
  get crossing() { return this.sinceLine < 2 }
  private sinceLine = 9
  get live() { return !!this.orders }
  private pack: Racer[] = []
  private orders: string[][] | null = null
  private mine = new Set<string>()
  private key = ''
  private run = -1
  private cheer = 0

  constructor(private layer: RidersLayer, private fx: Particles) {}

  update(dt: number, s: GameState) {
    const c = s.competition
    const key = c && s.time >= LIVE_START && s.time < LIVE_END && s.dayOver <= 0 && !c.done ? `${s.totalDays}:${c.pisteId}` : ''
    if (key !== this.key || (key && !this.orders)) {
      this.key = key
      this.orders = key ? liveOrders(s) : null
      this.run = -1
      if (!this.orders) this.clear()
    }
    if (!this.orders || !c) return
    const path = PISTES.find((p) => p.id === c.pisteId)!.path
    const len = pathLength(path)
    const { run, u, order } = moment(s.time)
    const ranks = this.orders[order]
    const lead = leadAt(u, len)
    if (run !== this.run) { this.run = run; this.start(s, path, len, ranks, u) }
    this.cheer -= dt
    this.sinceLine += dt

    const names = this.pack.map((p) => p.name).sort((a, b) => ranks.indexOf(a) - ranks.indexOf(b))
    this.leader = null
    for (const p of this.pack) {
      const r = p.r
      p.back += (names.indexOf(p.name) * GAP - p.back) * Math.min(1, dt * 1.4) // un dépassement prend une à deux secondes
      const d = lead - p.back
      if (d >= len) { r.phase = 'gone'; continue }
      r.phase = d > len - 26 ? 'toParking' : 'riding'
      r.cur = d > 0 ? 80 : 0
      r.dist = Math.max(0, d)
      const q = pointDirAt(path, r.dist)
      // sur la ligne de départ, ils attendent côte à côte
      const side = d > 0 ? r.lane : r.lane * 2.2
      r.x = q.x - q.dy * side
      r.y = q.y + q.dx * side
      if (names[0] === p.name) this.leader = r
      if (!p.line && d >= len - LINE) { p.line = true; this.finish(r, names.indexOf(p.name)) }
      if (d > 20 && !p.line && (p.call -= dt) <= 0) {
        p.call = 1.5
        if (names[0] === p.name) this.layer.show('ico-trophee-or', r)
        else if (this.mine.has(p.name)) this.layer.show('coeur', r)
      }
    }
    if (this.leader && lead > 30 && this.cheer <= 0) { this.cheer = 3.4; this.layer.hear('cheer', this.leader, 0.35) }
  }

  private start(s: GameState, path: Pt[], len: number, ranks: string[], u: number) {
    this.mine = new Set(followed(s, ranks).map((x) => x.name))
    const names = cast(this.orders!, [...this.mine]).sort((a, b) => ranks.indexOf(a) - ranks.indexOf(b))
    this.riders.length = 0
    this.pack = names.map((name, i) => {
      const r: Rider = {
        id: -(1 + i + this.run * 10), kind: 'confirme', phase: 'riding', x: path[0].x, y: path[0].y, tx: 0, ty: 0, path, pathLen: len, dist: 0, speed: 80, timer: 0,
        runsLeft: this.run, needs: [], rents: false, half: false, skin: racerSkin(name), sat: 90, pisteId: s.competition!.pisteId, lane: i % 2 ? 3.5 : -3.5, cur: 0,
      }
      this.riders.push(r)
      // une partie rechargée en pleine manche ne refête pas les arrivées déjà passées
      return { r, name, back: i * GAP, line: leadAt(u, len) - i * GAP >= len - LINE, call: 0.6 + i * 0.4 }
    })
    if (u < 0.1) sfx('start', 0.6)
  }

  /** Passage de la ligne : confettis et clameur pour le premier, flashs pour les autres. */
  private finish(r: Rider, rank: number) {
    this.sinceLine = 0
    if (rank > 0) { this.fx.sparkle(r.x, r.y - 14, 14, 3); return }
    for (let i = 0; i < 26; i++) {
      const side = i % 2 ? 1 : -1
      this.fx.emit(`confetti${1 + (i % 4)}`, r.x + side * 26, r.y - 26, { vx: -side * Math.random() * 34, vy: -22 - Math.random() * 26 })
    }
    this.fx.sparkle(r.x, r.y - 14, 26, 8)
    this.layer.hear('cheer', r, 1)
    this.layer.hear('bell', r, 1)
  }

  private clear() {
    this.riders.length = 0
    this.pack = []
    this.leader = null
  }
}
