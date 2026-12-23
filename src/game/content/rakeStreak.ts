// La série du râteau : autant de jours de suite avec toutes les pistes soignées. Un jour oublié ramène au dernier palier, jamais à zéro une fois le premier passé.
import { PISTES, WORLD_ID, type WorldId } from '../data'
import type { GameState } from '../state'
import { tended } from './care'
import { inTurn } from './returning'
import { count } from './state'

export const RAKE_MIN = 70
export const RAKE_STEPS = [3, 7, 14, 28] as const
const RAKE_GEMS = [3, 6, 10, 15]
const AGAIN_GEMS = 5 // tous les 28 jours, une fois la série complète
const DAYS = 'rateau:serie', BEST = 'rateau:palier', DONE = 'rateau:fetes'
const IMGS = ['histoires/voeu-rateau', 'histoires/benevoles', 'histoires/carnet', 'histoires/plaque-confettis']

/** Par montagne : une scène par palier, puis trois scènes pour chaque série de 28 jours qui suit. */
export const RAKE_TALES: Record<WorldId, { steps: [string, string, string, string]; again: [string, string, string] }> = {
  alpes: {
    steps: [
      'Trois jours que les pistes sont peignées. Une vache est passée exprès à côté, pour ne pas gâcher.',
      'Une semaine sans un trou. Papi Roger a descendu la verte les yeux fermés. Il dit qu’il a triché, mais de peu.',
      'Quatorze jours. Les taupes ont tenu réunion et choisi le pré d’en face. Elles ont laissé un mot, sous forme de tas.',
      'Un mois de pistes parfaites. On a remis au râteau une médaille en fer-blanc. Il l’a portée jusqu’au premier virage.',
    ],
    again: [
      'Encore un mois. Un moniteur demande où sont passés les cailloux. Il les utilisait pour ses explications.',
      'Encore un mois. Le râteau a perdu une dent, elle est sous verre à l’accueil. On lui en a taillé une en mélèze.',
      'Encore un mois. Une équipe d’un autre parc est venue prendre des mesures. Elle est repartie avec un petit complexe.',
    ],
  },
  canyon: {
    steps: [
      'Trois jours de pistes bien peignées. Le vent est passé, il a cherché quoi défaire, puis il a continué sa route.',
      'Une semaine. Un serpent a glissé tout le long de la verte sans un seul détour. Il avait l’air très satisfait.',
      'Quatorze jours. Les virevoltants prennent maintenant la piste pour descendre. Ils gardent leurs distances.',
      'Un mois de pistes parfaites. On a accroché une étoile de shérif au râteau. Il fait régner l’ordre, une dent après l’autre.',
    ],
    again: [
      'Encore un mois. Le sable est si lisse qu’un visiteur y a écrit une lettre. Il a demandé qu’on la ratisse après lecture.',
      'Encore un mois. Le manche du râteau a pris la forme des mains. Plus personne ne veut du neuf.',
      'Encore un mois. Un géologue a cherché les ornières pendant une heure. Il a conclu qu’elles étaient d’une autre époque.',
    ],
  },
  ile: {
    steps: [
      'Trois jours de pistes bien peignées. Un crabe a traversé, puis il est revenu effacer ses traces. Presque toutes.',
      'Une semaine. Les fougères ont compris où s’arrête leur côté. Elles se penchent, mais elles ne posent plus les pieds.',
      'Quatorze jours. La doyenne a descendu la verte en sandales. Elle n’a rien dit. Elle a hoché la tête, deux fois.',
      'Un mois de pistes parfaites. On a passé un collier de fleurs au râteau. Il a travaillé avec, toute la journée.',
    ],
    again: [
      'Encore un mois. Les pêcheurs viennent voir comment on démêle. Ils ont échangé un secret contre trois poissons.',
      'Encore un mois. La pluie dessine toujours le même chemin, à côté. On lui avait expliqué, elle a fini par écouter.',
      'Encore un mois. Le râteau a son clou à lui, face à la mer. Le soir, on l’y accroche pour qu’il voie le coucher du soleil.',
    ],
  },
}

const num = (n: unknown) => (typeof n === 'number' && Number.isFinite(n) && n > 0 ? Math.floor(n) : 0)
export const rakeDays = (s: GameState) => num(s.content.counters[DAYS])
const next = (n: number) => RAKE_STEPS.find((d) => d > n) ?? (Math.floor(n / 28) + 1) * 28
/** La série en cours, le prochain palier et les pistes qui manquent encore aujourd'hui. */
export function rakeView(s: GameState) {
  const days = rakeDays(s), goal = next(days), at = RAKE_STEPS.findIndex((d) => d === goal)
  const left = PISTES.filter((p) => s.pistes[p.id].open && !tended(s, p.id, RAKE_MIN)).map((p) => p.name)
  return { days, goal, left, gems: at < 0 ? AGAIN_GEMS : num(s.content.counters[BEST]) > at ? 0 : RAKE_GEMS[at] }
}
/** À la fermeture : la journée compte si chaque piste ouverte est en bon état, ou a été réparée. */
export function countRake(s: GameState) {
  const c = s.content.counters, { days, goal, left, gems } = rakeView(s)
  if (!s.today.riders) return
  if (left.length) {
    c[DAYS] = days >= 28 ? days - (days % 28) : ([...RAKE_STEPS].reverse().find((d) => d <= days) ?? 0)
    return
  }
  c[DAYS] = days + 1
  if (days + 1 < goal) return
  const at = RAKE_STEPS.findIndex((d) => d === goal), tales = RAKE_TALES[WORLD_ID]
  if (!gems) return // un palier déjà fêté
  if (at >= 0) c[BEST] = at + 1
  s.gems += gems
  s.news.push({ title: `${goal} jours de pistes soignées`, text: `${at >= 0 ? tales.steps[at] : inTurn(tales.again, num(c[DONE]))} +${gems} gemmes.`, img: IMGS[Math.max(0, at)] })
  if (at < 0) count(s, DONE)
}
