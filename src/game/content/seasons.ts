// Saisons à thème : à partir de la deuxième, chaque saison a son caractère et ses petits effets.
import type { GameState } from '../state'

export interface SeasonTheme {
  id: string
  name: string
  desc: string
  effect: string // résumé affiché
  img: string
  demand?: number // % d'affluence
  sat?: number // points de satisfaction à l'arrivée
  wear?: number // multiplicateur d'usure
}
export const SEASON_THEMES: SeasonTheme[] = [
  { id: 'familles', name: 'L’année des familles', desc: 'Un magazine classe la région parmi les meilleures destinations avec enfants.', effect: '+6 % d’affluence', img: 'riders', demand: 6 },
  { id: 'shapers', name: 'L’année des shapers', desc: 'Une école de shape envoie ses élèves en stage. Tes pistes les remercient.', effect: 'Pistes usées 20 % moins vite', img: 'upgrade-outils', wear: 0.8 },
  { id: 'dolce', name: 'L’année tranquille', desc: 'Partout, on ralentit, on profite, on prend un dessert.', effect: '+3 points de satisfaction', img: 'sat-bon', sat: 3 },
  { id: 'jeux', name: 'L’année des grands championnats', desc: 'Le VTT passe à la télévision chaque week-end et tout le monde veut essayer.', effect: '+10 % d’affluence, pistes usées 10 % plus vite', img: 'competition', demand: 10, wear: 1.1 },
  { id: 'retro', name: 'L’année rétro', desc: 'Les vélos des années 90 ressortent des garages, avec leurs couleurs fluo.', effect: '+3 % d’affluence, +2 points de satisfaction', img: 'star', demand: 3, sat: 2 },
]
/** Un nouveau parc ne fait pas recommencer la série des thèmes au début. */
const seasonIndex = (s: GameState) => s.year - 1 + s.prestige.count
export const seasonTheme = (s: GameState): SeasonTheme | null => {
  const n = seasonIndex(s)
  return n < 1 ? null : SEASON_THEMES[(n - 1) % SEASON_THEMES.length]
}
export const themeDemand = (s: GameState) => 1 + (seasonTheme(s)?.demand ?? 0) / 100
export const themeSat = (s: GameState) => seasonTheme(s)?.sat ?? 0
export const themeWear = (s: GameState) => seasonTheme(s)?.wear ?? 1
