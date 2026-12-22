// « Roue libre », la suite : le record, et les photos que les champions ont laissées au bord de la pente, là où ils se sont arrêtés.
import type { GameState } from '../state'
import { AUTOGRAPHS } from './autographs'
import { tip } from './tips'

export const PASS_GEMS = 2 // la première fois que l'on dépasse une photo
/** Du plus facile au plus loin. `say` : ce que le champion a écrit au dos de sa photo. Tout coureur de dédicaces doit y être (testé). */
export const POSTS: { id: string; at: number; say: string }[] = [
  { id: 'tom', at: 420, say: 'Départ parfait. Ensuite, il y avait encore de la piste. Personne ne m’avait prévenu.' },
  { id: 'maya', at: 540, say: 'Je me suis arrêtée pour demander si j’avais le droit de continuer. J’avais le droit.' },
  { id: 'pablo', at: 650, say: 'Je me suis assis là pour regarder passer les autres. Très belle vue sur toi.' },
  { id: 'rafa', at: 740, say: 'J’ai fini les cent derniers mètres à pied, avec le vélo sur le dos. On ne me l’a pas demandé.' },
  { id: 'solene', at: 820, say: 'J’ai vu un boulon par terre. J’ai cherché à qui il était. C’était à moi.' },
  { id: 'elsa', at: 900, say: 'Cette bosse s’appelle Ginette. On s’est mises à parler, et la nuit est tombée.' },
  { id: 'bjorn', at: 970, say: 'Trop sec. J’ai attendu la pluie.' },
  { id: 'sam', at: 1040, say: 'J’ai appuyé un peu fort. Le creux, juste derrière toi, il n’y était pas avant.' },
  { id: 'zelie', at: 1110, say: 'J’ai chanté tout le long. Ma chanson faisait mille cent dix mètres.' },
  { id: 'noa', at: 1180, say: 'Pause prévue à cet endroit. J’ai quarante secondes d’avance sur ma pause.' },
  { id: 'dario', at: 1250, say: 'J’ai lâché le guidon pour saluer un nuage. Il n’a pas répondu. Le guidon non plus.' },
  { id: 'ines', at: 1320, say: 'Il y a un caillou magnifique, là. Je n’allais pas passer sans m’arrêter.' },
  { id: 'lou', at: 1390, say: 'Je suis tombé ici. Très joliment, on m’a dit. Je l’ai refait pour la photo.' },
  { id: 'naomi', at: 1460, say: 'Un pneu de plus que Lou, et quelques mètres. J’ai un peu exagéré.' },
  { id: 'kenji', at: 1540, say: 'J’ai fait la dernière bosse à l’envers. Je ne sais plus dans quel sens était la suite.' },
  { id: 'jules', at: 1620, say: 'Tout ou rien ! C’était tout. Ah, non, il en restait.' },
  { id: 'ava', at: 1710, say: 'Mille sept cent dix mètres et quatre centimètres. On a oublié d’écrire les centimètres.' },
  { id: 'matteo', at: 1800, say: 'Le frein ? Quel frein ? Je me suis arrêté parce qu’il faisait nuit, voilà tout.' },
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
export interface WheelEnd { distance: number; record: boolean; passed: { id: string; name: string; say: string }[]; gems: number; text: string }
export function finishWheel(s: GameState, distance: number): WheelEnd {
  const d = Number.isFinite(distance) ? Math.max(0, Math.floor(distance)) : 0, c = s.content.counters, record = d > wheelBest(s), n = wheelRuns(s)
  const passed = POSTS.filter((p) => p.at <= d && !isPassed(s, p.id)).map(({ id, say }) => ({ id, name: postName(id), say })), gems = passed.length * PASS_GEMS
  for (const p of passed) c['roue:' + p.id] = 1
  c['roue-descentes'] = n + 1
  if (record) c['roue-record'] = d
  s.gems += gems
  const { lines } = [...WHEEL_WORDS].reverse().find((w) => d >= w.from)!
  return { distance: d, record, passed, gems, text: lines[n % lines.length] }
}
/** Les premiers matins, pour qui n'a jamais essayé. */
export function inviteWheel(s: GameState) {
  if (s.totalDays < 1 || s.totalDays % 2 === 0 || wheelRuns(s)) return
  if (tip(s, 'roue')) s.news.push({ title: 'La pente est à toi', text: 'Une minute de descente, sans pédaler, autant de fois que tu veux : Gestion, onglet Vie, « Roue libre ».', img: 'virage', minor: true })
}
