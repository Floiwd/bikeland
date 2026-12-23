// « Le colis volant » : tous les trois jours, à la tyrolienne, un élève roule sur le câble et lâche cinq colis au-dessus du parc.
// Un colis garde l'élan du vélo et se laisse pousser par le vent : on lâche toujours un peu avant.
import { isBuilt } from '../sim'
import type { GameState } from '../state'
import { PUMPERS } from './pump'
import { signReceipt } from './receipts'
import { HEAD_START } from './returning'

export const DROPS = 5
export const PARCEL_REST = 3 // jours entre deux tournées
/** Le décor, en pixels : largeur, hauteur du câble et du sol. */
export const WIDE = 640, CABLE = 126, GROUND = 398
const FALL = 520 // la pesanteur
const HANG = 40 // le colis pend sous le vélo
export const FALL_TIME = Math.sqrt((2 * (GROUND - CABLE - HANG)) / FALL)
const KEPT = 0.55 // la part de l'élan que le colis garde
export const NEAR_ENOUGH = 64, SPOT_ON = 24 // écart au milieu du bâtiment : livré, dans le mille

export interface Delivery { to: string; item: string; ask: string }
/** `to` : l'image du bâtiment ; `item` : l'objet, parmi les objets trouvés. */
export const DELIVERIES: Delivery[] = [
  { to: 'snack', item: 'rouleau', ask: 'Un rouleau à pâtisserie pour Momo. La pâte a des idées, il faut faire vite.' },
  { to: 'cafe', item: 'montre', ask: 'Une montre pour Gaspard. Son café infuse depuis hier.' },
  { to: 'atelier', item: 'cle', ask: 'Une clé pour Édouard. Ce n’est pas celle qu’il cherche, mais il cherchera mieux.' },
  { to: 'secours', item: 'ourson', ask: 'Un ourson pour le poste de secours. C’est lui le patient suivant.' },
  { to: 'camping', item: 'chausson', ask: 'Un chausson rose pour Aristide. L’autre est déjà arrivé, par la route.' },
  { to: 'observatoire', item: 'lunettes', ask: 'Des lunettes pour Aïssatou. Le télescope voit loin, elle voudrait voir près.' },
  { to: 'musee', item: 'dentier', ask: 'Un dentier pour Théodule. Il assure que c’est pour une vitrine.' },
  { to: 'boutique', item: 'noeud', ask: 'Un nœud papillon pour Josiane. Quelqu’un porte du jaune, c’est une urgence.' },
  { to: 'parcenfants', item: 'canard', ask: 'Un canard pour Marius. La mare est prête, il manquait l’habitant.' },
  { to: 'hebergement', item: 'gateau', ask: 'Un gâteau pour la chambre 12. Il faudrait que la bougie reste allumée.' },
  { to: 'photo', item: 'moumoute', ask: 'Une moumoute pour Irma. Le client avait « tout prévu sauf le vent ».' },
  { to: 'ecole', item: 'nain', ask: 'Un nain de jardin pour Kévin. Il fera le piquet dans le slalom.' },
  { to: 'lavage', item: 'chaussette', ask: 'Une chaussette bleue pour Colette. Elle avait deviné la couleur sous la boue.' },
  { to: 'resto', item: 'sandwich', ask: 'Un sandwich entamé pour Gontran. Il veut savoir qui a osé.' },
  { to: 'spa', item: 'masque', ask: 'Un masque et un tuba pour Ondine. Le bain froid est plus profond que prévu.' },
  { to: 'glacier', item: 'cactus', ask: 'Un cactus pour Luigi. Il cherche encore le quatrième parfum.' },
  { to: 'scene', item: 'flute', ask: 'Une flûte pour Cyprien. Le flûtiste est là, mais il est venu les mains vides.' },
]

const dice = (n: number) => { const x = Math.sin((n + HEAD_START * 500) * 63.71 + 8.1) * 27182.8183; return x - Math.floor(x) }
export interface Leg extends Delivery { x: number; speed: number; wind: number } // x : le milieu du bâtiment ; wind : positif vers la droite, en pixels par seconde
/** Les cinq passages du jour : de plus en plus vite, avec un vent qui forcit. */
export function round(day: number): Leg[] {
  const start = Math.floor(day / PARCEL_REST) * DROPS
  return Array.from({ length: DROPS }, (_, i) => {
    const gust = i === 0 ? 0 : (15 + i * 11) * (dice(day * 5 + i) < 0.5 ? -1 : 1)
    return { ...DELIVERIES[(start + i) % DELIVERIES.length], x: Math.round(270 + 260 * dice(day * 9 + i * 3)), speed: 170 + 16 * i, wind: gust }
  })
}
/** Où touche le sol un colis lâché à l'endroit `x`. */
export const landsAt = (leg: Leg, x: number) => x + (leg.speed * KEPT + leg.wind) * FALL_TIME
/** Où se trouve un colis, `t` secondes après avoir été lâché en `x`. */
export const flying = (leg: Leg, x: number, t: number) => ({ x: x + (leg.speed * KEPT + leg.wind) * t, y: CABLE + HANG + (FALL * t * t) / 2 })
export type Drop = 'mille' | 'livre' | 'rate'
/** `x` : l'endroit du lâcher, ou rien si le colis est resté accroché. */
export function dropped(leg: Leg, x: number | null): Drop {
  const off = x === null ? 999 : Math.abs(landsAt(leg, x) - leg.x)
  return off <= SPOT_ON ? 'mille' : off <= NEAR_ENOUGH ? 'livre' : 'rate'
}
export const POINTS: Record<Drop, number> = { mille: 2, livre: 1, rate: 0 }
export const TOP = DROPS * POINTS.mille
export const parcelGems = (points: number) => (points >= 9 ? 4 : points >= 6 ? 3 : points >= 4 ? 2 : points >= 2 ? 1 : 0)

const num = (s: GameState, k: string) => { const v = s.content.counters['colis-' + k]; return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0 }
const today = (s: GameState) => Math.abs(Math.floor(s.totalDays))
export const parcelOpen = (s: GameState) => isBuilt(s, 'tyrolienne')
/** Jours avant la prochaine tournée, 0 si c'est aujourd'hui. */
export const parcelWait = (s: GameState) => { const last = num(s, 'jour'); return last ? Math.max(0, Math.min(PARCEL_REST, last - 1 + PARCEL_REST - today(s))) : 0 }
export const parcelCount = (s: GameState) => num(s, 'livres')
export const parcelBest = (s: GameState) => Math.min(TOP, num(s, 'record'))
const HELLO: Record<string, string> = {
  suzon: 'Si je vise mon frère, ça compte ?',
  bastien: 'Un fil, un vélo, cinq livraisons. C’est exactement mon lundi.',
  fanny: 'Ne me dis pas de regarder en bas. Ah. C’est le principe.',
  aldebert: 'D’habitude, j’envoie en recommandé. Ici, c’est la gravité qui signe.',
  honorine: 'J’ai lancé des crêpes toute ma vie. Un colis, c’est une crêpe pliée.',
}
export const courier = (s: GameState) => { const p = PUMPERS[(num(s, 'tournees') + 3) % PUMPERS.length]; return { id: p.id, name: p.name, hello: HELLO[p.id] } }

/** Ce que Zacharie dit à la fin : tout raté, quelques-uns, presque tous, parfait. */
export const POSTED: string[][] = [
  ['La forêt a reçu beaucoup de courrier. Elle ne répond jamais.', 'Personne n’a été livré, personne n’a été touché. On retient le deuxième point.', 'J’ai fait le petit « ah » poli. Cinq fois.'],
  ['Des colis arrivés, des colis partis explorer. C’est la nature du colis.', 'Lâche plus tôt : l’élan fait le reste, et le vent signe le reçu.', 'Une partie du courrier est au sommet d’un arbre. Il est très bien informé, maintenant.'],
  ['Presque tout est à bon port. Le reste a trouvé un meilleur port.', 'Beau travail. J’ai vérifié le harnais trois fois, je n’ai pas eu besoin de vérifier les colis.', 'Même le facteur a levé les yeux. Il a retiré sa casquette.'],
  ['Tout au bon endroit. J’ai oublié d’avoir le vertige.', 'Un sans-faute. Il y a un tampon pour ça. Je vais fabriquer le tampon.', 'Parfait ! La poste a appelé. Elle voulait savoir comment on fait, sans timbre.'],
]
export interface ParcelEnd { points: number; sent: number; gems: number; record: boolean; text: string; thanks: number } // thanks : les nouveaux mots de remerciement
export function finishParcels(s: GameState, drops: Drop[]): ParcelEnd | null {
  if (!parcelOpen(s) || parcelWait(s)) return null
  const list = drops.slice(0, DROPS), points = list.reduce((n, d) => n + POINTS[d], 0), sent = list.filter((d) => d !== 'rate').length
  const gems = parcelGems(points), record = points > parcelBest(s), c = s.content.counters, lines = POSTED[points >= 9 ? 3 : points >= 5 ? 2 : points ? 1 : 0]
  c['colis-jour'] = today(s) + 1
  c['colis-tournees'] = num(s, 'tournees') + 1
  c['colis-livres'] = parcelCount(s) + sent
  if (record) c['colis-record'] = points
  s.gems += gems
  const thanks = round(today(s)).filter((l, i) => list[i] && list[i] !== 'rate' && signReceipt(s, l.to, list[i] === 'mille')).length
  return { points, sent, gems, record, thanks, text: lines[Math.floor(today(s) / PARCEL_REST) % lines.length] }
}
