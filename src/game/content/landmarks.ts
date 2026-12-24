// Toucher le paysage : douze endroits peints par montagne répondent au doigt. Les mêmes que ceux des cartes au trésor.
import { WORLD_ID, type WorldId } from '../data'
import type { GameState } from '../state'
import { MOMENTS } from './landmarks2'
import { HUNTS, riddle, type Riddle } from './treasure'
import { SEQUELS } from './treasure2'

/** Deux phrases par endroit : la découverte, puis ce qu'on y voit en repassant. Dans l'ordre des énigmes, première puis deuxième carte. */
export const LANDMARKS: Record<WorldId, [string, string][]> = {
  alpes: [
    ['Froid jusqu’au 14 juillet, puis froid.', 'Quelqu’un y a trempé un orteil. On l’a entendu d’ici.'],
    ['Une chaise, une table, une vue. Personne n’a jamais demandé plus.', 'De la fumée sort de la cheminée. Il y a donc de la soupe.'],
    ['Les choucas s’y réunissent à dix-sept heures. Ordre du jour : les miettes.', 'Un nuage s’y est accroché ce matin. Il attend qu’on l’aide.'],
    ['Il parle sans arrêt depuis la dernière glaciation. On finit par comprendre.', 'Une truite remonte le courant. Elle n’a pas pris la navette.'],
    ['Les cyclistes de route y arrivent rouges et en repartent fiers.', 'Un camping-car négocie le virage. Le virage est dur en affaires.'],
    ['Les alpinistes l’appellent « presque ».', 'Un bouquetin y prend la pose. Il a un bon profil, il le sait.'],
    ['Seize fenêtres, seize géraniums, un seul arrosoir. Il a un planning.', 'Quelqu’un secoue une nappe au balcon. Les moineaux sont prévenus.'],
    ['On dirait un escalier commencé par un géant, puis abandonné pour le goûter.', 'Un sapin pousse droit sur la dalle du milieu. Personne ne lui a dit que c’était impossible.'],
    ['L’écho y répond en deux secondes, avec un léger accent.', 'Des grimpeurs, minuscules et têtus. L’un d’eux mange un sandwich dans le vide.'],
    ['Trois randonneurs y passent chaque matin. Ils se disent bonjour depuis huit ans, et rien d’autre.', 'Les hautes herbes ont presque gagné. Un pas de plus par jour, et le sentier reste.'],
    ['Il garde sa neige toute l’année, pour les jours où l’on en manquerait.', 'Ce soir, il sera rose. Il le fait exprès.'],
    ['Par beau temps, on y compte les vélos sur les toits des voitures.', 'Un hérisson traverse. Tout le monde s’est arrêté, même le facteur.'],
  ],
  canyon: [
    ['Il est vide depuis 1962. Le corbeau qui l’habite dit qu’il est bien isolé.', 'Il grince quand le vent tourne. C’est la météo la plus fiable du coin.'],
    ['Le vent l’a sculptée grain par grain. Il n’est pas satisfait du côté gauche.', 'On baisse la tête en passant dessous. Il reste six mètres, mais on la baisse.'],
    ['Elle coule trois jours par an, et tout le monde vient la voir travailler.', 'Un coyote longe les pierres. Il se souvient très bien de l’eau.'],
    ['Droite jusqu’à l’horizon, puis encore un peu.', 'Un camion passe. Le prochain est prévu jeudi.'],
    ['Au coucher du soleil, la lumière passe dedans et arrive jusqu’à la caisse.', 'Une hirondelle la traverse, revient, la traverse encore. Elle s’amuse, c’est permis.'],
    ['Assez plate pour y poser un avion. Quelqu’un a essayé avec une chaise.', 'Un nuage y fait la sieste, bien au milieu.'],
    ['Murs épais, petite porte. Dedans, il fait toujours 20 degrés et toujours dimanche.', 'Des piments sèchent sur le mur. Le mur a chaud.'],
    ['Elle regarde l’autre arche depuis des milliers d’années. Aucune n’ose faire le premier pas.', 'Deux randonneurs s’y embrassent. Le vautour regarde ailleurs.'],
    ['On y trouve des traces de bottes, de sabots, et d’un pneu très ancien.', 'Une boule d’herbe sèche y roule. Elle a la priorité.'],
    ['De loin, une forteresse. De près, une forteresse aussi, mais sans portier.', 'Les ombres y dessinent des créneaux. À midi, elles rentrent se reposer.'],
    ['Quelqu’un a tenté d’en pousser une, en 1911. Il pousse peut-être encore.', 'Un lézard a choisi la plus ronde. Il en fait le tour en trois minutes.'],
    ['Pas de murs, et pourtant les gens s’essuient les pieds avant d’entrer.', 'Un cheval est à l’ombre. Il ne compte pas la partager.'],
  ],
  ile: [
    ['Les riders ralentissent pour la bruine. Ils disent que c’est pour la trajectoire.', 'Un arc-en-ciel de poche s’y forme vers dix heures.'],
    ['Il chante sous les pneus : trois notes, toujours les mêmes. Un air est né de là.', 'Un enfant y lâche une feuille d’un côté et court la voir sortir de l’autre.'],
    ['Les bateaux portent des noms de grand-mères. Elles se disputent la meilleure place.', 'On répare un filet en parlant de la pluie. Le filet avance moins vite que la conversation.'],
    ['Les anciens disent qu’elle ne tombe pas, qu’elle descend.', 'Un paille-en-queue plane devant, tout blanc, sans se mouiller.'],
    ['Il fume du matin au soir. Son médecin a renoncé.', 'Le panache penche à gauche aujourd’hui. Les pêcheurs hochent la tête.'],
    ['Au fond, il y a de l’herbe, des fleurs, et un silence de deux cents mètres.', 'Quelqu’un a crié « bonjour » dedans. Le cratère a répondu poliment.'],
    ['Peinte en rouge par un marin, pour la retrouver de loin. Il ne s’est jamais perdu.', 'Du linge au vent, un chat sur le muret. Tout est en ordre.'],
    ['Une tortue y revient chaque année. On lui laisse la place, et les clés.', 'Trois empreintes de pieds nus, puis la mer. Quelqu’un est heureux.'],
    ['Elles sont nées le même jour d’orage. Celle de droite parle plus fort.', 'La brume a caché l’une des deux. L’autre fait le travail pour elle.'],
    ['Si fine qu’un jour de vent, elle tombe de côté.', 'Un colibri boit au passage. Il laisse le reste.'],
    ['Les fougères s’y referment derrière toi, comme un rideau.', 'Un perroquet y imite la pluie. Deux riders ont mis leur veste.'],
    ['Les crabes noirs y tiennent conseil. Le sujet ne fuite jamais.', 'Une vague plus haute que les autres. Le rocher n’a pas commenté.'],
  ],
}
export const placesOf = (w: WorldId = WORLD_ID): Riddle[] => [...HUNTS[w].riddles, ...SEQUELS[w].riddles]
export const LANDMARK_GEMS = 1
const key = (i: number) => 'lieu:' + i
const visits = (s: GameState, i: number) => (Number.isFinite(s.content.counters[key(i)]) ? s.content.counters[key(i)] : 0)
export const landmarksSeen = (s: GameState) => LANDMARKS[WORLD_ID].filter((_, i) => visits(s, i) > 0).length
/** En repassant : la pluie et la fin de journée d'abord, une fois sur deux ; sinon les deux phrases de tous les jours, à tour de rôle. */
export function again(s: GameState, i: number, visit: number): string {
  const m = MOMENTS[WORLD_ID][i], now = s.weather === 'pluie' || s.weather === 'orage' ? m.pluie : s.time >= EVENING ? m.soir : null
  if (now && visit % 2 === 0) return now
  return [LANDMARKS[WORLD_ID][i][1], m.encore][(now ? Math.floor(visit / 2) : visit) % 2]
}
const EVENING = 17 * 60
/** Un doigt touche le paysage. Rien si l'endroit est la réponse de l'énigme du jour : à chacun de la trouver. */
export function touchLandmark(s: GameState, x: number, y: number): { text: string; first: boolean } | null {
  const places = placesOf()
  let best = -1, gap = 1
  places.forEach((p, i) => { const d = Math.hypot(p.x - x, p.y - y) / (p.reach ?? 50); if (d <= gap) { gap = d; best = i } })
  if (best < 0 || places[best] === riddle(s)) return null
  const first = visits(s, best) === 0
  s.content.counters[key(best)] = visits(s, best) + 1
  if (first) s.gems += LANDMARK_GEMS
  const text = first ? LANDMARKS[WORLD_ID][best][0] : again(s, best, visits(s, best))
  return { text: `${places[best].place} · ${text}${first ? ` +${LANDMARK_GEMS} gemme, lieu ${landmarksSeen(s)} sur ${places.length}` : ''}`, first }
}
