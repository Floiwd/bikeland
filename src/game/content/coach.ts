// Le coureur parrainé : il choisit son entraînement avec toi avant chaque course, et téléphone après.
import type { Style } from '../data'
import type { GameState } from '../state'
import { MORE_CALLS } from './coach2'
import { PROS, formatOf, type Pro } from './races'

export const STYLES: Style[] = ['flow', 'saut', 'technique']
export const TRAIN_FULL = 8 // points de qualité pour la prochaine course
export const TRAIN_AGAIN = 4 // le même travail deux fois de suite rapporte moins
/** Ce que chaque coureur dit : à la signature, après un podium, après une course ratée. Même ordre que PROS (testé). */
export const VOICES: [name: string, hello: string, podium: string, miss: string][] = [
  ['Noa Lambert', 'Je me lève à 6 h 04, je mange à 6 h 11, je gagne à 16 h. On va bien s’entendre.', 'Podium à l’heure prévue. J’avais réglé une alarme.', 'J’ai eu quatre secondes de retard sur mon planning. J’ai refait le planning.'],
  ['Jules Ferrand', 'Avec moi, c’est le podium ou le buisson. Je t’enverrai des photos dans les deux cas.', 'Tu as vu ? Pas de buisson ! Enfin, un petit, après la ligne.', 'J’ai trouvé un très beau buisson. On a parlé longtemps, lui et moi.'],
  ['Inès Caron', 'Montre-moi tes rochers. Pas la piste : les rochers. La piste, c’est ce qu’il y a entre.', 'Le troisième rocher à gauche m’a souri. Tout s’est joué là.', 'C’était trop lisse. J’ai besoin de cailloux, pas d’un tapis de salon.'],
  ['Sam Okafor', 'Je casse deux chaînes par semaine. J’espère que ta signature couvre les chaînes.', 'J’ai appuyé. La montagne a reculé. Podium.', 'La chaîne a lâché. Le guidon aussi. Moralement, je suis intact.'],
  ['Lou Garnier', 'Super ! J’ai déjà prévenu ma mère, mes voisins et la dame de la boulangerie.', 'Podium ! J’ai souri si fort que j’ai avalé un moucheron. Excellent moucheron.', 'Chute au deuxième virage, mais la vue était superbe. Je recommande ce virage.'],
  ['Matteo Bruni', 'Mes freins sont comme neufs. Je les ai depuis six ans.', 'On m’a demandé où j’avais freiné. Je n’ai pas compris la question.', 'J’ai freiné une fois. Une seule. Voilà ce qui arrive.'],
  ['Ava Lindqvist', 'J’ai mesuré ton contrat. Il est incliné de deux millimètres. Je signe quand même.', 'J’ai manqué la trajectoire idéale de trois centimètres. Je suis presque contente.', 'Un centimètre à droite, et tout change. Je pars reconnaître ce centimètre.'],
  ['Kenji Mori', 'J’ai une figure sans nom, sans plan et sans assurance. Merci de ta confiance.', 'Les juges ont demandé ce que c’était. Je leur ai demandé aussi.', 'La figure existe à moitié. L’autre moitié a fini dans les spectateurs.'],
  ['Rafa Ortiz', 'Je ne lâche rien. Même ce stylo, je le garde.', 'On me voyait loin derrière. J’ai entendu. J’ai accéléré.', 'Ce n’est pas fini. La course, si. Mais ce n’est pas fini.'],
  ['Elsa Brun', 'Ton virage du bas a bougé de dix centimètres depuis l’an dernier. Je l’ai félicité.', 'Je connaissais chaque virage, et eux aussi me connaissaient. Belle réunion de famille.', 'Un virage m’a menti. Je sais lequel. Il le sait aussi.'],
  ['Tom Ricard', 'Je suis déjà parti. On signe en route ?', 'Devant au départ, devant au milieu, et à la fin aussi, pour changer !', 'Parti trop tôt. De chez moi. J’avais oublié le vélo.'],
  ['Maya Petit', 'C’est mon premier parrainage ! Est-ce qu’il faut que je me coiffe ?', 'Quelqu’un m’a demandé un autographe ! J’ai signé son sandwich, il n’avait que ça.', 'J’ai appris beaucoup. Surtout le goût de la terre. Prochaine fois, le podium.'],
  ['Björn Halvorsen', 'Il fait beau, chez vous. Je suis désolé pour vous.', 'Podium malgré le soleil. Chez moi, on appelle cela de l’acclimatation.', 'Trop sec. Mes pneus ont pleuré, c’était la seule humidité de la journée.'],
  ['Zélie Moreau', 'Je chante en descendant. Dis-moi ton air préféré, je le placerai dans un virage.', 'J’ai tenu la note jusqu’à la ligne ! Le public a repris le refrain.', 'J’ai oublié les paroles au troisième virage. Tout s’est enchaîné, sauf moi.'],
  ['Dario Conti', 'Je salue toujours le public en l’air. Prévois du public. L’air, je m’en charge.', 'J’ai salué à gauche, à droite, et j’ai même vu la piste. Ciao, podium !', 'J’ai salué une dame très élégante. L’atterrissage s’est fait sans moi.'],
  ['Naomi Clarke', 'Je gagne d’un pneu. Toujours. Mon docteur m’a demandé d’arrêter, pour son cœur.', 'D’un pneu, encore ! Il faut dire que je les choisis larges.', 'Il a manqué un pneu. J’en ai commandé un plus long.'],
  ['Pablo Reyes', 'Ne t’inquiète pas si tu ne me vois pas au départ. Regarde plutôt l’arrivée.', 'J’en ai doublé tellement que j’ai arrêté de dire bonjour.', 'Parti dernier, arrivé dans les derniers. J’ai été très régulier.'],
  ['Solène Dubois', 'J’ai resserré ta table, ta chaise et ton imprimante pendant que tu lisais.', 'Crevaison au premier virage, réparée au deuxième. Il restait du temps.', 'J’ai réparé quatre vélos pendant la course. Aucun n’était le mien.'],
]

const num = (s: GameState, key: string) => {
  const v = s.content.counters['coach:' + key]
  return Number.isFinite(v) ? v : 0
}
/** La finale du jour est partie : plus de pronostic ni d'entraînement à changer, le classement se voit en direct (raceLive.ts). */
export const finalStarted = (s: GameState) => {
  const c = s.competition
  return !!c && !c.done && c.day === s.totalDays && s.content.counters['direct:jour'] === s.totalDays
}
export const protege = (s: GameState): Pro | null => PROS.find((p) => p.name === s.content.championship.sponsored) ?? null
/** L'entraînement choisi pour la prochaine course, ou rien (0 dans la sauvegarde : pas encore choisi). */
export const training = (s: GameState): Style | null => (protege(s) ? STYLES[num(s, 'choix') - 1] ?? null : null)
export const trainGain = (s: GameState, st: Style) => (STYLES[num(s, 'dernier') - 1] === st ? TRAIN_AGAIN : TRAIN_FULL)
export function setTraining(s: GameState, st: Style): boolean {
  if (!protege(s) || finalStarted(s) || !STYLES.includes(st)) return false
  s.content.counters['coach:choix'] = STYLES.indexOf(st) + 1
  return true
}
/** Les professionnels au départ : ton coureur avec le bénéfice de son entraînement. */
export function startList(s: GameState): Pro[] {
  const who = protege(s), st = training(s)
  if (!who || !st) return PROS
  return PROS.map((p) => (p === who ? { ...p, skill: { ...p.skill, [st]: p.skill[st] + trainGain(s, st) } } : p))
}
const voice = (name: string) => VOICES.find((v) => v[0] === name)
export const helloOf = (name: string) => voice(name)?.[1] ?? ''
/** Le coup de fil après la course. L'entraînement est consommé : il faudra en choisir un autre. */
export function phoneCall(s: GameState, order: Pro[]): { title: string; text: string } | null {
  const who = protege(s)
  if (!who) return null
  const place = order.findIndex((p) => p.name === who.name) + 1
  const c = s.content.counters
  c['coach:dernier'] = num(s, 'choix')
  c['coach:choix'] = 0
  c['coach:place'] = place
  const v = voice(who.name)
  c['coach:appels'] = num(s, 'appels') + 1
  // après une course ratée, il dit ce qu'il fallait travailler
  const w = formatOf(s.competition?.format).weights, asked = STYLES.reduce((a, b) => (w[b] > w[a] ? b : a))
  return v ? { title: `${who.name} au téléphone`, text: `« ${called(s, who.name, place)} »${place > 3 ? ` ${LESSON[asked]}` : ''}` } : null
}
/** Ce que la course ratée demandait le plus. */
export const LESSON: Record<Style, string> = {
  flow: 'Cette course se jouait sur le flow : pense à l’entraîner quand ce format reviendra.',
  saut: 'Cette course se jouait dans les sauts : pense à les entraîner quand ce format reviendra.',
  technique: 'Cette course se jouait sur la technique : pense à l’entraîner quand ce format reviendra.',
}
/** Son mot sur la dernière course : jamais le même deux courses de suite. */
function called(s: GameState, name: string, place: number): string {
  const v = voice(name)!, more = MORE_CALLS[name]
  const list = place <= 3 ? [v[2], ...more.podium] : [v[3], ...more.miss]
  return list[Math.max(0, num(s, 'appels') - 1) % list.length]
}
/** Ce que ton coureur dit en ce moment : son mot d'arrivée, puis celui de sa dernière course. */
export function lastWord(s: GameState): string {
  const who = protege(s), v = who && voice(who.name)
  if (!v) return ''
  const place = num(s, 'place')
  return place === 0 ? v[1] : called(s, who.name, place)
}
export function resetCoach(s: GameState) {
  for (const k of ['choix', 'dernier', 'place', 'appels']) s.content.counters['coach:' + k] = 0
}
