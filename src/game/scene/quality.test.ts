import { expect, test } from 'vitest'
import { Quality } from './quality'

/** Joue `seconds` secondes avec un temps d'image qui dépend de la finesse en cours. */
function play(ms: (ratio: number) => number, seconds: number) {
  let ratio = 1
  const seen: number[] = []
  const q = new Quality((r) => { ratio = r; seen.push(r) })
  for (let t = 0; t < seconds * 1000; t += ms(ratio)) q.frame(ms(ratio))
  return { ratio, seen }
}

test('un téléphone à l’aise garde toute la netteté', () => {
  expect(play(() => 16.7, 60).seen).toEqual([])
})
test('un téléphone un peu juste descend jusqu’à être fluide', () => {
  expect(play((r) => (r === 1 ? 28 : 16.7), 60)).toEqual({ ratio: 0.8, seen: [0.8] })
})
test('en économie d’énergie (30 images par seconde), la netteté revient', () => {
  expect(play(() => 33.3, 60)).toEqual({ ratio: 1, seen: [0.8, 1] })
})
test('un retour d’arrière-plan ne compte pas', () => {
  const seen: number[] = []
  const q = new Quality((r) => seen.push(r))
  for (let i = 0; i < 2000; i++) q.frame(i % 50 ? 16.7 : 4000)
  expect(seen).toEqual([])
})
