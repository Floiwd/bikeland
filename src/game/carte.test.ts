// Les cartes recomposées restent cohérentes : terrains espacés, tracés complets, images présentes.
import { expect, test } from 'vitest'
import art from './art.json'
import carte from './carte.json'
import { LOTS } from './data'

const images = Object.keys(import.meta.glob('../../public/art/*.webp')).map((f) => f.split('/').pop())
type Carte = { file: string; trails: Record<string, number[][]>; road: number[][]; lots: Record<string, number[]>; friches: Record<string, { file: string }> }

for (const [id, c] of Object.entries(carte as unknown as Record<string, Carte>)) {
  test(`carte ${id}`, () => {
    for (const f of [c.file, ...Object.values(c.friches).map((x) => x.file)]) expect(images).toContain(f)
    // un terrain par identifiant de sauvegarde, dans la carte, sans recouvrement (losange de 124 × 64 en monde)
    expect(Object.keys(c.lots).sort()).toEqual(LOTS.map((l) => l.id).sort())
    const lots = Object.entries(c.lots)
    lots.forEach(([a, p], i) => {
      expect(p[0] > 60 && p[0] < 2940 && p[1] < 3960, a).toBe(true)
      for (const [b, q] of lots.slice(i + 1)) expect(Math.abs(p[0] - q[0]) / 124 + Math.abs(p[1] - q[1]) / 64, `${a} / ${b}`).toBeGreaterThan(1.9)
    })
    const names = id === 'alpes' ? ['myrtilles', 'lac', 'foret'] : Object.keys((art.worlds as Record<string, { trails: object }>)[id].trails)
    for (const line of [...names.map((n) => c.trails[n]), c.road]) {
      expect(line.length).toBeGreaterThan(20)
      for (let i = 1; i < line.length; i++) expect(Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1])).toBeLessThan(80)
      if (line === c.road) continue // la route a de vrais lacets
      // ni boucle ni demi-tour : le tracé suit le chemin peint sans repartir en arrière
      for (let i = 2; i < line.length; i++) {
        const [a, b, d] = [line[i - 2], line[i - 1], line[i]]
        expect((b[0] - a[0]) * (d[0] - b[0]) + (b[1] - a[1]) * (d[1] - b[1]), `virage au point ${i}`).toBeGreaterThan(0)
      }
    }
  })
}
