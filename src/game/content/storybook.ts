// « Tes grandes histoires » : les longues histoires se relisent du début à la fin, avec tes choix.
import { WORLD_ID, type WorldId } from '../data'
import type { GameState } from '../state'
import { newsId } from './aftermath'
import { dilemmaById, type Dilemma, type Outcome } from './dilemmas'
import { choiceMade } from './recall'

export interface Tale { first: string; name: string; hint: string; world?: WorldId }
/** Toute nouvelle longue histoire (LONG_STORIES) a sa ligne ici. */
export const TALES: Tale[] = [
  { first: 'saga-lucette', name: 'La perche de Lucette', hint: 'Il y a des poteaux dans les ronces.', world: 'alpes' },
  { first: 'saga-radio', name: 'La radio de onze heures', hint: 'Une voix passe la nuit sur les talkies-walkies.', world: 'canyon' },
  { first: 'saga-bouteille', name: 'La bouteille de Teva', hint: 'Regarde ce que la marée apporte.', world: 'ile' },
  { first: 'file1', name: 'La file d’attente de Praline', hint: 'Regarde bien qui attend la navette.', world: 'alpes' },
  { first: 'pot1', name: 'Le sapin qui voulait monter', hint: 'Quelqu’un avance de deux mètres par nuit.', world: 'alpes' },
  { first: 'relais1', name: 'Chambre libre', hint: 'Regarde le désert quand la nuit est bien noire.', world: 'canyon' },
  { first: 'tambour1', name: 'Le sixième tambour', hint: 'Écoute le village, le soir, et compte.', world: 'ile' },
  { first: 'reponse1', name: 'L’écho d’en face', hint: 'Crie quelque chose au bord du vide, pour voir.', world: 'canyon' },
  { first: 'ilot1', name: 'L’îlot du jeudi', hint: 'Regarde le large quand la mer est très basse.', world: 'ile' },
  { first: 'marthe1', name: 'Le sentier de Marthe', hint: 'Quelqu’un roulait déjà ici, il y a très longtemps.' },
  { first: 'trace1', name: 'La trace du matin', hint: 'Il faudrait se lever plus tôt que tout le monde.' },
  { first: 'pret1', name: 'Le vélo de personne', hint: 'Garde un œil sur le râtelier.' },
  { first: 'dernier1', name: 'Le meilleur des derniers', hint: 'Après deux courses, regarde qui arrive en dernier.' },
  { first: 'trou1', name: 'Le trou', hint: 'Il se passe quelque chose au bord du deuxième virage.' },
  { first: 'case1', name: 'La case vide', hint: 'Quelqu’un viendra tout mesurer, même les sourires.' },
]
export const tales = () => TALES.filter((t) => !t.world || t.world === WORLD_ID)

export interface TalePage { id: string; title: string; img: string; text: string; label?: string; said?: string }
const outs = (d: Dilemma) => d.choices.flatMap((c) => [c.out, ...(c.risk ? [c.risk.out] : [])])
const next = (os: Outcome[]) => [...new Set(os.flatMap((o) => (o.then ? [o.then[0]] : [])))]
/** Les pages déjà vécues, dans l'ordre. La décision encore en attente n'y est pas. */
export function talePages(s: GameState, t: Tale): TalePage[] {
  const pages: TalePage[] = []
  const lived = (id: string) => s.content.seen[id] !== undefined && s.content.dilemma !== id
  for (let id: string | undefined = lived(t.first) ? t.first : undefined; id;) {
    const d: Dilemma = dilemmaById(id)!
    const made = choiceMade(s, id)
    pages.push({ id, title: d.title, img: d.img, text: d.text, label: made?.label, said: made?.text })
    id = next(made ? [made.out] : outs(d)).find(lived)
  }
  // un mois après la fin, des nouvelles des personnages
  const news = newsId(t.first), d = lived(news) && dilemmaById(news), made = choiceMade(s, news)
  if (d && pages.length) pages.push({ id: news, title: d.title, img: d.img, text: d.text, label: made?.label, said: made?.text })
  return pages
}
/** L'histoire est allée jusqu'à l'une de ses fins. */
export function taleDone(s: GameState, t: Tale): boolean {
  const last = talePages(s, t).at(-1)
  return !!last && !next(outs(dilemmaById(last.id)!)).length
}
/** Tous les épisodes d'une histoire, quels que soient les choix. */
export function taleSteps(t: Tale): string[] {
  const all = new Set([t.first])
  for (const id of all) for (const n of next(outs(dilemmaById(id)!))) all.add(n)
  return [...all]
}
/** Les épisodes que tes choix ont laissés de côté. */
export function talePathsLeft(s: GameState, t: Tale): number {
  return taleSteps(t).length - talePages(s, t).filter((p) => p.id !== newsId(t.first)).length
}
