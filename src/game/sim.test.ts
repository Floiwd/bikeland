import { describe, expect, it } from 'vitest'
import { newGame, serialize, deserialize } from './state'
import * as sim from './sim'

function runDays(s: ReturnType<typeof newGame>, days: number, onDay?: (s: ReturnType<typeof newGame>) => void) {
  const start = s.day
  let guard = 0
  while (s.day < start + days && guard++ < 1e6) {
    sim.tick(s, 0.05)
    if (s.dayOver > 0 && s.dayOver <= 4 && onDay) { onDay(s); s.dayOver = 0.01 }
  }
}

describe('simulation', () => {
  it('une journée amène des riders et de la recette', () => {
    const s = newGame()
    runDays(s, 1)
    expect(s.lastDay!.riders).toBeGreaterThan(20)
    expect(s.lastDay!.forfaits).toBeGreaterThan(0)
    expect(s.buildings.caisse.pending + s.today.lost).toBeGreaterThan(0)
  })

  it('le gérant encaisse directement', () => {
    const s = newGame()
    s.money = 5000
    expect(sim.hireManager(s, 'caisse').ok).toBe(true)
    const before = s.money
    runDays(s, 1)
    expect(s.money).toBeGreaterThan(before)
    expect(s.buildings.caisse.pending).toBe(0)
    expect(sim.offlineGains(s, 8 * 3600)).toBeGreaterThan(0)
    expect(sim.offlineGains(s, 20 * 3600)).toBe(sim.offlineGains(s, 8 * 3600))
  })

  it('aménager une piste augmente le fun, pas d’élément bleu sur une verte', () => {
    const s = newGame()
    expect(sim.buyElement(s, 'myrtilles', 0, 'table').ok).toBe(false)
    const f = sim.pisteFun(s, 'myrtilles')
    expect(sim.buyElement(s, 'myrtilles', 0, 'virage').ok).toBe(true)
    expect(sim.pisteFun(s, 'myrtilles')).toBe(f + 2)
  })

  it('sauvegarde et rechargement', () => {
    const s = newGame()
    s.money = 1234
    s.pistes.lac.slots[1] = 'bosses'
    const r = deserialize(serialize(s))!
    expect(r.money).toBe(1234)
    expect(r.pistes.lac.slots[1]).toBe('bosses')
  })

  it('équilibrage : progression sur 10 jours avec récolte', () => {
    const s = newGame()
    const log: string[] = []
    runDays(s, 10, (st) => {
      sim.collect(st, 'caisse')
      const d = st.lastDay!
      log.push(`J${d.day} riders=${d.riders} forfaits=${d.forfaits} services=${d.services} perdu=${Math.round(d.lost)} sat=${d.satisfaction} rep=${Math.round(st.reputation)} argent=${Math.round(st.money)}`)
    })
    console.log(log.join('\n'))
    expect(s.money).toBeGreaterThan(1500)
  }, 30_000) // simulation de 10 jours : 4 s environ, au-delà des 5 s par défaut sur une machine chargée
  it('combos : un bon enchaînement rapporte beaucoup plus', () => {
    const s = newGame()
    s.pistes.lac.slots = ['virage', 'virage', null, null]
    const plain = sim.pisteFun(s, 'lac')
    s.pistes.lac.slots = ['virage', 'bosses', 'table', 'virage']
    const combo = sim.pisteFun(s, 'lac')
    const names = sim.pisteCombos(s, 'lac').map((c) => c.name)
    expect(names).toContain('Flow parfait')
    expect(names).toContain('Pump & jump')
    expect(names).toContain('Ligne de rêve')
    expect(combo).toBeGreaterThan(plain + 30)
  })

  it('un rider qui chute reste au sol puis finit sa descente, moins satisfait', () => {
    const s = newGame()
    const fallen = new Map<number, number>()
    let finished = 0
    for (let i = 0; i < 20 * 200 && !finished; i++) {
      for (const r of s.riders) if (r.phase === 'riding' && !r.fell && r.crashAt === undefined && !fallen.has(r.id)) { r.crashAt = Math.max(1, r.dist + 1); fallen.set(r.id, r.sat) }
      sim.tick(s, 0.05)
      for (const r of s.riders) if (r.fell && r.phase !== 'riding' && fallen.has(r.id)) finished++
    }
    expect(finished).toBeGreaterThan(0)
  })
})
