import { describe, expect, it } from 'vitest'
import atlas from './atlas.json'
import carte from './carte.json'
import places from './saisons.json'

describe('décor de saison', () => {
  // si un terrain ou un tracé bouge : relancer scripts/saisons.py
  it('ne recouvre aucun terrain ni aucune piste', () => {
    for (const w of ['alpes', 'canyon', 'ile'] as const) {
      const at = ([x, y]: number[]) => [(x - 750) / 2, (y - 900) / 2]
      const lots = Object.values(carte[w].lots).map(at)
      const trails = Object.values(carte[w].trails).flat().map(at)
      const all = Object.values(places[w]).flat() as number[][]
      expect(all.length).toBeGreaterThan(20)
      for (const [x, y] of all) {
        for (const l of lots) expect(Math.abs(l[0] - x) / 62 + Math.abs(l[1] - y) / 32, `${w} ${x},${y}`).toBeGreaterThan(1)
        for (const p of trails) expect(Math.hypot(p[0] - x, p[1] - y), `${w} ${x},${y}`).toBeGreaterThan(18)
      }
    }
  })
  it('a toutes ses images dans l’atlas', () => {
    for (const k of ['fleurs1', 'fleurs2', 'neige1', 'neige2', 'meleze', 'meleze-ete', 'erable', 'erable-ete', 'myrtille', 'feuilles', 'cactus', 'genet', 'hibiscus', 'croton']) expect(atlas.anim).toHaveProperty(k)
  })
})
