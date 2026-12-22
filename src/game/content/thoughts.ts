// Ce que pense un rider quand on le touche sur la carte : son prénom, et une phrase selon ce qu'il est en train de vivre.
import { surprise } from './surprises'
import { away } from './trips'
import { attempt } from './feats'
import { BUILDINGS, NIGHT_START, PISTES, WORLD_ID, type BuildingId } from '../data'
import { groupDef } from '../bookings'
import { starDef } from '../events'
import { RACER_TALK, racerOf } from './racerTalk'
import { STAR_TALK } from './starTalk'
import { fairPrice, isBuilt } from '../sim'
import { freshParty, preparing } from './festival'
import { graduates } from './pupils'
import { cluesFound, treasureDone } from './treasure'
import { isLive } from './raceLive'
import { AT_SERVICE, GROUP_LINES, WANTS, from } from './crowdLines'
import { AHEAD, AT_NIGHT, EVENING, MORNING, PLACE, SEEN, THEME } from './riderLines'
import { seasonTheme } from './seasons'
import type { GameState, Rider } from '../state'

const NAMES = ['Alix', 'Camille', 'Sacha', 'Noa', 'Charlie', 'Lou', 'Maxence', 'Jade', 'Robin', 'Yanis', 'Inès', 'Andréa', 'Swann', 'Malo', 'Eden', 'Louison', 'Kim', 'Dominique', 'Ali', 'Capu', 'Claude', 'Maé', 'Gwen', 'Morgan', 'Sam', 'Élie', 'Ambre', 'Nour', 'Timéo', 'Frédérique', 'Pascal', 'Lena', 'Joss', 'Mika', 'Ange', 'Billie', 'Tao', 'Zélie', 'Rémi', 'Soline', 'Oscar', 'Leïla', 'Colombe', 'Stan', 'Vic', 'Marin', 'Philippine']
type Lines = string[]
const QUEUE: Lines = [
  'Je ne suis pas pressé. Je répète juste à voix haute que je ne suis pas pressé.',
  'La file avance. Je crois. J’ai vu bouger un sac.',
  'J’ai déjà serré mon casque quatre fois.',
  'Le monsieur devant moi raconte sa chute de 2011. Il en est au départ.',
]
const ARRIVE: Lines = [
  'Ça sent le pin, la crème solaire et la bonne journée.',
  'J’ai oublié quelque chose, mais quoi ? Pas le vélo. C’est déjà ça.',
  'Je n’ai presque pas dormi. J’ai rêvé de virages.',
  'Cette fois, je reste raisonnable. Une petite descente. Ou neuf.',
]
const UP: Lines = [
  'Dans la montée, je suis toujours très courageux.',
  'D’ici, la piste a l’air plus raide que sur la photo.',
  'Je regarde les autres descendre et je prends des notes.',
]
const BEGINNER: Lines = [
  'Regarder loin, regarder loin, regarder… Bonjour, l’arbre !',
  'Je freine avec les deux mains, les deux pieds et les deux sourcils.',
  'Je roule ! Quelqu’un filme ? Personne ne filme.',
  'C’est normal, ce bruit ? Ah non, c’est moi qui crie.',
]
const EXPERT: Lines = [
  'Trajectoire extérieure, corde, relance. Et ce papillon, qu’est-ce qu’il est beau.',
  'Zéro frein dans celui-là. Bon. Un petit peu de frein.',
  'J’ai trouvé une ligne secrète. Je vais le dire à tout le monde.',
  'Mes amis sont derrière. Ils vont dire que c’est leur dérailleur.',
]
const HOME: Lines = [
  'Mes jambes ont démissionné. Mes yeux, eux, veulent encore une descente.',
  'Demain, j’aurai mal partout. J’ai hâte.',
  'On rentre ? Déjà ? Bon. Et si on revenait samedi ?',
  'J’ai de la boue dans les oreilles. Journée parfaite.',
]
const UNHAPPY: Lines = [
  'Je vais écrire un avis. Avec des majuscules.',
  'On m’avait promis une belle journée. Je cherche encore laquelle.',
]
const WEATHER: Partial<Record<GameState['weather'], Lines>> = {
  pluie: ['Il pleut ? Je n’avais pas remarqué. Je suis de l’eau, maintenant.', 'La pluie, c’est de la boue qui se prépare.'],
  orage: ['C’était un éclair ou une photo ? Je souris, au cas où.'],
}

export const PUPIL_SEEN: Record<string, string> = {
  suzon: 'Une petite avec deux tresses vient de me doubler. Elle m’a dit « talons bas, monsieur ».',
  honorine: 'Une dame m’a doublé en disant « à gauche, mon petit ». J’ai cinquante ans.',
  bastien: 'Le monsieur en cravate m’a expliqué les virages relevés. Avec un schéma.',
  fanny: 'Une dame en jambières roses a pris le virage sur un air de violon. Il n’y avait pas de violon.',
  aldebert: 'Un monsieur à moustache m’a doublé en précisant « sous toutes réserves ».',
}

const seenIn = (s: GameState) => (Object.keys(SEEN) as BuildingId[]).filter((b) => isBuilt(s, b)).map((b) => SEEN[b]!)

/** Toutes les phrases qui collent au moment, les plus précises d'abord. */
export function thoughtsOf(s: GameState, r: Rider): Lines {
  const out: Lines = []
  if (r.pro) return [...RACER_TALK[racerOf(r).id].lines, 'Pas maintenant. Je visualise.', 'J’ai compté les virages cette nuit, à la place des moutons.']
  if (isLive(s)) out.push('Chut, c’est la finale ! Enfin non, criez ! ALLEZ !', 'Le monsieur au micro n’a pas respiré depuis le départ. On s’inquiète un peu.')
  const g = r.book ? s.bookings.accepted.find((b) => b.id === r.book) : undefined
  if (g && GROUP_LINES[g.type]) out.push(...from(GROUP_LINES[g.type], r).slice(0, 4))
  if (r.down) return ['Je ne suis pas tombé. Je regarde le ciel.', 'Tout va bien ! C’était voulu ! Où est ma chaussure ?']
  if (r.sat < 35) out.push(...UNHAPPY)
  if (r.phase === 'atService' && r.service) return [...(AT_SERVICE[r.service] ? from(AT_SERVICE[r.service]!, r) : [`${BUILDINGS[r.service].name} : exactement ce qu’il me fallait.`]), ...out]
  const need = r.needs[0]
  if (need && r.phase === 'toService') out.push(...from(WANTS[need], r))
  if (r.phase === 'riding') {
    const p = PISTES.find((x) => x.id === r.pisteId)
    const st = p && s.pistes[p.id]
    if (p && st) {
      if (st.cond < 45) out.push(`${p.name}, c’est un marteau-piqueur avec une jolie vue.`)
      const el = st.slots.find((x, i) => x && p.slots[i] * r.pathLen > r.dist) // le prochain sous ses roues
      if (el && AHEAD[el]) out.push(AHEAD[el][r.kind === 'debutant' ? 0 : 1])
      else if (!st.slots.some(Boolean)) out.push(`${p.name} est belle, mais un peu sage. Il lui faudrait une bosse ou deux.`)
    }
    if (s.time >= NIGHT_START) out.push(...from(AT_NIGHT, r))
    out.push(...from(r.kind === 'debutant' ? BEGINNER : EXPERT, r))
  } else if (/^queue|^at(Caisse|Location)/.test(r.phase)) out.push(...from(QUEUE, r))
  else if (r.phase === 'toParking') out.push(...(r.sat >= 35 ? [...from(seenIn(s), r).slice(0, 2), ...HOME] : []))
  else if (r.phase === 'inLift' || r.phase === 'toLift' || r.phase === 'toNavette') out.push(...from(UP, r))
  else if (!need || r.phase === 'toCaisse') out.push(...from(ARRIVE, r))
  if (s.time < 10.5 * 60) out.push(...from(MORNING, r))
  else if (s.time > 16.5 * 60 && s.time < NIGHT_START) out.push(...from(EVENING, r))
  const theme = seasonTheme(s)
  if (theme) out.push(THEME[theme.id])
  out.push(...from(PLACE[WORLD_ID], r).slice(0, 2))
  if (s.price > fairPrice(s) * 1.2 && r.phase !== 'riding') out.push(`${s.price} € ! À ce prix-là, je garde le bracelet jusqu’à Noël.`)
  if (!isBuilt(s, 'toilettes') && r.phase !== 'riding') out.push('Où sont les toilettes ? Pardon ? Comment ça, dans la forêt ?')
  if (s.content.flags.mascotte) out.push('J’ai caressé le chien. J’ai donc réussi ma journée.')
  if (preparing(s)) out.push('Il paraît qu’il y a une fête au parc. J’ai mis mon maillot propre. Enfin, le moins sale.')
  if (away(s)) out.push(`Le club est parti rouler ailleurs. Destination : ${away(s)!.trip.name}. Moi, j’ai la même chose en plus près.`)
  if (surprise(s)) out.push('Il y a quelque chose au bord de la piste. J’ai dit bonjour, dans le doute.')
  if (attempt(s)?.today) out.push('On m’a dit de sourire au notaire. Lequel est le notaire ? Dans le doute, je souris à tout le monde.')
  if (freshParty(s)) out.push('J’ai encore la musique de la fête dans la tête. Je pédale en rythme.')
  if (cluesFound(s) > 0 && !treasureDone(s)) out.push('Il y a un trésor quelque part. Je regarde sous chaque caillou, surtout quand je tombe dessus.')
  for (const p of graduates(s)) out.push(PUPIL_SEEN[p.id])
  out.push(...(WEATHER[s.weather] ?? []))
  if (WORLD_ID === 'canyon' && s.weather === 'soleil') out.push('J’ai du sable jusque dans mes projets.')
  if (WORLD_ID === 'ile') out.push('La mer d’un côté, le volcan de l’autre. Je regarde surtout la piste.')
  return out.length ? out : ARRIVE
}
export const riderName = (r: Rider) => (r.star ? starDef(r.star).name : r.pro ? racerOf(r).name : NAMES[r.id % NAMES.length])
/** `turn` : toucher plusieurs fois le même rider fait défiler ses pensées. */
export function riderThought(s: GameState, r: Rider, turn = 0): string {
  const g = r.book ? s.bookings.accepted.find((b) => b.id === r.book) : undefined
  const list = r.star ? STAR_TALK[r.star].lines : thoughtsOf(s, r)
  return `${riderName(r)}${g ? `, ${groupDef(g).name.toLowerCase()}` : ''} : « ${list[turn % list.length]} »`
}
/** Le rider le plus proche d'un point de la carte, s'il est vraiment sous le doigt. */
export function riderAt(s: GameState, x: number, y: number, reach: number): Rider | null {
  let best: Rider | null = null, d = reach * reach
  for (const r of s.riders) {
    if (r.phase === 'inNavette' || r.phase === 'inLift' || r.phase === 'gone') continue
    const k = (r.x - x) ** 2 + (r.y - 10 - y) ** 2 // on vise le corps, pas les roues
    if (k < d) { d = k; best = r }
  }
  return best
}
