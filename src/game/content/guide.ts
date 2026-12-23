// Le Guide des Sentiers : deux fois par saison, un inspecteur roule incognito au parc et le note, de zéro à trois sapins.
import { SEASON_DAYS, levelOf } from '../data'
import type { GameState, Rider } from '../state'
import { isBuilt } from '../sim'
import { bestFun, kinds, minCond, upgraded } from './stories'
import { HEAD_START, INSPECTOR_HERE, MORE_VERDICTS, MORE_WORDS, inTurn } from './returning'
import { GUIDE_NONE, GUIDE_SAYS, GUIDE_TITLES } from './headlines'
import { addJournal, knowsWay } from './state'

export const GUIDE_LEVEL = 4
export const GUIDE_DAYS = [10, 24] // jours de la saison où il passe
/** Tenues possibles : rang du personnage dans CHARS (scene/riders.ts), qui dépend du numéro du rider. */
export const DISGUISES = [{ char: 0, clue: 'un maillot turquoise' }, { char: 1, clue: 'un sweat orange' }, { char: 3, clue: 'un maillot jaune' }, { char: 5, clue: 'un maillot vert' }]
export const CHAR_COUNT = 6
export const GUIDE_GEMS = [0, 3, 8, 15]
export const GUIDE_DEMAND = [0, 2, 4, 6]

const FOOD = ['cafe', 'snack', 'glacier', 'resto'] as const
const reach = (read: (max: number) => (s: GameState) => [number, number], s: GameState, good: number, great: number) => (read(great)(s)[0] >= great ? 2 : read(good)(s)[0] >= good ? 1 : 0)
const meals = (s: GameState) => FOOD.filter((b) => isBuilt(s, b)).length
export interface Criterion { id: string; name: string; grade: (s: GameState) => number; words: [string, string, string]; tip: [string, string] }
/** Six critères, de 0 à 2 points chacun. `tip` : comment gagner le point suivant. */
export const CRITERIA: Criterion[] = [
  { id: 'accueil', name: 'Accueil', grade: (s) => (s.today.satisfaction >= 88 ? 2 : s.today.satisfaction >= 75 ? 1 : 0), words: ['On m’a souri. Une fois. De loin.', 'Des gens contents, et presque tous.', 'Même la file d’attente était de bonne humeur.'], tip: ['Finis la journée à 75 % de satisfaction', 'Finis la journée à 88 % de satisfaction'] },
  { id: 'pistes', name: 'Entretien', grade: (s) => reach(minCond, s, 55, 80), words: ['J’ai donné un nom à chaque trou.', 'Des pistes soignées, avec un peu de caractère.', 'On pourrait y manger. J’y ai mangé.'], tip: ['Garde toutes les pistes à 55 % d’état', 'Garde toutes les pistes à 80 % d’état'] },
  { id: 'plaisir', name: 'Plaisir', grade: (s) => reach(bestFun, s, 55, 85), words: ['J’ai eu le temps de penser à mes impôts.', 'J’ai crié deux fois, dont une de joie.', 'Je suis remonté. Trois fois. Pour vérifier.'], tip: ['Une piste à 55 de fun', 'Une piste à 85 de fun'] },
  { id: 'variete', name: 'Variété', grade: (s) => reach(kinds, s, 6, 11), words: ['Un virage, puis son cousin, puis son frère.', 'Assez de surprises pour rester poli.', 'Rien ne se ressemble, sauf mon sourire en bas.'], tip: ['Installe 6 éléments différents', 'Installe 11 éléments différents'] },
  { id: 'table', name: 'Table', grade: (s) => (meals(s) >= 3 ? 2 : meals(s) >= 1 ? 1 : 0), words: ['J’ai mangé ma barre de céréales. Et l’emballage, un peu.', 'Simple, chaud, servi avec le sourire.', 'J’ai repris du dessert, par conscience professionnelle.'], tip: ['Construis un café ou un snack', 'Réunis 3 adresses : café, snack, glacier, restaurant'] },
  { id: 'securite', name: 'Sécurité', grade: (s) => (isBuilt(s, 'secours') ? 1 + (upgraded('secours', 6)(s)[0] >= 6 ? 1 : 0) : 0), words: ['En cas de chute, on m’a conseillé de ne pas tomber.', 'Un pansement, un mot gentil : je suis rassuré.', 'J’ai presque eu envie de me faire mal.'], tip: ['Construis le poste de secours', 'Améliore 6 fois le poste de secours'] },
]
export const sapins = (points: number) => (points >= 11 ? 3 : points >= 7 ? 2 : points >= 3 ? 1 : 0)
const VERDICTS = ['Le Guide reviendra. Il l’a écrit au crayon.', 'Une halte agréable. Prévoir de rester un peu plus que prévu.', 'Vaut le détour, même si le détour monte.', 'Vaut le voyage. Annulez vos autres vacances.']

const verdict = (n: number, edition: number) => inTurn([VERDICTS[n], ...MORE_VERDICTS[n]], edition)

const num = (s: GameState, key: string) => {
  const v = s.content.counters['guide:' + key]
  return Number.isFinite(v) ? v : 0
}
const set = (s: GameState, key: string, v: number) => { s.content.counters['guide:' + key] = v }
const dice = (n: number) => { const x = Math.sin((n + HEAD_START * 500) * 47.31 + 2.9) * 31415.9265; return x - Math.floor(x) }

export const inspection = (s: GameState) => levelOf(s.xp) >= GUIDE_LEVEL && GUIDE_DAYS.includes(s.day)
export const disguise = (s: GameState) => DISGUISES[Math.floor(dice(s.totalDays) * DISGUISES.length)]
export const unmasked = (s: GameState) => inspection(s) && num(s, 'trouve') === s.totalDays
/** Un rider sur trois dans la bonne tenue : il faut parfois en saluer plusieurs, mais il y en a toujours un. */
export const isInspector = (s: GameState, r: Rider) =>
  inspection(s) && !unmasked(s) && !r.star && !r.pro && !r.skin && r.book === undefined && r.id % CHAR_COUNT === disguise(s).char && Math.floor(r.id / CHAR_COUNT) % 3 === s.totalDays % 3
export function unmask(s: GameState) {
  set(s, 'trouve', s.totalDays)
}
export const UNMASKED = '« Moi, inspecteur ? Cette moustache est… Bon. D’accord. » Il a ri, et il t’accorde un point de plus.'

export function announceGuide(s: GameState) {
  if (!inspection(s)) return
  s.news.push({ title: inTurn(GUIDE_TITLES, num(s, 'editions')), text: `${inTurn(INSPECTOR_HERE, num(s, 'editions')).replace('{x}', disguise(s).clue)} Touche les riders pour le démasquer : un point de plus.`, img: 'guide/inspecteur' })
}
/** Le soir de sa visite, avant la remise à zéro de la journée. */
export function publishGuide(s: GameState) {
  if (!inspection(s) || num(s, 'jour') === s.totalDays) return
  const grades = CRITERIA.map((c) => c.grade(s))
  const n = sapins(grades.reduce((a, g) => a + g, unmasked(s) ? 1 : 0))
  CRITERIA.forEach((c, i) => set(s, 'c-' + c.id, grades[i]))
  set(s, 'editions', num(s, 'editions') + 1)
  const said = verdict(n, num(s, 'editions') - 1)
  set(s, 'jour', s.totalDays)
  set(s, 'parc', s.prestige.count)
  set(s, 'note', n)
  set(s, 'record', Math.max(num(s, 'record'), n))
  s.gems += GUIDE_GEMS[n]
  if (n) s.content.effects.push({ label: `Guide des Sentiers : ${n} sapin${n > 1 ? 's' : ''}`, demand: GUIDE_DEMAND[n], until: s.totalDays + SEASON_DAYS / 2 })
  const title = inTurn(n ? GUIDE_SAYS : GUIDE_NONE, num(s, 'editions') - 1).replace('{x}', `${n} sapin${n > 1 ? 's' : ''}`)
  const img = n ? 'guide/sapin' + n : 'guide/livre'
  s.news.push({ title, text: `« ${said} »${n ? ` +${GUIDE_GEMS[n]} gemmes, +${GUIDE_DEMAND[n]} % d’affluence pendant deux semaines.` : ''}${knowsWay(s) ? '' : ' Le détail est dans Gestion, onglet Vie.'}`, img })
  addJournal(s, title, `« ${said} »`, img)
}
/** Dernière édition, si elle concerne bien le parc actuel. */
export function guideReport(s: GameState) {
  if (!num(s, 'jour') || num(s, 'parc') !== s.prestige.count) return null
  const n = Math.max(0, Math.min(3, Math.floor(num(s, 'note'))))
  const edition = num(s, 'editions') - 1
  return { sapins: n, verdict: verdict(n, edition), lines: CRITERIA.map((c) => { const g = Math.max(0, Math.min(2, Math.floor(num(s, 'c-' + c.id)))); return { id: c.id, name: c.name, grade: g, word: inTurn([c.words[g], MORE_WORDS[c.id][g]], edition), tip: g < 2 ? c.tip[g] : null } }) }
}
/** Jours avant la prochaine visite, 0 le jour même. */
export const nextVisit = (s: GameState) => Math.min(...GUIDE_DAYS.map((d) => (d - s.day + SEASON_DAYS) % SEASON_DAYS))
