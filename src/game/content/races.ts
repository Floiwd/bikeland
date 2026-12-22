// Compétitions : formats, coureurs, résultats et championnat de la saison.
import { PISTES, STYLE, WORLD_ID, type Level, type Style, type WorldId } from '../data'
import type { GameState } from '../state'
import { pisteFun } from '../sim'
import { addJournal, count } from './state'
import { resetCoach } from './coach'
import { TEAM, teamRider } from './team'

export type FormatId = 'descente' | 'slopestyle' | 'enduro' | 'xc' | 'nocturne' | 'fourcross' | 'relais' | 'classique'
export interface RaceFormat {
  id: FormatId
  name: string
  desc: string
  tip: string // ce qui rend le tracé adapté
  levels: Level[]
  weights: Record<Style, number> // qualités récompensées chez les coureurs
  lit?: boolean
  crowd: number // multiplicateur du billet spectateur
}
/** La course mythique de chaque montagne. */
const CLASSICS: Record<WorldId, Pick<RaceFormat, 'name' | 'desc' | 'weights'>> = {
  alpes: { name: 'La Grande Dégringolade', desc: 'Du sommet au clocher, comme en 1974. Le vainqueur sonne la cloche.', weights: { flow: 0.35, saut: 0.25, technique: 0.4 } },
  canyon: { name: 'La Chevauchée du coyote', desc: 'Départ au lever du soleil, poussière garantie. Le vainqueur gagne un chapeau.', weights: { flow: 0.3, saut: 0.45, technique: 0.25 } },
  ile: { name: 'La Descente du volcan', desc: 'De la lave jusqu’à la mer. Le vainqueur plonge avec son vélo.', weights: { flow: 0.5, saut: 0.2, technique: 0.3 } },
}
export const FORMATS: RaceFormat[] = [
  { id: 'descente', name: 'Descente', desc: 'Le plus vite en bas, tout simplement.', tip: 'une piste au fun élevé', levels: ['bleue', 'rouge', 'noire'], weights: { flow: 0.4, saut: 0.3, technique: 0.3 }, crowd: 1 },
  { id: 'slopestyle', name: 'Slopestyle', desc: 'Des figures, des juges, un public debout.', tip: 'beaucoup de sauts', levels: ['bleue', 'rouge', 'noire'], weights: { flow: 0.2, saut: 0.7, technique: 0.1 }, crowd: 1.3 },
  { id: 'enduro', name: 'Enduro', desc: 'Long, cassant, sans pitié pour le matériel.', tip: 'beaucoup d’éléments techniques', levels: ['bleue', 'rouge', 'noire'], weights: { flow: 0.2, saut: 0.1, technique: 0.7 }, crowd: 0.9 },
  { id: 'xc', name: 'Cross-country', desc: 'Du souffle, du rythme, et toute la famille au bord de la piste.', tip: 'beaucoup d’éléments de flow', levels: ['verte', 'bleue'], weights: { flow: 0.7, saut: 0, technique: 0.3 }, crowd: 1.1 },
  { id: 'nocturne', name: 'Sprint nocturne', desc: 'Départ groupé sous les projecteurs.', tip: 'une piste éclairée au fun élevé', levels: ['bleue', 'rouge', 'noire'], weights: { flow: 0.5, saut: 0.3, technique: 0.2 }, lit: true, crowd: 1.4 },
  { id: 'fourcross', name: 'Quatre de front', desc: 'Quatre coureurs, une seule trajectoire. Les coudes parlent.', tip: 'autant de sauts que d’éléments de flow', levels: ['bleue', 'rouge'], weights: { flow: 0.45, saut: 0.45, technique: 0.1 }, crowd: 1.2 },
  { id: 'relais', name: 'Relais des clubs', desc: 'Un tour chacun, un bidon en guise de témoin, et beaucoup de cris.', tip: 'des éléments tous différents', levels: ['verte', 'bleue'], weights: { flow: 0.4, saut: 0.2, technique: 0.4 }, crowd: 1.15 },
  { ...CLASSICS[WORLD_ID], id: 'classique', tip: 'une piste en parfait état', levels: ['rouge', 'noire'], crowd: 1.3 },
]
export const formatOf = (id?: string) => FORMATS.find((f) => f.id === id) ?? FORMATS[0]

export interface Pro { name: string; from: string; note: string; skill: Record<Style, number> }
const pro = (name: string, from: string, note: string, flow: number, saut: number, technique: number): Pro => ({ name, from, note, skill: { flow, saut, technique } })
export const PROS: Pro[] = [
  pro('Noa Lambert', 'Annecy', 'régulier comme une horloge', 80, 74, 78),
  pro('Jules Ferrand', 'Grenoble', 'tout ou rien', 74, 90, 66),
  pro('Inès Caron', 'Gap', 'reine des rochers', 72, 66, 93),
  pro('Sam Okafor', 'Bristol', 'puissance pure', 86, 78, 70),
  pro('Lou Garnier', 'Chambéry', 'sourit même en tombant', 78, 80, 74),
  pro('Matteo Bruni', 'Aoste', 'freine rarement', 82, 72, 82),
  pro('Ava Lindqvist', 'Åre', 'précise au centimètre', 76, 70, 88),
  pro('Kenji Mori', 'Nagano', 'des figures jamais vues', 70, 94, 68),
  pro('Rafa Ortiz', 'Madrid', 'ne lâche rien', 88, 68, 76),
  pro('Elsa Brun', 'Briançon', 'connaît chaque virage', 90, 70, 74),
  pro('Tom Ricard', 'Nice', 'le roi du départ', 84, 76, 66),
  pro('Maya Petit', 'Lyon', 'la révélation de l’année', 78, 84, 78),
  pro('Björn Halvorsen', 'Tromsø', 'ne s’entraîne que sous la pluie', 74, 68, 90),
  pro('Zélie Moreau', 'Besançon', 'chante dans les virages', 91, 72, 70),
  pro('Dario Conti', 'Finale Ligure', 'salue le public en plein saut', 72, 92, 70),
  pro('Naomi Clarke', 'Queenstown', 'gagne toujours d’un pneu', 82, 82, 76),
  pro('Pablo Reyes', 'Medellín', 'part dernier, finit devant', 86, 76, 74),
  pro('Solène Dubois', 'Le Puy', 'répare plus vite que son ombre', 76, 66, 92),
]
export const POINTS = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1]

export interface RaceResult { day: number; year: number; format: string; tier: number; piste: string; podium: string[]; story?: string }
export interface Championship {
  points: Record<string, number>
  results: RaceResult[]
  palmares: { year: number; name: string; points: number; sponsored: boolean }[]
  sponsored: string | null // coureur parrainé cette saison
}

/** À quel point la piste convient au format, de 0 à 1. */
export function courseFit(s: GameState, pisteId: string, format?: string): number {
  const f = formatOf(format)
  const slots = s.pistes[pisteId].slots
  const share = (st: Style) => slots.filter((e) => e && STYLE[e] === st).length / slots.length
  const fun = Math.min(1, pisteFun(s, pisteId) / 90)
  if (f.id === 'slopestyle') return Math.min(1, share('saut') * 1.3 * 0.75 + fun * 0.25)
  if (f.id === 'enduro') return Math.min(1, share('technique') * 1.3 * 0.75 + fun * 0.25)
  if (f.id === 'fourcross') return Math.min(1, Math.min(share('saut'), share('flow')) * 2 * 0.75 + fun * 0.25)
  if (f.id === 'relais') return Math.min(1, (new Set(slots.filter(Boolean)).size / slots.length) * 0.75 + fun * 0.25)
  if (f.id === 'classique') return Math.min(1, (s.pistes[pisteId].cond / 100) * 0.5 + fun * 0.5)
  if (f.id === 'xc') return Math.min(1, share('flow') * 1.3 * 0.75 + fun * 0.25)
  return fun
}
export const fitPrize = (fit: number) => 0.7 + 0.8 * fit

export function raceAllowed(s: GameState, pisteId: string, format?: string): string | null {
  const f = formatOf(format)
  const p = PISTES.find((x) => x.id === pisteId)
  if (!p || !s.pistes[pisteId]?.open || !f.levels.includes(p.level)) return `${f.name} : choisis une piste ${f.levels.join(', ')} ouverte`
  if (f.lit && !s.pistes[pisteId].lit) return `${f.name} : la piste doit être éclairée`
  return null
}

/** Classement complet d'une course : qualités du coureur selon le format, plus la forme du jour. `team` : les stars du parc qui prennent le départ ; `pros` : les professionnels, avec leur entraînement. */
export function runRace(format: string | undefined, rnd: () => number = Math.random, team: Pro[] = [], pros: Pro[] = PROS): Pro[] {
  const w = formatOf(format).weights
  return [...pros, ...team]
    .map((p) => ({ p, score: p.skill.flow * w.flow + p.skill.saut * w.saut + p.skill.technique * w.technique + (rnd() + rnd() - 1) * 16 }))
    .sort((a, b) => b.score - a.score)
    .map((x) => x.p)
}

export const SPONSOR_COST = 3000
export function sponsorPro(s: GameState, name: string): { ok: true } | { ok: false; reason: string } {
  const c = s.content.championship
  if (!PROS.some((p) => p.name === name)) return { ok: false, reason: 'Inconnu' }
  if (c.sponsored) return { ok: false, reason: `Tu parraines déjà ${c.sponsored} cette saison` }
  if (s.money < SPONSOR_COST) return { ok: false, reason: 'Pas assez d’argent' }
  s.money -= SPONSOR_COST
  c.sponsored = name
  resetCoach(s)
  return { ok: true }
}

// Le récit de la course : une phrase sur le vainqueur, une sur ses poursuivants.
const WINS: Record<Style, ((a: string) => string)[]> = {
  flow: [
    (a) => `${a} n’a presque pas touché aux freins.`,
    (a) => `${a} a enchaîné les virages comme on descend un escalier roulant.`,
    (a) => `On n’a pas entendu passer ${a}. On a seulement vu le chrono.`,
  ],
  saut: [
    (a) => `${a} a passé plus de temps en l’air qu’au sol.`,
    (a) => `Sur le dernier saut, ${a} a fait taire tout le public, puis hurler.`,
    (a) => `${a} a décollé au premier saut et n’a atterri que pour la photo.`,
  ],
  technique: [
    (a) => `${a} a trouvé une trajectoire que personne n’avait vue.`,
    (a) => `Dans les pierres, ${a} a creusé l’écart sans poser un pied.`,
    (a) => `${a} avait reconnu la piste à pied, trois fois. Cela s’est vu.`,
  ],
}
const CHASERS: ((b: string, d: string) => string)[] = [
  (b, d) => `${b} échoue à deux dixièmes, ${d} à un souffle.`,
  (b, d) => `${b} termine avec un pneu à plat, et ${d} avec le sourire.`,
  (b, d) => `${b} promet une revanche, ${d} promet une tournée.`,
  (b, d) => `${b} a tout gardé pour la fin, ${d} avait tout donné au départ.`,
  (b, d) => `${b} et ${d} ont franchi la ligne presque ensemble, en riant.`,
  (b, d) => `${b} a perdu un gant, ${d} l’a rapporté au podium.`,
]
export function raceStory(format: string | undefined, order: Pro[], rnd: () => number = Math.random): string {
  const pick = <T,>(l: T[]) => l[Math.min(l.length - 1, Math.floor(rnd() * l.length))]
  const w = formatOf(format).weights
  const a = order[0]
  const best = (Object.keys(w) as Style[]).reduce((x, y) => (a.skill[y] * w[y] > a.skill[x] * w[x] ? y : x))
  return `${pick(WINS[best])(a.name)} ${pick(CHASERS)(order[1].name, order[2].name)}`
}

export const TEAM_WIN = { gems: 8, demand: 12, days: 2 }
/** Une star du parc sur le podium : un mot au micro, de la réputation, et du monde le lendemain d'une victoire. */
function teamPodium(s: GameState, podium: string[]): string {
  const place = podium.findIndex((n) => teamRider(n))
  const star = teamRider(podium[place] ?? '')
  if (!star) return ''
  count(s, 'equipe-podiums')
  s.reputation = Math.min(100, s.reputation + 2)
  if (place > 0) return `${star.name}, pour l’équipe du parc : « ${TEAM[star.id].podium} »`
  count(s, 'equipe-victoires')
  s.gems += TEAM_WIN.gems
  s.content.effects.push({ label: `Victoire de ${star.name}`, demand: TEAM_WIN.demand, until: s.totalDays + TEAM_WIN.days })
  addJournal(s, `${star.name} gagne à la maison`, `« ${TEAM[star.id].win} »`, 'portraits/' + star.id)
  return `Victoire à la maison ! ${star.name} : « ${TEAM[star.id].win} » +${TEAM_WIN.gems} gemmes et ${TEAM_WIN.demand} % d’affluence en plus.`
}

/** Enregistre l'arrivée : points, podium, prime du coureur parrainé (part de la dotation). */
export function recordRace(s: GameState, order: Pro[], prize: number): { podium: string[]; bonus: number; place: number; story: string; team: string } {
  const comp = s.competition!
  const c = s.content.championship
  order.forEach((p, i) => { if (POINTS[i]) c.points[p.name] = (c.points[p.name] ?? 0) + POINTS[i] * (comp.tier + 1) })
  const podium = order.slice(0, 3).map((p) => p.name)
  const piste = PISTES.find((p) => p.id === comp.pisteId)?.name ?? ''
  const story = raceStory(comp.format, order)
  c.results = [{ day: s.totalDays, year: s.year, format: formatOf(comp.format).name, tier: comp.tier, piste, podium, story }, ...c.results].slice(0, 12)
  const place = c.sponsored ? order.findIndex((p) => p.name === c.sponsored) + 1 : 0
  const bonus = place >= 1 && place <= 3 ? Math.round((prize * [0.3, 0.2, 0.1][place - 1]) / 10) * 10 : 0
  s.money += bonus
  s.today.services += bonus
  return { podium, bonus, place, story, team: teamPodium(s, podium) }
}

export const standings = (s: GameState) =>
  Object.entries(s.content.championship.points).sort((a, b) => b[1] - a[1]).map(([name, points]) => ({ name, points }))

/** Fin de saison : sacre le champion et remet les compteurs à zéro. */
export function closeSeason(s: GameState, year: number) {
  const c = s.content.championship
  const [first] = standings(s)
  if (first) {
    const sponsored = first.name === c.sponsored
    c.palmares = [{ year, name: first.name, points: first.points, sponsored }, ...c.palmares].slice(0, 20)
    const home = !sponsored && !!teamRider(first.name)
    if (sponsored || home) s.gems += 30
    const text = `${first.name} remporte le championnat du parc avec ${first.points} points.${sponsored ? ' C’est ton coureur : +30 gemmes !' : home ? ' Le titre reste au parc : +30 gemmes !' : ''}`
    s.news.push({ title: `Champion de la saison ${year}`, text, img: 'competition' })
    addJournal(s, `Champion de la saison ${year}`, text, 'ico-trophee-or')
  }
  c.points = {}
  c.sponsored = null
}
