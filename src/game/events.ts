// Compétitions et riders stars.
import art from './art.json'
import { PISTES, type Level } from './data'
import type { GameState } from './state'

// ---------- Compétitions ----------
export const COMPET_LEVEL = 4
export const COMPET_COOLDOWN = 5 // jours entre deux courses
export const COMPET_TIERS = [
  { name: 'Course régionale', cost: 3000, level: 4, prize: 1, pros: 6 },
  { name: 'Coupe nationale', cost: 12000, level: 7, prize: 2.5, pros: 9 },
  { name: 'Coupe du monde', cost: 40000, level: 11, prize: 6, pros: 12 },
]
export const COMPET_PISTE_OK: Level[] = ['bleue', 'rouge', 'noire']
const PRO_NAMES = ['Noa Lambert', 'Jules Ferrand', 'Inès Caron', 'Sam Okafor', 'Lou Garnier', 'Matteo Bruni', 'Ava Lindqvist', 'Kenji Mori', 'Rafa Ortiz', 'Elsa Brun', 'Tom Ricard', 'Maya Petit']
export const pickPodium = () => [...PRO_NAMES].sort(() => Math.random() - 0.5).slice(0, 3)

// ---------- Riders stars ----------
type Portrait = { file: string; name: string; bio: string; sprite: string | null }
export const STARS = Object.entries((art as unknown as { portraits: Record<string, Portrait> }).portraits).map(([id, p]) => ({ id, ...p }))
export const STAR_LEVEL = 3
/** Effet de chaque star sur le parc. */
export const STAR_PERK: Record<string, { text: string; rep: number; boost?: number; gems?: number }> = {
  star1: { text: 'chronos et bouche-à-oreille', rep: 4 },
  star2: { text: 'attire les anciens', rep: 6, gems: 5 },
  star3: { text: 'tricks partagés sur les réseaux', rep: 3, boost: 1 },
  star4: { text: 'conseils à tes riders', rep: 5 },
  star5: { text: 'vidéo de tes pistes au drone', rep: 4, boost: 2 },
  star6: { text: 'sorties de club', rep: 3, gems: 3 },
}
export const starDef = (id: string) => STARS.find((x) => x.id === id)!

/** Avis laissé par une star, selon la meilleure piste et ses combos. */
export function starReview(s: GameState, fun: (id: string) => number): { text: string; good: boolean } {
  const open = PISTES.filter((p) => s.pistes[p.id].open)
  const best = open.reduce((a, p) => (fun(p.id) > fun(a.id) ? p : a), open[0])
  const f = fun(best.id)
  const worn = open.some((p) => s.pistes[p.id].cond < 50)
  if (worn) return { text: `Les pistes sont abîmées, il faut les entretenir. ${best.name} reste sympa.`, good: false }
  if (f >= 60) return { text: `${best.name}, c’est une ligne de rêve ! Je reviens la semaine prochaine.`, good: true }
  if (f >= 30) return { text: `Super flow sur ${best.name}. Encore un ou deux combos et c’est parfait.`, good: true }
  return { text: `Le parc est sympa, mais ${best.name} manque d’enchaînements.`, good: false }
}
