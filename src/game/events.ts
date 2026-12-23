// Compétitions et riders stars.
import art from './art.json'
import { PISTES } from './data'
import type { GameState } from './state'

// ---------- Compétitions ----------
export const COMPET_LEVEL = 4
export const COMPET_COOLDOWN = 5 // jours entre deux courses
export const COMPET_TIERS = [
  { name: 'Course régionale', cost: 3000, level: 4, prize: 1, pros: 6 },
  { name: 'Coupe nationale', cost: 12000, level: 7, prize: 2.5, pros: 9 },
  { name: 'Coupe du monde', cost: 40000, level: 11, prize: 6, pros: 12 },
]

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
  star7: { text: 'donne envie à tout le monde', rep: 6 },
  star8: { text: 'amène toute son école', rep: 3, boost: 1 },
  star9: { text: 'conseils d’accessibilité', rep: 6 },
  star10: { text: 'carnet de voyage très lu', rep: 4, gems: 4 },
  star11: { text: 'démonstrations d’équilibre', rep: 4, gems: 3 },
  star12: { text: 'fait découvrir le parc les yeux fermés', rep: 6 },
  star13: { text: 'parle du parc à toute la ville', rep: 4, gems: 3 },
  star14: { text: 'apprend à tomber, donc à oser', rep: 5, boost: 1 },
}
export const starDef = (id: string) => STARS.find((x) => x.id === id)!
