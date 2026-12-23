// Saisons à thème : à partir de la deuxième, chaque saison a son caractère et ses petits effets.
import type { GameState } from '../state'
import { HEAD_START } from './returning'
import { addJournal } from './state'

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
/** Posé quand la première année à thème commence : la série part d'ailleurs sur chaque montagne, sans changer l'année d'une partie en cours. */
const OWN = 'theme:pays'
export const seasonTheme = (s: GameState): SeasonTheme | null => {
  const n = seasonIndex(s)
  return n < 1 ? null : SEASON_THEMES[(n - 1 + (s.content.counters[OWN] ? HEAD_START : 0)) % SEASON_THEMES.length]
}
/** L'année que l'on trouvera en lançant un nouveau parc : elle avance d'un cran, quelle que soit la saison en cours. */
export const nextParkTheme = (s: GameState): SeasonTheme => {
  const next = { ...s, year: 1, prestige: { ...s.prestige, count: s.prestige.count + 1 } }
  return seasonTheme(seasonIndex(next) === 1 ? { ...next, content: { ...s.content, counters: { ...s.content.counters, [OWN]: 1 } } } : next)!
}
/** Comment l'année se présente le premier jour d'un nouveau parc. Tout nouveau thème doit y être (testé). */
export const THEME_ARRIVAL: Record<string, string> = {
  familles: 'À peine le portail repeint, trois poussettes attendaient déjà devant. Le magazine avait donné l’adresse.',
  shapers: 'Douze stagiaires sont arrivés avec leur pelle. Ils demandent où est la montagne, et s’ils peuvent commencer.',
  dolce: 'Le premier visiteur a posé une chaise longue sur le parking vide. Il dit que tout est parfait comme cela.',
  jeux: 'Une équipe de télévision a filmé la pancarte. La pancarte passe ce soir, juste avant la météo.',
  retro: 'Un vélo violet et jaune fluo est garé à l’entrée. Personne n’ose avouer qu’il le trouve très beau.',
  brume: 'Le nouveau parc a ouvert ce matin. On le suppose : on ne voyait pas à dix mètres.',
  clubs: 'Quatre clubs se disputent déjà le titre de « club historique » de ton parc. Il a un jour.',
  etoiles: 'Un monsieur très discret a photographié la poignée du portail. Tout le monde lui a dit bonjour deux fois.',
  cinema: 'Le générique du film durait encore que la salle courait vers ton parking. Certains ont gardé leur pop-corn.',
  anciens: 'Ils ont retrouvé ta trace jusqu’ici, avec un gâteau et les photos de ton tout premier parc.',
}
/** Le premier jour d'une saison ou d'un nouveau parc (`arrival`) : ce que l'année change. */
export function announceTheme(s: GameState, arrival = false) {
  if (seasonIndex(s) === 1) s.content.counters[OWN] = 1
  const theme = seasonTheme(s)
  if (!theme) return
  const desc = arrival ? THEME_ARRIVAL[theme.id] : theme.desc
  s.news.push({ title: theme.name, text: `${desc} ${theme.effect} toute la saison.`, img: 'histoires/an-' + theme.id })
  addJournal(s, theme.name, desc, 'histoires/an-' + theme.id)
}
export const themeDemand = (s: GameState) => 1 + (seasonTheme(s)?.demand ?? 0) / 100
export const themeSat = (s: GameState) => seasonTheme(s)?.sat ?? 0
export const themeWear = (s: GameState) => seasonTheme(s)?.wear ?? 1
