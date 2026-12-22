// Deuxième tome de la chronique : une nouvelle histoire quand la première est terminée, pour un parc déjà bien lancé.
import type { WorldId } from '../data'
import type { Chronicle } from './chronicles'
import { bestFun, daySat, fullPistes, has, kinds, lit, minCond, named, races, riders, upgraded } from './stories'

export const CHRONICLES_2: Record<WorldId, Chronicle> = {
  alpes: {
    title: 'Le prototype de Zoé', host: 'Zoé, mécano du parc', img: 'histoires/zoe',
    end: 'Le prototype dort dans la vitrine de l’atelier, sauf le dimanche, où Zoé le sort en disant qu’il faut bien l’aérer.',
    chapters: [
      { title: 'Sous la bâche', say: 'Tu veux voir quelque chose ? Je construis un vélo la nuit, depuis deux ans. Il me faudrait juste un atelier un peu plus sérieux.', goal: 'Faire 8 améliorations à l’atelier', progress: upgraded('atelier', 8), thanks: 'Un vrai banc de soudure ! J’ai dormi quatre heures. C’est un record, dans les deux sens.', out: { gems: 15, sat: [4, 5] } },
      { title: 'Premier tour de roue', say: 'Il roule. Il grince, mais il roule. Je veux l’essayer sur tous les terrains possibles.', goal: 'Installer 10 éléments différents', progress: kinds(10), thanks: 'Il a tout encaissé. Moi, un peu moins. La selle est à revoir.', out: { gems: 20, demand: [12, 5] } },
      { title: 'L’espion', say: 'Un type photographie mon vélo depuis le parking. Costume gris, chaussures neuves. Un industriel, c’est sûr. Noyons-le dans la foule.', goal: 'Accueillir 800 riders en une journée', progress: riders(800), thanks: 'Il a perdu sa chaussure gauche dans la cohue. Elle est aux objets trouvés, s’il ose.', out: { gems: 25, sat: [5, 5] } },
      { title: 'Il faut le montrer', say: 'Tant pis pour le secret. Un musée, une vitrine, et tout le monde saura qui l’a fait.', goal: 'Construire le musée du vélo', progress: has('musee'), thanks: 'Une petite fille m’a demandé si les filles pouvaient faire ça. Je lui ai donné une clé de 5.', out: { gems: 30, rep: 6 } },
      { title: 'Contre les usines', say: 'Les grandes marques envoient leurs équipes. Moi, j’envoie Léa et un vélo soudé dans un garage. Il nous faut des courses.', goal: 'Organiser 8 compétitions', progress: races(8), thanks: 'Troisième, devant deux usines. J’ai embrassé la fourche, le cadre et un commissaire de course.', out: { gems: 35, demand: [25, 6] } },
      { title: 'Signé Zoé', say: 'On me propose un poste à l’étranger. J’hésite. Montre-moi une ligne qui me donne envie de rester.', goal: 'Une piste à 110 de fun', progress: bestFun(110), thanks: 'J’ai répondu non. J’ai écrit : « Désolée, j’ai une montagne à la maison. »', out: { gems: 70, rep: 10 } },
    ],
  },
  canyon: {
    title: 'Le ranch de Walt', host: 'Walt, éleveur, et Gérard, crotale', img: 'histoires/crotale',
    end: 'Le ranch est sauvé. Gérard a son nom sur la barrière, et tout le monde salue avant d’entrer.',
    chapters: [
      { title: 'Le voisin silencieux', say: 'Mon ranch touche ton parc. Mon serpent s’appelle Gérard. On ne demande rien, sauf des sentiers bien tenus.', goal: 'Toutes les pistes ouvertes à 90 % d’état', progress: minCond(90), thanks: 'Gérard a traversé sans se couper une écaille. Il est touché. Ça ne se voit pas, mais il est touché.', out: { gems: 15, sat: [4, 5] } },
      { title: 'La lettre de la banque', say: 'Ils me donnent jusqu’à l’automne. Je n’ai plus de vaches, mais j’ai des chambres et un bon ragoût.', goal: 'Avoir chalet-hôtel et restaurant panoramique', progress: has('hebergement', 'resto'), thanks: 'Tes clients ont repris trois fois du ragoût. Personne n’avait fini son assiette ici depuis 1998.', out: { gems: 20, rep: 5 } },
      { title: 'Rodéo à deux roues', say: 'Mon père organisait un rodéo. Les chevaux sont partis. Tes riders tomberaient très bien aussi.', goal: 'Organiser 6 compétitions', progress: races(6), thanks: 'Huit secondes sur un vélo sans freins, le record de la soirée. Gérard comptait.', out: { gems: 25, demand: [18, 5] } },
      { title: 'La nuit du canyon', say: 'La nuit, d’ici, on voit la Voie lactée. Allume tes pistes, puis éteins tout à minuit. Tu verras.', goal: 'Éclairer 3 pistes', progress: lit(3), thanks: 'Deux cents personnes couchées dans le sable, sans un mot. Je n’ai pas pleuré. C’était la poussière.', out: { gems: 30, sat: [7, 6] } },
      { title: 'Le dernier acheteur', say: 'Un promoteur veut raser le ranch pour y mettre un golf. Montrons-lui à quoi ressemble un canyon vivant.', goal: 'Accueillir 700 riders en une journée', progress: riders(700), thanks: 'Il est reparti sans sa mallette. Gérard dormait dedans.', out: { gems: 35, demand: [22, 6] } },
      { title: 'La barrière neuve', say: 'La dette est payée. Il me reste une chose à faire : ouvrir la barrière entre chez toi et chez moi. Rends-moi ça beau.', goal: 'Aménager entièrement 3 pistes', progress: fullPistes(3), thanks: 'Il n’y a plus de barrière. Enfin si, mais ouverte. Avec un nom dessus.', out: { gems: 70, rep: 10 } },
    ],
  },
  ile: {
    title: 'Le retour de Philomène', host: 'Maëlle, biologiste, et une très vieille tortue', img: 'histoires/tortue',
    end: 'Trente-sept petites tortues ont rejoint la mer. Philomène a fait demi-tour, une fois, puis elle est partie.',
    chapters: [
      { title: 'Une trace sur le sable', say: 'Regarde cette trace, large comme une roue. C’est Philomène ! Elle n’était pas revenue depuis vingt ans. Il lui faut du calme et du respect.', goal: 'Finir une journée à 85 % de satisfaction', progress: daySat(85), thanks: 'Elle a creusé un trou, l’a regardé longtemps, puis elle est repartie. Ce n’était pas le bon.', out: { gems: 15, rep: 4 } },
      { title: 'Lumière douce', say: 'Les tortues suivent la lune. Des lampes bien orientées, sur les pistes et loin de la plage, et elle ne se perdra plus.', goal: 'Éclairer 2 pistes', progress: lit(2), thanks: 'Elle est passée entre deux lampes, exactement au milieu, comme une vedette qui arrive.', out: { gems: 20, sat: [5, 5] } },
      { title: 'Les gardiens de nuit', say: 'Il faut dormir près du nid et se relayer. Nous sommes douze, avec un seul hamac.', goal: 'Avoir camping et poste de secours', progress: has('camping', 'secours'), thanks: 'Anselme a pris la garde de trois heures. Il lui a parlé toute la nuit. À la tortue, pas à nous.', out: { gems: 25, demand: [15, 5] } },
      { title: 'Le détour', say: 'La piste du bas passe trop près. Faites des lignes si belles, plus haut, que personne ne regrettera celle-là.', goal: 'Réunir 6 combos nommés sur tes pistes', progress: named(6), thanks: 'Pas un seul rider n’a pris le raccourci. Quelqu’un a même mis un panneau « Chut ».', out: { gems: 30, sat: [6, 6] } },
      { title: 'Toute l’île en parle', say: 'Les écoles veulent venir, les bateaux aussi. Nous pouvons leur apprendre beaucoup, s’ils tiennent tous sur le quai.', goal: 'Accueillir 700 riders en une journée', progress: riders(700), thanks: 'Un enfant a demandé combien de temps vit une tortue. « Assez pour te revoir », a répondu Anselme.', out: { gems: 35, demand: [22, 6] } },
      { title: 'La nuit des trente-sept', say: 'C’est pour ce soir. Que tout soit parfait, du sommet jusqu’à la mer.', goal: 'Toutes les pistes ouvertes à 95 % d’état', progress: minCond(95), thanks: 'Trente-sept. On les a comptées à voix basse, tous ensemble, jusqu’à la dernière vague.', out: { gems: 70, rep: 10 } },
    ],
  },
}
