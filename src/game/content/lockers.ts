// « Les casiers d'Ondine », au spa : douze casiers, six paires à retrouver de mémoire. Chaque séance réussie vaut une confidence.
// Lu par l'album : ne rien importer de la simulation. Une nouvelle confidence va à la fin de WHISPERS.
import type { GameState } from '../state'
import { addJournal } from './state'

export const PAIRS = 6
export const LOCKER_REST = 3 // jours entre deux séances
export const LOCKER_CALM = 11 // coups pour la pleine récompense
export const LOCKER_GEMS = { calm: 2, later: 1 }
/** Ce que l'on oublie dans un casier. */
export const BELONGINGS: { img: string; name: string }[] = [
  { img: 'objets/lunettes', name: 'lunettes' }, { img: 'objets/montre', name: 'montre' }, { img: 'objets/chaussette', name: 'chaussette' }, { img: 'objets/canard', name: 'canard' },
  { img: 'objets/masque', name: 'masque' }, { img: 'objets/noeud', name: 'nœud papillon' }, { img: 'objets/moumoute', name: 'perruque' }, { img: 'objets/ourson', name: 'ourson' },
  { img: 'objets/cle', name: 'clé' }, { img: 'objets/escarpin', name: 'escarpin' }, { img: 'objets/chemise', name: 'chemise' }, { img: 'objets/harmonica', name: 'harmonica' },
  { img: 'souvenirs/bonnet', name: 'bonnet' }, { img: 'souvenirs/bouteille', name: 'bouteille' }, { img: 'souvenirs/collier', name: 'collier' }, { img: 'objets/gateau', name: 'gâteau' },
]
export interface Whisper { by: string; img: string; text: string }
export const WHISPERS: Whisper[] = [
  { by: 'Un mollet gauche', img: 'histoires/mollet', text: 'Il a demandé si l’on pouvait masser seulement lui. Le droit n’avait rien fait de la journée.' },
  { by: 'Une directrice de banque', img: 'histoires/banquiere', text: 'Elle vient pour ne prendre aucune décision pendant une heure. On lui choisit même sa serviette.' },
  { by: 'Un rider qui n’a peur de rien', img: 'histoires/bainfroid', text: 'Il a mis onze minutes à entrer dans le bain froid. Il en a passé trois à dire qu’il était bon.' },
  { by: 'Deux rivaux', img: 'histoires/rivaux', text: 'Ils se sont réconciliés dans la vapeur, sans se voir. En sortant, ils se sont reconnus. Trop tard, c’était fait.' },
  { by: 'Une chanteuse', img: 'histoires/chanteuse', text: 'Elle dit que la meilleure acoustique du parc est sous la douche numéro deux. Elle a fini par y donner un rappel.' },
  { by: 'Un comptable', img: 'histoires/comptable', text: 'Il a compté les gouttes du plafond. Il en manque une par minute. Il est reparti sans chercher pourquoi, et très fier.' },
  { by: 'Une grand-mère en palmes', img: 'histoires/palmes', text: 'Le bassin fait quatre mètres. Elle y a nagé un kilomètre. Elle a demandé où était le ravitaillement.' },
  { by: 'Un monsieur très bavard', img: 'histoires/bavard', text: 'Il s’est tu au bout de vingt minutes. Il a découvert qu’il aimait bien le bruit de l’eau. Il nous l’a raconté longtemps.' },
  { by: 'Une championne à l’arrêt', img: 'histoires/endormie', text: 'Elle avait peur de ne plus savoir s’arrêter. Elle s’est endormie avant la fin de la phrase.' },
  { by: 'Un jeune papa', img: 'histoires/jeunepapa', text: 'Il a demandé une heure de silence. À la moitié, il a sorti des photos. Toute la salle de repos connaît la petite.' },
  { by: 'Celui qui n’enlève pas son bonnet', img: 'histoires/deuxbonnets', text: 'Il l’a enlevé. Dessous, il y avait un deuxième bonnet. Ondine n’a rien dit, elle a l’habitude des pudeurs.' },
  { by: 'Ondine', img: 'histoires/ondine', text: 'Un soir, après la fermeture, elle est entrée dans l’eau avec son maillot de course. Elle a fait la planche. Elle a gagné.' },
]
const K = 'casier-'
const num = (s: GameState, k: string) => { const v = s.content.counters[K + k]; return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0 }
export const lockersDone = (s: GameState) => num(s, 'nb')
export const lockersHere = (s: GameState) => Object.values(s.lots).some((l) => l.building === 'spa' && l.buildLeft <= 0)
export const lockerWait = (s: GameState) => { const d = s.content.counters[K + 'jour']; return Number.isFinite(d) ? Math.max(0, Math.min(LOCKER_REST, d + LOCKER_REST - s.totalDays)) : 0 }
/** Douze casiers mélangés : des rangs de BELONGINGS, chacun deux fois. `rnd` : un hasard entre 0 et 1. */
export function shuffleLockers(rnd: () => number): number[] {
  const mix = (list: number[]) => { for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1));[list[i], list[j]] = [list[j], list[i]] } return list }
  const six = mix(BELONGINGS.map((_, i) => i)).slice(0, PAIRS)
  return mix([...six, ...six])
}
export interface Sorted { gems: number; turns: number; whisper: Whisper | null }
/** La séance est finie : `turns`, le nombre de fois où l'on a ouvert deux casiers. */
export function sortLockers(s: GameState, turns: number): Sorted | null {
  if (!lockersHere(s) || lockerWait(s) > 0 || !(turns >= PAIRS)) return null
  const n = lockersDone(s), whisper = WHISPERS[n] ?? null, gems = turns <= LOCKER_CALM ? LOCKER_GEMS.calm : LOCKER_GEMS.later
  s.content.counters[K + 'nb'] = n + 1
  s.content.counters[K + 'jour'] = s.totalDays
  s.gems += gems
  if (whisper) addJournal(s, `Confidence du spa : ${whisper.by.charAt(0).toLowerCase()}${whisper.by.slice(1)}`.replace('ondine', 'Ondine'), whisper.text, 'spa')
  return { gems, turns, whisper }
}
