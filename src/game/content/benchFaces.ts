// Les visages de ceux qui apportent leur vélo à l'atelier, ou leur genou au poste de secours : douze de chaque côté, jamais deux fois le même dans la journée.
import type { Bike, BenchId } from './repairs'

const ALL = Array.from({ length: 12 }, (_, i) => i)
/** Les plaintes dites au masculin, et les portraits qui vont avec. */
const MASCULINE = new Set(['dard', 'gorge', 'fringale', 'clavicule', 'chien', 'serpent', 'selle', 'boitier'])
export const MEN: Record<BenchId, number[]> = { atelier: [1, 3, 5, 7, 8, 10], secours: [0, 2, 4, 5, 7, 9, 11] }
/** Quand c'est grave, c'est un proche qui parle : un visage inquiet, jamais un sourire. */
const WITNESS = new Set(['casque', 'chaleur', 'inconscient', 'arret', 'etouffe', 'pale', 'convulsion', 'allergie', 'sourire', 'poitrine'])
export const WORRIED = [1, 3, 9, 2, 7]

/** Un visage par cas du jour, dans l'ordre. */
export function benchFaces(id: BenchId, run: Bike[], day: number): string[] {
  const used: number[] = []
  // les cas qui ont le moins de visages possibles choisissent d'abord
  const pools = run.map((b, i) => ({ i, from: id === 'secours' && WITNESS.has(b.fault.id) ? WORRIED : MASCULINE.has(b.fault.id) ? MEN[id] : ALL }))
  const out: string[] = []
  for (const { i, from } of [...pools].sort((a, b) => a.from.length - b.from.length)) {
    const start = (day * 5 + i) % from.length, free = [...from.slice(start), ...from.slice(0, start)].find((n) => !used.includes(n)) ?? from[start]
    used.push(free)
    out[i] = `clients/${id}${free}`
  }
  return out
}
