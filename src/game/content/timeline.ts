// « La frise » : une fois par jour au musée, trois vraies dates de l'histoire du vélo à ranger au bon endroit.
// Dates vérifiées le 22/12/2026 : Wikipédia (histoire du vélo, Repack, dérailleur, pédale, BMX, Rampage, Crankworx, tours du monde, courses, Campagnolo, casque), UCI, Bike Magazin, BikeRadar.
import { isBuilt } from '../sim'
import type { GameState } from '../state'
import { worth } from './crafts'
import { datesPlaced } from './datesPlaced'
import { keepNote } from './played'
import { count } from './state'
export { datesPlaced }

/** `year` sert à ranger ; `date` est ce qui s'affiche ; `note` : le commentaire de Théodule. */
export interface Fact { year: number; date?: string; what: string; note: string }
export const FACTS: Fact[] = [
  { year: 1817, what: 'La draisienne roule en Allemagne, sans pédales', note: 'On poussait avec les pieds. Les chaussures ont beaucoup souffert pour nous.' },
  { year: 1861, date: 'vers 1861', what: 'Des Français posent des pédales sur la roue avant', note: 'Les Anglais l’ont surnommé « le secoueur d’os ». Avec affection, je crois.' },
  { year: 1870, date: 'vers 1870', what: 'Le grand-bi agrandit sa roue avant', note: 'Plus la roue est haute, plus on va vite. Et plus la chute est instructive.' },
  { year: 1885, what: 'Deux roues égales et une chaîne : le vélo moderne', note: 'Le Rover de John Starley. Tout ce que tu vends à la boutique en descend.' },
  { year: 1886, what: 'Thomas Stevens boucle le tour du monde en grand-bi', note: 'Parti de San Francisco. Personne n’a osé lui demander s’il avait mal aux fesses.' },
  { year: 1888, what: 'John Boyd Dunlop met de l’air dans les pneus', note: 'Les fesses du monde entier lui doivent une statue.' },
  { year: 1895, what: 'Annie Londonderry, première femme autour du monde à vélo', note: 'Partie avec presque rien, revenue avec mille histoires. Certaines étaient vraies.' },
  { year: 1896, what: 'Premier Paris-Roubaix', note: 'Les pavés étaient déjà là. Ils n’ont fait aucun effort depuis.' },
  { year: 1903, what: 'Le premier Tour de France prend le départ', note: 'Il a été créé pour vendre un journal. Le journal a disparu, pas le vélo.' },
  { year: 1905, what: 'Paul de Vivie roule avec un dérailleur à deux vitesses', note: 'Il signait « Vélocio » et montait des cols pour prouver qu’il avait raison.' },
  { year: 1909, what: 'Le premier Tour d’Italie s’élance', note: 'Encore un journal derrière tout ça. La presse a beaucoup pédalé.' },
  { year: 1919, what: 'Le premier maillot jaune du Tour de France', note: 'Eugène Christophe le portait. On dit que le public le traitait de canari.' },
  { year: 1930, what: 'Un coureur italien brevette le serrage rapide des roues', note: 'Tullio Campagnolo. Ton atelier lui dit merci à chaque crevaison.' },
  { year: 1937, what: 'Le dérailleur est enfin permis sur le Tour de France', note: 'Avant, on démontait la roue pour changer de vitesse. Au pied du col, dans le vent.' },
  { year: 1955, what: 'Un premier Tour de France féminin, sans lendemain', note: 'Une seule édition. Il a fallu patienter longtemps pour la suite.' },
  { year: 1971, date: 'vers 1971', what: 'Des enfants de Californie inventent le BMX', note: 'Ils voulaient faire comme les motos. Il leur manquait seulement les motos.' },
  { year: 1975, what: 'Le premier casque de vélo en polystyrène à se vendre bien', note: 'Un fabricant de casques de course auto l’a lancé. On aurait dit un champignon.' },
  { year: 1976, what: 'La Repack, première grande course de descente, en Californie', note: 'Le frein chauffait tant qu’il fallait le regraisser à chaque descente : « repack ».' },
  { year: 1981, what: 'Le premier VTT fabriqué en grande série', note: 'Avant lui, il fallait connaître quelqu’un qui savait souder.' },
  { year: 1984, what: 'Les pédales automatiques arrivent, copiées sur le ski', note: 'Une marque de fixations de ski s’est dit : « Et si on attachait aussi les cyclistes ? »' },
  { year: 1989, what: 'La première Coupe du monde de cross-country', note: 'Des bosses, de la boue et un classement. Je n’ai jamais retrouvé mes chaussettes.' },
  { year: 1990, what: 'Premiers championnats du monde de VTT, à Durango', note: 'C’est au Colorado. L’air y est rare, les excuses aussi.' },
  { year: 1996, what: 'Le VTT entre aux Jeux olympiques, à Atlanta', note: 'Vingt ans plus tôt, c’étaient des copains dans un camion. J’ai la larme facile.' },
  { year: 2001, what: 'Premier Rampage, dans les falaises de l’Utah', note: 'J’ai regardé la vidéo entre mes doigts. Deux fois.' },
  { year: 2004, what: 'Premier Crankworx, le grand festival de Whistler', note: 'Une montagne entière pour des vélos. Cela ne te rappelle rien ?' },
  { year: 2008, what: 'Le BMX entre aux Jeux olympiques, à Pékin', note: 'La première championne olympique est française : Anne-Caroline Chausson.' },
  { year: 2019, what: 'Premier titre mondial de VTT électrique', note: 'C’était au Canada. La batterie, elle, n’a pas eu de médaille.' },
  { year: 2021, what: 'Le BMX freestyle entre aux Jeux olympiques, à Tokyo', note: 'Des saltos arrière pour une médaille. Mon dos a regardé ailleurs.' },
  { year: 2022, what: 'Le premier Tour de France Femmes', note: 'Il est parti de la tour Eiffel. Cette fois, il y a eu une suite.' },
]
// Le tirage avance de 5 et de 7 : la longueur de la liste ne doit être un multiple ni de l'un ni de l'autre (testé).
export const dateOf = (f: Fact) => f.date ?? String(f.year)
export const CARDS_A_DAY = 3
export const DATE_GEMS = [0, 0, 1, 3]
/** Écart minimal entre deux dates d'une même frise : on demande de comprendre l'ordre, pas de réciter. */
export const APART = 4
const DAY = 'frise-jour'
const today = (s: GameState) => Math.abs(Math.floor(s.totalDays))
export const timelineOpen = (s: GameState) => isBuilt(s, 'musee')
export const timelineDone = (s: GameState) => s.content.counters[DAY] === s.totalDays
const CLOSE = [[2, 0, 4, 1], [3, 5, 1, 2], [1, 3, 0, 5], [4, 2, 3, 0], [0, 4, 5, 3]]
/** La carte déjà posée, puis les trois à ranger. */
export function facts(s: GameState, hard = false): Fact[] {
  if (hard) { // six dates qui se suivent, dont quatre tirées dans le désordre
    const from = (today(s) * 5) % (FACTS.length - 5)
    return CLOSE[today(s) % CLOSE.length].map((k) => FACTS[from + k])
  }
  const out: Fact[] = []
  for (let k = 0; out.length < CARDS_A_DAY + 1; k++) {
    const f = FACTS[(today(s) * 5 + k * 7) % FACTS.length]
    if (out.every((x) => Math.abs(x.year - f.year) >= APART)) out.push(f)
  }
  return out
}
/** La frise telle qu'elle est quand on range la carte `n` (1 à 3) : les précédentes, toujours remises à leur vraie place. */
export const laid = (run: Fact[], n: number) => run.slice(0, n).sort((a, b) => a.year - b.year)
export const rightGap = (run: Fact[], n: number) => laid(run, n).filter((f) => f.year < run[n].year).length
export const LABELS: string[][] = [
  ['Tout est à l’envers. J’ai connu un conservateur comme toi, il a fait carrière.', 'Zéro. L’histoire te pardonne, elle a tout son temps.'],
  ['Une bonne date sur trois. Les deux autres ont voyagé, cela arrive.', 'Une sur trois. Reviens demain, le passé ne bouge pas.'],
  ['Deux sur trois. J’ai sorti le bon chiffon pour ta vitrine.', 'Deux sur trois. Le grand-bi s’est redressé à ton passage.'],
  ['Trois sur trois. Je te confie les clés de la salle. Pas celles de la vitrine.', 'Aucune erreur. On dirait que tu y étais. Tu y étais ?', 'Parfait. Je vais écrire une étiquette à ton nom, avec une date.'],
]
export function finishTimeline(s: GameState, run: Fact[], picks: number[], hard = false): { good: number; gems: number; text: string } | null {
  if (!timelineOpen(s) || timelineDone(s) || run.length !== CARDS_A_DAY + 1 || picks.length !== CARDS_A_DAY) return null
  const good = picks.filter((p, i) => p === rightGap(run, i + 1)).length, gems = DATE_GEMS[good]
  s.content.counters[DAY] = s.totalDays
  s.content.counters['dates-justes'] = datesPlaced(s) + worth(good, hard)
  keepNote(s, 'musee', good)
  if (good === CARDS_A_DAY) count(s, 'frise-parfaite')
  s.gems += gems
  return { good, gems, text: LABELS[good][today(s) % LABELS[good].length] }
}
