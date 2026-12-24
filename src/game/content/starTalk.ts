import { WORLD_ID } from '../data'
import type { GameState } from '../state'
import { starHere } from './starHere'
import { starAgain } from './starReturns'
import { aboutFriends } from './starFriends'

/** Ce que chaque star dit quand on la touche sur la carte : un bonjour par visite, puis ses mots à elle. */
export const STAR_GEMS = 2
export const STAR_TALK: Record<string, { hello: string; lines: string[] }> = {
  // Léa, descente : précise, directe
  star1: {
    hello: 'Bonjour. Léa, descente. Je ne serre pas la main avant la première piste, je garde mes gants.',
    lines: ['Je repère d’abord, je roule ensuite. Le chrono, c’est pour la troisième descente.', 'Mon record du matin tient toujours. Ça m’agace.', 'Freiner tard, c’est facile. Freiner juste, c’est un métier.', 'Si tu me vois assise, c’est que je calcule.', 'Quatre centièmes. J’ai perdu une course pour quatre centièmes. J’y pense à chaque virage.'],
  },
  // Gus, freeride à l'ancienne : bougon et tendre
  star2: {
    hello: 'Gus Barbier, oui, celui des vieilles affiches. J’avais plus de cheveux et moins de freins.',
    lines: ['Pas de photo de mon genou, il est timide.', 'De mon temps, le casque, c’était un bonnet. Je ne le recommande pas.', 'Je ne suis pas lent. Je laisse aux autres le temps d’apprendre.', 'Mon vélo a trente ans. C’est le seul de la famille qui m’écoute.', 'Un gamin m’a appelé « monsieur ». J’ai roulé plus vite, pour voir.'],
  },
  // Théo, 17 ans : enthousiaste
  star3: {
    hello: 'C’est toi qui tiens le parc ? Trop bien ! Moi c’est Théo. Je peux tout essayer ? Tout ?',
    lines: ['J’ai un tour en tête. Il marche dans ma tête, en tout cas.', 'Officiellement, je révise. Mon cahier est dans mon sac, il prend l’air.', 'Tu as vu ? Non ? Attends, je le refais !', 'Ma mère a dit : « Pas de folies. » On n’a pas défini le mot.', 'J’ai déjà mangé trois goûters. C’est de la préparation physique.'],
  },
  // Claire, enduro : analytique
  star4: {
    hello: 'Claire Vidal, enchantée. J’ai mon carnet, un crayon et toute la journée. Ne change rien pour moi.',
    lines: ['Regarde où ils regardent. Ceux qui fixent l’obstacle finissent dedans.', 'J’ai compté les coups de frein du virage d’en haut. Onze. Il en faudrait deux.', 'Gagner, c’est surtout s’ennuyer à l’entraînement avec méthode.', 'J’ai aidé un groupe à régler ses selles. Tout le monde roule trop bas.', 'Page quatre de mon carnet. C’est bon signe, j’écris petit.'],
  },
  // Malik, vidéaste : pense en images
  star5: {
    hello: 'Salut, Malik ! Fais comme si je n’étais pas là. Enfin, reste un peu dans le cadre, la lumière est belle.',
    lines: ['Tu peux repasser derrière moi ? Avec l’air de rien. Encore. Parfait.', 'J’ai quarante minutes d’images et une seule où je ne dis pas « incroyable ».', 'Le drone a suivi un papillon. Je garde la séquence.', 'Je construis aussi des pistes. J’ai donc un avis sur les tiennes. Il est au montage.', 'La meilleure lumière, c’est dans une heure. C’est toujours dans une heure.'],
  },
  // Yuna, cross-country : chaleureuse, pense au groupe
  star6: {
    hello: 'Bonjour ! Yuna. Je viens en éclaireuse pour le club : ils sont vingt, et ils ont faim d’avance.',
    lines: ['Je monte aussi à la pédale. Oui, exprès.', 'J’ai des barres de céréales pour tout le monde. Prends-en deux, tu travailles.', 'On double en disant bonjour. C’est la seule règle du club.', 'Je cherche une montée qui fait taire les bavards. Tu as ça ?', 'Une débutante vient de finir sa première piste. J’ai crié plus fort qu’elle.'],
  },
  // Marguerite, 67 ans, ancienne institutrice : précise et malicieuse
  star7: {
    hello: 'Marguerite Lenoir, quarante ans d’école primaire. Je débute, mais je sais très bien noter.',
    lines: ['Mes genouillères sont neuves. J’ai l’intention de les rendre.', 'J’ai repris un jeune homme sur son vocabulaire. Il était tombé, ce n’est pas une excuse.', 'Mes petits-enfants me croient au jardin.', 'Je freine beaucoup. C’est ma façon de regarder le paysage.', 'À soixante-sept ans, on ne tombe pas : on vérifie le sol.'],
  },
  // Capucine, 11 ans : tout est une compétition
  star8: {
    hello: 'Moi c’est Capucine, j’ai onze ans, et je te préviens : je gagne à tout. Même à dire bonjour. Bonjour !',
    lines: ['On fait la course jusqu’à la barrière ? Trop tard, j’ai gagné.', 'Papa est là-bas. Il dit qu’il se repose. Il se repose depuis deux heures.', 'J’ai une dent qui bouge. Je la garde pour un grand saut.', 'Pédaler, c’est tricher. Il faut pomper avec les bras !', 'Quand je serai grande, j’aurai un parc. Plus grand que le tien. Un peu plus grand.'],
  },
  // Samuel, ancien pompier : calme, attentif aux autres
  star9: {
    hello: 'Samuel. Merci pour l’accueil. Je regarde où sont les secours, vieille habitude, et je te rejoins.',
    lines: ['Ma prothèse a sa propre housse de pluie. Elle voyage mieux que moi.', 'On me demande si c’est plus dur. C’est différent. Et j’ai un pied qui n’a jamais froid.', 'J’ai montré à trois jeunes comment tomber. C’est utile, et ça les a fait rire.', 'Un chemin large et bien plat jusqu’au départ, ça change la journée de beaucoup de gens.', 'J’ai peur avant chaque départ. C’est elle qui vérifie mon casque.'],
  },
  // Solveig, voyageuse : compare tout à un pays traversé
  star10: {
    hello: 'Solveig. J’arrive de loin, à vélo. Je peux poser mon sac ici ? Il pèse vingt-deux kilos et un caillou.',
    lines: ['Le caillou vient d’Islande. Je lui montre le monde.', 'J’ai demandé mon chemin en six langues. Ici, on me répond avec les mains, c’est plus clair.', 'Un vélo sans sacoches, c’est étrange. On dirait qu’il manque quelqu’un.', 'Je devais repartir ce matin. Je dis ça depuis ce matin.', 'J’ai dormi sous un pont, dans un phare et chez un évêque. Le phare était le meilleur.'],
  },
  // Nour, trial : précise, pince-sans-rire
  star11: {
    hello: 'Nour Haddad, horlogère. Je suis arrivée à l’heure prévue. Ta pendule, elle, retarde de deux minutes.',
    lines: ['Je tiens en équilibre depuis quatre minutes. Continue de parler, ça ne me gêne pas.', 'Aller vite, c’est laisser passer les détails.', 'J’ai resserré une vis sur ton panneau. Elle me regardait.', 'On me demande quand j’avance. Quand c’est le moment.', 'Mes doigts réparent des montres de dame. Mes pneus sont tout aussi délicats.'],
  },
  // Iñaki, malvoyant : chaleureux, tout passe par l'oreille
  star12: {
    hello: 'Iñaki ! Et le rire, devant, c’est ma sœur : je suis sa voix, elle suit la pente. Tu marches vite, toi.',
    lines: ['Ne dis rien… Le vélo qui passe a la chaîne sèche. Tu lui diras ?', 'Ma sœur dit « gauche », je tourne à gauche. Une seule fois, elle s’est trompée. J’en parle encore.', 'Ton parc sonne bien. On y rit en haut et on y rit en bas.', 'On me demande si j’ai peur dans le noir. J’ai surtout peur du silence.', 'Décris-moi la vue. Prends ton temps, je compare avec la version de ma sœur.'],
  },
  // Fatou, coursière : pressée et chaleureuse
  star13: {
    hello: 'Fatou, coursière. Je livre à vélo depuis dix ans. Signe ici ! Non, je plaisante. Quoique, signe quand même.',
    lines: ['En ville, je connais chaque pavé. Ici, je ne connais rien. Quel bonheur.', 'Un colis, c’est quelqu’un qui a pensé à quelqu’un. Je ne fais que le trajet.', 'Je ne suis pas pressée. C’est ma vitesse de repos.', 'J’ai livré un gâteau de mariage à vélo, trois étages. Il en restait trois à l’arrivée.', 'Le meilleur raccourci, c’est de partir tout de suite.'],
  },
  // Wassim, équilibriste : drôle, généreux, sait tomber
  star14: {
    hello: 'Wassim, équilibriste. J’ai appris sur une roue. La deuxième, je ne sais pas encore à quoi elle sert.',
    lines: ['Tomber, ça s’apprend. Se relever aussi. Saluer, c’est le plus long.', 'Au cirque, on dit : si tu n’es pas tombé aujourd’hui, tu n’as pas répété.', 'L’équilibre n’existe pas. On tombe un peu à gauche, puis un peu à droite, très vite.', 'Prête-moi ton casque, ton gant et une pomme. Regarde bien la pomme.', 'Mon grand-père marchait sur un fil. Il avait le vertige sur les échelles.'],
  },
}

const key = (id: string) => 'star-salut:' + id
/** Premier bonjour de la visite : le texte de la carte, ou rien si on s'est déjà vus aujourd'hui. */
export function meetStar(s: GameState, id: string): { text: string; again: boolean } | null {
  const c = s.content.counters, last = c[key(id)]
  if (last === s.totalDays + 1) return null
  const again = Number.isFinite(last)
  c[key(id)] = s.totalDays + 1
  s.gems += STAR_GEMS
  return { again, text: again ? starAgain(s, id) : (starHere(WORLD_ID, id) ?? STAR_TALK[id]).hello }
}
export const starsMet = (s: GameState) => Object.keys(STAR_TALK).filter((id) => Number.isFinite(s.content.counters[key(id)])).length
/** Ses mots du jour, en commençant par le pays quand on est loin des Alpes : une phrase à elle, une sur une autre star déjà reçue, et ainsi de suite. Chaque visite commence plus loin. */
export function starWords(s: GameState, id: string): string[] {
  const own = [...(starHere(WORLD_ID, id)?.lines ?? []), ...STAR_TALK[id].lines], friends = aboutFriends(s, id), visits = s.stars[id]?.visits
  const all = own.flatMap((l, i) => (friends[i] ? [l, friends[i]] : [l]))
  const at = Number.isFinite(visits) ? (Math.max(0, Math.floor(visits!) - 1) * 2) % all.length : 0
  return [...all.slice(at), ...all.slice(0, at)]
}
