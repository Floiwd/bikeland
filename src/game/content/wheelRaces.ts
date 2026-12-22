// « Coude à coude » : en Roue libre, une course de cinq cents mètres contre chacun des dix-huit champions, qui roule vraiment à côté.
// La pente d'un champion est toujours la même : elle s'apprend. Son temps part d'une descente correcte, plus ou moins étirée.

import { WORLD_ID } from '../data'
import type { GameState } from '../state'
import { STEP, hills, meters, slopeAt, start, step, type Hills } from './freewheel'
import { tip } from './tips'
import { POSTS, postName, today, wheelRuns } from './freewheelRun'

export const RACE_M = 500, RACE_GEMS = 2
export const GHOST_EVERY = 6 // pas entre deux points d'une trace
export const RACES_FROM = 2 // descentes avant la première course
const EASY = 1.42, TOUGH = 0.88 // le premier traîne, le dernier va plus vite qu'une bonne descente
const TALK: Record<string, { dare: string; won: string }> = {
  tom: { dare: 'Je pars plus vite que tout le monde. Après, on verra. Je ne regarde jamais après.', won: 'J’étais devant au départ ! Note-le quelque part, s’il te plaît.' },
  maya: { dare: 'On part en même temps ? Pour de vrai ? À côté de toi ?', won: 'Tu m’as doublée de tout près. C’était encore mieux que gagner. Presque.' },
  pablo: { dare: 'Vas-y, je te rejoins. J’ai deux personnes à saluer.', won: 'Vu d’ici, tu descends très bien. J’ai eu tout le temps de regarder.' },
  rafa: { dare: 'Je suis déjà fatigué. C’est là que je commence à rouler.', won: 'Je n’ai pas lâché. C’est toi qui étais plus loin.' },
  solene: { dare: 'J’ai révisé ton vélo cette nuit. Comme ça, on sera à égalité.', won: 'Il roule bien, ton vélo, hein ? J’aurais dû réviser le mien.' },
  elsa: { dare: 'Les bosses de cette pente s’appellent toutes Martine. Ne les confonds pas.', won: 'Martine t’a donné un coup de main. La septième. Je l’ai vue.' },
  bjorn: { dare: 'On roule. On parle après.', won: 'Bien roulé. Voilà, on a parlé.' },
  sam: { dare: 'Je vais y aller doucement avec la pente. Recule un peu, quand même.', won: 'Bravo ! J’ai retenu mes jambes. La pente me dit merci.' },
  zelie: { dare: 'Je te donne le tempo : la, la, et on saute sur le troisième.', won: 'Tu as sauté sur le deuxième. C’est du jazz. J’adore.' },
  noa: { dare: 'Je vais mettre exactement le temps prévu. À toi de prévoir moins.', won: 'J’ai fait mon temps, à la seconde. Tu as fait le tien. Le tien est plus court.' },
  dario: { dare: 'Si je te dépasse, fais un signe. Pour les photos.', won: 'Tu m’as dépassé sans saluer. Magnifique. Un peu froid, mais magnifique.' },
  ines: { dare: 'Il y a un caillou, tout en bas. Le premier arrivé lui dit bonjour.', won: 'Il a dit bonjour en premier. À toi, pas à moi.' },
  lou: { dare: 'Pari : je ne tombe pas avant la ligne. Ne parie pas.', won: 'Je ne suis pas tombé ! J’étais tellement surpris que j’ai ralenti.' },
  naomi: { dare: 'Je vais rester juste devant. Tu verras très bien mon pneu.', won: 'C’est moi qui ai vu le tien. Il est usé à gauche, au passage.' },
  kenji: { dare: 'Je pars à l’envers, pour te voir arriver.', won: 'J’ai vu ton vélo arriver, puis repartir. Très complet, comme course.' },
  jules: { dare: 'Tout ! Cette fois, je mets tout ! Tiens-moi mon sandwich.', won: 'J’avais tout mis. Sauf le sandwich. C’était donc ça.' },
  ava: { dare: 'J’ai mesuré la pente. Cinq cents mètres, moins une feuille morte.', won: 'Tu as gagné d’une longueur et d’un quart. J’ai arrondi le quart.' },
  matteo: { dare: 'J’ai démonté mes freins. Ils me regardaient bizarrement.', won: 'Devant moi, jusqu’en bas, sans freiner ? On devrait monter une équipe. Ou consulter.' },
}
const LOST = ['La roue d’en face est restée à portée un bon moment. La même pente t’attend, elle ne bouge pas.', 'Il manquait un saut bien posé. Un seul. Recommence, tu connais déjà les bosses.', 'Appuie jusqu’au fond du creux, lève le doigt dès que ça remonte. C’est là que ça se gagne.', 'Ce n’est pas perdu, c’est repéré.']
const num = (s: GameState, k: string) => { const v = s.content.counters[k]; return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0 }
/** Le meilleur temps contre ce champion, en dixièmes de seconde ; 0 s'il n'a jamais été battu. */
export const raceBest = (s: GameState, id: string) => num(s, 'coude:' + id)
export const racesWon = (s: GameState) => POSTS.filter((p) => raceBest(s, p.id)).length
/** Le nom du dernier champion battu, s'il y en a un. */
export const lastBeaten = (s: GameState) => { const p = POSTS[num(s, 'coude-dernier') - 1]; return p ? postName(p.id) : null }
export interface Race { id: string; rank: number; name: string; dare: string; again: boolean }
/** Le prochain à battre ; une fois tous battus, une revanche par jour. */
export function raceNext(s: GameState): Race | null {
  if (wheelRuns(s) < RACES_FROM) return null
  const left = POSTS.findIndex((p) => !raceBest(s, p.id)), rank = left < 0 ? today(s) % POSTS.length : left, { id } = POSTS[rank]
  return { id, rank, name: postName(id), dare: TALK[id].dare, again: left < 0 }
}
export const raceSlope = (rank: number): Hills => ({ ...hills(2000 + rank * 41, WORLD_ID), gust: 110 })
/** La descente du champion : sa trace, un point tous les GHOST_EVERY pas, et son temps en secondes. */
export function raceTrace(slope: Hills, rank: number): { path: number[]; time: number } {
  const land = { ...slope, gust: 0 }, b = start(land), xy: number[] = [b.x, b.y]
  let on = false, wait = 0
  while (meters(b) < RACE_M + 60) { // il continue un peu après la ligne
    if (b.time > wait) { wait = b.time + 0.12; on = slopeAt(land, b.x + b.vx * 0.05) > 0.05 }
    step(land, b, on)
    xy.push(b.x, b.y)
  }
  const slow = EASY + ((TOUGH - EASY) * rank) / (POSTS.length - 1), path: number[] = []
  let time = 0
  for (let i = 0; ; i++) {
    const at = (i * GHOST_EVERY) / slow, k = Math.floor(at) * 2, t = at - Math.floor(at)
    if (k + 3 >= xy.length) return { path, time }
    path.push(xy[k] + (xy[k + 2] - xy[k]) * t, xy[k + 1] + (xy[k + 3] - xy[k + 1]) * t)
    if (!time && path[path.length - 2] >= RACE_M * 25) time = i * GHOST_EVERY * STEP
  }
}
export interface RaceEnd { won: boolean; name: string; id: string; time: number; best: number; record: boolean; gems: number; text: string; gap: number }
/** `time` : secondes jusqu'à la ligne, rien si le champion est arrivé avant ; `gap` : mètres qui manquaient. */
export function finishRace(s: GameState, race: Race, time: number | null, gap = 0): RaceEnd {
  const c = s.content.counters, before = raceBest(s, race.id), t = time !== null && Number.isFinite(time) ? Math.max(1, Math.round(time * 10)) : 0, won = t > 0
  const gems = won && !before ? RACE_GEMS : 0, record = won && (!before || t < before)
  if (record) c['coude:' + race.id] = t
  if (won) c['coude-dernier'] = race.rank + 1
  s.gems += gems
  const n = wheelRuns(s)
  c['roue-descentes'] = n + 1
  c['roue-jour'] = today(s) + 1
  return { won, name: race.name, id: race.id, time: t / 10, best: raceBest(s, race.id) / 10, record, gems, gap: Math.max(0, Math.ceil(gap)), text: won ? TALK[race.id].won : LOST[n % LOST.length] }
}
/** Un matin, le premier champion s'annonce à qui a pris goût à la pente. */
export function inviteRace(s: GameState) {
  const r = raceNext(s)
  if (s.totalDays % 2 === 0 || !r || racesWon(s)) return
  if (tip(s, 'coude', 1)) s.news.push({ title: `${r.name} t’attend en haut`, text: `Une course de ${RACE_M} mètres, au coude à coude : Gestion, onglet Vie, « Roue libre ».`, img: 'coureurs/' + r.id, minor: true })
}
export const RACE_BOOK = POSTS.map((p, i) => ({ id: p.id, name: postName(p.id), rank: i + 1, text: TALK[p.id].won }))
