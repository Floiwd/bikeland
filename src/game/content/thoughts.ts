// Ce que pense un rider quand on le touche sur la carte : son prénom, et une phrase selon ce qu'il est en train de vivre.
import { surprise } from './surprises'
import { away } from './trips'
import { attempt } from './feats'
import { BUILDINGS, NIGHT_START, PISTES, WORLD_ID, type BuildingId } from '../data'
import { groupDef } from '../bookings'
import { starDef } from '../events'
import { RACER_TALK, racerOf } from './racerTalk'
import { regularName } from './regulars'
import { STAR_TALK } from './starTalk'
import { fairPrice, isBuilt } from '../sim'
import { freshParty, preparing } from './festival'
import { graduates } from './pupils'
import { cluesFound, treasureDone } from './treasure'
import { isLive } from './raceLive'
import { dayTalk, monthTalk } from './riderDay'
import { MORE_CROWD } from './crowdLines2'
import { AT_SERVICE, GROUP_LINES, WANTS, from, shuffled } from './crowdLines'
import { AHEAD, AT_NIGHT, EVENING, MORNING, PLACE, SEEN, THEME } from './riderLines'
import { MORE_AHEAD } from './ahead2'
import { realLine } from './realDays'
import { LAST_AHEAD } from './ahead3'
import { raceToday } from './raceTalk'
import { MORE_SEEN, MORE_THEME, say } from './parkTalk'
import { seasonTheme } from './seasons'
import type { GameState, Rider } from '../state'

const NAMES = ['Alix', 'Camille', 'Sacha', 'Noa', 'Charlie', 'Lou', 'Maxence', 'Jade', 'Robin', 'Yanis', 'Inès', 'Andréa', 'Swann', 'Malo', 'Eden', 'Louison', 'Kim', 'Dominique', 'Ali', 'Capu', 'Claude', 'Maé', 'Gwen', 'Morgan', 'Sam', 'Élie', 'Ambre', 'Nour', 'Timéo', 'Frédérique', 'Pascal', 'Lena', 'Joss', 'Mika', 'Ange', 'Billie', 'Tao', 'Zélie', 'Rémi', 'Soline', 'Oscar', 'Leïla', 'Colombe', 'Stan', 'Vic', 'Marin', 'Philippine']
type Lines = string[]
const QUEUE: Lines = [
  'Je ne suis pas pressé. Je répète juste à voix haute que je ne suis pas pressé.',
  'La file avance. Je crois. J’ai vu bouger un sac.',
  'J’ai déjà serré mon casque quatre fois.',
  'Le monsieur devant moi raconte sa chute de 2011. Il en est au départ.',
  'Je garde la place de quelqu’un qui garde la place de quelqu’un.',
  'On avance d’un pas. J’ai applaudi. Je suis le seul.',
  'J’ai lu le panneau des tarifs. Trois fois. La fin est décevante.',
  'Je fais la connaissance de ma file. Ils viennent à mon anniversaire.',
  'Mon vélo est appuyé sur moi, ou l’inverse. On ne sait plus.',
  'J’ai choisi la file la plus rapide. L’autre avance.',
  ...MORE_CROWD.queue,
]
const ARRIVE: Lines = [
  'Ça sent la terre, la crème solaire et la bonne journée.',
  'J’ai oublié quelque chose, mais quoi ? Pas le vélo. C’est déjà ça.',
  'Je n’ai presque pas dormi. J’ai rêvé de virages.',
  'Cette fois, je reste raisonnable. Une petite descente. Ou neuf.',
  'Le vélo est propre. Profitez-en, c’est la dernière fois.',
  'J’ai mis mes chaussettes qui portent chance. Elles ont un trou qui porte chance.',
  'On avait dit huit heures. Il est l’heure qu’il est, et on est là.',
  'Je m’échauffe. J’ai déjà levé un bras.',
  'J’ai regardé quarante vidéos. En vrai, ça penche.',
  'Je connais le parc par cœur. C’est par où ?',
  ...MORE_CROWD.arrive,
]
const UP: Lines = [
  'Dans la montée, je suis toujours très courageux.',
  'D’ici, la piste a l’air plus raide que sur la photo.',
  'Je regarde les autres descendre et je prends des notes.',
  'Ça monte tout seul ! L’être humain est parfois formidable.',
  'Je vois ma voiture d’ici. Elle est minuscule, comme mon courage.',
  'J’en profite pour respirer. En descente, j’oublie.',
  'On monte moins vite que mon cœur ne bat.',
  'Mon voisin de siège m’a tout raconté. Je connais son dentiste.',
  'C’est le moment où l’on dit : « Après celle-ci, on rentre. » On ment très bien.',
  ...MORE_CROWD.up,
]
const BEGINNER: Lines = [
  'Regarder loin, regarder loin, regarder… Bonjour, l’arbre !',
  'Je freine avec les deux mains, les deux pieds et les deux sourcils.',
  'Je roule ! Quelqu’un filme ? Personne ne filme.',
  'C’est normal, ce bruit ? Ah non, c’est moi qui crie.',
  'J’ai doublé quelqu’un ! Il réparait sa roue, mais je l’ai doublé !',
  'On m’a dit de me détendre. Je suis très détendu. JE SUIS TRÈS DÉTENDU.',
  'Une bosse. Une autre bosse. Qui range ici ?',
  'J’ai lâché une main pour me gratter le nez. Je suis pro, maintenant.',
  'À gauche, il y a une fleur. À droite, il y a un trou. Je regarde la fleur.',
  'Mes genoux font leur vie. Je les laisse faire.',
  ...MORE_CROWD.beginner,
]
const EXPERT: Lines = [
  'Trajectoire extérieure, corde, relance. Et ce papillon, qu’est-ce qu’il est beau.',
  'Zéro frein dans celui-là. Bon. Un petit peu de frein.',
  'J’ai trouvé une ligne secrète. Je vais le dire à tout le monde.',
  'Mes amis sont derrière. Ils vont dire que c’est leur dérailleur.',
  'J’ai tellement de vitesse que mes problèmes sont restés derrière.',
  'Un pied dans le vide, une idée dans la tête. Je garde l’idée.',
  'Je relève un pouce pour le public. Le public était un buisson.',
  'Ce virage-là, je le passe les yeux fermés. Enfin, un œil.',
  'Fourche ouverte, esprit fermé. C’est l’inverse, je crois.',
  'Je ne fais pas de bruit. C’est ma roue libre qui raconte sa vie.',
  ...MORE_CROWD.expert,
]
const HOME: Lines = [
  'Mes jambes ont démissionné. Mes yeux, eux, veulent encore une descente.',
  'Demain, j’aurai mal partout. J’ai hâte.',
  'On rentre ? Déjà ? Bon. Et si on revenait samedi ?',
  'J’ai de la boue dans les oreilles. Journée parfaite.',
  'J’ai fait une dernière descente. Puis la vraie dernière. Puis une autre.',
  'Le vélo rentre dans la voiture. C’est moi qui ne rentre plus.',
  'J’ai gagné trois amis et perdu une vis.',
  'Je vais raconter mes sauts. Ils vont grandir sur la route.',
  'Je m’assois dans la voiture et je ne sais plus me relever. On verra à la maison.',
  'Silence sur le parking. Tout le monde refait ses virages dans sa tête.',
  ...MORE_CROWD.home,
]
const DOWN: Lines = [
  'Je ne suis pas tombé. Je regarde le ciel.',
  'Tout va bien ! C’était voulu ! Où est ma chaussure ?',
  'J’ai trouvé une fourmi. Elle a vu toute la scène. Elle ne dira rien.',
  'Le vélo est parti sans moi. On a toujours su qu’il était plus motivé.',
  'Une seconde, je vérifie. Bras, bras, jambe… jambe ! Complet.',
  'Quelqu’un a filmé ? Non ? Quel dommage. Quelle chance.',
  'Le sol est plus ferme que la semaine dernière.',
  'Je vérifiais l’adhérence. Il n’y en a pas.',
  ...MORE_CROWD.down,
]
const UNHAPPY: Lines = [
  'Je vais écrire un avis. Avec des majuscules.',
  'On m’avait promis une belle journée. Je cherche encore laquelle.',
  'Je ne suis pas fâché. Je suis juste très silencieux, très fort.',
  'Mon vélo aussi est déçu. Regardez sa tête.',
  'On me dira que ça forge le caractère. Il était déjà forgé.',
  'J’ai souri une fois. C’était à cause du soleil.',
  ...MORE_CROWD.unhappy,
]
const WEATHER: Partial<Record<GameState['weather'], Lines>> = {
  pluie: ['Il pleut ? Je n’avais pas remarqué. Je suis de l’eau, maintenant.', 'La pluie, c’est de la boue qui se prépare.', 'Mes chaussures font « flotch ». Au début, c’était « flitch ».', 'Je ne vois plus rien derrière mes lunettes. Je roule de mémoire.', 'La boue, c’est gratuit et ça tient chaud.', 'J’ai un essuie-glace. C’est ma langue.', 'Sous la pluie, tout le monde roule pareil : la bouche fermée.', 'J’ai un imperméable, un pantalon étanche et de l’eau dans les deux.', 'Il pleut sur la file. On s’est serrés. On connaît maintenant nos parfums respectifs.', 'La terre sent bon quand il pleut. Je la sens de très près.', 'J’ai mis mon sac au sec. Le pique-nique va bien, merci. Moi, moins.', 'Le vélo se lave tout seul. Il faudrait seulement que ça s’arrête au bon moment.'],
  orage: ['C’était un éclair ou une photo ? Je souris, au cas où.', 'Le tonnerre a applaudi mon virage.', 'Je compte entre l’éclair et le bruit. Un. Bon, je m’abrite.', 'Mes cheveux se dressent sous mon casque. C’est l’orage ou le prix des freins.', 'On rentre tous s’abriter. Je n’ai jamais eu autant d’amis au mètre carré.', 'L’orage gronde et mon ventre répond. Ils se sont trouvés.', 'J’ai rangé le vélo, j’ai rangé le casque, et je regarde le ciel faire son numéro.', 'Pas question de rester sur la crête. Ma mère me l’a dit. La crête aussi.', 'Le ciel est violet. Mon coude aussi, mais lui, c’est depuis hier.', 'On attend que ça passe. Quelqu’un a sorti des cartes. On ne veut plus que ça passe.'],
}

export const PUPIL_SEEN: Record<string, string> = {
  suzon: 'Une petite avec deux tresses vient de me doubler. Elle m’a dit « talons bas, monsieur ».',
  honorine: 'Une dame m’a doublé en disant « à gauche, mon petit ». J’ai cinquante ans.',
  bastien: 'Le monsieur en cravate m’a expliqué les virages relevés. Avec un schéma.',
  fanny: 'Une dame en jambières roses a pris le virage sur un air de violon. Il n’y avait pas de violon.',
  aldebert: 'Un monsieur à moustache m’a doublé en précisant « sous toutes réserves ».',
}

const seenIn = (s: GameState, r: Rider) => (Object.keys(SEEN) as BuildingId[]).filter((b) => isBuilt(s, b)).map((b) => from([SEEN[b]!, ...MORE_SEEN[b]!], r)[0])

/** Toutes les phrases qui collent au moment, les plus précises d'abord. */
export function thoughtsOf(s: GameState, r: Rider): Lines {
  const out: Lines = []
  if (r.pro) return [...RACER_TALK[racerOf(r).id].lines, 'Pas maintenant. Je visualise.', 'J’ai compté les virages cette nuit, à la place des moutons.']
  if (isLive(s)) out.push(...from([...say('live'), ...(raceToday(s)?.talk ?? [])], r).slice(0, 2))
  const g = r.book ? s.bookings.accepted.find((b) => b.id === r.book) : undefined
  if (g && GROUP_LINES[g.type]) out.push(...from(GROUP_LINES[g.type], r).slice(0, 4))
  if (r.down) return from(DOWN, r)
  const sky = from(WEATHER[s.weather] ?? [], shuffled(r)).slice(0, 2)
  const day = dayTalk(s, r)
  if (r.id % 3 === 2) out.push(...day.slice(0, 2)) // un autre parle d’abord de sa journée
  if (r.id % 3 === 1) out.push(...sky) // sous la pluie, un rider sur trois en parle d’abord
  if (r.sat < 35) out.push(...from(UNHAPPY, r).slice(0, 2))
  if (r.phase === 'atService' && r.service) return [...(AT_SERVICE[r.service] ? from(AT_SERVICE[r.service]!, r) : [`${BUILDINGS[r.service].name} : exactement ce qu’il me fallait.`]), ...out]
  const need = r.needs[0]
  if (need && r.phase === 'toService') out.push(...from(WANTS[need], r))
  if (r.phase === 'riding') {
    const p = PISTES.find((x) => x.id === r.pisteId)
    const st = p && s.pistes[p.id]
    if (p && st) {
      if (st.cond < 45) out.push(from(say('usee', p.name), r)[0])
      const el = st.slots.find((x, i) => x && p.slots[i] * r.pathLen > r.dist) // le prochain sous ses roues
      if (el && AHEAD[el]) { const k = r.kind === 'debutant' ? 0 : 1; out.push(from([AHEAD[el][k], MORE_AHEAD[el][k], ...LAST_AHEAD[el][k]], shuffled(r))[0]) }
      else if (!st.slots.some(Boolean)) out.push(from(say('nue', p.name), r)[0])
    }
    if (s.time >= NIGHT_START) out.push(...from(AT_NIGHT, r))
    out.push(...from(r.kind === 'debutant' ? BEGINNER : EXPERT, r))
  } else if (/^queue|^at(Caisse|Location)/.test(r.phase)) out.push(...from(QUEUE, r))
  else if (r.phase === 'toParking') out.push(...(r.sat >= 35 ? [...from(seenIn(s, r), r).slice(0, 2), ...from(HOME, r)] : []))
  else if (r.phase === 'inLift' || r.phase === 'toLift' || r.phase === 'toNavette') out.push(...from(UP, r))
  else if (!need || r.phase === 'toCaisse') out.push(...from(ARRIVE, r))
  if (s.time < 10.5 * 60) out.push(...from(MORNING, r))
  else if (s.time > 16.5 * 60 && s.time < NIGHT_START) out.push(...from(EVENING, r))
  out.push(...(r.id % 3 === 2 ? day.slice(2) : day), ...monthTalk(s, shuffled(r)))
  const theme = seasonTheme(s)
  if (theme) out.push(from([THEME[theme.id], ...MORE_THEME[theme.id]], r)[0])
  out.push(...from(PLACE[WORLD_ID], r).slice(0, 2))
  if (s.price > fairPrice(s) * 1.2 && r.phase !== 'riding') out.push(from(say('cher', `${s.price} €`), r)[0])
  if (!isBuilt(s, 'toilettes') && r.phase !== 'riding') out.push(from(say('toilettes'), r)[0])
  if (s.content.flags.mascotte) out.push(from(say('chien'), r)[0])
  if (preparing(s)) out.push(from(say('fete'), r)[0])
  if (away(s)) out.push(from(say('club', away(s)!.trip.name), r)[0])
  if (surprise(s)) out.push(from(say('objet'), r)[0])
  if (attempt(s)?.today) out.push(from(say('notaire'), r)[0])
  if (freshParty(s)) out.push(from(say('lendemain'), r)[0])
  if (cluesFound(s) > 0 && !treasureDone(s)) out.push(from(say('tresor'), r)[0])
  for (const p of graduates(s)) out.push(PUPIL_SEEN[p.id])
  if (r.id % 3 !== 1) out.push(...sky)
  if (WORLD_ID === 'canyon' && s.weather === 'soleil') out.push('J’ai du sable jusque dans mes projets.')
  if (WORLD_ID === 'ile') out.push('La mer d’un côté, le volcan de l’autre. Je regarde surtout la piste.')
  return out.length ? out : ARRIVE
}
export const riderName = (r: Rider) => (r.star ? starDef(r.star).name : r.pro ? racerOf(r).name : r.regular ? regularName(r.regular) : NAMES[r.id % NAMES.length])
/** `turn` : toucher plusieurs fois le même rider fait défiler ses pensées. `now` : la vraie date, dont un rider sur six parle d'abord. */
export function riderThought(s: GameState, r: Rider, turn = 0, now?: Date): string {
  const g = r.book ? s.bookings.accepted.find((b) => b.id === r.book) : undefined
  const today = now && !r.star && !r.pro && !r.down ? realLine(r, now) : null
  const list = r.star ? STAR_TALK[r.star].lines : today ? [today, ...thoughtsOf(s, r)] : thoughtsOf(s, r)
  return `${riderName(r)}${g ? `, ${groupDef(g).name.toLowerCase()}` : ''} : « ${list[turn % list.length].replace(/« /g, '“').replace(/ »/g, '”')} »`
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
