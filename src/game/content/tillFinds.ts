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
  // la suite : Paul, la petite souris et le bouton rouge ont chacun leur histoire, dans cet ordre
  'Une réponse, au dos d’un autre reçu : « Oui à quoi ? Signé : Paul. »',
  'Un papier plié en quatre : « Ici la petite souris. Rendez la dent, j’ai un reçu. »',
  'Le bouton rouge, avec du fil passé dedans. Il cherche une veste, maintenant.',
  'Un trombone déplié en forme de guidon. Quelqu’un a beaucoup attendu.',
  'Un plan du parc dessiné de mémoire. Tout y est, sauf le chemin du retour.',
  '« Oui à la question de samedi », dit le reçu suivant. Paul ne vient donc pas le samedi.',
  'Une étiquette : « Fragile ». Elle n’est collée sur rien. On a tout manipulé doucement.',
  'Une minuscule pièce posée sur un minuscule mot : « Pour la dent. Merci. S. »',
  'Un ticket de vestiaire, numéro 7. Le bouton rouge était dessous.',
  'Une aile de papillon en papier. Elle bat encore un peu, quand on ouvre le tiroir.',
  'Un mot de Paul : « Quelle question ? Je suis là tous les jours sauf le samedi. »',
  'Un sablier de jeu de société. On l’a retourné. Personne n’ose dire que c’est fini.',
  'Une recette de crêpes, avec une ligne barrée : « sucre ». Et dessous : « SUCRE ».',
  'Une moitié de billet de tombola. Le lot est peut-être très content sans nous.',
  'Un reçu, d’une écriture serrée : « Veux-tu descendre la bleue avec moi ? »',
  'Un reçu entier rempli par Paul : « Oui. Oui, oui. Oui. Et l’addition, s’il te plaît. »',
  'Un bon pour un câlin, valable jusqu’en 2031. Le caissier l’a mis de côté.',
  'Le bouton rouge n’est plus là. Le tiroir a l’air vide, d’un coup.',
  'Une plume blanche, très propre. L’oiseau a payé et n’a pas attendu.',
  'Une photo floue de deux casques côte à côte. Au dos : « La bleue. P. et l’autre. »',
  'Un lacet neuf. Un seul. Quelque part, quelqu’un marche en rond.',
  'Une carte de fidélité pleine, d’un salon de coiffure pour chiens. Dérailleur nie tout.',
  'Un clou de girofle. C’est peut-être une avance sur une compote.',
  'Un dessin : une souris en casque, sur un tout petit vélo. Il est signé, en tout petit.',
  'Une veste a payé un café. Il y avait un bouton rouge dessus, bien cousu.',
  'Un horaire de bus d’une ville qui n’existe pas. Il y a un départ à 14 h 05.',
  'Une question sans réponse : « Et toi, tu descends quand ? » On te la transmet.',
  'Un faire-part. Paul et l’autre se marient. Ils demandent si la bleue est libre le samedi.',
  'Une dragée, un ruban, un reçu : « Merci pour le tiroir. »',
  'Rien. Pour la première fois, il n’y avait que des sous. On a tous trouvé ça triste.',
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
