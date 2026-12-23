// « Le bulletin de Margaux » : l'inspectrice des bosses note le parc tous les quatorze jours, d'après ce qui s'y passe vraiment.
import { caredFor } from './care'
import type { GameState } from '../state'
import { knowsWay } from './state'
import { PISTES, SEASON_DAYS } from '../data'
import { isBuilt } from '../sim'
import { FIRST_DILEMMA } from './firstDilemmas'
import { inTurn } from './returning'

export const REPORT_EVERY = 14
export const REPORT_FROM = 12 // le premier bulletin
type Three = [string, string, string]
interface Subject { id: string; name: string; top?: number; // note à partir de laquelle il n'y a plus rien à redire (8)
  grade: (s: GameState) => number; said: [low: Three, mid: Three, high: Three] }
const open = (s: GameState) => PISTES.map((p) => s.pistes[p.id]).filter((p) => p.open)
const mean = (l: number[]) => (l.length ? l.reduce((a, b) => a + b, 0) / l.length : 0)
const TREATS = ['cafe', 'snack', 'glacier', 'resto'] as const

export const SUBJECTS: Subject[] = [
  { id: 'bosses', name: 'Bosses', top: 10, grade: (s) => 10 * mean(open(s).map((p) => p.slots.filter(Boolean).length / Math.max(1, p.slots.length))), said: [
    ['Il reste des trous là où il devrait y avoir des bosses.', 'C’est plat par endroits. J’ai failli m’endormir au guidon.', 'Je propose d’en ajouter. Partout où il y a un +.'],
    ['De bonnes bosses. J’en voudrais juste une de plus, puis une autre.', 'On vole un peu. Pas encore assez pour avoir peur.', 'Ça progresse. J’ai compté deux fois, dont une en l’air.'],
    ['Rien à ajouter. J’ai cherché.', 'J’ai sauté partout. Mes lacets aussi.', 'Note maximale, sauf pour le dernier saut, où j’ai fermé les yeux.'],
  ] },
  { id: 'rateau', name: 'Râteau', grade: (s) => mean(PISTES.filter((p) => s.pistes[p.id].open).map((p) => Math.max(s.pistes[p.id].cond, caredFor(s, p.id) ? 85 : 0))) / 10, said: [
    ['La piste a des rides. Ma grand-mère aussi, mais elle, on ne roule pas dessus.', 'J’ai trouvé un trou. Il avait déjà un nom.', 'Il faut ratisser. J’ai apporté le mien, il est en plastique.'],
    ['Propre au milieu, moins propre sur les bords. Comme ma chambre.', 'Quelques cailloux. Je les ai rangés par taille.', 'Bien, mais on voit que l’équipe a fait vite avant ma visite.'],
    ['On pourrait goûter par terre. Je l’ai fait.', 'Lisse comme un lundi de vacances.', 'J’ai passé le doigt sur le virage. Rien. Bravo.'],
  ] },
  { id: 'gouter', name: 'Goûter', grade: (s) => 2 + 2 * TREATS.filter((b) => isBuilt(s, b)).length, said: [
    ['J’ai mangé ma compote sur un caillou. Le caillou était bien.', 'Une inspectrice ne travaille pas le ventre vide. Je le note.', 'Il manque un endroit où ça sent bon.'],
    ['On trouve de quoi tenir. Il manque de quoi exagérer.', 'Bon goûter. Un seul étage.', 'Le choix est correct. J’ai choisi tout.'],
    ['J’ai dû faire deux visites pour tout vérifier.', 'Mon carnet colle. C’est très bon signe.', 'Rien à redire. J’avais la bouche pleine.'],
  ] },
  { id: 'humeur', name: 'Bonne humeur', grade: (s) => s.today.satisfaction / 10, said: [
    ['Un monsieur a soupiré onze fois. J’ai compté à voix haute, il a arrêté.', 'Les gens regardent leurs chaussures. Elles sont jolies, mais quand même.', 'J’ai souri à tout le monde. Il y a eu du retard dans les réponses.'],
    ['Des sourires, surtout en bas. En haut, ils se concentrent.', 'La plupart sont contents. Les autres avaient faim.', 'On rit dans la file. C’est bien, mais c’est long.'],
    ['Quelqu’un chantait dans la montée. Faux, mais fort.', 'Tout le monde m’a dit bonjour, même ceux qui tombaient.', 'J’ai cherché quelqu’un de triste. Il épluchait des oignons.'],
  ] },
  { id: 'courage', name: 'Courage', top: 10, grade: (s) => (10 * open(s).length) / PISTES.length, said: [
    ['Il y a une piste fermée. Je l’ai regardée longtemps. Elle aussi.', 'On m’a dit « plus tard ». Je note « plus tard » avec la date.', 'La montagne a d’autres côtés. J’ai vérifié sur la carte.'],
    ['Bientôt tout est ouvert. J’ai préparé mes genoux.', 'Il en manque encore. Je ne dirai pas laquelle, je fais juste les gros yeux.', 'Beaucoup de pistes. J’ai pris la plus dure du regard.'],
    ['Tout est ouvert. Il ne me reste plus que moi à inspecter.', 'J’ai descendu la plus raide. En pensée, mais jusqu’en bas.', 'Plus une barrière. Maman dit que c’est dommage.'],
  ] },
]
export const VERDICTS: string[][] = [
  ['Le parc fait des efforts. Peut encore sauter plus haut.', 'Je reviendrai. C’est une promesse, pas une menace.', 'Des débuts. Moi aussi, j’ai commencé avec des petites roues.'],
  ['Bon parc. Bavarde dans la file.', 'Sérieux et appliqué. Pourrait rêver davantage.', 'De bons résultats. Je l’ai dit à ma classe, la maîtresse a pris des notes.'],
  ['Félicitations de l’inspectrice. Il n’y en a qu’une.', 'Excellent. J’ai dessiné un soleil, et je n’en dessine jamais.', 'Rien à signaler. J’ai signalé quand même un papillon.',
    'Parc très bien tenu. J’ai cherché une faute pendant une heure. J’ai trouvé une fourmi.', 'Presque dix partout. Le presque, c’est pour que vous reveniez.', 'J’ai montré vos notes à mon doudou. Il n’a rien ajouté.',
    'Continuez comme ça. Et si vous vous ennuyez, faites une bosse.', 'Je n’ai plus de place pour les compliments. J’écris dans la marge.', 'Très bien. Très, très bien. J’ai compté les « très », il en faut trois.'],
]
const KEY = 'margaux:', WAS = 'margaux-avant:'
const band = (g: number, top = 8) => (g < 5 ? 0 : g < top ? 1 : 2)
const clamp = (g: number) => Math.max(0, Math.min(10, Math.round(Number.isFinite(g) ? g : 0)))
export const reportsDone = (s: GameState) => s.content.counters[KEY + 'numero'] ?? 0

/** À la fermeture : une visite d'inspection, tous les quatorze jours. */
export function writeReport(s: GameState) {
  if (s.totalDays < REPORT_FROM || s.totalDays % REPORT_EVERY !== REPORT_FROM) return
  const c = s.content.counters
  for (const x of SUBJECTS) {
    if (c[KEY + x.id] !== undefined) c[WAS + x.id] = c[KEY + x.id]
    c[KEY + x.id] = clamp(x.grade(s))
  }
  c[KEY + 'numero'] = reportsDone(s) + 1
  c[KEY + 'jour'] = s.totalDays
  const first = reportsDone(s) === 1 && s.content.seen[FIRST_DILEMMA] === undefined
  s.news.push({
    title: first ? 'Une inspectrice de neuf ans' : `Bulletin n° ${reportsDone(s)} de Margaux`, img: 'histoires/margaux', minor: !first,
    text: first ? 'Margaux a descendu ta piste la toute première. Depuis, elle s’est nommée inspectrice des bosses. Son bulletin t’attend dans Gestion, onglet Vie.' : `« ${report(s)!.verdict} »${knowsWay(s) ? '' : ' Les notes sont dans Gestion, onglet Vie.'}`,
  })
}

export interface Mark { id: string; name: string; grade: number; change: number; said: string }
export interface Report { no: number; day: number; marks: Mark[]; verdict: string; age: number }
export function report(s: GameState): Report | null {
  const c = s.content.counters, no = reportsDone(s)
  if (!no) return null
  const marks = SUBJECTS.map((x, i) => {
    const grade = c[KEY + x.id] ?? 0
    return { id: x.id, name: x.name, grade, change: grade - (c[WAS + x.id] ?? grade), said: inTurn(x.said[band(grade, x.top)], no - 1 + i) }
  })
  return { no, day: c[KEY + 'jour'] ?? 0, marks, verdict: inTurn(VERDICTS[band(mean(marks.map((m) => m.grade)))], no - 1), age: ageAt(c[KEY + 'jour'] ?? 0) }
}
/** Elle grandit d'un an par saison, et s'arrête à douze ans : après, elle n'écrirait plus pareil. */
export const ageAt = (day: number) => Math.min(12, 9 + Math.floor((day - 1) / SEASON_DAYS))
