// La fête du parc : au milieu de chaque saison, on compose une soirée pour un public précis. Bien le lire vaut une affiche.
import { levelOf } from '../data'
import type { GameState } from '../state'
import { PARTY_NEAR, inTurn } from './returning'
import { PARTY_TITLES } from './headlines'
import { addJournal, knowsWay } from './state'

export type Slot = 'musique' | 'repas' | 'clou'
export interface Choice { name: string; miss: string } // miss : ce qui se passe quand ce n'était pas la bonne idée
export const SLOTS: { id: Slot; label: string; choices: Choice[] }[] = [
  {
    id: 'musique', label: 'La musique', choices: [
      { name: 'La fanfare du village', miss: 'La fanfare a joué son grand succès. Elle n’en a qu’un, et il dure quarante minutes.' },
      { name: 'Une guitare près du feu', miss: 'La guitare était très douce. Si douce que personne n’a su qu’il y en avait une.' },
      { name: 'Un DJ sur la remorque', miss: 'Le DJ a monté le son. Trois personnes ont monté le chemin, pour s’éloigner.' },
    ],
  },
  {
    id: 'repas', label: 'Le repas', choices: [
      { name: 'Des crêpes à volonté', miss: 'Il reste cent quarante crêpes. Le conducteur de la navette dit qu’il va s’en occuper.' },
      { name: 'Les grandes grillades', miss: 'Les grillades attendaient. Dérailleur aussi. Un seul des deux est reparti déçu.' },
      { name: 'La soupe du potager', miss: 'La soupe était bonne. Personne ne l’a goûtée, mais elle sentait la bonne soupe.' },
    ],
  },
  {
    id: 'clou', label: 'Le clou de la soirée', choices: [
      { name: 'Un feu d’artifice', miss: 'Le feu d’artifice est parti pendant que tout le monde regardait ailleurs.' },
      { name: 'Une démonstration de sauts', miss: 'Le sauteur a volé très haut. Le public cherchait ses clés.' },
      { name: 'Une descente aux lampions', miss: 'La descente aux lampions a compté un seul lampion, et son propriétaire.' },
    ],
  },
]
/** `likes` : le bon choix de chaque colonne. Les trois phrases y mènent, dans le même ordre, sans le nommer. */
export interface Public { id: string; name: string; hints: [string, string, string]; likes: [number, number, number]; best: string }
export const PUBLICS: Public[] = [
  { id: 'familles', name: 'Les familles', hints: ['Le petit dernier ne lâche plus son tambour.', 'À table, tout ce qui n’est pas sucré finit sous la table.', 'Les enfants ne veulent pas regarder : ils veulent rouler.'], likes: [0, 0, 2], best: 'Quarante enfants, quarante lampions, et une crêpe retrouvée dans un casque. Ils se sont endormis en souriant dans les voitures.' },
  { id: 'ados', name: 'Les ados du lycée', hints: ['Ils disent qu’une musique sans basses, c’est une sonnerie.', 'Ils ont faim, très faim, et ils appellent les légumes « le décor ».', 'Ils veulent voir quelqu’un voler. Ils filmeront.'], likes: [2, 1, 1], best: 'Ils ont dit « pas mal ». Un traducteur assermenté confirme : c’était la plus belle soirée de leur vie.' },
  { id: 'aines', name: 'Le club des aînés', hints: ['Ils viennent pour bavarder, et ils veulent s’entendre.', 'Le docteur leur a parlé du sel, du sucre et du gras. Longtemps.', 'Une bonne chaise, une couverture, et le nez en l’air.'], likes: [1, 2, 0], best: 'Ils devaient rentrer à neuf heures. À minuit, ils réclamaient le bouquet final une deuxième fois.' },
  { id: 'clubs', name: 'Les clubs de VTT', hints: ['Chaque club a son hymne, et veut le chanter plus fort que l’autre, avec des cuivres.', 'Ils ont roulé quatre-vingts kilomètres. Ils mangeraient la table.', 'Ils passeront la soirée à commenter des trajectoires.'], likes: [0, 1, 1], best: 'Deux clubs rivaux ont chanté le même hymne. Personne ne se rappelle lequel.' },
  { id: 'amoureux', name: 'Les amoureux', hints: ['Il leur faut trois accords et un coin tranquille.', 'Une seule assiette pour deux, et du sucre sur le bout du nez.', 'Une balade côte à côte, pas trop éclairée.'], likes: [1, 0, 2], best: 'Deux demandes en mariage pendant la descente. Une troisième au stand de crêpes, mais elle visait la crêpe.' },
  { id: 'citadins', name: 'Les gens de la ville', hints: ['Sans bruit, ils n’arrivent pas à dormir.', 'Ils photographient les carottes qui ont encore de la terre.', 'Chez eux, il y a trop de toits pour allumer la moindre fusée.'], likes: [2, 2, 0], best: 'Ils ont trouvé cela « authentique », en dansant devant quatre enceintes. Trois cherchent déjà une maison ici.' },
  { id: 'village', name: 'Les gens du village', hints: ['Le maire joue du tuba. Il l’a rappelé deux fois.', 'Chacun a trop de courgettes et cherche à qui les donner.', 'Ils veulent te montrer leurs sentiers, lentement, avec les anecdotes.'], likes: [0, 2, 2], best: 'Le maire a joué du tuba jusqu’au bout du sentier. Le village a retrouvé son chemin rien qu’au son.' },
  { id: 'equipe', name: 'Ton équipe', hints: ['Ils veulent danser jusqu’à l’ouverture de demain.', 'Le snack les a mis au grill tout l’été. Ils ne veulent plus voir une saucisse.', 'Plus personne ne touche à un vélo ce soir. S’asseoir et lever la tête, voilà tout.'], likes: [2, 0, 0], best: 'La caissière a dansé sur la caisse. Le lendemain, tout le monde était à l’heure, avec des lunettes de soleil.' },
]
export const PARTY_DAY = 14
export const PREP_DAYS = 3 // le programme se choisit les jours 12, 13 et 14
export const PARTY_LEVEL = 3
export const PARTY_GEMS = [2, 5, 9, 15]
export const PARTY_DEMAND = [0, 3, 6, 10] // % d'affluence, trois jours
const TALK_DAYS = 3
export const POSTER = 3 // lampions pour gagner l'affiche

const num = (s: GameState, key: string) => {
  const v = s.content.counters['fete:' + key]
  return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0
}
const put = (s: GameState, key: string, v: number) => { s.content.counters['fete:' + key] = v }
/** Une saison d'un parc : un programme commencé dans l'ancien parc ne passe pas au nouveau. */
const seasonKey = (s: GameState) => s.prestige.count * 1000 + s.year

export const partyScore = (s: GameState, id: string) => Math.min(num(s, 'score:' + id), SLOTS.length)
export const hasPoster = (s: GameState, id: string) => partyScore(s, id) >= POSTER
export const posters = (s: GameState) => PUBLICS.filter((p) => hasPoster(s, p.id))
/** Le prochain public : le moins reçu, et d'abord ceux dont l'affiche manque. */
export const nextPublic = (s: GameState): Public =>
  PUBLICS.reduce((a, p) => { const rank = (x: Public) => num(s, 'recus:' + x.id) * 2 + (hasPoster(s, x.id) ? 1 : 0); return rank(p) < rank(a) ? p : a })

export const preparing = (s: GameState) => levelOf(s.xp) >= PARTY_LEVEL && s.day > PARTY_DAY - PREP_DAYS && s.day <= PARTY_DAY
/** Le programme en cours : le choix de chaque colonne, ou -1. */
export const program = (s: GameState): number[] =>
  SLOTS.map((x) => (num(s, 'saison') === seasonKey(s) ? Math.min(num(s, x.id), x.choices.length) - 1 : -1))
export const programReady = (s: GameState) => program(s).every((x) => x >= 0)

export function planParty(s: GameState, slot: Slot, choice: number): boolean {
  const def = SLOTS.find((x) => x.id === slot)
  if (!preparing(s) || !def?.choices[choice]) return false
  if (num(s, 'saison') !== seasonKey(s)) {
    for (const x of SLOTS) put(s, x.id, 0)
    put(s, 'saison', seasonKey(s))
  }
  put(s, slot, choice + 1)
  return true
}

export interface PartyReport { guests: Public; score: number; right: boolean[]; choices: number[]; text: string; img: string; day: number }
/** Le récit de la dernière fête, retrouvé à partir des compteurs. */
export function partyReport(s: GameState): PartyReport | null {
  const guests = PUBLICS[num(s, 'dernier') - 1]
  if (!guests) return null
  const choices = SLOTS.map((x) => Math.min(Math.max(num(s, 'joue:' + x.id), 1), x.choices.length) - 1)
  const right = choices.map((c, i) => c === guests.likes[i])
  const score = right.filter(Boolean).length
  const wrong = right.indexOf(false)
  return { guests, score, right, choices, text: wrong < 0 ? guests.best : SLOTS[wrong].choices[choices[wrong]].miss, img: score === 3 ? guests.id : score ? 'correcte' : 'plate', day: num(s, 'jour') }
}
/** On en parle encore les jours qui suivent. */
export const freshParty = (s: GameState) => { const r = partyReport(s); return r && s.totalDays >= r.day && s.totalDays - r.day <= TALK_DAYS ? r : null }

/** Chaque matin : annonce des préparatifs, puis récit de la fête le lendemain. */
export function tickParty(s: GameState) {
  if (preparing(s) && num(s, 'annonce') !== seasonKey(s)) {
    put(s, 'annonce', seasonKey(s))
    s.news.push({ title: inTurn(PARTY_TITLES, num(s, 'annonces')), text: `${inTurn(PARTY_NEAR, num(s, 'annonces')).replace('{x}', lower(nextPublic(s).name))} Compose la soirée du jour ${PARTY_DAY}${knowsWay(s) ? '' : ' dans Gestion, onglet Vie'}.`, img: 'fetes/preparation' })
    put(s, 'annonces', num(s, 'annonces') + 1)
  }
  if (s.day <= PARTY_DAY || !programReady(s)) return
  const guests = nextPublic(s)
  program(s).forEach((c, i) => put(s, 'joue:' + SLOTS[i].id, c + 1))
  put(s, 'dernier', PUBLICS.indexOf(guests) + 1)
  put(s, 'jour', s.totalDays)
  put(s, 'saison', 0) // le programme est joué
  const { score, text, img } = partyReport(s)!
  const first = score >= POSTER && !hasPoster(s, guests.id)
  put(s, 'recus:' + guests.id, num(s, 'recus:' + guests.id) + 1)
  put(s, 'score:' + guests.id, Math.max(partyScore(s, guests.id), score))
  s.gems += PARTY_GEMS[score]
  if (PARTY_DEMAND[score]) s.content.effects.push({ label: 'La fête fait parler', demand: PARTY_DEMAND[score], until: s.totalDays + TALK_DAYS - 1 })
  addJournal(s, `Fête du parc : ${lower(guests.name)}`, text, 'fetes/' + img)
  s.news.push({ title: score === 3 ? 'Une fête inoubliable' : score ? 'Une jolie fête' : 'Une fête très calme', text: `${text} ${score} bon${score > 1 ? 's' : ''} choix sur 3, +${PARTY_GEMS[score]} gemmes.${first ? ' Une affiche rejoint l’album.' : ''}`, img: 'fetes/' + img })
}
export const lower = (name: string) => name.charAt(0).toLowerCase() + name.slice(1)
