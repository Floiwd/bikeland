// Histoires des riders stars : quatre chapitres chacune, puis la star devient ambassadrice du parc.
import { COMBOS, PISTES, STYLE, type BuildingId, type Style } from '../data'
import type { GameState } from '../state'
import { isBuilt, pisteCombos, pisteFun } from '../sim'
import { applyOutcome, type Outcome } from './dilemmas'
import { addJournal, count } from './state'

export interface Chapter {
  title: string
  say: string // ce que la star demande
  goal: string // l'objectif en clair
  progress: (s: GameState) => [number, number]
  thanks: string // sa réaction quand c'est fait
  out: Outcome
}

// ---------- Objectifs mesurables, partagés avec les chroniques ----------
const open = (s: GameState) => PISTES.filter((p) => s.pistes[p.id].open)
export const placed = (s: GameState) => open(s).flatMap((p) => s.pistes[p.id].slots.filter(Boolean) as string[])
export const cap = (n: number, max: number): [number, number] => [Math.min(max, Math.floor(n)), max]
export const styleCount = (st: Style, max: number) => (s: GameState) => cap(placed(s).filter((e) => STYLE[e] === st).length, max)
export const bestFun = (max: number) => (s: GameState) => cap(Math.max(0, ...open(s).map((p) => pisteFun(s, p.id))), max)
export const kinds = (max: number) => (s: GameState) => cap(new Set(placed(s)).size, max)
export const named = (max: number) => (s: GameState) =>
  cap(open(s).flatMap((p) => pisteCombos(s, p.id)).filter((c) => COMBOS.some((x) => x.name === c.name)).length, max)
export const hasCombo = (name: string) => (s: GameState) => cap(open(s).some((p) => pisteCombos(s, p.id).some((c) => c.name === name)) ? 1 : 0, 1)
export const has = (...ids: BuildingId[]) => (s: GameState) => cap(ids.filter((b) => isBuilt(s, b)).length, ids.length)
export const upgraded = (b: BuildingId, max: number) => (s: GameState) => cap(isBuilt(s, b) ? Object.values(s.buildings[b].levels).reduce((a, n) => a + n, 0) : 0, max)
export const minCond = (max: number) => (s: GameState) => cap(Math.min(100, ...open(s).map((p) => s.pistes[p.id].cond)), max)
export const riders = (max: number) => (s: GameState) => cap(Math.max(s.today.riders, s.lastDay?.riders ?? 0), max)
export const daySat = (max: number) => (s: GameState) => cap(s.lastDay?.satisfaction ?? 0, max)
export const races = (max: number) => (s: GameState) => cap(s.content.counters.races ?? 0, max)
export const lit = (max: number) => (s: GameState) => cap(open(s).filter((p) => s.pistes[p.id].lit).length, max)
export const fullPistes = (max: number) => (s: GameState) => cap(open(s).filter((p) => s.pistes[p.id].slots.every(Boolean)).length, max)
export const openCount = (max: number) => (s: GameState) => cap(open(s).length, max)

export const STORIES: Record<string, Chapter[]> = {
  // Léa Morin, descente, 24 ans : revient de blessure
  star1: [
    { title: 'Le poignet de Léa', say: 'Je reprends après six mois de plâtre. Il me faut une piste propre, sans mauvaise surprise.', goal: 'Toutes les pistes ouvertes à 80 % d’état', progress: minCond(80), thanks: 'Pas une ornière. J’ai descendu les yeux grands ouverts, et je n’ai pas eu peur.', out: { gems: 5, sat: [3, 3] } },
    { title: 'Reprendre confiance', say: 'Mon kiné dit doucement. Moi je dis : des virages, plein de virages.', goal: 'Installer 5 éléments de flow', progress: styleCount('flow', 5), thanks: 'Mon poignet a tenu. Mon kiné a vu la vidéo, il ne me parle plus.', out: { gems: 8, demand: [10, 3] } },
    { title: 'La ligne de retour', say: 'Maintenant je veux aller vite. Vraiment vite. Tu me construis de quoi ?', goal: 'Une piste à 60 de fun', progress: bestFun(60), thanks: 'Quatre secondes de mieux qu’avant ma chute. Quatre !', out: { gems: 12, demand: [15, 4] } },
    { title: 'Dossard 24', say: 'J’ai été sélectionnée. Je veux que ma dernière course avant le départ soit ici, chez toi.', goal: 'Organiser 3 compétitions', progress: races(3), thanks: 'Deuxième en coupe du monde ! Sur le podium, je portais la casquette de ton parc.', out: { gems: 25, rep: 8, demand: [25, 5] } },
  ],
  // Gus Barbier, légende du freeride, 58 ans : transmettre
  star2: [
    { title: 'Le vieux et les planches', say: 'Dans les années 90, on clouait nos passerelles nous-mêmes. Montre-moi que l’art n’est pas mort.', goal: 'Installer 3 éléments techniques', progress: styleCount('technique', 3), thanks: 'Ça grince comme il faut. J’ai rajeuni de trente ans, mes genoux de deux.', out: { gems: 5, sat: [3, 3] } },
    { title: 'La fourche de 1996', say: 'Ma vieille fourche a rendu l’âme. Un vrai atelier, avec quelqu’un qui aime les antiquités, tu as ça ?', goal: 'Faire 2 améliorations à l’atelier', progress: upgraded('atelier', 2), thanks: 'Ressuscitée. Ta mécano a refusé que je la jette, elle a bien fait.', out: { gems: 8, rep: 4 } },
    { title: 'Des gamins à lancer', say: 'Je n’ai jamais eu de moniteur. Eux, ils devraient en avoir un. J’irai donner des cours s’il y a une école.', goal: 'Construire l’école VTT', progress: has('ecole'), thanks: 'Une petite de neuf ans m’a corrigé sur ma position. Elle avait raison.', out: { gems: 12, demand: [15, 4] } },
    { title: 'La dernière ligne', say: 'Avant de raccrocher, je veux rouler une ligne dont on parlera encore quand je ne serai plus là.', goal: 'Réussir une « Ligne de rêve »', progress: hasCombo('Ligne de rêve'), thanks: 'C’était elle. Je garde mon casque quand même, on ne sait jamais.', out: { gems: 25, rep: 8, sat: [6, 8] } },
  ],
  // Théo Rossi, slopestyle, 17 ans : convaincre ses parents
  star3: [
    { title: 'Passe ton bac d’abord', say: 'Mes parents veulent bien que je vienne, si je peux m’entraîner sans voler à six mètres. Un pumptrack ?', goal: 'Construire le pumptrack', progress: has('pumptrack'), thanks: 'Trois heures dessus. J’ai même révisé l’histoire dans la file d’attente.', out: { gems: 5, sat: [3, 3] } },
    { title: 'Prendre l’air', say: 'Bon. Trois heures de bosses, c’est bien. Des sauts, c’est mieux. Ne dis rien à ma mère.', goal: 'Installer 4 sauts', progress: styleCount('saut', 4), thanks: 'Premier backflip posé ! Ma mère l’a vu en direct. Elle a crié, mais de joie, je crois.', out: { gems: 8, demand: [12, 3] } },
    { title: 'Le poste de secours', say: 'Papa est pompier. Il dit qu’il dormira mieux si tes secouristes sont bien équipés.', goal: 'Faire 3 améliorations au poste de secours', progress: upgraded('secours', 3), thanks: 'Il a inspecté le poste pendant une heure. Il veut y travailler l’été prochain.', out: { gems: 12, rep: 5 } },
    { title: 'Résultats', say: 'J’ai mon bac ! Mention passable, saut mention très bien. On fête ça avec une vraie ligne complète ?', goal: 'Aménager entièrement 2 pistes', progress: fullPistes(2), thanks: 'Mon premier contrat pro, signé sur le parking. Mes parents pleuraient, moi aussi un peu.', out: { gems: 25, demand: [25, 6] } },
  ],
  // Claire Vidal, championne d'enduro, 44 ans : créer une étape
  star4: [
    { title: 'Reconnaissance', say: 'Je cherche une étape pour mon enduro. Il me faut au moins trois pistes différentes.', goal: 'Ouvrir 3 pistes', progress: (s) => cap(open(s).length, 3), thanks: 'Du dénivelé, du caractère, une navette à l’heure. Je note ton nom au stylo, pas au crayon.', out: { gems: 5, rep: 3 } },
    { title: 'L’intendance', say: 'Une course, c’est 5 % de vélo et 95 % de sandwichs. Tu peux nourrir et réparer tout ce monde ?', goal: 'Avoir café, snack et atelier', progress: has('cafe', 'snack', 'atelier'), thanks: 'Le café est bon et les clés de 5 sont rangées. Tu n’imagines pas comme c’est rare.', out: { gems: 8, sat: [4, 4] } },
    { title: 'Test grandeur nature', say: 'Deux cents personnes d’un coup. Si ton parc tient, je te confie l’étape.', goal: 'Accueillir 200 riders en une journée', progress: riders(200), thanks: 'Personne n’a attendu plus que de raison. J’ai pourtant cherché la petite bête.', out: { gems: 12, demand: [15, 4] } },
    { title: 'L’étape Vidal', say: 'La date est posée. Je veux que les concurrents repartent avec le sourire, même les derniers.', goal: 'Finir une journée à 90 % de satisfaction', progress: daySat(90), thanks: 'La lanterne rouge m’a serrée dans ses bras. L’étape est à toi pour les dix ans à venir.', out: { gems: 25, rep: 8, demand: [20, 8] } },
  ],
  // Malik Diallo, créateur de pistes et vidéaste, 31 ans : un film
  star5: [
    { title: 'Repérages', say: 'Je prépare un film sur les petits parcs qui montent. Pour l’image, il me faut de la variété.', goal: 'Installer 6 éléments différents', progress: kinds(6), thanks: 'Chaque virage raconte quelque chose. J’ai rempli deux cartes mémoire.', out: { gems: 5, demand: [10, 3] } },
    { title: 'Heure bleue', say: 'La nuit, tout devient cinéma. Tu m’allumes une piste ?', goal: 'Éclairer une piste', progress: lit(1), thanks: 'Les lampes, la poussière, les ombres… Je n’ai rien eu à retoucher.', out: { gems: 8, sat: [4, 4] } },
    { title: 'L’art de l’enchaînement', say: 'Un bon film, c’est comme une bonne piste : tout est dans les transitions.', goal: 'Réunir 4 combos nommés sur tes pistes', progress: named(4), thanks: 'Plan-séquence d’une minute trente, sans coupure. Mon monteur est au chômage.', out: { gems: 12, demand: [15, 4] } },
    { title: 'Avant-première', say: 'Le film est prêt. Il parle de toi, du parc et de tous ceux qui le font vivre. On le lance ensemble ?', goal: 'Construire et améliorer 2 fois le bureau marketing', progress: upgraded('bureau', 2), thanks: 'Prix du public au festival de Banff ! Les gens demandent où se trouve « le parc du film ».', out: { gems: 25, demand: [30, 8] } },
  ],
  // Yuna Sato, cross-country, 26 ans : un club
  star6: [
    { title: 'Loin de la maison', say: 'Je m’installe dans la région et je ne connais personne. Un endroit où s’asseoir après l’effort, ce serait bien.', goal: 'Faire 2 améliorations au café', progress: upgraded('cafe', 2), thanks: 'J’ai rencontré quatre personnes et un chien. Je reviens demain.', out: { gems: 5, sat: [3, 3] } },
    { title: 'Le club du mardi', say: 'Nous sommes huit maintenant. Huit vélos pleins de boue, et un seul tuyau d’arrosage chez moi.', goal: 'Construire la station de lavage', progress: has('lavage'), thanks: 'Mon propriétaire te remercie personnellement.', out: { gems: 8, rep: 4 } },
    { title: 'Tout le monde vient', say: 'Le club ouvre ses portes : enfants, grands-parents, débutants. Il faut de quoi s’installer.', goal: 'Avoir toilettes, aire de pique-nique et location', progress: has('toilettes', 'piquenique', 'location'), thanks: 'Une dame de 78 ans a fait la piste verte. Deux fois. Elle s’est inscrite.', out: { gems: 12, demand: [15, 4] } },
    { title: 'Cent vélos', say: 'Je rêve d’une sortie de club immense, avec tout le village. Tu crois que c’est possible ?', goal: 'Accueillir 300 riders en une journée', progress: riders(300), thanks: 'Au départ, je ne voyais plus la fin de la file. Je suis chez moi, maintenant.', out: { gems: 25, sat: [8, 8] } },
  ],
}

const step = (s: GameState, id: string) => s.content.stories[id] ?? 0
export const storyStep = step
export const storyStarted = (s: GameState, id: string) => !!s.stars[id]?.visits
export const currentChapter = (s: GameState, id: string): Chapter | undefined => (storyStarted(s, id) ? STORIES[id]?.[step(s, id)] : undefined)
export const isAmbassador = (s: GameState, id: string) => step(s, id) >= (STORIES[id]?.length ?? Infinity)
export function chapterReady(s: GameState, id: string): boolean {
  const c = currentChapter(s, id)
  if (!c) return false
  const [a, b] = c.progress(s)
  return a >= b
}
export const storiesReady = (s: GameState) => Object.keys(STORIES).filter((id) => chapterReady(s, id)).length

/** Termine le chapitre en cours et donne la récompense. */
export function finishChapter(s: GameState, id: string, name: string): Chapter | null {
  const c = currentChapter(s, id)
  if (!c || !chapterReady(s, id)) return null
  applyOutcome(s, c.out, c.title)
  s.content.stories[id] = step(s, id) + 1
  count(s, 'chapters')
  addJournal(s, `${name} : ${c.title}`, c.thanks, 'portraits/' + id)
  return c
}
