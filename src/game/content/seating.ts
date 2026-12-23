// « Le plan de table », au restaurant : cinq stars, cinq chaises en ligne, un vœu chacune. Chaque soirée est bâtie autour d'un plan qui marche.
// Lu par l'album : ne rien importer de la simulation. Toute nouvelle star doit avoir sa soirée dans DINNERS (testé).
import { STARS } from '../events'
import type { GameState } from '../state'
import { addJournal } from './state'

export const SEATS = 5
export const DINNER_REST = 3 // jours entre deux soirées
export const DINNER_GEMS = { first: 2, later: 1 }
export type WishKind = 'pres' | 'loin' | 'bout' | 'milieu'
/** `who` et `other` : des rangs dans la liste des invités du soir. */
export interface Wish { kind: WishKind; other: number; text: string }
export interface Dinner { host: string; guests: string[]; wishes: Wish[] }
/** {x} : le prénom de l'autre. Tournures sans « de » ni « que » devant un prénom, ni accord avec qui parle. */
export const TABLE_WISHES: Record<WishKind, string[]> = {
  pres: ['{x} et moi, côte à côte, sinon je mange debout.', 'Je veux {x} à côté de moi. On partage toujours le dessert.', '{x} à côté de moi, s’il te plaît. J’ai une histoire à finir.', 'Mets {x} juste à côté. On doit parler pneus, c’est urgent.'],
  loin: ['{x} et moi, pas côte à côte. On rit trop fort, on nous a déjà fait sortir.', 'Pas {x} à côté de moi. Mes frites disparaissent toujours de ce côté-là.', 'Pas de coude à coude avec {x}. Il y a eu une course. Je n’en parle pas.', 'Pas {x} juste à côté, pitié. La dernière fois, on a refait le monde jusqu’à trois heures.'],
  bout: ['Un bout de table, pour moi. J’ai de longues histoires et de grands gestes.', 'Au bout, s’il te plaît. Le dessert arrive toujours par là.', 'Je prends un bout. Mon casque prend l’autre moitié de la chaise.'],
  milieu: ['Surtout pas au bout. Au bout, on passe les plats toute la soirée.', 'Avec du monde des deux côtés, s’il te plaît. Je suis là pour ça.', 'Pas au bout. La dernière fois, on m’a oublié une entrée.'],
}
/** Le moment dont on reparlera, selon la star qui reçoit. */
export const DINNERS: Record<string, { title: string; text: string }> = {
  star1: { title: 'Le dessert chronométré', text: 'Léa a chronométré le service. Gontran a gagné onze secondes entre l’entrée et le plat. Il a demandé une revanche contre lui-même.' },
  star2: { title: 'Le boulon dans la soupe', text: 'Gus a trouvé un boulon dans sa soupe. Il était à lui. Il le cherchait depuis 1998, il a repris de la soupe.' },
  star3: { title: 'La pyramide de verres', text: 'Théo a posé un verre sur un verre, puis encore un. À onze, toute la salle a arrêté de respirer. À douze, Gontran a balayé.' },
  star4: { title: 'Les remarques du chef', text: 'Claire a noté le repas : trois points forts, un à travailler. Le cuisinier a encadré la feuille. Il travaille le point.' },
  star5: { title: 'Le plan au drone', text: 'Malik a filmé le gratin de très haut. On dirait une île au coucher du soleil. Personne n’a osé y planter la cuillère, sauf une.' },
  star6: { title: 'Le toast à voix basse', text: 'Yuna a levé son verre et parlé très doucement. Tout le monde s’est penché pour entendre. Les fronts se sont touchés, c’était fait exprès.' },
  star7: { title: 'La dictée du menu', text: 'Marguerite a corrigé le menu au stylo rouge. Quatre fautes. Gontran a rendu la copie propre avant le fromage. Il a eu une image.' },
  star8: { title: 'Le goûter de vingt heures', text: 'Capucine a commandé une tartine en entrée, une tartine en plat, et des frites en dessert. Trois champions ont changé leur commande.' },
  star9: { title: 'La table qui se serre', text: 'Samuel a vu une famille sans place. Il a dit « on se serre ». La table de cinq a fini à onze, et personne ne savait plus à qui était le pain.' },
  star10: { title: 'Le sel du bout du monde', text: 'Solveig a sorti de son sac un sel ramené d’un désert. Gontran a goûté, fermé les yeux, et demandé où il fallait signer pour partir.' },
  star11: { title: 'La pendule du restaurant', text: 'Nour a entendu que la pendule boitait. Entre deux plats, elle l’a réparée avec une fourchette. Le service a pris dix minutes d’avance.' },
  star12: { title: 'Le repas les yeux fermés', text: 'Iñaki a proposé de manger un plat les yeux fermés, tous ensemble. On a reconnu le thym, le beurre, et le rire de chacun.' },
  star13: { title: 'Le dîner livré', text: 'Fatou a porté les plats elle-même, du passe à la table, en onze secondes. Puis on l’a assise et servie. Elle ne savait plus où mettre ses mains.' },
  star14: { title: 'La pile d’assiettes', text: 'Wassim a débarrassé quinze assiettes d’une main. La salle a cessé de respirer. Il n’en a cassé qu’une, la sienne, et il l’a saluée.' },
}
const K = 'table-'
const num = (s: GameState, k: string) => { const v = s.content.counters[K + k]; return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0 }
export const dinners = (s: GameState) => num(s, 'nb')
export const dinnerTold = (s: GameState, star: string) => num(s, 'soir:' + star) > 0
export const dinnerCount = (s: GameState) => STARS.filter((x) => dinnerTold(s, x.id)).length
export const tableOpen = (s: GameState) => Object.values(s.lots).some((l) => l.building === 'resto' && l.buildLeft <= 0)
export const tableWait = (s: GameState) => { const d = s.content.counters[K + 'jour']; return Number.isFinite(d) ? Math.max(0, Math.min(DINNER_REST, d + DINNER_REST - s.totalDays)) : 0 }
export const firstName = (id: string) => STARS.find((x) => x.id === id)?.name.split(' ')[0] ?? ''

/** `plan[chaise]` = rang de l'invité. */
const holds = (w: Wish, who: number, plan: number[]) => {
  const me = plan.indexOf(who), end = me === 0 || me === SEATS - 1, near = Math.abs(me - plan.indexOf(w.other)) === 1
  return w.kind === 'bout' ? end : w.kind === 'milieu' ? !end : w.kind === 'pres' ? near : !near
}
/** Les invités qui boudent, dans l'ordre de la liste. */
export const sulking = (d: Dinner, plan: number[]) => d.wishes.flatMap((w, i) => (holds(w, i, plan) ? [] : [i]))
const orders = (list: number[]): number[][] => (list.length < 2 ? [list] : list.flatMap((x) => orders(list.filter((y) => y !== x)).map((r) => [x, ...r])))
const PLANS = orders([0, 1, 2, 3, 4])
export const solutions = (d: Dinner) => PLANS.filter((p) => !sulking(d, p).length)
const dice = (seed: number) => { let a = (seed + 1) * 2654435761 >>> 0; return (n: number) => { a = (Math.imul(a, 1664525) + 1013904223) >>> 0; return Math.floor((a / 4294967296) * n) } }
const KINDS: WishKind[] = ['pres', 'loin', 'loin', 'pres', 'bout', 'milieu']

function draw(n: number, turn: number): Dinner {
  const roll = dice(n * 97 + turn), host = STARS[n % STARS.length].id, pool = STARS.map((x) => x.id).filter((x) => x !== host), guests = [host]
  while (guests.length < SEATS) guests.push(pool.splice(roll(pool.length), 1)[0])
  const plan = PLANS[roll(PLANS.length)], lines = Object.fromEntries((Object.keys(TABLE_WISHES) as WishKind[]).map((k) => [k, roll(TABLE_WISHES[k].length)])) as Record<WishKind, number>
  const wishes = guests.map((_, i): Wish => {
    const fits = KINDS.flatMap((kind): Omit<Wish, 'text'>[] => (kind === 'pres' || kind === 'loin' ? guests.flatMap((_, o) => (o === i ? [] : [{ kind, other: o }])) : [{ kind, other: i }])).filter((w) => holds({ ...w, text: '' }, i, plan))
    const w = fits[roll(fits.length)]
    return { ...w, text: TABLE_WISHES[w.kind][lines[w.kind]++ % TABLE_WISHES[w.kind].length].replace('{x}', firstName(guests[w.other])) }
  })
  return { host, guests, wishes }
}
let last: { n: number; dinner: Dinner } | null = null
/** La soirée du jour : toujours faisable, jamais plus de six plans qui marchent sur cent vingt, jamais dans l'ordre de la liste, et des vœux d'au moins trois sortes. */
export function dinnerNow(s: GameState): Dinner {
  const n = dinners(s)
  if (last?.n === n) return last.dinner
  let dinner = draw(n, 0)
  for (let turn = 1; turn < 400; turn++) {
    const few = solutions(dinner).length <= 6 && sulking(dinner, PLANS[0]).length > 0, kinds = new Set(dinner.wishes.map((w) => w.kind)).size
    if (few && kinds >= 3 && new Set(dinner.wishes.map((w) => w.text)).size === SEATS) break
    dinner = draw(n, turn)
  }
  last = { n, dinner }
  return dinner
}
export interface Seated { ok: boolean; upset: number[]; gems: number; first: boolean; host: string }
/** Un plan qui fâche ne termine pas la soirée : on essaie encore, pour moins de gemmes. */
export function seatDinner(s: GameState, plan: number[]): Seated | null {
  if (!tableOpen(s) || tableWait(s) > 0 || plan.length !== SEATS || [...plan].sort().join() !== '0,1,2,3,4') return null
  const d = dinnerNow(s), upset = sulking(d, plan), c = s.content.counters
  if (upset.length) { c[K + 'essais'] = num(s, 'essais') + 1; return { ok: false, upset, gems: 0, first: false, host: d.host } }
  const gems = num(s, 'essais') ? DINNER_GEMS.later : DINNER_GEMS.first, first = !dinnerTold(s, d.host)
  c[K + 'nb'] = dinners(s) + 1
  c[K + 'jour'] = s.totalDays
  c[K + 'essais'] = 0
  c[K + 'soir:' + d.host] = num(s, 'soir:' + d.host) + 1
  s.gems += gems
  if (first) addJournal(s, `Au restaurant : ${DINNERS[d.host].title}`, DINNERS[d.host].text, 'resto')
  return { ok: true, upset, gems, first, host: d.host }
}
export const dinnerTries = (s: GameState) => num(s, 'essais')
