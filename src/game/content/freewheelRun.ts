// « Roue libre », la suite : le record, et les photos que les champions ont laissées au bord de la pente, là où ils se sont arrêtés.
import type { GameState } from '../state'
import { AUTOGRAPHS } from './autographs'
import { hills, type Bike } from './freewheel'
import { WORLD_ID } from '../data'
import { tip } from './tips'

export const PASS_GEMS = 2 // la première fois que l'on dépasse une photo
/** Du plus facile au plus loin. `say` : ce que le champion a écrit au dos de sa photo. Tout coureur de dédicaces doit y être (testé). */
export const POSTS: { id: string; at: number; say: string }[] = [
  { id: 'tom', at: 420, say: 'Départ parfait. Ensuite, il y avait encore de la piste. Personne ne m’avait prévenu.' },
  { id: 'maya', at: 520, say: 'Je me suis arrêtée pour demander si j’avais le droit de continuer. J’avais le droit.' },
  { id: 'pablo', at: 610, say: 'Je me suis assis là pour regarder passer les autres. Très belle vue sur toi.' },
  { id: 'rafa', at: 690, say: 'J’ai fini les cent derniers mètres à pied, avec le vélo sur le dos. On ne me l’a pas demandé.' },
  { id: 'solene', at: 760, say: 'J’ai vu un boulon par terre. J’ai cherché à qui il était. C’était à moi.' },
  { id: 'elsa', at: 830, say: 'Cette bosse s’appelle Ginette. On s’est mises à parler, et la nuit est tombée.' },
  { id: 'bjorn', at: 890, say: 'Trop sec. J’ai attendu la pluie.' },
  { id: 'sam', at: 950, say: 'J’ai appuyé un peu fort. Le creux, juste derrière toi, il n’y était pas avant.' },
  { id: 'zelie', at: 1010, say: 'J’ai chanté tout le long. Ma chanson faisait mille dix mètres.' },
  { id: 'noa', at: 1070, say: 'Pause prévue à cet endroit. J’ai quarante secondes d’avance sur ma pause.' },
  { id: 'dario', at: 1130, say: 'J’ai lâché le guidon pour saluer un nuage. Il n’a pas répondu. Le guidon non plus.' },
  { id: 'ines', at: 1190, say: 'Il y a un caillou magnifique, là. Je n’allais pas passer sans m’arrêter.' },
  { id: 'lou', at: 1250, say: 'Je suis tombé ici. Très joliment, on m’a dit. Je l’ai refait pour la photo.' },
  { id: 'naomi', at: 1310, say: 'Un pneu de plus que Lou, et quelques mètres. J’ai un peu exagéré.' },
  { id: 'kenji', at: 1380, say: 'J’ai fait la dernière bosse à l’envers. Je ne sais plus dans quel sens était la suite.' },
  { id: 'jules', at: 1450, say: 'Tout ou rien ! C’était tout. Ah, non, il en restait.' },
  { id: 'ava', at: 1530, say: 'Mille cinq cent trente mètres et quatre centimètres. On a oublié d’écrire les centimètres.' },
  { id: 'matteo', at: 1620, say: 'Le frein ? Quel frein ? Je me suis arrêté parce qu’il faisait nuit, voilà tout.' },
]
export const postName = (id: string) => AUTOGRAPHS.find((a) => a.id === id)!.name
const num = (s: GameState, k: string) => { const v = s.content.counters['roue' + k]; return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0 }
export const wheelBest = (s: GameState) => num(s, '-record')
export const wheelRuns = (s: GameState) => num(s, '-descentes')
export const isPassed = (s: GameState, id: string) => num(s, ':' + id) > 0
export const nextPost = (s: GameState) => POSTS.find((p) => !isPassed(s, p.id))

/** Ce que dit la personne qui taille les pistes, selon la distance. */
export const WHEEL_WORDS: { from: number; lines: string[] }[] = [
  { from: 0, lines: ['Appuie quand ça descend, lâche quand ça remonte. La montagne fait le reste, elle a l’habitude.', 'Le vélo veut voler. Il attend juste que tu lèves le doigt.', 'La pente était d’accord, le vélo aussi. Il manquait le bon moment.'] },
  { from: 800, lines: ['Ça commence à flotter. J’ai vu de l’air sous tes roues.', 'Vise la descente d’après, jamais la montée. La montée, c’est un mur qui se cache.', 'Joli. Un oiseau t’a regardé passer, et il a pris des notes.'] },
  { from: 1200, lines: ['Là, tu ne roules plus, tu ricoches. J’adore.', 'Je t’ai perdu de vue deux fois. La deuxième, c’était au-dessus de moi.', 'Le vent a demandé qui c’était. J’ai dit : « Quelqu’un de la maison. »'] },
  { from: 1600, lines: ['Je n’ai pas taillé la piste aussi loin. Tu as roulé sur quoi ?', 'La nuit est arrivée après toi. Elle était essoufflée.', 'On va devoir racheter de la montagne.'] },
]
/** Le relief du jour, sur cette montagne. */
export const today = (s: GameState) => Math.abs(Math.floor(s.totalDays))
export const slopeToday = (day: number) => hills(day, WORLD_ID)

/** Le défi du jour : un seul par jour, de plus en plus relevé à mesure que l'on en réussit. */
export type Feat = Pick<Bike, 'clean' | 'longest' | 'best' | 'sun'> & { distance: number }
export const DARE_GEMS = 2
const DARE_STEP = 5 // défis réussis avant que la barre monte
const DARES: { goals: number[]; say: (n: number) => string; got: (f: Feat) => number; score: (n: number) => string }[] = [
  { goals: [3, 5, 8, 11], say: (n) => `${n} réceptions parfaites`, got: (f) => f.clean, score: (n) => `${n}` },
  { goals: [800, 1000, 1150, 1300], say: (n) => `${n.toLocaleString('fr-FR')} mètres`, got: (f) => f.distance, score: (n) => `${n.toLocaleString('fr-FR')} m` },
  { goals: [0.8, 0.9, 1.1, 1.2], say: (n) => `un saut de ${n.toLocaleString('fr-FR')} seconde`, got: (f) => Math.floor(f.longest * 10) / 10, score: (n) => `${n.toLocaleString('fr-FR')} s` },
  { goals: [1, 2, 3, 4], say: (n) => `${n} rayon${n > 1 ? 's' : ''} de soleil`, got: (f) => f.sun, score: (n) => `${n}` },
  { goals: [2, 3, 4, 5], say: (n) => `${n} réceptions parfaites de suite`, got: (f) => f.best, score: (n) => `${n}` },
]
export interface WheelDare { text: string; done: boolean; met: (f: Feat) => boolean; score: (f: Feat) => string }
/** Vrai le jour d'une descente et le lendemain. */
export const rodeLately = (s: GameState) => { const last = num(s, '-jour'); return last > 0 && today(s) + 1 - last >= 0 && today(s) + 1 - last < 2 }
export const daresMet = (s: GameState) => num(s, '-defis')
export function wheelDare(s: GameState): WheelDare {
  const day = today(s), done = num(s, '-defi-jour') === day + 1, d = DARES[day % DARES.length]
  const goal = d.goals[Math.min(d.goals.length - 1, Math.floor((daresMet(s) - (done ? 1 : 0)) / DARE_STEP))] // le défi réussi ne change pas de barre le jour même
  return { text: d.say(goal), done, met: (f) => d.got(f) >= goal, score: (f) => d.score(d.got(f)) }
}
export interface WheelEnd { distance: number; record: boolean; passed: { id: string; name: string; say: string }[]; gems: number; text: string; dare: { text: string; score: string; won: boolean } | null } // dare : rien s'il était déjà réussi
export function finishWheel(s: GameState, feat: Feat): WheelEnd {
  const d = Number.isFinite(feat.distance) ? Math.max(0, Math.floor(feat.distance)) : 0, dare = wheelDare(s), won = !dare.done && dare.met(feat), c = s.content.counters, record = d > wheelBest(s), n = wheelRuns(s)
  const passed = POSTS.filter((p) => p.at <= d && !isPassed(s, p.id)).map(({ id, say }) => ({ id, name: postName(id), say })), gems = passed.length * PASS_GEMS + (won ? DARE_GEMS : 0)
  if (won) { c['roue-defi-jour'] = today(s) + 1; c['roue-defis'] = daresMet(s) + 1 }
  for (const p of passed) c['roue:' + p.id] = 1
  c['roue-descentes'] = n + 1
  c['roue-jour'] = today(s) + 1
  if (record) c['roue-record'] = d
  s.gems += gems
  const { lines } = [...WHEEL_WORDS].reverse().find((w) => d >= w.from)!
  return { distance: d, record, passed, gems, text: lines[n % lines.length], dare: dare.done ? null : { text: dare.text, score: dare.score(feat), won } }
}
/** Les premiers matins, pour qui n'a jamais essayé. */
export function inviteWheel(s: GameState) {
  if (s.totalDays < 1 || s.totalDays % 2 === 0 || wheelRuns(s)) return
  if (tip(s, 'roue')) s.news.push({ title: 'La pente est à toi', text: 'Une minute de descente, sans pédaler, autant de fois que tu veux : Gestion, onglet Vie, « Roue libre ».', img: 'virage', minor: true })
}
