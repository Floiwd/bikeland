// « Les coffres du Bellevue », à l'hôtel : Archibald a racheté les coffres d'un vieux palace, sans les combinaisons. Quatre dessins différents à déduire.
// Lu par l'album : ne rien importer de la simulation. Un nouveau coffre va à la fin de SAFES.
import type { GameState } from '../state'
import { addJournal } from './state'

export const SIGNS: { img: string; name: string }[] = [
  { img: 'ico-soleil', name: 'soleil' }, { img: 'ico-nuit', name: 'lune' }, { img: 'ico-orage', name: 'orage' },
  { img: 'ico-gemme', name: 'gemme' }, { img: 'ico-trophee-or', name: 'étoile' }, { img: 'ico-horloge', name: 'horloge' },
]
export const DIALS = 4
export const SAFE_REST = 4 // jours entre deux coffres
export const SAFE_FAST = 5 // essais pour la pleine récompense
export const SAFE_GEMS = { fast: 3, slow: 1 }
export interface Safe { room: number; item: string; img: string; text: string }
export const SAFES: Safe[] = [
  { room: 4, item: 'Une seule moufle', img: 'objets/moufle', text: 'Rangée dans du papier de soie, comme un bijou. Un mot : « L’autre est avec elle. »' },
  { room: 11, item: 'Un canard de bain', img: 'objets/canard', text: 'Il portait une étiquette : « Témoin principal ». Personne ne sait de quoi. Il n’a rien dit.' },
  { room: 7, item: 'Une clé d’un autre hôtel', img: 'objets/cle', text: 'Archibald a téléphoné là-bas. Ils ont une clé du Bellevue. L’échange a eu lieu sur une aire de repos.' },
  { room: 19, item: 'Un dentier en or', img: 'objets/dentier', text: 'Le client est parti sans payer, en juin 1961. Le coffre refermé, il n’a pas pu l’expliquer clairement.' },
  { room: 2, item: 'Une cloche muette', img: 'souvenirs/cloche', text: 'Quelqu’un avait décroché le battant, et noté : « Enfin. » C’était le voisin de la réception.' },
  { room: 15, item: 'Une chemise à fleurs', img: 'objets/chemise', text: 'Dans la poche, un billet : « À ne porter que le jour où je serai courageux. » Le pli n’a jamais été défait.' },
  { room: 8, item: 'Une perruque de secours', img: 'objets/moumoute', text: 'Le chanteur du grand salon en avait deux. Le public n’a jamais rien su. Le coffre, lui, a gardé le secret.' },
  { room: 21, item: 'Un disque sans titre', img: 'souvenirs/vinyle', text: 'On l’a écouté à la réception. Quarante minutes de pluie sur un toit. Trois clients ont prolongé leur séjour.' },
  { room: 5, item: 'Une boucle d’oreille', img: 'souvenirs/boucle', text: 'Et une liste de treize danseurs, tous barrés sauf un. À côté du dernier nom : « peut-être ».' },
  { room: 13, item: 'La carte d’un pays inventé', img: 'objets/carte', text: 'Deux enfants y ont passé tout un été de pluie. La capitale s’appelle Chambre-Treize.' },
  { room: 17, item: 'Un gâteau, très dur', img: 'objets/gateau', text: 'Avec une bougie jamais allumée. Archibald l’a allumée. On a chanté pour quelqu’un, on ne sait pas qui.' },
  { room: 12, item: 'Le registre du Bellevue', img: 'histoires/registre', text: 'La dernière page est vide, sauf une ligne : « Que la maison suivante soit gaie. » Archibald l’a posé sur le comptoir, ouvert.' },
]
const K = 'coffre-'
const raw = (s: GameState, k: string) => { const v = s.content.counters[K + k]; return Number.isFinite(v) ? Math.floor(v) : -1 }
export const safesOpened = (s: GameState) => Math.max(0, raw(s, 'nb'))
export const safesHere = (s: GameState) => Object.values(s.lots).some((l) => l.building === 'hebergement' && l.buildLeft <= 0)
export const safeWait = (s: GameState) => { const d = s.content.counters[K + 'jour']; return Number.isFinite(d) ? Math.max(0, Math.min(SAFE_REST, d + SAFE_REST - s.totalDays)) : 0 }
/** Le coffre du jour ; une fois les douze ouverts, Archibald remélange les cadrans et l'on recommence pour le plaisir. */
export const safeNow = (s: GameState): Safe => SAFES[safesOpened(s) % SAFES.length]

/** Toutes les combinaisons de quatre dessins différents. */
export const CODES: number[][] = (() => {
  const out: number[][] = [], add = (c: number[]) => { if (c.length === DIALS) out.push(c); else SIGNS.forEach((_, i) => { if (!c.includes(i)) add([...c, i]) }) }
  add([])
  return out
})()
export const codeNow = (s: GameState): number[] => CODES[(safesOpened(s) * 157 + 83) % CODES.length] // 157 : aucun code ne revient avant 360 coffres
/** Bien en place, et présents mais ailleurs. */
export const compare = (code: number[], guess: number[]): { here: number; else: number } => {
  const here = guess.filter((g, i) => code[i] === g).length
  return { here, else: guess.filter((g) => code.includes(g)).length - here }
}
/** Les essais du coffre en cours, gardés dans la partie : fermer la fenêtre n'efface rien. */
export function guesses(s: GameState): number[][] {
  const out: number[][] = []
  for (let k = 0; CODES[raw(s, 'e' + k)]; k++) out.push(CODES[raw(s, 'e' + k)])
  return out
}
export interface Cracked { open: Safe | null; gems: number; tries: number; first: boolean }
export function trySafe(s: GameState, guess: number[]): Cracked | null {
  const rank = CODES.findIndex((c) => c.join() === guess.join()), past = guesses(s), c = s.content.counters, code = codeNow(s)
  if (!safesHere(s) || safeWait(s) > 0 || rank < 0 || past.some((p) => p.join() === guess.join())) return null
  const tries = past.length + 1
  if (compare(code, guess).here < DIALS) { c[K + 'e' + past.length] = rank; return { open: null, gems: 0, tries, first: false } }
  const open = safeNow(s), n = safesOpened(s), first = n < SAFES.length, gems = tries <= SAFE_FAST ? SAFE_GEMS.fast : SAFE_GEMS.slow
  past.forEach((_, k) => { delete c[K + 'e' + k] })
  c[K + 'nb'] = n + 1
  c[K + 'jour'] = s.totalDays
  s.gems += gems
  if (first) addJournal(s, `Coffre de la chambre ${open.room} : ${open.item.charAt(0).toLowerCase()}${open.item.slice(1)}`, open.text, 'hebergement')
  return { open, gems, tries, first }
}
