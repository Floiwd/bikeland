// La carte au trésor : une énigme par jour, dont la réponse est un endroit peint sur la carte. On cherche avec le doigt, en « froid, tiède, chaud ».
import { WORLD_ID, levelOf, type WorldId } from '../data'
import type { GameState } from '../state'
import { addJournal } from './state'
import { SEQUELS } from './treasure2'
import { thirdHunt } from './treasure3'

/** `x`, `y` : l'endroit à toucher ; `help` : un second indice après quelques essais ; `page` : ce que raconte la boîte trouvée. */
export interface Riddle { x: number; y: number; reach?: number; clue: string; help: string; place: string; page: string }
/** `who` commence par « de » ou « d’ ». */
export interface Hunt { who: string; intro: string; riddles: Riddle[]; end: string; prize: string }

export const HUNTS: Record<WorldId, Hunt> = {
  alpes: {
    who: 'd’Anatole, facteur à vélo en 1923',
    intro: 'En changeant une planche de la caisse, on a trouvé une carte déchirée. Elle est signée Anatole, facteur à vélo, 1923.',
    riddles: [
      { x: 375, y: 403, reach: 60, place: 'Le lac', clue: 'Je suis bleu, je ne descends jamais, et la montagne se coiffe devant moi.', help: 'Une piste porte mon nom et me frôle.', page: '« 3 mai 1923. Livré une lettre au pêcheur. Il l’a lue, il a rougi, il est tombé à l’eau. Je crois que c’était une réponse. »' },
      { x: 335, y: 1481, place: 'La cabane du bord de route', clue: 'Le village a de grandes maisons. Moi, je suis la plus petite, seule de l’autre côté de la route.', help: 'Regarde tout en bas, à droite de la route qui arrive au parc.', page: '« 12 juin. La petite maison ne reçoit jamais de courrier. Je lui ai écrit moi-même. Elle a répondu ! »' },
      { x: -204, y: 150, place: 'Le rocher pointu', clue: 'Un chapeau de pierre posé dans les prés, du côté où le soleil se couche. Personne n’est venu le réclamer.', help: 'À gauche du sommet, au milieu de l’herbe.', page: '« 30 juillet. Monté jusqu’au rocher pour une carte postale. Il n’y avait pas de boîte aux lettres. Il y avait la vue. »' },
      { x: 754, y: 1471, reach: 60, place: 'Le torrent', clue: 'Je descends jour et nuit, sans vélo et sans frein, et je n’arrive jamais en retard.', help: 'On m’entend en bas à droite de la carte, entre les rochers.', page: '« 8 août. Sauté le torrent avec les colis. Presque tous. Une choucroute est partie vers la mer. »' },
      { x: 1004, y: 921, reach: 60, place: 'L’épingle de la vieille route', clue: 'Je suis une épingle, et je n’ai jamais tenu un ourlet. Le bitume me connaît, le parc non.', help: 'Suis le bord droit de la carte, vers le milieu.', page: '« 2 septembre. Dans l’épingle, j’ai croisé celle à qui j’écrivais depuis juin. Elle venait se plaindre du facteur. »' },
      { x: 404, y: -71, reach: 60, place: 'Le dernier rocher', clue: 'Je suis le dernier caillou avant le ciel. Tes pistes commencent à mes pieds.', help: 'Juste au-dessus du départ des pistes.', page: '« 21 octobre. Elle a dit oui, tout en haut. J’enterre ici ma sonnette : je n’ai plus besoin de prévenir que j’arrive. »' },
    ],
    end: 'Le coffre est plein de lettres jamais livrées, et d’une sonnette en laiton. Le facteur d’aujourd’hui a promis de finir la tournée.', prize: 'sonnette',
  },
  canyon: {
    who: 'de June Calloway, prospectrice en 1884',
    intro: 'Sous une latte de la caisse dormait une carte déchirée. Au dos, une signature : June Calloway, 1884, « l’or est lourd, le vélo aussi ».',
    riddles: [
      { x: -54, y: 1257, place: 'Le château d’eau', clue: 'Quatre pattes, un gros ventre, et je ne bois jamais ce que je garde.', help: 'Je dépasse des toits du village, en bas à gauche.', page: '« 4 mars 1884. Arrivée en ville sur mon grand vélo. Le shérif a demandé où était le cheval. J’ai dit : dedans. »' },
      { x: 411, y: 407, place: 'L’arche de la piste', clue: 'Un pont que personne n’a bâti. Aujourd’hui, une de tes pistes passe dessous.', help: 'En plein milieu des pistes, cherche un trou dans la roche.', page: '« 19 mars. Passée sous l’arche sans baisser la tête. Chapeau perdu. Sans jeu de mots. »' },
      { x: -125, y: 650, reach: 70, place: 'La rivière à sec', clue: 'J’ai un lit et je n’y dors plus. Il me reste mes pierres bleues.', help: 'À l’ouest des pistes, dans le creux du canyon.', page: '« 2 avril. Tamisé la rivière pendant six jours. Trouvé une pépite, deux bottes et un homme très poli. »' },
      { x: 404, y: 1471, reach: 60, place: 'La route', clue: 'Un long ruban sombre avec un trait au milieu. June ne m’a pas connu : de son temps, j’étais de la poussière.', help: 'Tous tes visiteurs arrivent par moi, tout en bas.', page: '« 11 avril. L’homme poli s’appelle Walt. Il fabrique des selles. Il dit que la mienne est une honte. »' },
      { x: -139, y: 0, reach: 70, place: 'La grande arche de l’ouest', clue: 'Une porte immense, sans maison et sans clé, du côté où le soleil se couche.', help: 'Il y en a deux au loin. Choisis celle de gauche.', page: '« 7 mai. Des bandits à la porte de pierre. Ils voulaient l’or. Ils ont essayé le vélo. Ils sont repartis à pied, en boitant. »' },
      { x: 425, y: -129, reach: 80, place: 'La table du sommet', clue: 'Une table où cent géants pourraient dîner. Personne n’a jamais débarrassé.', help: 'Lève les yeux au-dessus du départ des pistes.', page: '« 1er juin. Walt m’a offert une selle neuve, là-haut. J’ai pleuré. C’était le vent. Je laisse tout ici, sauf lui. »' },
    ],
    end: 'De l’or, un peu. Des fers à cheval, beaucoup. Et la selle de Walt, qui va encore très bien. L’or est allé au musée du village, la selle reste au parc.', prize: 'selle',
  },
  ile: {
    who: 'de la capitaine Coralie, pirate en 1719',
    intro: 'Un perroquet a laissé tomber une carte déchirée devant la caisse. Elle est signée Coralie, capitaine et pirate, 1719.',
    riddles: [
      { x: 342, y: 350, place: 'La cascade des pistes', clue: 'Je tombe toute la journée, juste à côté d’une piste, et personne ne me relève.', help: 'Cherche un filet blanc entre tes pistes, vers le haut.', page: '« Jour 1. Jetée l’ancre. Lavé l’équipage sous la cascade. L’eau a changé de couleur, l’équipage aussi. »' },
      { x: 339, y: 1328, reach: 60, place: 'Le pont', clue: 'J’ai un pied sur chaque rive et je ne me mouille jamais.', help: 'La route de la caisse vers le village passe par moi.', page: '« Jour 5. Pas encore de pont ici. Traversé à la nage, avec le coffre. Mauvaise idée. Recommencé sans le coffre. »' },
      { x: 54, y: 1512, reach: 70, place: 'Le port', clue: 'Nous dormons attachés, nous hochons la tête toute la nuit, et nous sentons le poisson.', help: 'Tout en bas, devant le village.', page: '« Jour 9. Le village nous a pris pour des touristes. Nous avons eu des colliers de fleurs. Difficile de faire peur, avec ça. »' },
      { x: -161, y: 250, reach: 70, place: 'La grande cascade de l’ouest', clue: 'Ma petite sœur coule entre les pistes. Moi, je suis la grande, et je saute trois fois.', help: 'Loin à gauche de la carte, dans la falaise.', page: '« Jour 14. Caché le trésor derrière la grande cascade. Oublié derrière laquelle. »' },
      { x: 704, y: -280, reach: 105, place: 'Le volcan qui fume', clue: 'Je fume depuis toujours. Personne n’ose me dire d’arrêter.', help: 'Pas celui des pistes : l’autre, à l’horizon.', page: '« Jour 20. Mon second dit que la montagne fume parce qu’elle réfléchit. Il est allé réfléchir avec elle. Il est revenu bronzé. »' },
      { x: 396, y: -36, reach: 80, place: 'Le cratère', clue: 'Un bol géant, sans soupe, posé au-dessus du départ de tes pistes.', help: 'Tout en haut du volcan où l’on roule.', page: '« Jour 28. Descendu le volcan sur deux roues de charrette. Le plus beau jour de ma vie. Je laisse l’or ici, je garde les roues. »' },
    ],
    end: 'Des coquillages, trois pièces, et une couronne faite de maillons dorés. Les savants cherchent encore pourquoi une pirate de 1719 avait une chaîne de vélo.', prize: 'couronne',
  },
}
export const hunt = HUNTS[WORLD_ID]
export const sequel = SEQUELS[WORLD_ID]
export const third = thirdHunt(WORLD_ID, [...hunt.riddles, ...sequel.riddles])
export const TREASURE_LEVEL = 4
export const SEQUEL_AFTER = 3 // jours entre le premier coffre et la deuxième carte
export const CLUE_GEMS = 3
export const CHEST_GEMS = 25
const REACH = 50 // rayon par défaut, en unités de la carte
const HELP_AFTER = 4 // essais avant le second indice
export const TREASURE_KEY = 'tresor-' + WORLD_ID // clé du souvenir gagné

const num = (s: GameState, key: string) => {
  const v = s.content.counters['tresor:' + key]
  return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0
}
export const cluesFound = (s: GameState) => Math.min(num(s, 'pas'), hunt.riddles.length)
export const secondClues = (s: GameState) => Math.min(num(s, 'pas2'), sequel.riddles.length)
export const thirdClues = (s: GameState) => Math.min(num(s, 'pas3'), third.riddles.length)
export const treasureDone = (s: GameState) => cluesFound(s) >= hunt.riddles.length
export const hasMap = (s: GameState) => levelOf(s.xp) >= TREASURE_LEVEL || cluesFound(s) > 0
/** La carte en cours : la première, celle cachée sous le coffre, puis celle du double fond. `key` termine le nom de ses compteurs. */
export function currentHunt(s: GameState): { hunt: Hunt; found: number; key: '' | '2' | '3' } {
  const last = thirdClues(s)
  if (last > 0 || (treasureDone(s) && secondClues(s) >= sequel.riddles.length && Math.abs(s.totalDays - num(s, 'jour2')) >= SEQUEL_AFTER)) return { hunt: third, found: last, key: '3' }
  const second = secondClues(s)
  const opened = treasureDone(s) && (second > 0 || Math.abs(s.totalDays - num(s, 'jour')) >= SEQUEL_AFTER)
  return opened ? { hunt: sequel, found: second, key: '2' } : { hunt, found: cluesFound(s), key: '' }
}
/** L'énigme à résoudre aujourd'hui : une par jour, rien une fois le coffre ouvert. */
export function riddle(s: GameState): Riddle | null {
  if (!hasMap(s)) return null
  const { hunt: h, found, key } = currentHunt(s)
  return found >= h.riddles.length || (found > 0 && num(s, 'jour' + key) === s.totalDays) ? null : h.riddles[found]
}
export const helped = (s: GameState) => num(s, 'essais') >= HELP_AFTER

export type Dig = { found: false; say: string } | { found: true; riddle: Riddle; gems: number; chest: Hunt | null }
/** Un doigt cherche ici. `before` : distance de l'essai précédent, pour dire si on s'approche. */
export function dig(s: GameState, x: number, y: number, before: number | null): (Dig & { dist: number }) | null {
  const now = riddle(s)
  if (!now) return null
  const dist = Math.hypot(now.x - x, now.y - y)
  if (dist > (now.reach ?? REACH)) {
    s.content.counters['tresor:essais'] = num(s, 'essais') + 1
    const heat = dist < 140 ? 'Brûlant !' : dist < 280 ? 'Chaud.' : dist < 520 ? 'Tiède.' : 'Froid.'
    const way = before === null || Math.abs(before - dist) < 15 ? '' : dist < before ? ' Tu t’approches.' : ' Tu t’éloignes.'
    return { found: false, say: heat + way, dist }
  }
  const c = s.content.counters
  const { hunt: h, found, key } = currentHunt(s)
  c['tresor:pas' + key] = found + 1
  c['tresor:jour' + key] = s.totalDays
  c['tresor:essais'] = 0
  const chest = found + 1 >= h.riddles.length ? h : null, gems = chest ? CHEST_GEMS : CLUE_GEMS
  s.gems += gems
  if (chest) {
    if (!key) s.content.seen[TREASURE_KEY] = s.totalDays
    addJournal(s, key === '3' ? 'Le trésor de dans dix ans' : key ? 'Le double fond du trésor' : 'Le trésor est retrouvé', h.end, 'tresor/coffre-' + WORLD_ID)
  }
  return { found: true, riddle: now, gems, chest, dist }
}

/** La carte est découverte une seule fois ; ensuite, un mot chaque matin où une énigme attend serait de trop. */
export function announceTreasure(s: GameState) {
  const { hunt: h, key } = currentHunt(s)
  if (!riddle(s) || num(s, 'annonce' + key)) return
  s.content.counters['tresor:annonce' + key] = 1
  s.news.push({ title: key === '3' ? 'Une troisième carte, de ta main' : key ? 'Une deuxième carte au trésor !' : 'Une carte au trésor !', text: `${h.intro} La première énigme t’attend dans Gestion, onglet Vie.`, img: 'tresor/carte', hint: true })
}
