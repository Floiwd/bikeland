// Les partenaires des contrats : six personnes qui signent, reviennent, et finissent par faire partie du décor.
// Lu par contracts.ts, donc par state.ts : ce fichier ne doit rien importer de la simulation.
import type { ContractKind } from '../contracts'
import type { GameState } from '../state'
import { MORE_MISS, inTurn } from './returning'

export interface Partner {
  who: string
  job: string
  /** ce qu'il dit en proposant : première fois, puis après un, trois et six contrats réussis */
  offers: [string, string, string, string]
  /** pendant le contrat : en bonne voie, ou en retard */
  ahead: string
  behind: string
  /** contrat réussi, raconté une fois chacun puis en boucle */
  wins: [string, string, string]
  miss: string
  /** ce qu'on retient de lui dans le carnet d'adresses */
  note: string
}
/** Le contrat finit ce soir, tout près du but : le partenaire laisse deux jours de plus. */
export const GRACE: Record<ContractKind, string> = {
  riders: 'Bernadette a retrouvé une boîte de dépliants sous l’escalier. « Il me faut deux jours pour les distribuer. Vous ne bougez pas. »',
  recette: 'Maître Gonzague regarde l’horloge, puis le cochon, puis l’horloge. « Elle avance de deux jours. Je l’ai toujours dit. »',
  satisfaction: 'Constance a remis sa moustache. « Je ne suis pas encore passée, officiellement. Je passerai dans deux jours. »',
  groupes: 'Fabio a déchiré le calendrier. « Mon ami, chez moi, la semaine a neuf jours ! Allez, encore deux ! »',
  courses: 'Zazie a crevé en venant chercher les prototypes. Les quatre roues. « Deux jours de réparation, au moins. Quel dommage ! » Elle range un clou.',
  sentiers: 'Athéna s’est endormie sur le contrat. Ursule refuse de la déranger. « Deux jours, pas plus. Elle a le sommeil léger. »',
}
export const PARTNERS: Record<ContractKind, Partner> = {
  riders: {
    who: 'Bernadette', job: 'Office du tourisme',
    offers: [
      'J’ai huit mille dépliants dans mon garage et mon mari voudrait y remettre la voiture. Aidez-moi.',
      'Il me reste quatre mille dépliants. La voiture rentre, mais pas les portières.',
      'Les gens me demandent le chemin de votre parc avant celui des toilettes. C’est historique.',
      'J’ai fait refaire le plan de la région. Vous êtes au milieu. Le village est dans un coin.',
    ],
    ahead: 'Je n’ai plus un seul dépliant à la gare. Continuez !',
    behind: 'J’ai mis un dépliant sous chaque essuie-glace. Même sur le tracteur.',
    wins: [
      'Bernadette a compté les cars elle-même, avec un sifflet. Son mari a récupéré la moitié du garage.',
      'Elle a encadré le dernier dépliant de la première édition. Il y a une faute dessus, elle y tient.',
      'Elle est passée au guichet et a payé sa place. « Je voulais voir ce que je raconte depuis des mois. »',
    ],
    miss: 'Bernadette remballe ses dépliants. « Ils ne se périment pas, vous savez. Moi non plus. »',
    note: 'Elle connaît tous les horaires de car par cœur, y compris ceux qui n’existent plus.',
  },
  recette: {
    who: 'Maître Gonzague', job: 'Banque du Cochon d’or',
    offers: [
      'Je ne souris jamais pendant les heures de bureau. Le cochon, lui, fait ce qu’il veut.',
      'Vos chiffres sont corrects. J’emploie rarement ce mot deux fois dans l’année.',
      'Le cochon vous réclame. J’ai prétexté un rendez-vous d’affaires.',
      'J’ai mis votre photo dans mon portefeuille. À côté des billets. C’est la meilleure place.',
    ],
    ahead: 'Le cochon a pris du poids. C’est bon signe.',
    behind: 'Le cochon sonne creux. Je vous le dis avec la retenue d’usage.',
    wins: [
      'Gonzague a vérifié l’addition trois fois, puis il a desserré son nœud papillon d’un centimètre.',
      'Il a souri. Une cliente a filmé la scène, mais personne au village ne veut la croire.',
      'Il a loué un vélo « pour en évaluer l’amortissement ». On l’a entendu crier de joie dans la verte.',
    ],
    miss: 'Gonzague referme son dossier. « Une perte de temps est encore une dépense. Celle-ci était agréable. »',
    note: 'Le cochon s’appelle Intérêt. Il est nourri tous les soirs, d’une seule pièce.',
  },
  satisfaction: {
    who: 'Constance', job: 'Fédération de cyclisme',
    offers: [
      'Je viendrai sans prévenir, avec un chronomètre et une fausse moustache. Faites comme si de rien n’était.',
      'Personne n’a remarqué la moustache. Je vais essayer le chapeau.',
      'Votre équipe me salue par mon prénom quand je suis déguisée. Je travaille encore ce point.',
      'J’envoie les autres parcs visiter le vôtre. Ils reviennent avec des carnets pleins et un peu de jalousie.',
    ],
    ahead: 'J’ai chronométré les sourires. Vous tenez le rythme.',
    behind: 'Au snack, un monsieur a soupiré onze fois. J’ai noté les onze.',
    wins: [
      'Constance a posé la plaque elle-même, au niveau à bulle. Puis elle a retiré sa moustache pour la photo.',
      'Son rapport tient en une ligne : « J’y suis restée après la fermeture. »',
      'Elle a emmené ses neveux en dehors de toute inspection. Elle a quand même noté la crêpe : dix-neuf sur vingt.',
    ],
    miss: 'Constance range son sifflet. « Tout était presque bien. C’est le mot presque qui m’a retenue. »',
    note: 'Elle possède sept déguisements. L’équipe les reconnaît tous et n’ose pas le lui dire.',
  },
  groupes: {
    who: 'Fabio', job: 'Agences de voyage',
    offers: [
      'Mon ami ! J’ai vendu votre parc à des gens qui cherchaient la mer. Ils sont ravis, ne changez rien !',
      'Le dernier groupe chante encore dans le car. Le chauffeur demande une prime.',
      'J’ai un circuit de dix jours. Il y a neuf jours chez vous et une cathédrale.',
      'J’ai appelé mon agence comme votre parc. L’avocat dit que c’est flatteur. Enfin, c’est moi l’avocat.',
    ],
    ahead: 'Ils m’envoient des cartes postales ! À moi ! Je les ai déposés ce matin !',
    behind: 'Mon ami, un groupe, c’est comme un soufflé : on s’en occupe, ou il retombe.',
    wins: [
      'Fabio a pleuré, embrassé tout le monde, puis raté le car de son propre groupe.',
      'Il a offert une chemise à fleurs à chaque membre de l’équipe. Le mécano n’enlève plus la sienne.',
      'Pour ses propres vacances, il pouvait partir n’importe où dans le monde. Il a réservé ici, à côté du snack.',
    ],
    miss: 'Fabio hausse les épaules. « On dira que c’était l’aventure. Les gens paient plus cher pour l’aventure ! »',
    note: 'Il a égaré trois groupes dans sa carrière. Deux ont ouvert un restaurant là où il les avait laissés.',
  },
  courses: {
    who: 'Zazie', job: 'Marque de vélos',
    offers: [
      'Je dessine des vélos, mais personne ne les casse assez vite pour que j’apprenne. Vous organisez des courses ?',
      'Le cadre a tenu. Je suis un peu déçue, donc j’ai enlevé cent grammes.',
      'Les pilotes réclament les réglages de votre piste. Je leur ai répondu que ça se mérite.',
      'Le nouveau modèle porte le nom de votre parc. Il est rapide et il aime la boue.',
    ],
    ahead: 'J’ai trois pages de notes et une fourche tordue. Super semaine !',
    behind: 'Mes prototypes prennent la poussière. Ils préfèrent la boue.',
    wins: [
      'Zazie a récupéré un pédalier fendu et l’a tenu en l’air comme un trophée.',
      'Elle s’est teint une mèche aux couleurs du parc. « C’est du papier de contrat, mais en cheveux. »',
      'Elle a pris le départ sur son propre prototype. Avant-dernière, et déjà en train de dessiner le suivant.',
    ],
    miss: 'Zazie remet les prototypes dans la camionnette. « Pas grave. Je vais les jeter du toit de l’atelier. »',
    note: 'Sa boucle d’oreille est une vraie clé de huit. Elle a déjà dépanné quatre riders avec.',
  },
  sentiers: {
    who: 'Ursule', job: 'Gardes des sentiers',
    offers: [
      'Un sentier, c’est comme une chouette. Si on l’entend se plaindre, c’est qu’on arrive trop tard.',
      'Athéna a dormi sur votre panneau de départ. Elle ne dort pas n’importe où.',
      'J’ai montré vos rigoles à mes apprentis. Il y en a un qui a pris des photos des rigoles.',
      'Je prends ma retraite l’an prochain. Je le dis tous les ans, mais cette fois je sais où j’irai marcher.',
    ],
    ahead: 'La terre sent bon après votre passage. C’est rare.',
    behind: 'J’ai compté les ornières. Athéna aussi, et elle en a trouvé plus.',
    wins: [
      'Ursule a planté sa plume de chapeau au bord de la piste. Chez les gardes, cela vaut une médaille.',
      'Athéna a fait trois fois le tour du sommet sans un bruit. « Elle applaudit », a traduit Ursule.',
      'Elle a laissé son vieux râteau contre la cabane, avec un mot : « Il connaît le métier. »',
    ],
    miss: 'Ursule caresse Athéna. « La forêt met cent ans à pousser. On peut bien attendre dix jours de plus. »',
    note: 'Athéna la chouette fait la tournée du matin avec elle, puis va se coucher. Ursule, non.',
  },
}
const num = (n: unknown) => (Number.isFinite(n) ? (n as number) : 0)
/** Contrats réussis avec ce partenaire. */
export const dealsWith = (s: GameState, k: ContractKind) => num(s.content.counters['contrat:' + k])
export const partnerImg = (k: ContractKind) => 'partenaires/' + k
export const offerLine = (s: GameState, k: ContractKind) => {
  const n = dealsWith(s, k)
  return PARTNERS[k].offers[n >= 6 ? 3 : n >= 3 ? 2 : n >= 1 ? 1 : 0]
}
/** Le mot du partenaire en cours de contrat, selon l'avance prise sur le calendrier. */
export const midwayLine = (s: GameState, k: ContractKind, done: number, elapsed: number) => (elapsed < 0.2 ? offerLine(s, k) : done >= elapsed ? PARTNERS[k].ahead : PARTNERS[k].behind)
/** Compte le contrat manqué et rend sa réaction. */
export function consolation(s: GameState, k: ContractKind) {
  const n = num(s.content.counters['contrat-manque:' + k])
  s.content.counters['contrat-manque:' + k] = n + 1
  return inTurn([PARTNERS[k].miss, ...MORE_MISS[k]], n)
}
/** Compte la réussite et rend son récit. */
export function celebrate(s: GameState, k: ContractKind) {
  const n = dealsWith(s, k)
  s.content.counters['contrat:' + k] = n + 1
  return PARTNERS[k].wins[n % PARTNERS[k].wins.length]
}
