import { MORE_RETURNS } from './starReturns2'
import type { GameState } from '../state'

/**
 * Une star déjà venue n'est plus une inconnue : comment on remarque son arrivée, et ce qu'elle dit en te revoyant.
 * Toute nouvelle star doit y être (testé).
 */
export const STAR_RETURNS: Record<string, { arrive: [string, string, string]; again: [string, string, string] }> = {
  star1: { // Léa, descente
    arrive: ['Une voiture s’est garée au millimètre. Léa est déjà en train de regarder la pente.', 'Léa est revenue sans prévenir. Elle a prévenu le chronomètre.', 'Le premier virage a l’air nerveux ce matin. Léa vient d’arriver.'],
    again: ['Je suis revenue pour un virage. Tu sais lequel.', 'J’ai repassé ta piste dans ma tête toute la semaine. Dans ma tête, je gagne.', 'Cette fois, j’ai enlevé un gant. Ne t’habitue pas.'],
  },
  star2: { // Gus, freeride à l'ancienne
    arrive: ['On a entendu grincer de loin. C’est Gus, ou son vélo, ou les deux.', 'Gus est là. Il dit qu’il passait dans le coin. Le coin est à deux heures de route.', 'Trois anciens se sont levés de leur banc : Gus vient d’arriver.'],
    again: ['Je ne suis pas revenu pour toi. Je suis revenu pour le café. Et un peu pour toi.', 'Mon genou a reconnu l’endroit. Il s’est plaint avant d’arriver.', 'Tu as changé quelque chose. C’est mieux. Je ne le répéterai pas.'],
  },
  star3: { // Théo, 17 ans
    arrive: ['Théo est au parc. On le sait, il l’a crié depuis le parking.', 'Théo a pris le premier car. Il a dormi avec son casque pour gagner du temps.', 'Quelqu’un court avec son vélo sous le bras. C’est Théo, il n’a pas pu attendre la montée.'],
    again: ['J’ai eu douze en maths ! Du coup, j’ai le droit de revenir. Treize, c’était deux jours.', 'Tu te souviens du tour dans ma tête ? Il en est sorti. Presque entier.', 'J’ai parlé de ton parc à toute ma classe. Même au prof. Surtout pendant son cours.'],
  },
  star4: { // Claire, enduro
    arrive: ['Claire est revenue, avec un carnet neuf. L’ancien est plein.', 'Quelqu’un mesure le premier virage avec ses pas. Bonjour, Claire.', 'Claire a salué l’accueil, puis la pente. Dans l’ordre d’importance, peut-être pas.'],
    again: ['J’ai relu mes notes. J’avais tort page six, je suis venue la corriger.', 'Fais comme la dernière fois. J’ai besoin de comparer.', 'Neuf coups de frein au lieu de onze. Tes riders progressent, ou tes virages.'],
  },
  star5: { // Malik, vidéaste
    arrive: ['Le drone est arrivé en premier. Malik suit, un peu essoufflé.', 'Malik est au parc. Tout le monde s’est recoiffé, sauf ceux qui ont un casque.', 'Un trépied attend tout seul en haut de la piste. Malik n’est donc pas loin.'],
    again: ['La dernière vidéo a bien marché. On t’y voit deux secondes, de dos. Les gens adorent ton dos.', 'Je refais le même plan qu’avant. La lumière, elle, n’a pas voulu revenir.', 'J’ai apporté trois batteries. La dernière fois, c’est toi qui as tenu le plus longtemps.'],
  },
  star6: { // Yuna, cross-country
    arrive: ['Yuna est arrivée par la montée. À vélo. En chantant.', 'Il y a une boîte de barres de céréales à l’accueil. Yuna est donc revenue.', 'Yuna a dit bonjour à tout le parking. Cela a pris vingt minutes, elle a adoré.'],
    again: ['Le club demande de tes nouvelles. J’ai dit que tu travaillais trop, on a voté pour que tu manges.', 'J’ai trouvé une montée plus dure. Je suis revenue quand même, c’est dire.', 'Ma débutante de l’autre fois est devenue rapide. Elle m’attend en bas, maintenant.'],
  },
  star7: { // Marguerite, 67 ans
    arrive: ['Marguerite est là. Deux moniteurs ont rentré leur chemise.', 'Un panier de confitures est arrivé à l’accueil, et Marguerite derrière.', 'Marguerite est revenue. Son vélo est neuf, son regard est toujours aussi précis.'],
    again: ['Mes petits-enfants ont vu les genouillères. J’ai parlé de jardinage intensif.', 'La dernière fois, je t’ai mis quinze. J’ai laissé de la marge pour les efforts.', 'J’ai freiné deux fois de moins que l’autre jour. Le paysage attendra.'],
  },
  star8: { // Capucine, 11 ans
    arrive: ['Capucine est arrivée avant la voiture de son père. Personne ne sait comment.', 'Quelqu’un a franchi la barrière en criant « première ! ». Capucine est au parc.', 'Le père de Capucine a déjà trouvé son banc. Elle, elle est déjà en haut.'],
    again: ['La dent est tombée ! Pas pendant un saut. En mangeant une pomme. On dira un saut.', 'Je suis revenue pour battre mon record. Il est très fort, c’est le mien.', 'J’ai dessiné mon futur parc. Le tien est dedans, tout petit, dans un coin gentil.'],
  },
  star9: { // Samuel, ancien pompier
    arrive: ['Samuel est là. Il a déjà aidé à porter deux vélos et un pique-nique.', 'Quelqu’un a vérifié la trousse de secours de l’accueil. Bonjour, Samuel.', 'Samuel vient d’arriver. Curieusement, tout le monde roule un peu mieux.'],
    again: ['Les trois jeunes de l’autre fois savent tomber. Maintenant, je leur apprends à ne pas le faire.', 'J’ai ajouté un autocollant sur ma prothèse. Celui de ton parc, forcément.', 'La peur est encore venue avec moi. Elle commence à aimer l’endroit.'],
  },
  star10: { // Solveig, voyageuse
    arrive: ['Un vélo chargé comme un âne attend devant la caisse. Solveig est de retour.', 'Solveig est revenue par le chemin le plus long. Elle dit qu’il était trop court.', 'Il y a un caillou posé sur le comptoir. Solveig fait la queue juste derrière.'],
    again: ['J’étais presque arrivée à la mer. J’ai fait demi-tour, il me manquait une descente.', 'J’ai deux cailloux, maintenant. Ils ne se parlent pas encore.', 'On m’a demandé où j’habitais. J’ai hésité, puis j’ai donné ton adresse.'],
  },
  star11: { // Nour, trial
    arrive: ['Nour est arrivée à l’heure exacte. La pendule de l’accueil s’est sentie visée.', 'Quelqu’un tient en équilibre sur la barrière du parking. Nour n’a pas voulu poser le pied.', 'Nour est au parc. Elle a déjà resserré deux vis et un sourire.'],
    again: ['Ta pendule ne retarde plus que d’une minute. Je vois que tu fais des efforts.', 'J’ai réparé une montre de 1890 cette semaine. Elle était moins têtue que ta barrière.', 'Six minutes en équilibre, depuis l’autre jour. J’ai eu le temps de penser à toi, brièvement.'],
  },
  star12: { // Iñaki, malvoyant
    arrive: ['On rit au départ de la piste. On rit déjà à l’arrivée. Iñaki et sa sœur sont là.', 'Iñaki a reconnu le parc au bruit de la barrière. Sa sœur confirme, il n’a pas triché.', 'Quelqu’un salue chaque vélo par son nom, à l’oreille. Iñaki est revenu.'],
    again: ['C’est toi ! Je connais tes pas. Tu as changé de chaussures, non ?', 'La chaîne sèche de l’autre fois a été graissée. Je l’ai entendue passer, enfin, je ne l’ai pas entendue.', 'Ma sœur s’est encore trompée de côté. On a découvert un très joli buisson.'],
  },
  star13: { // Fatou, coursière
    arrive: ['Un coup de sonnette, une trace de pneu devant l’accueil : Fatou est déjà là.', 'Fatou est arrivée avant le message qui annonçait Fatou.', 'Un colis attend à la caisse. Fatou attend derrière, avec un stylo.'],
    again: ['Je passais par ici. Enfin, j’ai fait en sorte de passer par ici.', 'J’ai parlé de toi à toutes mes adresses. Il y en a deux cents.', 'Le chemin est plus court que l’autre fois. Ou alors, c’est l’envie.'],
  },
  star14: { // Wassim, équilibriste
    arrive: ['Quelqu’un traverse l’accueil sur les mains. Bonjour, Wassim.', 'Trois casques tournent en l’air devant le départ. Wassim en a rattrapé deux.', 'Wassim est de retour. Il est entré par la barrière. Dessus, pas à côté.'],
    again: ['Je suis tombé dans onze villes depuis notre dernière rencontre. Ici, c’est toujours plus doux.', 'J’ai gardé un numéro pour ton parc. Il me fait un peu peur, c’est bon signe.', 'La deuxième roue te salue. Je commence à m’y habituer.'],
  },
}
const at = <T,>(list: T[], n: number) => list[Math.abs(n) % list.length]
const seen = (s: GameState, id: string) => { const v = s.stars[id]?.visits; return Number.isFinite(v) ? Math.floor(v) : 0 }
/** Rien à la première visite : l'annonce présente alors la star et son métier. */
export const starArrives = (s: GameState, id: string) => (seen(s, id) > 0 ? at([...STAR_RETURNS[id].arrive, ...MORE_RETURNS[id].arrive], seen(s, id) - 1) : null)
export const starAgain = (s: GameState, id: string) => at([...STAR_RETURNS[id].again, ...MORE_RETURNS[id].again], seen(s, id) - 1)
