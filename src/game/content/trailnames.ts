// Le nom des pistes : le joueur peut rebaptiser chaque piste. Tout le jeu lit PISTES, on y pose donc le nom choisi.
import { PISTES, WORLD_ID, type WorldId } from '../data'
import type { GameState } from '../state'
import { cleanName } from './state'

const ORIGINAL = new Map(PISTES.map((p) => [p.id, p.name]))
export const originalName = (id: string) => ORIGINAL.get(id) ?? ''

/** À appeler dès qu'une partie est chargée : les noms de la partie précédente ne doivent pas rester. */
export function applyTrailNames(s: GameState) {
  for (const p of PISTES) p.name = s.content.pisteNames[p.id] ?? originalName(p.id)
}
/** Nouveau nom ; vide ou identique à l'origine : la piste retrouve le sien. Faux si le nom est déjà pris par une autre piste. */
export function nameTrail(s: GameState, id: string, raw: string): boolean {
  if (!ORIGINAL.has(id)) return false
  const name = cleanName(raw)
  const same = (a: string) => a.toLocaleLowerCase('fr') === name?.toLocaleLowerCase('fr')
  if (PISTES.some((p) => p.id !== id && (same(p.name) || same(originalName(p.id))))) return false
  if (!name || name === originalName(id)) delete s.content.pisteNames[id]
  else s.content.pisteNames[id] = name
  applyTrailNames(s)
  return true
}

const COMMON = [
  'La Mémé Pressée', 'Le Toboggan du Maire', 'Sans les Mains', 'La Descente aux Enfers', 'Le Facteur Volant', 'Adieu Genoux', 'La Tartine', 'Le Grand Huit', 'La Sieste', 'Le Raccourci Trop Long',
  'La Dégringolade', 'Le Petit Pont', 'Tout Schuss', 'La Belle-Mère', 'Freins en Option', 'Le Dernier Café', 'La Chaussette Perdue', 'Le Virage de Trop', 'Papi Roger',
]
const LOCAL: Record<WorldId, string[]> = {
  alpes: ['La Marmotte', 'La Fondue', 'Le Chamois Ivre', 'La Cloche', 'L’Edelweiss', 'Le Reblochon'],
  canyon: ['Le Serpent', 'Le Cactus Ému', 'La Ruée', 'Le Shérif', 'Terre Rouge', 'Le Coyote'],
  ile: ['La Lave', 'Le Perroquet', 'La Noix de Coco', 'Le Crabe', 'L’Alizé', 'Le Lagon'],
}
export const TRAIL_IDEAS = [...LOCAL[WORLD_ID], ...COMMON]
/** Une idée du peintre, jamais un nom déjà porté. */
export function trailIdea(rnd: () => number = Math.random): string {
  const free = TRAIL_IDEAS.filter((n) => !PISTES.some((p) => p.name === n))
  return free[Math.min(free.length - 1, Math.floor(rnd() * free.length))]
}
