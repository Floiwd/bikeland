// « Monter le camp », au camping : une tente à côté de chaque lanterne, jamais deux tentes qui se touchent, et le compte par ligne et par colonne.
// Lu par l'album : ne rien importer de la simulation. Un nouveau couplet va à la fin de VERSES.
import type { GameState } from '../state'
import { addJournal } from './state'

/** `size` : le côté du pré ; `lamps` : les cases à lanterne ; `rows`, `cols` : les tentes attendues. */
export interface Camp { size: number; lamps: number[]; rows: number[]; cols: number[] }
export const CAMP_REST = 3 // jours entre deux camps
export const CAMP_GEMS = 4
export const SMALL_CAMPS = 4 // les premiers prés sont plus petits
export interface Verse { by: string; img: string; lines: [string, string, string, string]; tale: string }
/** Le livre de chansons d'Aristide : un couplet par camp monté, et ce qu'on sait de qui l'a écrit. */
export const VERSES: Verse[] = [
  { by: 'La première tente', img: 'histoires/guitare', lines: ['Aristide, remets du bois,', 'On chante encore une fois.', 'Si les voisins en ont marre,', 'Qu’on leur prête une guitare.'], tale: 'Les voisins sont venus se plaindre à minuit. À une heure, ils avaient la guitare.' },
  { by: 'Quelqu’un qui a mal compté', img: 'souvenirs/maillet', lines: ['J’ai planté quatre sardines,', 'Il en reste une, j’imagine', 'Que la tente tient d’amour', 'Jusqu’au lever du jour.'], tale: 'Elle a tenu jusqu’à trois heures vingt. L’amour a ses limites, la toile aussi.' },
  { by: 'Le numéro sept', img: 'souvenirs/casque', lines: ['Mon voisin ronfle en montant,', 'Puis il freine en descendant.', 'On l’écoute, on se relaie,', 'On connaît tout le tracé.'], tale: 'Au matin, trois campeurs ont dessiné la piste de mémoire. Il ne manquait qu’un virage.' },
  { by: 'Une paire de chaussettes', img: 'objets/chaussette', lines: ['Mes chaussettes sur le fil', 'Ont passé l’hiver tranquille.', 'Personne ne les a prises,', 'Même le vent s’en méfie.'], tale: 'On a voté pour les laver. À l’unanimité, moins une paire.' },
  { by: 'Deux débutants', img: 'histoires/carnet', lines: ['La notice a douze pages,', 'On a lu jusqu’aux images.', 'À la fin, bien étonnés,', 'On avait un cerf-volant.'], tale: 'Aristide a relu la notice avec eux. C’était bien celle d’un cerf-volant.' },
  { by: 'La table du fond', img: 'objets/harmonica', lines: ['Un harmonica, trois notes,', 'Une soupe, deux compotes,', 'Et la nuit, sans dire un mot,', 'S’assoit sur nos sacs à dos.'], tale: 'L’harmonica n’avait que trois notes. Le reste est tombé dans la soupe.' },
  { by: 'Une petite, sept ans', img: 'objets/ourson', lines: ['Mon ourson a froid aux pieds,', 'Il voudrait mon oreiller.', 'Je lui prête, il est content.', 'Moi, je dors sur ma maman.'], tale: 'La maman a signé en dessous : « Confirmé. »' },
  { by: 'Un rider très fatigué', img: 'souvenirs/selle', lines: ['J’ai trois bleus et une bosse,', 'Et le cœur comme une noce.', 'Si demain je tiens debout,', 'Je remonte tout en haut.'], tale: 'Il ne tenait pas debout. Il est remonté quand même, en remontée mécanique.' },
  { by: 'La dame au thermos', img: 'souvenirs/bouteille', lines: ['Le café du petit matin', 'A le goût du feu qui s’éteint,', 'D’un peu de cendre, et surtout', 'Des gens qui sont là, partout.'], tale: 'Elle en fait toujours pour douze. Elle vient seule, et elle a toujours raison de le faire.' },
  { by: 'Celui qui part demain', img: 'souvenirs/sacoche', lines: ['J’ai plié la tente en trois,', 'En douze, en boule, en je-ne-sais-quoi.', 'Elle rentrait à l’aller,', 'Elle refuse de rentrer.'], tale: 'Il a tout pris dans les bras jusqu’à la voiture. On l’a applaudi comme une mariée.' },
  { by: 'Personne n’a signé', img: 'souvenirs/lanterne', lines: ['Laisse la lanterne allumée,', 'Quelqu’un va peut-être arriver.', 'S’il est tard et s’il est las,', 'Dis-lui qu’on garde une place.'], tale: 'Depuis ce couplet, une lanterne reste allumée à l’entrée. Elle a déjà servi quatre fois.' },
  { by: 'Aristide', img: 'gerants/camping', lines: ['J’ai compté toutes les tentes,', 'Il en manque une, et je chante :', 'C’est la mienne, évidemment.', 'J’ai logé quelqu’un dedans.'], tale: 'Il a mis des mois à avouer que c’était de lui. Tout le monde le savait depuis le premier vers.' },
]
const K = 'camp-'
const num = (s: GameState, k: string) => { const v = s.content.counters[K + k]; return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0 }
export const campsDone = (s: GameState) => num(s, 'nb')
export const campOpen = (s: GameState) => Object.values(s.lots).some((l) => l.building === 'camping' && l.buildLeft <= 0)
export const campWait = (s: GameState) => { const d = s.content.counters[K + 'jour']; return Number.isFinite(d) ? Math.max(0, Math.min(CAMP_REST, d + CAMP_REST - s.totalDays)) : 0 }

/** Les cases voisines ; `corners` : les diagonales comptent aussi. */
export function around(size: number, i: number, corners = false): number[] {
  const r = Math.floor(i / size), c = i % size, out: number[] = []
  for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) {
    if ((!x && !y) || (!corners && x && y) || r + y < 0 || r + y >= size || c + x < 0 || c + x >= size) continue
    out.push((r + y) * size + c + x)
  }
  return out
}
/** Une tente par lanterne, chacune la sienne. */
function paired(camp: Camp, tents: number[]): boolean {
  if (tents.length !== camp.lamps.length) return false
  const give = (k: number, left: number[]): boolean => k === camp.lamps.length || around(camp.size, camp.lamps[k]).some((c) => left.includes(c) && give(k + 1, left.filter((x) => x !== c)))
  return give(0, tents)
}
export const touching = (size: number, tents: number[]) => tents.filter((t) => around(size, t, true).some((x) => tents.includes(x)))
export const countRow = (camp: Camp, tents: number[], r: number) => tents.filter((t) => Math.floor(t / camp.size) === r).length
export const countCol = (camp: Camp, tents: number[], c: number) => tents.filter((t) => t % camp.size === c).length
export const pitched = (camp: Camp, tents: number[]) => new Set(tents).size === tents.length && !tents.some((t) => camp.lamps.includes(t)) && !touching(camp.size, tents).length
  && camp.rows.every((n, r) => countRow(camp, tents, r) === n) && camp.cols.every((n, c) => countCol(camp, tents, c) === n) && paired(camp, tents)
/** Les façons de monter ce camp, au plus `max`. */
export function campSolutions(camp: Camp, max = 2): number[][] {
  const { size, lamps } = camp, free = new Set(lamps.flatMap((l) => around(size, l)).filter((c) => !lamps.includes(c))), out: number[][] = []
  const walk = (i: number, tents: number[]) => {
    if (out.length >= max) return
    if (i && i % size === 0 && countRow(camp, tents, i / size - 1) !== camp.rows[i / size - 1]) return
    if (i === size * size) { if (pitched(camp, tents)) out.push(tents); return }
    const c = i % size
    if (free.has(i) && countCol(camp, tents, c) < camp.cols[c] && !around(size, i, true).some((x) => tents.includes(x))) walk(i + 1, [...tents, i])
    walk(i + 1, tents)
  }
  walk(0, [])
  return out
}
const dice = (seed: number) => { let a = (seed + 1) * 2654435761 >>> 0; return (n: number) => { a = (Math.imul(a, 1664525) + 1013904223) >>> 0; return Math.floor((a / 4294967296) * n) } }
function draw(size: number, count: number, seed: number): Camp | null {
  const roll = dice(seed), tents: number[] = [], lamps: number[] = []
  for (let k = 0; k < 60 && tents.length < count; k++) {
    const t = roll(size * size)
    if (tents.includes(t) || lamps.includes(t) || around(size, t, true).some((x) => tents.includes(x))) continue
    const sides = around(size, t).filter((x) => !lamps.includes(x) && !tents.includes(x))
    if (!sides.length) continue
    tents.push(t)
    lamps.push(sides[roll(sides.length)])
  }
  if (tents.length < count) return null
  const camp: Camp = { size, lamps: lamps.sort((a, b) => a - b), rows: [], cols: [] }
  camp.rows = Array.from({ length: size }, (_, r) => countRow(camp, tents, r))
  camp.cols = Array.from({ length: size }, (_, c) => countCol(camp, tents, c))
  return camp
}
let last: { n: number; camp: Camp } | null = null
/** Le pré du jour : une seule façon de le monter. */
export function campNow(s: GameState): Camp {
  const n = campsDone(s)
  if (last?.n === n) return last.camp
  const [size, count] = n < SMALL_CAMPS ? [5, 5] : [6, 7]
  let camp: Camp | null = null, any: Camp | null = null
  for (let turn = 0; turn < 600 && !camp; turn++) {
    const c = draw(size, count, n * 601 + turn)
    any ??= c
    if (c && campSolutions(c).length === 1) camp = c
  }
  last = { n, camp: (camp ?? any)! }
  return last.camp
}
export interface Pitched { gems: number; verse: Verse | null }
export function pitchCamp(s: GameState, tents: number[]): Pitched | null {
  if (!campOpen(s) || campWait(s) > 0 || !pitched(campNow(s), tents)) return null
  const n = campsDone(s), verse = VERSES[n] ?? null
  s.content.counters[K + 'nb'] = n + 1
  s.content.counters[K + 'jour'] = s.totalDays
  s.gems += CAMP_GEMS
  if (verse) addJournal(s, `Un couplet au camping : ${verse.by}`, verse.lines.join(' '), 'camping')
  return { gems: CAMP_GEMS, verse }
}
