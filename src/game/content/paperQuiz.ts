// « Le grand jeu » : au dos de chaque numéro de la gazette, cinq questions sur ton propre parc, tirées de ce qui s'y est vraiment passé.
import { BUILDINGS, ELEMENTS, PISTES, WORLD_ID, type BuildingId } from '../data'
import { STARS } from '../events'
import { isBuilt } from '../sim'
import type { GameState } from '../state'
import { ANIMALS, photos } from './animals'
import { EATERS, napkinUp } from './eaters'
import { LOST_ITEMS, isFound } from './lostfound'
import { PLACES } from './places'
import { groundOf } from './placesAgain'
import { REGULARS, chaptersOf } from './regulars'
import { STAFF } from './staff'
import { count } from './state'

export interface Question { ask: string; options: string[]; right: number; why: string }
export const QUIZ_SIZE = 5
export const QUIZ_GEMS = [0, 0, 1, 2, 3, 5]
/** Le mot de la rédaction, selon le nombre de bonnes réponses. */
export const QUIZ_WORDS: string[][] = [
  ['Zéro. La rédaction vous offre un plan du parc.', 'Zéro. On imprimera les réponses en plus gros.'],
  ['Une. C’était la plus belle des cinq.', 'Une sur cinq. Sortez de ce bureau, il fait beau.'],
  ['Deux. Vous connaissez l’entrée et la sortie.', 'Deux sur cinq. Le stagiaire a fait pareil, au hasard.'],
  ['Trois ! Vous passez en page deux.', 'Trois sur cinq. On sent quelqu’un qui dit bonjour aux gens.'],
  ['Quatre ! La rédaction s’est levée. Il n’y a qu’une chaise.', 'Quatre sur cinq. La cinquième était un piège, on l’avoue.'],
  ['Cinq sur cinq ! Voulez-vous écrire l’horoscope ?', 'Sans faute. On vous a cru caché dans l’imprimerie.', 'Cinq ! Le lot : cinq gemmes et notre respect.'],
]
type Dice = (n: number) => number
type Maker = (s: GameState, dice: Dice) => Question | null
const shuffle = <T,>(list: T[], dice: Dice): T[] => {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) { const k = dice(i + 1); [out[i], out[k]] = [out[k], out[i]] }
  return out
}
/** Une bonne réponse et deux fausses, mélangées. Rien si les fausses manquent. */
function build(ask: string, good: string, wrong: string[], why: string, dice: Dice): Question | null {
  const bad = shuffle([...new Set(wrong)].filter((x) => x !== good), dice).slice(0, 2)
  if (bad.length < 2) return null
  const options = shuffle([good, ...bad], dice)
  return { ask, options, right: options.indexOf(good), why }
}
const pick = <T,>(list: T[], dice: Dice): T | undefined => list[dice(list.length)]
const num = (x: number) => Math.round(x).toLocaleString('fr-FR')
const upper = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)
const round = (x: number) => { const p = 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, x))) - 1); return Math.round(x / p) * p }
const built = (s: GameState) => (Object.keys(BUILDINGS) as BuildingId[]).filter((b) => isBuilt(s, b))

export const MAKERS: Record<string, Maker> = {
  gerant: (s, d) => {
    const id = pick(built(s).filter((b) => STAFF[b] && s.buildings[b].manager), d)
    return id ? build(`Bâtiment : ${BUILDINGS[id].name}. Qui s’en occupe ?`, STAFF[id]!.name, Object.values(STAFF).map((x) => x!.name), `${STAFF[id]!.name}, et personne d’autre ne touche au comptoir.`, d) : null
  },
  terrain: (s, d) => {
    const id = pick(built(s).filter((b) => groundOf(s, b)), d), place = id && groundOf(s, id)
    return id && place ? build(`Bâtiment : ${BUILDINGS[id].name}. Comment s’appelait le terrain ?`, place.name, PLACES[WORLD_ID].map((p) => p[0]), place.story, d) : null
  },
  habitue: (s, d) => {
    const x = pick(REGULARS.filter((r) => chaptersOf(s, r.id) > 0), d)
    return x ? build(`Un habitué du parc. L’indice : « ${x.who}. » C’est…`, x.name, REGULARS.map((r) => r.name), `${x.name}, bien sûr. Dites bonjour de notre part.`, d) : null
  },
  star: (s, d) => {
    const x = pick(STARS.filter((r) => s.stars[r.id]), d)
    return x ? build('Quelle star est déjà venue rouler au parc ?', x.name, STARS.filter((r) => !s.stars[r.id]).map((r) => r.name), `${x.name}. Les deux autres n’ont pas encore eu cette chance.`, d) : null
  },
  riders: (s, d) => {
    const n = round(s.stats.riders)
    return n >= 100 ? build('Depuis l’ouverture, combien de riders sont passés au parc, à peu près ?', num(n), [num(round(n * 0.4)), num(round(n * 1.9)), num(round(n * 3.1))], 'On les a tous comptés. Certains deux fois, ils repassaient.', d) : null
  },
  recette: (s, d) => {
    const week = s.history.slice(-7), top = [...week].sort((a, b) => b.revenue - a.revenue)
    if (top.length < 5 || top[0].revenue <= top[1].revenue) return null
    return build('Quel jour de la semaine passée a le plus rapporté ?', `Le jour ${top[0].day}`, top.slice(2).map((h) => `Le jour ${h.day}`), `${num(top[0].revenue)} € ce jour-là. Le tiroir-caisse s’en souvient.`, d)
  },
  elements: (s, d) => {
    const p = pick(PISTES.filter((x) => s.pistes[x.id].open && s.pistes[x.id].slots.some(Boolean)), d)
    if (!p) return null
    const n = s.pistes[p.id].slots.filter(Boolean).length
    return build(`« ${p.name} » : combien d’éléments sont posés ?`, String(n), [n + 1, n + 2, n - 1, n - 2].filter((x) => x >= 0).map(String), n > 1 ? `${n}, comptés un par un, à pied.` : 'Un seul. Il se sent important.', d)
  },
  pose: (s, d) => {
    const p = pick(PISTES.filter((x) => s.pistes[x.id].open && s.pistes[x.id].slots.some(Boolean)), d)
    if (!p) return null
    const on = s.pistes[p.id].slots.filter((x): x is string => !!x), name = (id: string) => ELEMENTS.find((e) => e.id === id)?.name ?? ''
    const good = name(pick(on, d)!)
    return good ? build(`« ${p.name} » : lequel de ces éléments y est posé ?`, good, ELEMENTS.filter((e) => !on.includes(e.id)).map((e) => e.name), 'Nos chevilles s’en souviennent très bien.', d) : null
  },
  animal: (s, d) => {
    const x = pick(ANIMALS.filter((a) => photos(s, a.id) > 0), d)
    return x ? build('Lequel de ces animaux a déjà été photographié au parc ?', upper(x.name), ANIMALS.filter((a) => !photos(s, a.id)).map((a) => upper(a.name)), 'La photo est un peu floue, mais le sourire est net.', d) : null
  },
  objet: (s, d) => {
    const x = pick(LOST_ITEMS.filter((i) => isFound(s, i.id)), d)
    return x ? build('Lequel de ces objets a vraiment été trouvé au parc ?', x.name, LOST_ITEMS.filter((i) => !isFound(s, i.id)).map((i) => i.name), x.found, d) : null
  },
  serviette: (s, d) => {
    const x = pick(EATERS.filter((e, i) => napkinUp(s, i) && !e.napkin.includes('«')), d)
    return x ? build(`Au mur du snack, on lit : « ${x.napkin} » Qui a laissé cette serviette ?`, x.who, EATERS.map((e) => e.who), 'L’écriture ne trompe pas. La tache de sauce non plus.', d) : null
  },
  forfait: (s, d) => build('Combien coûte un forfait journée aujourd’hui ?', `${num(s.price)} €`, [4, 7, -3, -6].map((x) => s.price + x).filter((x) => x > 0).map((x) => `${num(x)} €`), 'C’est écrit en grand à la caisse. En très grand.', d),
}
const num0 = (s: GameState, k: string) => { const v = s.content.counters[k]; return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0 }
const issue = (s: GameState) => s.content.gazette[0]?.no ?? 0
export const quizGood = (s: GameState) => num0(s, 'jeu:bonnes')
export const quizDone = (s: GameState) => num0(s, 'jeu:no') >= issue(s)
/** Les cinq questions du numéro ; null si le parc est trop jeune ou si l'on a déjà joué. */
export function quiz(s: GameState): Question[] | null {
  if (!issue(s) || quizDone(s)) return null
  let seed = issue(s) * 7919 + 13
  const dice: Dice = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor((seed / 2147483648) * n) }
  const out: Question[] = []
  for (const id of shuffle(Object.keys(MAKERS), dice)) { const q = MAKERS[id](s, dice); if (q) out.push(q); if (out.length === QUIZ_SIZE) return out }
  return null
}
export function finishQuiz(s: GameState, good: number): { gems: number; text: string } | null {
  if (!issue(s) || quizDone(s)) return null
  const n = Math.max(0, Math.min(QUIZ_SIZE, Math.floor(good))), gems = QUIZ_GEMS[n]
  s.content.counters['jeu:no'] = issue(s)
  s.content.counters['jeu:dernier'] = n
  count(s, 'jeu:bonnes', n)
  if (n === QUIZ_SIZE) count(s, 'jeu:parfait')
  s.gems += gems
  return { gems, text: QUIZ_WORDS[n][issue(s) % QUIZ_WORDS[n].length] }
}
export const quizLast = (s: GameState) => num0(s, 'jeu:dernier')
