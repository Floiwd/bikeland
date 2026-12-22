// Au fond du coffre : une fois par jour, en récoltant à la main, on trouve autre chose que des pièces.
import type { GameState } from '../state'

/** Dans l'ordre où on les trouve. Ajouter à la fin : la sauvegarde garde un rang. */
export const TILL_FINDS = [
  'Entre deux billets, un mot : « Gardez la monnaie, j’ai gardé le sourire. »',
  'Un bouton rouge. Il a été compté comme une pièce, sans méchanceté.',
  'Une dent de lait dans un mouchoir. La petite souris a dû se tromper d’adresse.',
  'Un jeton de caddie. Le caddie, lui, n’est jamais venu.',
  'Un billet plié en forme de vélo. Personne n’ose le dépenser.',
  'Une liste de courses : pain, beurre, courage.',
  'Un caillou en forme de cœur. Il pèse son poids.',
  'Un ticket de cinéma de 1994. Rang F, place 12. Le film était bien, c’est écrit derrière.',
  'Une clé. Elle n’ouvre rien ici, et tout le monde a essayé.',
  'Un dessin d’enfant : le parc, avec toi devant. Tu as sept doigts, et l’air ravi.',
  'Un numéro de téléphone, sans nom. On a appelé. C’était une pizzeria.',
  'Une pièce d’un pays lointain. Quelqu’un a donc fait tout ce chemin.',
  'Un reçu au dos duquel est écrit : « Dire à Paul que oui. » Si tu connais un Paul.',
  'Un bonbon à la menthe, collé à un billet de dix. Le billet sent très bon.',
  'Une photo d’identité. La personne a cligné des yeux. Elle est très réussie.',
  'Un poème de quatre vers sur les dérailleurs. Il en manque un, il a sauté.',
  'Un ressort. Depuis, rien ne grince, et c’est bien ce qui inquiète.',
  'Une carte postale jamais envoyée : « On rentre plus tard que prévu. »',
  'Une fève. Tu es donc, officiellement, à la tête d’un royaume.',
  'Le même bouton rouge. Il était sur le comptoir. Il est revenu tout seul.',
]
export const TILL_GEMS = 1
const num = (s: GameState, k: string) => (Number.isFinite(s.content.counters[k]) ? s.content.counters[k] : 0)
/** Après une récolte à la main : la trouvaille du jour, ou rien. */
export function tillFind(s: GameState): string {
  const n = num(s, 'coffre-n')
  if (n >= TILL_FINDS.length || num(s, 'coffre-jour') > s.totalDays) return ''
  s.content.counters['coffre-jour'] = s.totalDays + 1
  s.content.counters['coffre-n'] = n + 1
  s.gems += TILL_GEMS
  return `Au fond du coffre · ${TILL_FINDS[n]} +${TILL_GEMS} gemme`
}
