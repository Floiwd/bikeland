// « Le film de l'année » : du 27 décembre au 10 janvier (dates réelles), l'équipe projette l'année du parc en sept images.
// Les comptes partent du film précédent ; ils sont figés à la première projection, pour qu'on puisse le revoir.
import { PISTES } from '../data'
import { STARS } from '../events'
import type { GameState } from '../state'
import { ANIMALS, species } from './animals'
import { descents } from './descent'
import { dogBond, hasDog } from './dog'
import { EXCUSES, excusesHeard } from './excuses'
import { wheelRuns } from './freewheelRun'
import { CASES, casesSolved } from './mystery'
import { runsOn } from './plaques'
import { REGULARS, chaptersOf } from './regulars'
import { decisionTold } from './recall'
import { addJournal, type JournalEntry } from './state'

export const RETRO_FROM_DAY = 8 // jours de jeu : avant, il n'y a rien à projeter
export const RETRO_GEMS = 6
const STORY_MAX = 320 // la question et sa réponse, sur une image du film
export interface Slide { kicker: string; big: string; text: string; img: string }

const K = 'film:'
const num = (s: GameState, k: string) => { const v = s.content.counters[k]; return Number.isFinite(v) && v > 0 ? Math.floor(v) : 0 }
/** L'année projetée, ou 0 hors des dates. */
export const retroYear = (now: Date) => (now.getMonth() === 11 && now.getDate() >= 27 ? now.getFullYear() : now.getMonth() === 0 && now.getDate() <= 10 ? now.getFullYear() - 1 : 0)
export const retroOpen = (s: GameState, now: Date) => retroYear(now) > 0 && s.totalDays >= RETRO_FROM_DAY
export const retroSeen = (s: GameState, now: Date) => num(s, K + 'annee') === retroYear(now)

const totals = (s: GameState): Record<string, number> => ({
  jours: s.totalDays - 1, riders: s.stats.riders, decisions: num(s, 'decisions'),
  ...Object.fromEntries(PISTES.map((p) => ['piste-' + p.id, runsOn(s, p.id)])),
  ...Object.fromEntries(STARS.map((x) => [x.id, Math.max(0, Math.floor(s.stars[x.id]?.visits ?? 0) || 0)])),
})
/** Ce qui s'est passé pendant l'année du film. */
function year(s: GameState, now: Date) {
  const c = s.content.counters, seen = retroSeen(s, now)
  return Object.fromEntries(Object.entries(totals(s)).map(([k, v]) => {
    const end = seen ? c[K + 'fin:' + k] ?? v : v, start = seen ? c[K + 'debut:' + k] ?? 0 : c[K + 'fin:' + k] ?? 0
    return [k, Math.max(0, end - start) || 0]
  }))
}

/** Le portrait de la direction : ce qui a pris le plus de place dans ses journées. Le premier sert quand rien ne se détache. */
export const PORTRAITS: { id: string; big: string; text: string; img: string; share: (s: GameState) => number }[] = [
  { id: 'tete', big: 'La main sur le carnet', img: 'histoires/film-tete', share: (s) => num(s, 'decisions') / 90,
    text: 'On t’a demandé ton avis sur tout : une cloche, un troll, une moustache. Tu as répondu, à chaque fois. Le parc te ressemble un peu plus que prévu.' },
  { id: 'betes', big: 'L’œil dans les buissons', img: 'histoires/film-betes', share: (s) => species(s).length / ANIMALS.length,
    text: 'Tu as photographié tout ce qui a des poils, des plumes ou des doutes. Au printemps, on t’a vu saluer un caillou. Il ressemblait beaucoup à quelqu’un.' },
  { id: 'chien', big: 'La personne préférée du chien', img: 'histoires/film-chien', share: (s) => (hasDog(s) ? dogBond(s) / 90 : 0),
    text: 'Il aime tout le monde. Mais quand il entend tes pas, il se lève avant de savoir pourquoi. On n’a pas trouvé de plus beau diplôme.' },
  { id: 'enquete', big: 'Un coup d’avance sur la moustache', img: 'histoires/film-enquete', share: (s) => casesSolved(s) / CASES.length,
    text: 'Hippolyte prend des notes quand tu parles. Il appelle cela « comparer les méthodes ». Il souligne beaucoup.' },
  { id: 'oreille', big: 'L’oreille du parc', img: 'histoires/film-oreille', share: (s) => REGULARS.reduce((n, r) => n + chaptersOf(s, r.id), 0) / (REGULARS.length * 5),
    text: 'Les gens s’arrêtent pour te raconter la suite. Tu te souviens des prénoms, des gâteaux et des genoux qui craquent.' },
  { id: 'roue', big: 'La direction qui sent la terre', img: 'histoires/film-roue', share: (s) => (wheelRuns(s) + descents(s)) / 60,
    text: 'Le bureau te cherche, la piste t’a trouvé une place. Tu connais chaque virage par son bruit. Les dossiers ont un peu de boue, eux aussi.' },
  { id: 'excuses', big: 'Le meilleur public de la montagne', img: 'histoires/film-excuses', share: (s) => excusesHeard(s) / EXCUSES.length,
    text: 'On vient tomber près de toi exprès, pour te raconter pourquoi. Tu hoches la tête au bon moment. C’est tout un métier.' },
]
export const portrait = (s: GameState) => PORTRAITS.reduce((a, p) => (p.share(s) > a.share(s) ? p : a))

const n = (v: number, one: string, many: string) => `${v.toLocaleString('fr-FR')} ${v > 1 ? many : one}`
export function retro(s: GameState, now: Date): Slide[] {
  if (!retroOpen(s, now)) return []
  const y = retroYear(now), d = year(s, now), out: Slide[] = []
  out.push({ kicker: 'L’équipe a tendu un drap entre deux râteaux', big: `${s.content.parkName ?? 'Ton parc'}, ${y}`, img: 'histoires/film-ecran',
    text: `${n(d.jours, 'journée', 'journées')} d’ouverture, une seule bobine. Maurice tient le projecteur. ${hasDog(s) ? 'Le chien a la meilleure place' : 'La meilleure place est pour toi'}.` })
  out.push({ kicker: 'Ils sont venus', big: n(d.riders, 'visiteur', 'visiteurs'), img: 'histoires/film-foule',
    text: d.riders >= 100_000 ? 'On a voulu les faire tenir sur une seule photo. Le photographe recule toujours. On ne le voit plus.'
      : d.riders >= 10_000 ? 'Mis à la queue leu leu, ils iraient jusqu’à la mer. Certains demanderaient encore où sont les toilettes.'
        : 'Maurice les a tous salués. Il prétend qu’il en reconnaîtrait la moitié, au casque.' })
  const top = PISTES.filter((p) => s.pistes[p.id].open).reduce<{ name: string; runs: number } | null>((a, p) => (d['piste-' + p.id] > (a?.runs ?? 0) ? { name: p.name, runs: d['piste-' + p.id] } : a), null)
  if (top) out.push({ kicker: 'Ils y sont tous retournés', big: `« ${top.name} »`, img: 'histoires/film-piste',
    text: `${n(top.runs, 'descente', 'descentes')}, et toujours la même question en bas : « On la refait ? » La réponse est dans le chiffre.` })
  const star = STARS.reduce<(typeof STARS)[number] | null>((a, x) => (d[x.id] > (a ? d[a.id] : 0) ? x : a), null)
  if (star) {
    const said = s.stars[star.id]?.review
    out.push({ kicker: 'La star de l’année', big: star.name, img: 'portraits/' + star.id,
      text: `${d[star.id] > 1 ? `${d[star.id]} visites` : 'Une visite'}, et autant de cafés.${said ? ` La dernière fois : « ${said} »` : ''}` })
  }
  // la question avant la fin : un an après, personne ne sait plus de quoi il s'agissait
  const story = (j: JournalEntry) => { const told = decisionTold(j); return told ? `${told.asked} ${j.text}` : j.text }
  const moment = s.content.journal.find((j) => j.img?.startsWith('histoires/') && typeof j.text === 'string' && story(j).length <= STORY_MAX)
  if (moment) out.push({ kicker: d.decisions > 1 ? `${n(d.decisions, 'décision', 'décisions')}, et ce souvenir-là` : 'Un souvenir parmi d’autres', big: moment.title, img: moment.img!, text: story(moment) })
  const who = portrait(s)
  out.push({ kicker: 'Et la direction, dans tout ça ?', big: who.big, img: who.img, text: who.text })
  out.push({ kicker: 'Fin de la bobine', big: `Bonne année ${y + 1} !`, img: 'noel/bonhomme',
    text: 'Le drap est retombé sur Maurice. Tout le monde a applaudi, lui aussi, dessous. On a rallumé, et quelqu’un a dit : « Demain, neuf heures ? »' })
  return out
}
/** Première projection de l'année : les comptes sont figés, l'équipe offre le pop-corn. Rend les gemmes gagnées, 0 si on le revoit. */
export function closeRetro(s: GameState, now: Date): number {
  if (!retroOpen(s, now) || retroSeen(s, now)) return 0
  const c = s.content.counters
  for (const [k, v] of Object.entries(totals(s))) {
    c[K + 'debut:' + k] = c[K + 'fin:' + k] ?? 0
    c[K + 'fin:' + k] = v
  }
  c[K + 'annee'] = retroYear(now)
  s.gems += RETRO_GEMS
  const who = portrait(s)
  addJournal(s, `Le film de ${retroYear(now)}`, `L’équipe a projeté l’année sur un drap. Au générique, à côté de ton nom : « ${who.big} ».`, 'histoires/film-ecran')
  return RETRO_GEMS
}
/** Une fois par film. */
export function inviteRetro(s: GameState, now: Date) {
  const y = retroYear(now)
  if (s.dayOver > 0 || !retroOpen(s, now) || retroSeen(s, now) || num(s, K + 'annonce') === y) return
  s.content.counters[K + 'annonce'] = y
  s.news.push({ title: `Le film de ${y}`, text: 'L’équipe a monté toute l’année du parc sur une seule bobine. La séance commence quand tu veux : Gestion, onglet Vie.', img: 'histoires/film-ecran', hint: true })
}
