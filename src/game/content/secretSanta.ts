// Le Père Noël secret de l'équipe : du 22 décembre au 3 janvier, un paquet de plus par jour réel. On lit l'étiquette, on devine qui l'a offert.
// Les paquets en retard s'ouvrent à la suite ; tout recommence l'hiver suivant.
import type { BuildingId } from '../data'
import type { GameState } from '../state'
import { GIFTS, giftIndex } from './holidays'
import { STAFF } from './staff'
import { addJournal } from './state'

export const SANTA_FIRST = 7 // le huitième cadeau de l'arbre, le 22 décembre
export const SANTA_GEMS = { first: 2, second: 1, last: 10 }
export interface Parcel { to: string; label: string; from: BuildingId | null; others: BuildingId[]; back: string }
/** Dans l'ordre des jours. `from` nul : tout le monde a participé, chaque réponse est bonne. */
export const PARCELS: Parcel[] = [
  { to: 'Maurice', from: 'boutique', others: ['cafe', 'camping'], label: 'Une écharpe cousue main. Un bout est nettement plus long que l’autre. C’est une signature.',
    back: 'Josiane fait semblant de compter ses cintres. Maurice porte l’écharpe à la caisse, avec le côté long dans la poche.' },
  { to: 'Josiane', from: 'lavage', others: ['photo', 'glacier'], label: 'Un tablier d’un blanc impossible. Dans la poche, un escargot en chocolat, avec un petit panneau.',
    back: 'Colette a mis trois jours à obtenir ce blanc. Josiane n’ose pas porter le tablier. Elle a mangé le panneau.' },
  { to: 'Colette', from: 'snack', others: ['resto', 'ebike'], label: 'Un bocal de sauce fermé par un cadenas. Sur le mot : « Pour ce soir. Personne ne se couche le ventre vide. »',
    back: 'Momo n’a jamais donné sa sauce à personne. Il a donné le bocal, puis la clé, puis il est parti très vite.' },
  { to: 'Momo', from: 'cafe', others: ['resto', 'tyrolienne'], label: 'Un sachet qui réveille toute la pièce à travers le papier. Quelqu’un a dessiné dessus un cœur, ou une paire de lunettes.',
    back: 'C’est le mélange du père de Gaspard. Momo en a bu une tasse. Il a servi quarante burgers en dix minutes.' },
  { to: 'Gaspard', from: 'location', others: ['atelier', 'ecole'], label: 'Un vieux guidon devenu portemanteau. Il tire un peu à gauche. Une étiquette dit : « Il s’appelle Bruno. »',
    back: 'Titouan donne un prénom à tout ce qui a eu une roue. Bruno porte déjà deux tabliers et un chapeau.' },
  { to: 'Titouan', from: 'atelier', others: ['musee', 'lavage'], label: 'Une boîte à outils complète, rangée par taille. Par taille, pas par couleur. C’est souligné deux fois.',
    back: 'Édouard a vérifié chaque clé avant de l’offrir. Titouan a promis de ne rien déranger. Il a déjà déplacé la douze.' },
  { to: 'Édouard', from: 'musee', others: ['hebergement', 'observatoire'], label: 'Une clé à molette de 1902, sur un coussin de velours. Sur le carton : « Merci de ne pas toucher. Sauf vous. »',
    back: 'Théodule l’a sortie de la vitrine lui-même, avec des gants. Édouard l’a essayée. Elle serre encore mieux que les siennes.' },
  { to: 'Théodule', from: 'photo', others: ['boutique', 'spa'], label: 'Un cadre. On y voit un homme de dos qui époussette un petit vélo. Il sourit, cela se devine aux oreilles.',
    back: 'Irma l’avait prise en novembre, sans rien dire. Théodule l’a accrochée dans la salle. Il a mis une étiquette, puis il l’a enlevée.' },
  { to: 'Irma', from: 'observatoire', others: ['ecole', 'cafe'], label: 'Une petite lampe rouge et une carte dessinée de mémoire. Au dos : « Pour travailler dans le noir, nous aussi. »',
    back: 'Aïssatou et Irma ont passé la soirée dehors, lampe éteinte. L’une cherchait la bonne pose, l’autre la bonne étoile.' },
  { to: 'Aïssatou', from: 'glacier', others: ['snack', 'camping'], label: 'Un pot à garder au froid, au lait et au miel. Il est livré avec une toute petite cloche.',
    back: 'C’est le parfum Nonna, bien sûr. Aïssatou a sonné la cloche une fois. Luigi l’a entendue depuis le camion.' },
  { to: 'Luigi', from: 'spa', others: ['resto', 'location'], label: 'Un bon pour une heure de calme, une serviette chaude comprise. C’est écrit si petit que cela ressemble à un chuchotement.',
    back: 'Ondine a réservé la meilleure salle. Luigi a tenu quarante minutes sans parler. C’est son record, il l’a raconté pendant deux heures.' },
  { to: 'Ondine', from: 'caisse', others: ['tyrolienne', 'photo'], label: 'Un forfait pour la vie, tamponné, en règle. Prix payé : quatre boutons. Le rouge n’y est pas, il est gardé ailleurs.',
    back: 'Maurice a fait la monnaie sur ses propres boutons. Ondine a rangé le forfait près de son genou droit, celui qui le mérite.' },
  { to: 'toi', from: null, others: ['caisse', 'atelier', 'snack'], label: 'Le dernier paquet porte ton nom. Dedans, une clé du parc et une photo. L’étiquette a été signée, raturée, puis signée encore.',
    back: 'Bien vu, et tous les autres aussi. Ils se sont mis à dix-huit. Sur la photo, personne ne regarde l’objectif : ils te cherchaient.' },
]
/** Ce que contient le paquet. */
export const parcelImg = (i: number) => `noel/secret${i}`
const K = 'pere-noel:'
const num = (s: GameState, k: string) => { const v = s.content.counters[K + k]; return Number.isFinite(v) && v > 0 ? Math.floor(v) : 0 }
/** L'hiver en cours, compté par l'année de son mois de décembre. */
const winter = (now: Date) => now.getFullYear() - (now.getMonth() < 6 ? 1 : 0)
export const santaDone = (s: GameState, now: Date) => (num(s, 'hiver') === winter(now) ? Math.min(num(s, 'fait'), PARCELS.length) : 0)
/** Combien de paquets sont déjà sous l'arbre aujourd'hui ; 0 hors des dates. */
export const santaOut = (now: Date) => { const i = giftIndex(now); return i < SANTA_FIRST ? 0 : Math.min(i - SANTA_FIRST + 1, PARCELS.length) }
export const santaNext = (s: GameState, now: Date) => { const i = santaDone(s, now); return s.totalDays >= 3 && i < santaOut(now) ? i : -1 }
/** Trois noms, dans un ordre qui change d'un paquet à l'autre. */
export function suspects(i: number): BuildingId[] {
  const { from, others } = PARCELS[i], list = from ? [from, ...others] : others, k = (i * 2 + 1) % list.length
  return [...list.slice(k), ...list.slice(0, k)]
}
export interface Unwrapped { i: number; ok: boolean; from: BuildingId | null; gems: number }
export function guessSanta(s: GameState, now: Date, id: BuildingId): Unwrapped | null {
  const i = santaNext(s, now)
  if (i < 0 || !suspects(i).includes(id)) return null
  const p = PARCELS[i], ok = !p.from || p.from === id
  const gems = p.from ? (ok ? SANTA_GEMS.first : SANTA_GEMS.second) : SANTA_GEMS.last
  s.content.counters[K + 'hiver'] = winter(now)
  s.content.counters[K + 'fait'] = i + 1
  s.gems += gems
  addJournal(s, p.from ? `Père Noël secret : de ${STAFF[p.from]!.name}, pour ${p.to}` : 'Père Noël secret : pour toi', p.back, parcelImg(i))
  return { i, ok, from: p.from, gems }
}
export const SANTA_DAYS = GIFTS.length - SANTA_FIRST
