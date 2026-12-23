// Le livre des excuses : un rider tombé est prêt à tout expliquer, si on le touche avant la fin de sa descente.
import { WORLD_ID, type WorldId } from '../data'
import type { GameState, Rider } from '../state'
import { count } from './state'
import { tailorToday } from './tailored'

/** `img` : une scène de art/histoires. Les excuses gardent leur identifiant : l'ordre peut changer. */
export interface Excuse { id: string; name: string; img: string; text: string }
const TOLD: Excuse[] = [
  { id: 'vache', name: 'La vache', img: 'vache', text: 'Une vache me regardait. J’ai soutenu son regard. Elle a gagné.' },
  { id: 'ane', name: 'La priorité à droite', img: 'ane', text: 'Il y avait un âne. Il avait la priorité. Il me l’a expliqué longuement.' },
  { id: 'marmottes', name: 'Le sifflet', img: 'marmottes', text: 'On a sifflé, je me suis arrêté. C’était une marmotte. Elle recommence dès que quelqu’un passe.' },
  { id: 'champignons', name: 'Le cèpe', img: 'champignons', text: 'J’ai vu un cèpe énorme. J’ai plongé. Ce n’était pas un cèpe, c’était un caillou beige.' },
  { id: 'brouillard', name: 'Le brouillard', img: 'brouillard', text: 'Le brouillard s’est levé d’un coup. Oui, je sais, il fait soleil. Il s’est recouché.' },
  { id: 'gants', name: 'Le gant gauche', img: 'gants', text: 'J’avais deux gants droits. Du coup, j’ai tourné à droite. Deux fois.' },
  { id: 'moustiques', name: 'Le moucheron', img: 'moustiques', text: 'Un moucheron est entré dans mon œil. Nous avons paniqué tous les deux.' },
  { id: 'virage', name: 'Le virage déplacé', img: 'virage', text: 'Ce virage n’était pas là hier. Quelqu’un le déplace. J’ai des noms.' },
  { id: 'photo', name: 'La pose', img: 'photochute', text: 'J’ai aperçu un photographe. J’ai souri. Avec les deux mains.' },
  { id: 'drone', name: 'Le drone', img: 'drone', text: 'Un drone me suivait. J’ai fait coucou. On ne devrait jamais faire coucou.' },
  { id: 'burger', name: 'L’appel du midi', img: 'burgers', text: 'J’ai senti les burgers. Mon ventre a tourné, le vélo non.' },
  { id: 'chanson', name: 'La chanson', img: 'concert', text: 'J’avais une chanson dans la tête. Au refrain, on lève les bras. Tout le monde le sait.' },
  { id: 'cafe', name: 'Le café', img: 'cafetiere', text: 'Je n’avais pas bu mon café. Je le savais. Le vélo le savait. Seule la piste l’ignorait.' },
  { id: 'tutu', name: 'La banane', img: 'banane', text: 'Une banane m’a doublé. À vélo. Elle m’a dit bonjour. J’avais besoin de m’asseoir.' },
  { id: 'moustache', name: 'La moustache', img: 'moustache', text: 'J’ai perdu ma moustache en route. Je la cherchais. Ne posez pas de questions.' },
  { id: 'pelle', name: 'L’inspection', img: 'inspection', text: 'Je ne suis pas tombé. J’inspectais la terre. Elle est très bien, bravo. Un peu dure.' },
  { id: 'abeilles', name: 'L’abeille', img: 'essaim', text: 'Une abeille est montée dans mon casque. Je l’ai laissée conduire. Elle débute.' },
  { id: 'panneau', name: 'Le panneau', img: 'panneau', text: 'Le panneau disait « attention, regardez devant vous ». Je le lisais.' },
  { id: 'enfant', name: 'Le conseil', img: 'peur', text: 'Un enfant m’a dit que je roulais bien. Je me suis retourné pour dire merci. Voilà.' },
  { id: 'etoiles', name: 'Les étoiles', img: 'telescope', text: 'J’ai voulu voir les étoiles en plein jour. Ça a marché. J’en vois encore trois.' },
  { id: 'chien', name: 'Le bâton', img: 'chien', text: 'Un chien m’a apporté un bâton. En pleine descente. On ne refuse pas un bâton.' },
  { id: 'banc', name: 'Le banc', img: 'bancporte', text: 'Deux messieurs passaient avec un banc. Je me suis assis. C’était un malentendu.' },
  { id: 'miroir', name: 'Les affaires', img: 'maillots', text: 'J’ai vu mon maillot sur quelqu’un d’autre. Il lui allait mieux. J’ai perdu mes moyens.' },
  { id: 'duo', name: 'Le bonjour', img: 'topela', text: 'On m’a tendu la main pour un « tope là ». J’ai topé. Le vélo est parti sans moi.' },
  { id: 'motos', name: 'Le grand frère', img: 'motos', text: 'J’ai entendu un moteur derrière moi. C’était mon cœur.' },
  { id: 'sieste', name: 'La sieste', img: 'chaises', text: 'J’ai fermé les yeux une seconde. Elle était très confortable, cette seconde.' },
  { id: 'tresor', name: 'Le détecteur', img: 'detecteur', text: 'Quelqu’un cherchait du métal dans l’herbe. Il en a trouvé : moi, avec mon vélo.' },
  { id: 'arcenciel', name: 'L’arc-en-ciel', img: 'arcenciel', text: 'Je voulais passer sous l’arc-en-ciel. Il recule. Je déconseille.' },
  { id: 'montgolfieres', name: 'La montgolfière', img: 'montgolfieres', text: 'Une dame m’a salué depuis le ciel. J’ai regardé en haut. La terre l’a mal pris.' },
  { id: 'maries', name: 'Le bouquet', img: 'maries', text: 'La mariée a lancé son bouquet. Je l’ai eu ! Je vais donc me marier, et changer de guidon.' },
  { id: 'scolaire', name: 'Les vingt-quatre témoins', img: 'scolaire', text: 'Toute une classe a crié « plus vite ! ». On ne déçoit pas vingt-quatre enfants d’un coup.' },
  { id: 'retro', name: 'Le short', img: 'an-retro', text: 'Quelqu’un portait un short fluo. Je n’ai plus rien vu pendant cent mètres.' },
  { id: 'neige', name: 'Le flocon', img: 'neige', text: 'J’ai tiré la langue pour attraper un flocon. C’était un moustique. J’ai recraché, puis chuté.' },
  { id: 'puzzle', name: 'La carte', img: 'perdu', text: 'Je regardais la carte pour savoir où j’étais. Maintenant, je sais très précisément où je suis.' },
  { id: 'chaise', name: 'Le record', img: 'trophee', text: 'Je tentais le record de la plus longue glissade sur le dos. Vous avez bien noté la distance ?' },
  { id: 'cinema', name: 'La cascade', img: 'tournage', text: 'Je croyais qu’on filmait. J’ai fait la cascade en une prise. Il n’y avait personne. Je la referai.' },
]
/** Au canyon et sur l'île, la vache et la marmotte laissent la place aux voisins du coin. Mêmes identifiants. */
export const LOCAL_EXCUSES: Record<Exclude<WorldId, 'alpes'>, Record<string, Omit<Excuse, 'id'>>> = {
  canyon: {
    vache: { name: 'Le mustang', img: 'mustangcourse', text: 'Un mustang galopait à côté de moi. J’ai voulu faire la course. Lui, il regardait devant.' },
    marmottes: { name: 'La sonnette', img: 'crotale', text: 'J’ai entendu une sonnette, je me suis poussé. C’était un crotale. Très bien élevé, d’ailleurs.' },
    champignons: { name: 'Le virevoltant', img: 'virevoltants', text: 'Un virevoltant m’a coupé la route sans clignotant. J’ai relevé son numéro. Il n’en avait pas.' },
    neige: { name: 'La fleur', img: 'desert', text: 'Une fleur poussait au milieu de la piste. Je l’ai évitée. Elle va très bien, merci pour elle.' },
  },
  ile: {
    vache: { name: 'La tortue', img: 'tortue', text: 'Une tortue m’a doublé pendant que je refaisais mon lacet. L’orgueil a fait le reste.' },
    marmottes: { name: 'Le perroquet', img: 'perroquet', text: 'Quelqu’un a crié « freine ! ». C’était un perroquet. Il a trouvé ça très drôle, et il l’a répété.' },
    champignons: { name: 'Le défilé', img: 'crabes', text: 'Deux cents crabes traversaient. J’en ai laissé passer cent quatre-vingt-dix-neuf.' },
    neige: { name: 'La noix', img: 'cocotier', text: 'J’ai regardé la noix de coco, au cas où elle tomberait. Elle n’est pas tombée, elle.' },
  },
}
export const EXCUSES: Excuse[] = TOLD.map((x) => (WORLD_ID === 'alpes' ? x : { ...x, ...LOCAL_EXCUSES[WORLD_ID][x.id] }))
export const EXCUSE_DAILY = 2 // nouvelles excuses par jour
export const EXCUSE_GEMS = 1
export const EXCUSE_SAT = 8

const num = (s: GameState, key: string) => {
  const v = s.content.counters[key]
  return Number.isFinite(v) ? v : 0
}
export const hasExcuse = (s: GameState, id: string) => num(s, 'excuse:' + id) > 0
export const excusesHeard = (s: GameState) => EXCUSES.filter((x) => hasExcuse(s, x.id)).length
const heardToday = (s: GameState) => (num(s, 'excuse-jour') === s.totalDays ? num(s, 'excuse-nb') : 0)
/** Ce rider est tombé pendant cette descente et brûle de se justifier. */
export const hasStory = (s: GameState, r: Rider) =>
  r.phase === 'riding' && !!r.fell && !r.told && (bookFull(s) ? tailorToday(s) : heardToday(s) < EXCUSE_DAILY)
/** Tout le livre est entendu : les riders demandent qu'on leur souffle une excuse (tailored.ts). */
export const bookFull = (s: GameState) => excusesHeard(s) >= EXCUSES.length

/** Le rider à relever sous le doigt : on le vise un peu plus large, car il roule. */
export function fallenAt(s: GameState, x: number, y: number, reach: number): Rider | null {
  let best: Rider | null = null, d = reach * reach
  for (const r of s.riders) {
    if (!hasStory(s, r)) continue
    const k = (r.x - x) ** 2 + (r.y - 12 - y) ** 2
    if (k < d) { d = k; best = r }
  }
  return best
}
/** On l'aide à se relever, et il raconte. */
export function hearExcuse(s: GameState, r: Rider, rnd: () => number = Math.random): Excuse | null {
  if (!hasStory(s, r) || bookFull(s)) return null
  const left = EXCUSES.filter((x) => !hasExcuse(s, x.id))
  const x = left[Math.min(left.length - 1, Math.floor(rnd() * left.length))]
  const today = heardToday(s)
  s.content.counters['excuse-jour'] = s.totalDays
  s.content.counters['excuse-nb'] = today + 1
  count(s, 'excuse:' + x.id)
  r.told = true
  if (r.down) r.down = Math.min(r.down, 0.3)
  r.sat = Math.min(100, r.sat + EXCUSE_SAT)
  s.gems += EXCUSE_GEMS
  return x
}
