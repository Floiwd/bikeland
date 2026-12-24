// « Les panneaux de Nestor », à la centrale solaire : neuf panneaux, chacun fait pivoter ses voisins. Tous au soleil, et l'après-midi est mis de côté.
// Lu par l'album : ne rien importer de la simulation. Une nouvelle histoire va à la fin de STORED.
import type { GameState } from '../state'
import { addJournal } from './state'

export const SIDE = 3
export const PANELS = SIDE * SIDE
export const PANEL_REST = 3 // jours entre deux réglages
export const PANEL_SPARE = 4 // gestes de trop permis pour la pleine récompense
export const PANEL_GEMS = { neat: 2, later: 1 }
/** À quoi a servi la lumière gardée ce jour-là. */
export interface Stored { title: string; img: string; text: string }
export const STORED: Stored[] = [
  { title: 'Une lampe de chevet', img: 'souvenirs/lanterne', text: 'À l’hôtel, quelqu’un a lu jusqu’à trois heures. C’était un peu de quatorze heures trente.' },
  { title: 'Un dernier café', img: 'histoires/cafetiere', text: 'Servi à vingt heures à une dame qui n’osait pas rentrer. Elle est restée jusqu’à la fermeture. Elle a mieux dormi.' },
  { title: 'Trois notes de trop', img: 'souvenirs/micro', text: 'Le concert devait s’arrêter. Il restait de l’après-midi dans les fils. Ils en ont fait un rappel.' },
  { title: 'Un téléphone à deux pour cent', img: 'objets/talkie', text: 'Il a tenu juste assez pour entendre : « Papa, je l’ai fait, j’ai sauté ! » Puis il s’est rechargé, tranquillement.' },
  { title: 'Une ampoule au musée', img: 'souvenirs/lampe', text: 'Elle éclaire un vélo de 1890. Il n’avait jamais vu le soleil de si près depuis sa retraite.' },
  { title: 'Un fer à repasser', img: 'objets/chemise', text: 'Pour une chemise, le matin d’un entretien. Il a eu le poste. Il dit que c’est grâce au pli. Nestor dit : grâce à mardi.' },
  { title: 'Une guirlande oubliée', img: 'histoires/bougies', text: 'Allumée toute la nuit par erreur. Deux personnes se sont dit oui dessous. Personne n’a réclamé la facture.' },
  { title: 'Un vieux tourne-disque', img: 'souvenirs/vinyle', text: 'Il tourne un peu trop vite les jours de grand soleil. Les valses y gagnent. Les danseurs, un peu moins.' },
  { title: 'Un gâteau, four compris', img: 'objets/gateau', text: 'Quarante minutes à cent quatre-vingts degrés. Nestor a goûté : « On sent bien la lumière de onze heures. »' },
  { title: 'Le bip d’un chrono', img: 'objets/montre', text: 'Un record battu d’un dixième. Le bip venait d’une éclaircie de treize heures douze. Il fallait oser y croire.' },
  { title: 'Une nuit sans rien', img: 'histoires/nuit', text: 'Tout était éteint. Nestor a gardé la lumière dans la batterie, pour rien, pour demain. Il dit que c’est ça, dormir.' },
  { title: 'La lampe de Nestor', img: 'souvenirs/longuevue', text: 'Il a enfin allumé la sienne, dans la cabane du haut. De loin, on aurait dit une étoile mal rangée.' },
]
const K = 'panneau-'
const num = (s: GameState, k: string) => { const v = s.content.counters[K + k]; return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0 }
export const panelsDone = (s: GameState) => num(s, 'nb')
export const panelsHere = (s: GameState) => Object.values(s.lots).some((l) => l.building === 'solaire' && l.buildLeft <= 0)
export const panelWait = (s: GameState) => { const d = s.content.counters[K + 'jour']; return Number.isFinite(d) ? Math.max(0, Math.min(PANEL_REST, d + PANEL_REST - s.totalDays)) : 0 }

/** Un geste : le panneau touché et ses voisins de côté pivotent. `lit` : les panneaux au soleil. */
export const swing = (lit: boolean[], at: number): boolean[] => lit.map((on, i) => {
  const gap = Math.abs(Math.floor(i / SIDE) - Math.floor(at / SIDE)) + Math.abs((i % SIDE) - (at % SIDE))
  return gap <= 1 ? !on : on
})
/** Les panneaux à toucher, chacun une fois et dans n'importe quel ordre : il n'y a jamais qu'une réponse. */
export function solvePanels(lit: boolean[]): number[] {
  for (let mask = 0; mask < 1 << PANELS; mask++) {
    const picks = lit.flatMap((_, i) => (mask & (1 << i) ? [i] : []))
    if (picks.reduce(swing, lit).every(Boolean)) return picks
  }
  return []
}
/** Le réglage du jour : trois gestes d'abord, jusqu'à six ensuite. */
export function panelsNow(s: GameState): { lit: boolean[]; best: number } {
  const n = panelsDone(s), best = Math.min(6, 3 + Math.floor(n / 3)), left = Array.from({ length: PANELS }, (_, i) => i)
  let seed = n * 7919 + 13, lit = Array<boolean>(PANELS).fill(true)
  for (let k = 0; k < best; k++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    lit = swing(lit, left.splice((seed >>> 8) % left.length, 1)[0])
  }
  return { lit, best }
}
export interface Lit { gems: number; stored: Stored | null; moves: number; best: number }
export function lightPanels(s: GameState, moves: number[]): Lit | null {
  if (!panelsHere(s) || panelWait(s) > 0) return null
  const { lit, best } = panelsNow(s)
  if (!moves.reduce(swing, lit).every(Boolean)) return null
  const n = panelsDone(s), stored = STORED[n] ?? null, gems = moves.length <= best + PANEL_SPARE ? PANEL_GEMS.neat : PANEL_GEMS.later
  s.content.counters[K + 'nb'] = n + 1
  s.content.counters[K + 'jour'] = s.totalDays
  s.gems += gems
  if (stored) addJournal(s, `De l’après-midi mis de côté : ${stored.title.charAt(0).toLowerCase()}${stored.title.slice(1)}`, stored.text, 'solaire')
  return { gems, stored, moves: moves.length, best }
}
