// « Pourquoi ce monde aujourd'hui ? » : ce qui remplit ou vide le parc, avec les chiffres exacts de la simulation.
import { MONTHS, MONTH_DEMAND, WEATHER } from '../data'
import { competToday, eventDef, monthIndex, priceFactor } from '../sim'
import type { GameState } from '../state'
import { seasonTheme, themeDemand } from './seasons'
import { contentDemand } from './state'

export interface Reason { id: string; img: string; label: string; pct: number; line: string }
/** Une phrase quand cela attire du monde, une quand cela en retient. */
const LINES: Record<string, [up: string, down: string]> = {
  ciel: ['Le ciel fait la publicité tout seul.', 'Beaucoup regardent par la fenêtre, et y restent.'],
  mois: ['C’est la pleine saison. Même les voisins ont des voisins.', 'Hors saison, on se connaît par son prénom.'],
  avis: ['On parle de toi au café, et en bien.', 'On parle de toi au café. Il vaut mieux ne pas écouter.'],
  prix: ['À ce tarif, certains viennent deux fois.', 'Devant le tarif, quelques-uns font demi-tour, très dignement.'],
  jour: ['L’événement du jour remplit la navette.', 'L’événement du jour occupe les gens ailleurs.'],
  course: ['Un jour de course, on vient même sans vélo.', ''],
  pub: ['Les affiches sont partout. Même sur la mairie.', ''],
  histoire: ['Tes souvenirs, tes chroniques et tes décisions font voyager le nom du parc.', 'Tes dernières décisions en font hésiter quelques-uns.'],
  theme: ['L’année te porte.', 'L’année n’aide pas beaucoup.'],
}
export function crowdReasons(s: GameState): Reason[] {
  const out: Reason[] = [], ev = eventDef(s), theme = seasonTheme(s)
  const add = (id: string, img: string, label: string, factor: number) => {
    const pct = Math.round((factor - 1) * 100)
    if (pct) out.push({ id, img, label, pct, line: LINES[id][pct > 0 ? 0 : 1] })
  }
  add('ciel', 'ico-' + (s.weather === 'nuageux' ? 'nuage' : s.weather), WEATHER[s.weather].name, WEATHER[s.weather].demand)
  add('mois', 'ico-calendrier', `Le mois : ${MONTHS[monthIndex(s)].toLowerCase()}`, MONTH_DEMAND[monthIndex(s)])
  add('avis', 'ico-reputation', `La satisfaction, ${Math.round(s.reputation)} %`, 0.4 + s.reputation / 100)
  add('prix', 'ico-forfait', 'Le prix du forfait', priceFactor(s))
  if (ev) add('jour', 'ico-objectifs-liste', ev.name, ev.demand)
  if (competToday(s)) add('course', 'ico-competition', 'Jour de course', 1.4 + 0.5 * s.competition!.tier)
  if (s.boost > 0) add('pub', 'ico-marketing', 'La campagne pub', 1.5)
  add('histoire', 'ico-star', 'La vie du parc', contentDemand(s))
  if (theme) add('theme', 'ico-objectifs', theme.name, themeDemand(s))
  return out.sort((a, b) => Math.abs(b.pct) - Math.abs(a.pct))
}
