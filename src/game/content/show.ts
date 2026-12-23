// « Le Grand Numéro » : chaque rendez-vous réussi en beauté vaut un billet. Une poignée pleine, et les cinq élèves répètent une scène de plus.
import type { GameState } from '../state'
import { outings, type Outing } from './outings'
import { addJournal } from './state'
import { SHOW_TOUR } from './showTour'

export const SHOW_MIN = 3 // rendez-vous ouverts avant de recevoir les billets
export const SHOW_GEMS = 6
export const SHOW_LAST_GEMS = 25
/** Un chapitre par poignée pleine, dans l'ordre. */
export const SHOW: { title: string; img: string; text: string }[] = [
  { title: 'Une idée de Suzon', img: 'eleves/suzon-debut', text: 'Suzon a réuni les autres sur un banc. « On va faire un spectacle. Avec tout. Le saut, le fil, la musique, et la fin. » On lui a demandé ce qu’était la fin. Elle a dit que ça, c’était ton travail.' },
  { title: 'Bastien fait un tableau', img: 'eleves/bastien-debut', text: 'Il y a maintenant un planning, avec des colonnes. Dans la colonne « risques », Bastien a écrit « moi ». Honorine a colorié toutes les cases en violet, y compris la légende.' },
  { title: 'Fanny change de rôle', img: 'eleves/fanny-chute', text: 'Fanny, qui danse depuis toujours, devait ouvrir avec élégance. Elle est tombée de l’estrade, qui fait douze centimètres. Les autres ont tellement ri qu’elle recommence exprès. C’est devenu le numéro deux.' },
  { title: 'Le costume d’Aldebert', img: 'eleves/aldebert-roule', text: 'Maître Aldebert a apporté un costume de notaire. On lui a fait remarquer qu’il en portait déjà un. Il a donc décroché le rideau de sa salle d’attente, et il roulera dedans. Il a précisé : « Le bon rideau. »' },
  { title: 'Honorine a le trac', img: 'eleves/honorine-debut', text: 'Elle ne l’a dit qu’à toi, près du local, en vérifiant ses pneus pour la troisième fois. À soixante et onze ans, elle n’est jamais montée sur une scène. Tu lui as montré où tu serais. Elle a hoché la tête, et regonflé le pneu qui allait très bien.' },
  { title: 'Répétition sous les projecteurs', img: 'scene', text: 'Cyprien a allumé une lampe, puis deux, et n’est jamais arrivé au trois. Yolande a noté tous les cris. Marius a prêté le canard. Zacharie a vérifié les nœuds, puis les nœuds des nœuds. Il ne manque qu’un public.' },
  { title: 'Le Grand Numéro', img: 'eleves/honorine-diplome', text: 'Tout le parc est venu, avec des chaises. Suzon a tourné deux fois. Bastien a perdu sa cravate, elle a été applaudie. Fanny est tombée, exprès, puis pas exprès. Le rideau d’Aldebert s’est ouvert tout seul. Puis Honorine est entrée, seule, sur le fil, et plus personne n’a respiré. En bas, elle t’a cherché des yeux. Tu étais là où tu avais dit.' },
]
/** Après le spectacle, chaque poignée de billets a encore son mot. */
export const SHOW_AFTER = [
  'Le Grand Numéro a été rejoué. Le rideau d’Aldebert a maintenant son propre fan-club.',
  'Rappel ! Fanny est tombée quatre fois. Le public en demandait cinq.',
  'Encore une salle comble. Bastien a mis « applaudissements » dans son planning, à 17 h 05.',
  'Suzon a fait payer son frère. Demi-tarif, parce qu’il a porté les chaises.',
  'Honorine n’a plus le trac. Elle l’a prêté à Bastien, qui en prend soin.',
]
const K = 'numero:'
const num = (s: GameState, k: string) => { const v = s.content.counters[K + k]; return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0 }
export const showsDone = (s: GameState) => num(s, 'scenes')
const TALE = [...SHOW, ...SHOW_TOUR]
export const showRead = (s: GameState) => TALE.slice(0, showsDone(s))
/** Le nombre de chapitres annoncé : la tournée reste une surprise jusqu'au soir de la première. */
export const showTotal = (s: GameState) => showsDone(s) < SHOW.length ? SHOW.length : TALE.length
/** Ce qu'il faut réussir pour le billet, en quelques mots. */
export const FEAT: Record<Outing['id'], string> = { saut: 'un cri à 9', rappel: 'le morceau entier', rangement: 'le coffre rangé', colis: '8 points au câble', ciel: 'la constellation' }
export interface Tickets { slots: { id: Outing['id']; name: string; img: string; on: boolean }[]; left: number }
export function tickets(s: GameState): Tickets | null {
  const list = outings(s)
  if (list.length < SHOW_MIN) return null
  const slots = list.map((o) => ({ id: o.id, name: `${o.name}, ${FEAT[o.id]}`, img: o.img, on: num(s, o.id) > 0 })).sort((a, b) => a.id.localeCompare(b.id)) // toujours dans le même ordre
  return { slots, left: slots.filter((x) => !x.on).length }
}
/** À la fin d'un rendez-vous : le billet si c'était beau, et une scène de plus quand la poignée est pleine. */
export function takeTicket(s: GameState, id: Outing['id'], fine: boolean): 'billet' | 'pleine' | null {
  const hand = tickets(s), slot = hand?.slots.find((x) => x.id === id)
  if (!hand || !slot || slot.on || !fine) return null
  s.content.counters[K + id] = 1
  if (hand.left > 1) return 'billet'
  for (const x of hand.slots) s.content.counters[K + x.id] = 0
  const n = showsDone(s), scene = TALE[n], last = n === SHOW.length - 1 || n === TALE.length - 1, gems = last ? SHOW_LAST_GEMS : SHOW_GEMS
  s.content.counters[K + 'scenes'] = n + 1
  s.gems += gems
  if (scene) addJournal(s, scene.title, scene.text, scene.img)
  s.news.push({ title: last ? 'C’est ce soir !' : n >= SHOW.length && scene ? 'Le Grand Numéro en tournée' : scene ? 'Les élèves répètent' : 'Le Grand Numéro, encore', text: `${scene ? `Lis « ${scene.title} » dans Gestion, onglet Vie.` : SHOW_AFTER[(n - TALE.length) % SHOW_AFTER.length]} +${gems} gemmes.`, img: 'scene' })
  return 'pleine'
}
