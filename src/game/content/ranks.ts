// Ce que l'on dit du parc à chaque niveau : un surnom qui grandit, et la preuve que ça se sait.
import { WORLD_ID } from '../data'
import { ranksHere } from './ranksHere'

export interface Rank { level: number; name: string; word: string }
export const RANKS: Rank[] = ranksHere([
  { level: 1, name: 'Un champ avec une idée', word: 'Pour l’instant, seuls les corbeaux sont au courant.' },
  { level: 2, name: 'Le bon coin du village', word: 'Le boulanger en parle. Le boulanger parle de tout, mais quand même.' },
  { level: 3, name: 'La sortie du dimanche', word: 'Les gens commencent à dire « on y va ? » sans préciser où.' },
  { level: 4, name: 'La fierté de la vallée', word: 'La route a son panneau. Il est un peu de travers, comme la route.' },
  { level: 5, name: 'Le parc dont on parle', word: 'Quelqu’un a prétendu y être venu avant tout le monde. Ils sont déjà quarante.' },
  { level: 6, name: 'Le détour qui vaut la peine', word: 'Le GPS te propose tout seul. Il insiste, même.' },
  { level: 7, name: 'Le repaire des mordus', word: 'On reconnaît tes habitués à leurs mollets et à leur bonne humeur.' },
  { level: 8, name: 'L’adresse qu’on se refile', word: 'Un rider a refusé de dire où il avait roulé. Son maillot l’a trahi.' },
  { level: 9, name: 'La carte postale du coin', word: 'Ton parc est au présentoir de la gare, entre le chaton et le coucher de soleil.' },
  { level: 10, name: 'Le grand parc', word: 'Plus personne ne dit « le petit parc ». Même ceux qui l’aimaient bien petit.' },
  { level: 11, name: 'La capitale du virage', word: 'Une école d’ingénieurs a mesuré tes virages. Elle a repris une deuxième part de tarte.' },
  { level: 12, name: 'Le rêve des écoliers', word: 'À la question du métier, trois enfants ont répondu : « Le bike park. »' },
  { level: 13, name: 'Le terrain des champions', word: 'Les pros viennent sans prévenir, avec de fausses moustaches.' },
  { level: 14, name: 'L’institution', word: 'Un ancien prétend que le parc était là avant la montagne.' },
  { level: 15, name: 'La légende locale', word: 'On raconte déjà des histoires fausses à ton sujet. C’est le début de la gloire.' },
  { level: 16, name: 'La légende tout court', word: 'Un car est venu de l’autre bout du pays. Le chauffeur est resté.' },
  { level: 18, name: 'Le chapitre du guide', word: 'Le guide de la région te consacre douze pages. Le château en a une.' },
  { level: 20, name: 'La montagne qui sourit', word: 'Vue d’avion, elle a l’air de sourire. Les pilotes font le détour.' },
  { level: 25, name: 'Le pèlerinage', word: 'Tout rider doit y venir une fois. Beaucoup ne se souviennent plus laquelle était la première.' },
  { level: 30, name: 'Le mythe', word: 'Des gens tombent amoureux ici, puis reviennent montrer l’endroit à leurs enfants.' },
  { level: 40, name: 'L’éternel', word: 'Un petit-fils a posé la même question que son grand-père, au même guichet.' },
  { level: 50, name: 'Celui dont on ne revient pas pareil', word: 'Personne ne sait l’expliquer. Tout le monde hoche la tête.' },
], WORLD_ID)
export const rankOf = (level: number) => RANKS.reduce((a, r) => (r.level <= level ? r : a), RANKS[0])
/** Le nouveau surnom gagné entre deux niveaux, s'il y en a un. */
export const newRank = (from: number, to: number) => { const r = rankOf(to); return r.level > from ? r : null }
