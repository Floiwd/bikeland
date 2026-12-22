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
  { id: 'brume', name: 'L’année des brumes', desc: 'Des matins de coton et des pistes toujours fraîches. Les photographes sont ravis, les lunettes moins.', effect: 'Pistes usées 25 % moins vite, 2 % d’affluence en moins', img: 'nuage', demand: -2, wear: 0.75 },
  { id: 'clubs', name: 'L’année des clubs', desc: 'Chaque village monte son club de VTT, avec un maillot et un débat sur la couleur du maillot.', effect: '+8 % d’affluence', img: 'riders', demand: 8 },
  { id: 'etoiles', name: 'L’année des étoiles', desc: 'Des critiques anonymes visitent les parcs de la région. Tout le monde sourit à tout le monde, au cas où.', effect: '+4 points de satisfaction', img: 'reputation', sat: 4 },
  { id: 'cinema', name: 'L’année du grand écran', desc: 'Un film de vélo remplit les salles. Les spectateurs sortent avec des fourmis dans les mollets.', effect: '+12 % d’affluence, pistes usées 15 % plus vite', img: 'star', demand: 12, wear: 1.15 },
  { id: 'anciens', name: 'L’année des retrouvailles', desc: 'Les riders de tes débuts reviennent, un peu plus lents et beaucoup plus bavards.', effect: '+5 % d’affluence, +2 points de satisfaction', img: 'sat-bon', demand: 5, sat: 2 },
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
