import { describe, expect, it } from 'vitest'
import '../sim' // charge le jeu dans le même ordre que l'application
import { LIVE_END, LIVE_START, LIVE_STEPS } from '../content/raceLive'
import { PROS, racerSkin } from '../content/races'
import { TEAM } from '../content/team'
import { STARS } from '../events'
import atlas from '../atlas.json'
import { cast, leadAt, moment } from './peloton'

describe('finale sur la piste', () => {
  it('montre le podium, tous les meneurs, puis les coureurs suivis', () => {
    const orders = [['A', 'B', 'C'], ['D', 'A', 'B'], ['B', 'C', 'A', 'Z', 'Y', 'X', 'W']]
    expect(cast(orders, ['W'])).toEqual(['B', 'C', 'A', 'D', 'W', 'Z'])
  })
  it('enchaîne deux manches et finit sur le vrai classement', () => {
    expect(moment(LIVE_START)).toEqual({ run: 0, u: 0, order: 0 })
    const mid = moment((LIVE_START + LIVE_END) / 2)
    expect(mid.run).toBe(1)
    expect(mid.u).toBeCloseTo(0)
    const end = moment(LIVE_END - 0.1)
    expect(end.order).toBe(LIVE_STEPS)
    for (const len of [960, 1210]) expect(leadAt(end.u, len) - 5 * 25).toBeGreaterThan(len - 40) // tout le peloton a passé la ligne
  })
  it('a une tenue dessinée pour chaque coureur', () => {
    const text = JSON.stringify(atlas)
    for (const name of [...PROS.map((p) => p.name), ...STARS.filter((x) => TEAM[x.id]).map((x) => x.name)]) expect(text).toContain(`"${racerSkin(name)}-roule1"`)
  })
})
