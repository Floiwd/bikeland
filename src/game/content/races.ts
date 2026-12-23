// Compétitions : formats, coureurs, résultats et championnat de la saison.
import { crownWords } from './crowns'
import { PISTES, STYLE, WORLD_ID, type Level, type Style, type WorldId } from '../data'
import type { GameState } from '../state'
import { pisteFun } from '../sim'
import { addJournal, count } from './state'
import { proFace } from './autographs'
import { resetCoach } from './coach'
import { notePodium } from './podiums'
import { TEAM, teamRider } from './team'

export type FormatId = 'descente' | 'slopestyle' | 'enduro' | 'xc' | 'nocturne' | 'fourcross' | 'relais' | 'classique' | 'eliminatoire' | 'epoque' | 'duo' | 'gadoue' | 'chaudfroid' | 'refrain'
export interface RaceFormat {
  id: FormatId
  name: string
  desc: string
  tip: string // ce qui rend le tracé adapté
  levels: Level[]
  weights: Record<Style, number> // qualités récompensées chez les coureurs
  lit?: boolean
  crowd: number // multiplicateur du billet spectateur
  after?: number // courses organisées avant de pouvoir le choisir
  img?: string // annonce du nouveau format, dans art/histoires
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
  // Formats gagnés en organisant des courses. Toujours ajouter à la fin : le favori de Roger dépend de la place.
  { id: 'eliminatoire', name: 'Dernier dehors', desc: 'À chaque manche, le dernier rentre à la buvette. À la fin, la buvette est pleine et il reste un coureur.', tip: 'autant de flow que de sauts et de technique', levels: ['bleue', 'rouge', 'noire'], weights: { flow: 0.34, saut: 0.33, technique: 0.33 }, crowd: 1.25, after: 3, img: 'sprint' },
  { id: 'epoque', name: 'Vélos d’époque', desc: 'Des vélos sans suspension, des freins sans conviction, des combinaisons fluo réglementaires.', tip: 'beaucoup d’éléments, mais aucun saut', levels: ['verte', 'bleue'], weights: { flow: 0.35, saut: 0, technique: 0.65 }, crowd: 1.2, after: 6, img: 'an-retro' },
  { id: 'duo', name: 'La Course en duo', desc: 'Un champion, un enfant du club, et interdiction d’arriver l’un sans l’autre. Seul le champion est classé. L’enfant conteste.', tip: 'des éléments posés exactement par deux', levels: ['verte', 'bleue', 'rouge'], weights: { flow: 0.6, saut: 0.1, technique: 0.3 }, crowd: 1.25, after: 10, img: 'duo' },
  { id: 'gadoue', name: 'La Grande Gadoue', desc: 'La seule course où l’on supplie les shapers de ne rien réparer.', tip: 'une piste en très mauvais état', levels: ['bleue', 'rouge', 'noire'], weights: { flow: 0.15, saut: 0.15, technique: 0.7 }, crowd: 1.35, after: 15, img: 'boue' },
  { id: 'chaudfroid', name: 'Le Chaud et Froid', desc: 'Un saut, des cailloux, un virage, un saut… Interdiction de s’habituer à quoi que ce soit.', tip: 'un style différent à chaque élément', levels: ['bleue', 'rouge', 'noire'], weights: { flow: 0.3, saut: 0.35, technique: 0.35 }, crowd: 1.3, after: 21, img: 'arcenciel' },
  { id: 'refrain', name: 'Le Refrain', desc: 'Le même obstacle, encore et encore. Au dernier passage, le public le connaît par cœur et chante avec.', tip: 'le même élément répété le plus possible', levels: ['verte', 'bleue', 'rouge'], weights: { flow: 0.5, saut: 0.25, technique: 0.25 }, crowd: 1.3, after: 28, img: 'pumpages' },
]
const racesRun = (s: GameState) => { const n = s.content.counters.races; return Number.isFinite(n) ? n : 0 }
export const formatOpen = (s: GameState, f: RaceFormat) => racesRun(s) >= (f.after ?? 0)
/** Le prochain format à gagner, et les courses qu'il reste à organiser. */
export function nextFormat(s: GameState): { left: number } | null {
  const f = FORMATS.find((x) => !formatOpen(s, x))
  return f ? { left: f.after! - racesRun(s) } : null
}
/** Après une course : annonce le format qu'elle vient d'ouvrir. */
export function announceFormat(s: GameState) {
  const f = FORMATS.find((x) => x.after && x.after === racesRun(s))
  if (!f) return
  const text = `${f.desc} Les sponsors paient mieux avec ${f.tip}.`
  s.news.push({ title: `Nouveau format de course : ${f.name}`, text, img: 'histoires/' + f.img })
  addJournal(s, `Nouveau format : ${f.name}`, f.desc, 'histoires/' + f.img)
}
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
/** Tenue sur la piste : celle de la star du parc, ou une des trois tenues de course. */
export const racerSkin = (name: string) => teamRider(name)?.id ?? `pro${1 + (Math.max(0, PROS.findIndex((p) => p.name === name)) % 3)}`
export const POINTS = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1]

export interface RaceResult { day: number; year: number; format: string; tier: number; piste: string; podium: string[]; story?: string }
export interface Championship {
  points: Record<string, number>
  results: RaceResult[]
  palmares: { year: number; park?: number; name: string; points: number; sponsored: boolean }[] // park : absent des titres anciens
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
  if (f.id === 'eliminatoire') return Math.min(1, Math.min(share('flow'), share('saut'), share('technique')) * 3 * 0.75 + fun * 0.25)
  if (f.id === 'epoque') return Math.min(1, Math.max(0, share('flow') + share('technique') - share('saut')) * 0.75 + fun * 0.25)
  if (f.id === 'duo') return Math.min(1, (slots.filter((e) => e && slots.filter((x) => x === e).length === 2).length / slots.length) * 0.75 + fun * 0.25)
  if (f.id === 'gadoue') return Math.max(0, Math.min(1, 1 - s.pistes[pisteId].cond / 100))
  if (f.id === 'chaudfroid') return Math.min(1, (slots.filter((e, i) => i > 0 && e && slots[i - 1] && STYLE[e] !== STYLE[slots[i - 1]!]).length / Math.max(1, slots.length - 1)) * 0.75 + fun * 0.25)
  if (f.id === 'refrain') return Math.min(1, (Math.max(...slots.map((e) => (e ? slots.filter((x) => x === e).length : 0))) / slots.length) * 0.75 + fun * 0.25)
  if (f.id === 'xc') return Math.min(1, share('flow') * 1.3 * 0.75 + fun * 0.25)
  return fun
}
export const fitPrize = (fit: number) => 0.7 + 0.8 * fit

export function raceAllowed(s: GameState, pisteId: string, format?: string): string | null {
  const f = formatOf(format)
  const p = PISTES.find((x) => x.id === pisteId)
  if (!formatOpen(s, f)) return `${f.name} : organise d’abord ${f.after} courses`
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
/** Ce qui n'arrive que dans ce format-là : une victoire sur deux est racontée ainsi. */
export const SCENES: Record<FormatId, ((a: string) => string)[]> = {
  descente: [
    (a) => `${a} a franchi la ligne avant son propre bruit.`,
    (a) => `Le chronométreur a cligné des yeux. ${a} était en bas.`,
    (a) => `${a} a descendu la piste si vite que le speaker en était encore à son prénom.`,
  ],
  slopestyle: [
    (a) => `${a} a tenté une figure sans nom. Les juges ont demandé une minute, puis un café.`,
    (a) => `Un juge a levé son carton pour ${a}, puis s’est levé aussi.`,
    (a) => `${a} a tellement tourné que le public a eu le vertige à sa place.`,
  ],
  enduro: [
    (a) => `${a} a fini avec trois rayons, une pédale et la victoire.`,
    (a) => `${a} a réparé sa chaîne avec un lacet, puis gagné avec une seule chaussure serrée.`,
    (a) => `À mi-course, ${a} a doublé quelqu’un qui dormait. C’était un spectateur.`,
  ],
  xc: [
    (a) => `${a} a gagné au souffle, et en a gardé assez pour remercier tout le monde.`,
    (a) => `Une grand-mère a tendu un bidon à ${a}. C’était de la soupe. Cela a marché.`,
    (a) => `${a} a attaqué dans la seule montée. Personne n’avait envie de suivre.`,
  ],
  nocturne: [
    (a) => `On a d’abord vu la lampe de ${a}, puis plus rien, puis le podium.`,
    (a) => `${a} a gagné dans le noir, devant une chouette très impressionnée.`,
    (a) => `Les projecteurs ont suivi ${a}. Ils avaient un virage de retard.`,
  ],
  fourcross: [
    (a) => `Quatre au premier virage, trois au deuxième, puis ${a} et beaucoup de poussière.`,
    (a) => `${a} a doublé à l’intérieur, là où il n’y avait pas d’intérieur.`,
    (a) => `${a} a demandé pardon à chaque dépassement. Cela a fait trois pardons.`,
  ],
  relais: [
    (a) => `Le bidon est passé de main en main, et ${a} l’a bu avant la ligne.`,
    (a) => `${a} a pris le dernier relais avec du retard, et l’a rendu avec la coupe.`,
    (a) => `Le club de ${a} a crié si fort que la buvette a perdu deux verres.`,
  ],
  classique: [
    (a) => `Le nom de ${a} ira sur la plaque. Il reste de la place : la plaque est très grande.`,
    (a) => `Les anciens ont hoché la tête au passage de ${a}. Chez eux, c’est une ovation.`,
    (a) => `${a} gagne la course dont on parle toute l’année, et qu’on raconte ensuite toute la vie.`,
  ],
  eliminatoire: [
    (a) => `La buvette s’est remplie manche après manche, et ${a} n’a jamais pu s’asseoir.`,
    (a) => `Il ne restait plus que ${a}. Même le speaker avait été éliminé.`,
    (a) => `${a} n’a gagné aucune manche, sauf la dernière. C’est celle qui compte.`,
  ],
  epoque: [
    (a) => `${a} a gagné sur un vélo plus vieux que le parc, et plus lourd que la caisse.`,
    (a) => `Les freins de ${a} n’ont pas marché une seule fois. C’est sans doute le secret.`,
    (a) => `La combinaison fluo de ${a} se voyait depuis le parking. Les commissaires ont mis des lunettes.`,
  ],
  duo: [
    (a) => `${a} voulait passer à gauche. L’enfant du club a dit « à droite ». C’était à droite.`,
    (a) => `${a} a levé les bras à l’arrivée. À côté, on demandait déjà une glace.`,
    (a) => `${a} gagne en duo. Le plus petit des deux a signé le plus d’autographes.`,
  ],
  gadoue: [
    (a) => `On a reconnu ${a} à son numéro, une fois passé au jet.`,
    (a) => `${a} a perdu une chaussure au départ. Un spectateur l’a retrouvée au podium, avec une grenouille dedans.`,
    (a) => `Personne ne sait vraiment qui a gagné. Tout le monde s’est mis d’accord sur ${a}.`,
  ],
  chaudfroid: [
    (a) => `${a} a changé d’avis à chaque obstacle, et c’était exactement la bonne méthode.`,
    (a) => `Au milieu de la piste, ${a} a demandé si c’était toujours la même course. Oui, et en tête.`,
    (a) => `${a} a sauté, freiné, tourné et respiré, dans cet ordre. Les autres ont mélangé.`,
  ],
  refrain: [
    (a) => `${a} a passé le même obstacle encore et encore. À la fin, l’obstacle a dit merci.`,
    (a) => `Le public chantait chaque passage. ${a} a fini avant la dernière note.`,
    (a) => `${a} assure que le septième passage était le plus beau. Les juges avaient arrêté de compter.`,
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
  const win = rnd() < 0.5 ? pick(SCENES[formatOf(format).id]) : pick(WINS[best])
  return `${win(a.name)} ${pick(CHASERS)(order[1].name, order[2].name)}`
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
  notePodium(s, formatOf(comp.format).id)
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

/** Fin de saison, ou parc transmis (`handover`) : sacre le champion et remet les compteurs à zéro. */
export function closeSeason(s: GameState, year: number, handover = false) {
  const c = s.content.championship
  const [first] = standings(s)
  if (first) {
    const sponsored = first.name === c.sponsored
    c.palmares = [{ year, park: s.prestige.count + 1, name: first.name, points: first.points, sponsored }, ...c.palmares].slice(0, 20)
    const home = !sponsored && !!teamRider(first.name)
    if (sponsored || home) s.gems += 30
    const words = crownWords(first.name)
    const title = handover ? 'Un dernier podium avant de partir' : `Champion de la saison ${year}`
    const text = `${first.name} remporte le championnat du parc avec ${first.points} points.${words ? ` « ${words} »` : ''}${sponsored ? ' C’est ton coureur : +30 gemmes !' : home ? ' Le titre reste au parc : +30 gemmes !' : ''}`
    s.news.push({ title, text, img: proFace(first.name) ?? (teamRider(first.name) ? 'portraits/' + teamRider(first.name)!.id : 'competition') })
    addJournal(s, title, text, 'ico-trophee-or')
  }
  c.points = {}
  c.sponsored = null
}
