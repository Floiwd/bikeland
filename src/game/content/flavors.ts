// « Le parfum du mois », au glacier : un parfum, un cœur, un dessus. Réunir ce que la personne demande, sans ce qu'elle ne supporte pas.
// Lu par l'album : ne rien importer de la simulation. Chaque demande doit avoir une solution (testé).
import type { GameState } from '../state'
import { addJournal } from './state'

export type Trait = 'frais' | 'doux' | 'acide' | 'fruité' | 'corsé' | 'croquant' | 'surprenant'
export interface Ingredient { name: string; traits: Trait[] }
export const LAYERS: { ask: string; list: Ingredient[] }[] = [
  { ask: 'Le parfum', list: [{ name: 'Vanille', traits: ['doux'] }, { name: 'Citron', traits: ['acide', 'frais'] }, { name: 'Chocolat noir', traits: ['corsé'] }, { name: 'Fraise', traits: ['fruité', 'doux'] }, { name: 'Menthe', traits: ['frais'] }] },
  { ask: 'Le cœur', list: [{ name: 'Caramel', traits: ['doux'] }, { name: 'Framboise', traits: ['fruité', 'acide'] }, { name: 'Basilic', traits: ['frais', 'surprenant'] }, { name: 'Café', traits: ['corsé'] }, { name: 'Poivre', traits: ['corsé', 'surprenant'] }] },
  { ask: 'Le dessus', list: [{ name: 'Biscuit', traits: ['croquant', 'doux'] }, { name: 'Noisettes', traits: ['croquant'] }, { name: 'Sucre pétillant', traits: ['croquant', 'surprenant'] }, { name: 'Zeste de citron', traits: ['acide', 'frais'] }, { name: 'Éclats de cacao', traits: ['croquant', 'corsé'] }] },
]
export interface Craving { who: string; img: string; say: string; want: [Trait, Trait, Trait]; never: Trait; cone: string; happy: string } // cone : le nom que prend le parfum
export const CRAVINGS: Craving[] = [
  { who: 'Un rider en nage', img: 'clients/en-nage', say: 'Du frais, de l’acide, et que ça croque ! Mais rien de doux, je m’endormirais.', want: ['frais', 'acide', 'croquant'], never: 'doux', cone: 'La Dernière Montée', happy: 'Il l’a finie avant de s’asseoir. Il est remonté à pied, exprès, pour la mériter une deuxième fois.' },
  { who: 'Une dame et son tricot', img: 'clients/tricot', say: 'Quelque chose de doux et de fruité, avec du croquant. Et sans surprise, merci, j’ai des aiguilles.', want: ['doux', 'fruité', 'croquant'], never: 'surprenant', cone: 'Maille à l’endroit', happy: 'Elle a tricoté un petit bonnet pour le cornet. Il a servi trente secondes. Luigi l’a gardé.' },
  { who: 'Un veilleur de nuit', img: 'clients/veilleur', say: 'Je commence dans dix minutes. Corsé, croquant, un peu doux quand même. L’acide, ça me fait cligner.', want: ['corsé', 'croquant', 'doux'], never: 'acide', cone: 'La Grande Ourse', happy: 'Il n’a pas fermé l’œil de la nuit. Il est revenu à l’aube, pour remercier, et dormir sur le banc.' },
  { who: 'Une critique très attendue', img: 'clients/critique', say: 'Surprenant, fruité, corsé. Si c’est doux, je m’en vais, et je l’écris.', want: ['surprenant', 'fruité', 'corsé'], never: 'doux', cone: 'L’Avis favorable', happy: 'Elle a posé son stylo. Il a fallu le lui rapporter au parking. L’article tient en un mot : « Encore. »' },
  { who: 'Deux frères, un seul cornet', img: 'clients/freres', say: 'Moi, fruité ! Moi, surprenant ! Et doux, on est d’accord. Et pas de goût corsé, c’est pour les papas.', want: ['fruité', 'surprenant', 'doux'], never: 'corsé', cone: 'Chacun son côté', happy: 'Ils ont commencé chacun par un bord. Ils se sont rejoints au milieu, et ils se sont serré la main.' },
  { who: 'Un dentiste en congé', img: 'clients/dentiste', say: 'Frais, acide, surprenant. Rien de croquant : je suis en vacances, je ne veux rien entendre.', want: ['frais', 'acide', 'surprenant'], never: 'croquant', cone: 'Le Fauteuil incliné', happy: 'Il a ouvert grand la bouche. Il a dit « aaah », tout seul, sans que personne le lui demande.' },
  { who: 'Une mariée pressée', img: 'clients/mariee', say: 'Doux, frais, fruité. Et surtout rien de croquant : la robe est blanche, les miettes voyagent.', want: ['doux', 'frais', 'fruité'], never: 'croquant', cone: 'Le Oui du premier coup', happy: 'Pas une tache. Elle est repartie en courant. Le marié en a eu une goutte sur la cravate, il dit que ça porte chance.' },
  { who: 'Un boxeur très poli', img: 'clients/boxeur', say: 'Corsé, acide, croquant, s’il vous plaît. Pas de frais : j’ai une dent qui se souvient de tout.', want: ['corsé', 'acide', 'croquant'], never: 'frais', cone: 'Le Dernier Round', happy: 'Il a gagné en trois coups de langue. Il a levé le bras de Luigi. Luigi n’est pas redescendu tout de suite.' },
  { who: 'Un poète', img: 'clients/poete', say: 'Doux comme un soir, corsé comme un adieu, surprenant comme un mardi. Le croquant gêne les silences.', want: ['doux', 'corsé', 'surprenant'], never: 'croquant', cone: 'Mardi soir', happy: 'Il a pleuré dans le cornet. Il paraît que ça allait très bien avec. Il a payé avec un poème, et un billet.' },
  { who: 'Une prof de sport', img: 'clients/prof', say: 'Allez ! Du frais, du fruité, du croquant ! Le doux, c’est après l’effort, et il n’y a pas d’après !', want: ['frais', 'fruité', 'croquant'], never: 'doux', cone: 'Dix de plus', happy: 'Elle a fait dix flexions avec le cornet à la main, sans une goutte par terre. La file a suivi le mouvement.' },
  { who: 'Une pompière en pause', img: 'clients/pompier', say: 'Corsé, croquant, surprenant. Pas de frais, je sais, c’est une glace. Mais le feu, moi, ça me manque.', want: ['corsé', 'croquant', 'surprenant'], never: 'frais', cone: 'La Sirène', happy: 'Elle a soufflé dessus, par réflexe. Elle a ri. Elle en a rapporté sept à la caserne, en roulant doucement.' },
  { who: 'Une petite fille très riche', img: 'clients/riche', say: 'J’ai deux euros ! Je veux doux, et fruité, et une surprise ! Et rien qui pique, l’acide, ça pique.', want: ['doux', 'fruité', 'surprenant'], never: 'acide', cone: 'Deux euros pile', happy: 'Elle a dit que c’était la meilleure du monde. Elle en a mangé trois dans sa vie. C’est une spécialiste.' },
]
export const FLAVOR_REST = 4 // jours entre deux parfums
export const FLAVOR_GEMS = { yes: 2, no: 1 }
export const LUIGI_NO = ['Sa grimace était polie. La mienne aussi.', 'Le chien a fini le cornet. Il n’est pas difficile, ça ne compte pas.', 'Ma grand-mère disait : on goûte, on rate, on recommence. Surtout la fin.']
const K = 'parfum-'
const num = (s: GameState, k: string) => { const v = s.content.counters[K + k]; return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0 }
export const flavorOpen = (s: GameState) => Object.values(s.lots).some((l) => l.building === 'glacier' && l.buildLeft <= 0)
export const flavorWait = (s: GameState) => { const d = s.content.counters[K + 'jour']; return Number.isFinite(d) ? Math.max(0, Math.min(FLAVOR_REST, d + FLAVOR_REST - s.totalDays)) : 0 }
export const onMenu = (s: GameState, i: number) => num(s, 'carte:' + i) > 0
export const menuCount = (s: GameState) => CRAVINGS.filter((_, i) => onMenu(s, i)).length
/** Qui attend au comptoir : d'abord ceux qu'on n'a pas encore contentés, chacun son tour. */
export function craving(s: GameState): Craving {
  const left = CRAVINGS.filter((_, i) => !onMenu(s, i)), list = left.length ? left : CRAVINGS
  return list[num(s, 'nb') % list.length]
}
export const traitsOf = (picks: number[]): Trait[] => [...new Set(LAYERS.flatMap((l, k) => l.list[picks[k]]?.traits ?? []))]
export const taste = (x: Craving, picks: number[]) => { const t = traitsOf(picks); return { missing: x.want.filter((w) => !t.includes(w)), upset: t.includes(x.never) } }
export interface Tasted { who: Craving; yes: boolean; first: boolean; text: string; note: string; gems: number }
export function serveFlavor(s: GameState, picks: number[]): Tasted | null {
  if (!flavorOpen(s) || flavorWait(s) > 0 || picks.length !== LAYERS.length || LAYERS.some((l, k) => !l.list[picks[k]])) return null
  const who = craving(s), i = CRAVINGS.indexOf(who), { missing, upset } = taste(who, picks), yes = !missing.length && !upset, first = yes && !onMenu(s, i), n = num(s, 'nb')
  s.content.counters[K + 'nb'] = n + 1
  s.content.counters[K + 'jour'] = s.totalDays
  const gems = yes ? FLAVOR_GEMS.yes : FLAVOR_GEMS.no
  s.gems += gems
  if (first) { s.content.counters[K + 'carte:' + i] = s.totalDays || 1; addJournal(s, `Au glacier : ${who.cone}`, who.happy, 'glacier') }
  const note = yes ? '' : [missing.length ? `Il manquait : ${missing.join(', ')}.` : '', upset ? `Et c’était trop ${who.never}.`.replace(/^Et c’était/, missing.length ? 'Et c’était' : 'C’était') : ''].filter(Boolean).join(' ')
  return { who, yes, first, text: yes ? who.happy : LUIGI_NO[n % LUIGI_NO.length], note, gems }
}
