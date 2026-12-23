// « La séance du ciel » : tous les trois jours à l'observatoire, on retrouve une vraie constellation au milieu des autres étoiles.
// Positions (ascension droite en heures, déclinaison en degrés, magnitude) : Yale Bright Star Catalogue, 5e édition, équinoxe J2000.
// Récits et chiffres comparés à constellation-guide.com, astronomy.com et earthsky.org : vérifier une source avant d'en ajouter.
import { WORLD_ID, type WorldId } from '../data'
import { isBuilt } from '../sim'
import type { GameState } from '../state'
import { HEAD_START } from './returning'

export type Star = [ra: number, dec: number, mag: number]
/** `links` : les traits de la figure ; `hint` : comment la reconnaître ; `tale` : ce qu'Aïssatou raconte une fois trouvée. */
export interface Constellation { id: string; name: string; hint: string; tale: string; stars: Star[]; links: [number, number][]; world?: WorldId[] }
const chain = (n: number): [number, number][] => Array.from({ length: n - 1 }, (_, i) => [i, i + 1])
/** L'ordre des séances. Une nouvelle constellation va à la fin. */
const ALL: Constellation[] = [
  { id: 'casserole', name: 'La Grande Ourse', hint: 'Une casserole, avec son manche un peu tordu.', tale: 'Prends le bord opposé au manche et prolonge-le, du fond vers le haut : tu arrives à l’étoile Polaire. Des marins sont rentrés chez eux avec ce seul conseil.',
    stars: [[11.062, 61.75, 1.79], [11.031, 56.38, 2.37], [11.897, 53.69, 2.44], [12.257, 57.03, 3.31], [12.9, 55.96, 1.77], [13.399, 54.93, 2.27], [13.792, 49.31, 1.86]], links: [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4], [4, 5], [5, 6]] },
  { id: 'cassiopee', name: 'Cassiopée', hint: 'Cinq étoiles en zigzag, comme une piste à deux bosses.', tale: 'Une reine punie pour s’être vantée. Selon l’heure, elle dessine un W ou un M. Les riders, eux, y voient deux tables et une réception.',
    stars: [[0.153, 59.15, 2.27], [0.675, 56.54, 2.23], [0.945, 60.72, 2.47], [1.43, 60.24, 2.68], [1.907, 63.67, 3.38]], links: chain(5) },
  { id: 'orion', name: 'Orion', hint: 'Trois étoiles bien alignées à la ceinture, deux épaules, deux jambes.', tale: 'L’épaule rousse s’appelle Bételgeuse, la jambe bleue Rigel. La rousse est la moins chaude des deux. Dans le ciel, les couleurs mentent aux frileux.',
    stars: [[5.92, 7.41, 0.5], [5.419, 6.35, 1.64], [5.533, -0.3, 2.23], [5.604, -1.2, 1.7], [5.679, -1.94, 2.05], [5.796, -9.67, 2.06], [5.242, -8.2, 0.12]], links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [4, 5], [5, 6], [6, 2]] },
  { id: 'cygne', name: 'Le Cygne', hint: 'Une grande croix. Le pied est long, les ailes sont ouvertes.', tale: 'Sa tête, Albiréo, paraît seule à l’œil nu. Dans le télescope, il y en a deux : une dorée, une bleue. Personne ne redescend de l’échelle sans sourire.',
    stars: [[20.691, 45.28, 1.25], [20.37, 40.26, 2.2], [19.512, 27.96, 3.08], [19.75, 45.13, 2.87], [20.77, 33.97, 2.46]], links: [[0, 1], [1, 2], [3, 1], [1, 4]] },
  { id: 'lyre', name: 'La Lyre', hint: 'Une étoile très brillante, et un petit cadre penché accroché dessous.', tale: 'La lyre d’Orphée. La plus brillante, c’est Véga : sa lumière met vingt-cinq ans à venir. Tu regardes une étoile d’il y a vingt-cinq ans. Moi aussi, j’étais bien, à l’époque.',
    stars: [[18.616, 38.78, 0.03], [18.746, 37.61, 4.36], [18.908, 36.9, 4.3], [18.982, 32.69, 3.24], [18.835, 33.36, 3.45]], links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 1]] },
  { id: 'lion', name: 'Le Lion', hint: 'Un point d’interrogation à l’envers pour la tête, un triangle pour l’arrière-train.', tale: 'Au pied de la crinière, c’est Régulus, “le petit roi”. Les Arabes l’appelaient le cœur du lion. Il bat toujours, je vérifie chaque soir.',
    stars: [[10.14, 11.97, 1.35], [10.122, 16.76, 3.52], [10.333, 19.84, 2.61], [10.278, 23.42, 3.44], [9.879, 26.01, 3.88], [9.764, 23.77, 2.98], [11.235, 20.52, 2.56], [11.818, 14.57, 2.14], [11.237, 15.43, 3.34]], links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [2, 6], [6, 7], [7, 8], [8, 0]] },
  { id: 'polaire', name: 'La Petite Ourse', hint: 'La même casserole, en petit, et bien plus timide.', tale: 'Au bout du manche, voici la Polaire. Tout le ciel tourne autour d’elle, et elle ne bouge presque pas. J’ai eu une directrice comme ça.',
    stars: [[2.53, 89.26, 2.02], [17.537, 86.59, 4.36], [16.766, 82.04, 4.23], [15.734, 77.79, 4.32], [14.845, 74.16, 2.08], [15.345, 71.83, 3.05], [16.292, 75.76, 4.95]], links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]] },
  { id: 'dauphin', name: 'Le Dauphin', hint: 'Un tout petit losange, avec une queue.', tale: 'Deux de ses étoiles s’appellent Sualocin et Rotanev. Un astronome y a caché son nom, Nicolaus Venator, écrit à l’envers. Mes élèves adoraient ça. L’un d’eux signe encore comme lui.',
    stars: [[20.554, 11.3, 4.03], [20.626, 14.6, 3.63], [20.661, 15.91, 3.77], [20.778, 16.12, 4.27], [20.724, 15.07, 4.43]], links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 1]] },
  { id: 'andromede', name: 'Andromède', hint: 'Quatre étoiles presque en ligne, comme une longue rampe.', tale: 'Tout près d’elle, une petite tache floue : une galaxie entière, à deux millions et demi d’années-lumière. On la voit sans rien, juste avec ses yeux et une nuit bien noire.',
    stars: [[0.14, 29.09, 2.06], [0.655, 30.86, 3.27], [1.162, 35.62, 2.06], [2.065, 42.33, 2.26]], links: chain(4) },
  { id: 'couronne', name: 'La Couronne boréale', hint: 'Un arc bien rond, comme un virage relevé.', tale: 'La couronne de mariage d’Ariane. Après la fête, elle l’a lancée vers le ciel, et le ciel l’a gardée. Ici, on range les couronnes dans la vitrine, c’est moins haut.',
    stars: [[15.549, 31.36, 4.14], [15.464, 29.11, 3.68], [15.578, 26.71, 2.23], [15.712, 26.3, 3.84], [15.827, 26.07, 4.63], [15.96, 26.88, 4.15], [16.024, 29.85, 4.99]], links: chain(7) },
  { id: 'scorpion', name: 'Le Scorpion', hint: 'Une pince, un cœur brillant, et une longue queue qui se recourbe.', world: ['canyon', 'ile'], tale: 'Son cœur rouge s’appelle Antarès, “le rival de Mars”. Dans la légende, il a piqué Orion. Depuis, quand l’un se lève, l’autre s’en va.',
    stars: [[16.091, -19.81, 2.62], [16.006, -22.62, 2.32], [15.981, -26.11, 2.89], [16.49, -26.43, 0.96], [16.598, -28.22, 2.82], [16.836, -34.29, 2.29], [16.865, -38.05, 3.08], [16.91, -42.36, 3.62], [17.203, -43.24, 3.33], [17.622, -43, 1.87], [17.793, -40.13, 3.03], [17.708, -39.03, 2.41], [17.56, -37.1, 1.63]], links: [[0, 1], [1, 2], [1, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12]] },
  { id: 'croix', name: 'La Croix du Sud', hint: 'Quatre étoiles, deux barres croisées, rien de plus.', world: ['ile'], tale: 'La plus petite des quatre-vingt-huit constellations. Elle figure sur le drapeau de l’Australie, du Brésil et de la Nouvelle-Zélande. La taille ne fait pas tout.',
    stars: [[12.443, -63.1, 1.33], [12.519, -57.11, 1.63], [12.795, -59.69, 1.25], [12.252, -58.75, 2.8]], links: [[0, 1], [2, 3]] },
]
export const SKY = ALL.filter((c) => !c.world || c.world.includes(WORLD_ID))
export const ALL_SKY = ALL
export const SKY_REST = 3 // jours d'une séance à la suivante
export const SKY_MISS = 3 // erreurs avant la fin de la séance
export const SKY_GEMS = { clean: 4, found: 2, again: 1 }
export const FIELD = 13 // étoiles de passage, autour de la figure

/** La figure telle qu'on la voit dans le ciel (l'est à gauche), centrée, dans un carré de côté 1, tournée de `turn` radians. */
export function figure(c: Constellation, turn = 0): [number, number][] {
  const rad = Math.PI / 180, v = c.stars.map(([ra, dec]) => [Math.cos(dec * rad) * Math.cos(ra * 15 * rad), Math.cos(dec * rad) * Math.sin(ra * 15 * rad), Math.sin(dec * rad)])
  const sum = v.reduce((a, p) => a.map((x, i) => x + p[i]), [0, 0, 0]), size = Math.hypot(...sum), [x0, y0, z0] = sum.map((x) => x / size)
  const flat = Math.hypot(x0, y0)
  const pts = v.map(([x, y, z]): [number, number] => { // vue depuis le centre de la sphère, projection stéréographique
    const k = 2 / (1 + x * x0 + y * y0 + z * z0), east = (y * x0 - x * y0) / flat, north = z * flat - ((x * x0 + y * y0) / flat) * z0
    const a = -east * k, b = -north * k
    return [a * Math.cos(turn) - b * Math.sin(turn), a * Math.sin(turn) + b * Math.cos(turn)]
  })
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), mid = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2]
  const far = Math.max(...pts.map((p) => Math.hypot(p[0] - mid[0], p[1] - mid[1])))
  return pts.map(([x, y]) => [0.5 + ((x - mid[0]) / far) * 0.4, 0.5 + ((y - mid[1]) / far) * 0.4])
}

const num = (s: GameState, k: string) => { const v = s.content.counters['ciel' + k]; return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0 }
const today = (s: GameState) => Math.abs(Math.floor(s.totalDays))
export const skyOpen = (s: GameState) => isBuilt(s, 'observatoire')
/** Jours avant la prochaine séance, 0 si c'est ce soir. */
export const skyWait = (s: GameState) => { const last = num(s, '-jour'); return last ? Math.max(0, Math.min(SKY_REST, last - 1 + SKY_REST - today(s))) : 0 }
export const skyFound = (s: GameState, id: string) => num(s, ':' + id) > 0
export const skyCount = (s: GameState) => SKY.filter((c) => skyFound(s, c.id)).length
/** La constellation de la séance : la première encore inconnue, puis chacune son tour. */
export const tonight = (s: GameState) => SKY.find((c) => !skyFound(s, c.id)) ?? SKY[Math.floor(today(s) / SKY_REST) % SKY.length]

const dice = (n: number) => { const x = Math.sin((n + HEAD_START * 500) * 78.233 + 1.7) * 43758.5453; return x - Math.floor(x) }
export interface Dot { x: number; y: number; mag: number; at: number } // at : rang dans la figure, ou -1 pour une étoile de passage
/** Le ciel de la séance : la figure, tournée, et des étoiles de passage qui ne la touchent pas. */
export function skyDots(c: Constellation, day: number): Dot[] {
  const out: Dot[] = figure(c, (dice(day) - 0.5) * 1.9).map(([x, y], at) => ({ x, y, mag: c.stars[at][2], at }))
  for (let n = 1; out.length < c.stars.length + FIELD && n < 900; n++) {
    const x = 0.05 + 0.9 * dice(day * 31 + n * 2), y = 0.05 + 0.9 * dice(day * 31 + n * 2 + 1)
    if (out.every((d) => Math.hypot(d.x - x, d.y - y) > 0.095)) out.push({ x, y, mag: 1.8 + 2.6 * dice(day + n * 5), at: -1 })
  }
  return out
}
const MISSED = ['Le ciel est grand, on s’y perd volontiers. Elle repassera, et nous aussi.', 'Ce n’est rien. J’ai cherché Neptune onze ans.', 'Tu as inventé trois constellations. Je les note, on ne sait jamais.']
export interface SkyEnd { found: boolean; first: boolean; gems: number; text: string }
export function finishSky(s: GameState, misses: number): SkyEnd | null {
  if (!skyOpen(s) || skyWait(s)) return null
  const c = tonight(s), found = misses < SKY_MISS, first = found && !skyFound(s, c.id)
  const gems = !found ? 0 : first ? (misses ? SKY_GEMS.found : SKY_GEMS.clean) : SKY_GEMS.again
  s.content.counters['ciel-jour'] = today(s) + 1
  if (found) s.content.counters['ciel:' + c.id] = num(s, ':' + c.id) + 1
  if (first) s.content.counters['ciel-trouvees'] = num(s, '-trouvees') + 1
  s.gems += gems
  return { found, first, gems, text: found ? c.tale : MISSED[today(s) % MISSED.length] }
}
