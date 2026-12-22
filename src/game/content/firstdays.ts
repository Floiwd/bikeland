// Les deux premiers jours du tout premier parc : de petits moments qui suivent ce que fait le joueur, et présentent ceux qu'il reverra.
import type { GameState } from '../state'
import { isBuilt } from '../sim'
import { BUILDINGS, type BuildingId } from '../data'
import { addJournal } from './state'

interface Moment { id: string; title: string; text: string; img: string; when: (s: GameState) => boolean }
const hour = (s: GameState) => s.time / 60
export const FIRST_MOMENTS: Moment[] = [
  { id: 'descente', title: 'La toute première descente', img: 'histoires/victoire', when: (s) => s.riders.some((r) => r.phase === 'riding'), text: 'Elle s’appelle Margaux et s’élance la première. On l’entend crier jusqu’à la caisse. De joie, après vérification.' },
  { id: 'element', title: 'Premier aménagement', img: 'histoires/virage', when: (s) => Object.values(s.pistes).some((p) => p.slots.some(Boolean)), text: 'Trois riders le tâtent du bout de la chaussure, comme on choisit un melon. Ils hochent la tête tous les trois.' },
  { id: 'batiment', title: 'Le parc s’agrandit', img: 'histoires/randonneurs', when: (s) => (Object.keys(BUILDINGS) as BuildingId[]).some((b) => b !== 'caisse' && b !== 'navette' && isBuilt(s, b)), text: 'Une randonneuse demande si c’est un village. Pas encore, madame. Mais elle a déjà demandé l’heure du marché.' },
  { id: 'roger', title: 'Papi Roger pousse le portail', img: 'histoires/roger', when: (s) => hour(s) >= 11, text: '« Je roulais ici avant qu’il y ait des pistes. On visait entre les vaches. C’est bien, ce que tu fais. Je repasserai te dire ce qui ne va pas. »' },
  { id: 'midi', title: 'L’heure du pique-nique', img: 'histoires/vacanciers', when: (s) => hour(s) >= 13 && hour(s) < 15 && !isBuilt(s, 'cafe') && !isBuilt(s, 'snack'), text: 'Quatre riders déjeunent sur une souche. Ils ont mis une nappe. Il ne leur manque qu’un café, et tout le reste.' },
  { id: 'facteur', title: 'Le facteur ralentit', img: 'histoires/panneau', when: (s) => s.totalDays === 2 && hour(s) >= 10, text: 'Il s’arrête devant l’entrée, regarde les pistes, soupire, et repart. Il fera cela tous les matins. Un jour, peut-être, il entrera.' },
]
export const FIRST_DAYS = 2
export const FIRST_GAP = 75 // minutes du jeu entre deux moments
const LAST = 'premier-instant'

/** Appelé pendant la journée ; ne fait plus rien dès le troisième jour ou le deuxième parc. */
export function firstDays(s: GameState) {
  if (s.totalDays > FIRST_DAYS || s.prestige.count > 0) return
  const c = s.content, now = s.totalDays * 1440 + s.time
  if (now - (c.counters[LAST] ?? -FIRST_GAP) < FIRST_GAP) return
  const m = FIRST_MOMENTS.find((x) => !c.flags['premier-' + x.id] && x.when(s))
  if (!m) return
  c.flags['premier-' + m.id] = true
  c.counters[LAST] = now
  s.news.push({ title: m.title, text: m.text, img: m.img })
  addJournal(s, m.title, m.text, m.img)
}
