// « La case vide » : une histoire en cinq étapes, commune aux trois montagnes. Trois façons d'accueillir le contrôleur, deux fins.
import type { Dilemma } from './dilemmas'

export const BOX_DILEMMAS: Dilemma[] = [
  {
    id: 'case1', title: 'Le monsieur en gris', img: 'histoires/costumegris', once: true, level: 6,
    text: 'Costume gris, cravate grise, chronomètre. Il s’appelle Ambroise, il vient du Bureau des loisirs, et il a un formulaire de trente-six cases. Il mesure ton virage avec un mètre de couturière.',
    choices: [
      { label: 'L’accompagner partout', text: 'Il note tout : la pente, la poussière, la couleur des chaussettes. En trois heures, il a dit deux mots. « Tiens » et « donc ».', out: { rep: 2, then: ['case2a', 3] } },
      { label: 'Le laisser travailler tranquille', text: 'On l’a aperçu près du snack, puis près des toilettes, puis dans la file. À midi, il n’avait pas bougé de la file.', out: { sat: [3, 2], then: ['case2b', 3] } },
      { label: 'Lui offrir un café et lire le formulaire', cost: 0.01, text: 'Il a mesuré la tasse, puis il a bu. Pendant ce temps, tu as lu les trente-six cases. L’une d’elles t’a fait poser ta cuillère.', out: { sat: [3, 3], then: ['case2c', 3] } },
    ],
  },
  {
    id: 'case2a', title: 'Le sourire moyen', img: 'histoires/regle', followUp: true, once: true,
    text: 'Case neuf : « Largeur des sourires. » Il sort une règle. Le premier rider a tellement ri qu’il a fallu recommencer trois fois. Moyenne provisoire : onze centimètres.',
    choices: [
      { label: 'Envoyer les plus boueux se faire mesurer', text: 'Treize centimètres et demi, avec un gravillon entre les dents. Il a vérifié la règle, puis il l’a retournée pour vérifier l’autre côté.', out: { sat: [5, 3], then: ['case3', 4] } },
      { label: 'Lui demander de mesurer le sien', text: 'Il a cherché un miroir, longtemps. Il a posé la règle, il a attendu. Il a écrit « sans objet », et il a rangé son crayon plus vite que d’habitude.', out: { rep: 3, then: ['case3', 4] } },
    ],
  },
  {
    id: 'case2b', title: 'Le portemanteau de la file', img: 'histoires/portemanteau', followUp: true, once: true,
    text: 'Il chronomètre l’attente, immobile, depuis si longtemps qu’on le prend pour un meuble. Une petite fille lui a accroché son casque au bras. Quelqu’un a ajouté un coupe-vent.',
    choices: [
      { label: 'Laisser faire, pour voir', text: 'Quatre casques, deux vestes et une écharpe plus tard, il a noté : « Accueil chaleureux. » Il a rendu chaque affaire à la bonne personne.', out: { sat: [5, 3], then: ['case3', 4] } },
      { label: 'Le délivrer avec tes excuses', text: '« Ne vous excusez pas, a-t-il dit. C’est la première fois qu’on me confie quelque chose. » Il a gardé un gant toute la journée, au cas où.', out: { rep: 3, then: ['case3', 4] } },
    ],
  },
  {
    id: 'case2c', title: 'La case dix-sept', img: 'histoires/casevide', followUp: true, once: true,
    text: '« Plaisir personnel du contrôleur. » Elle est vide. Il t’a montré les anciens rapports, bien rangés : vide aussi. Trente et un ans, quatre cent onze parcs, et pas une croix.',
    choices: [
      { label: 'Lui demander pourquoi', text: 'Il a réfléchi. « On ne m’a jamais expliqué comment la mesurer. » Il a remis le capuchon de son stylo, qui n’en avait pas.', out: { rep: 3, then: ['case3', 4] } },
      { label: 'Parier un dessert qu’elle sera remplie', cost: 0.01, text: 'Il a accepté, puis il a lu le règlement pour savoir s’il en avait le droit. Rien n’interdit la tarte aux pommes. Il a relu ce passage.', out: { sat: [4, 3], then: ['case3', 4] } },
    ],
  },
  {
    id: 'case3', title: 'Il n’est jamais descendu', img: 'histoires/ambroise', followUp: true, once: true,
    text: 'Tu le trouves sur un banc, son formulaire sur les genoux. Il a contrôlé quatre cent onze parcs, toujours à pied. « Ce n’était pas dans la procédure. » Un vélo passe. Il le suit des yeux jusqu’en bas.',
    choices: [
      { label: 'Lui demander ce qu’il aimait, petit', text: '« Une trottinette rouge. Une rue en pente. Ma grand-mère qui criait. » Il s’est tu. Puis, tout bas : « Elle criait plus vite. »', out: { rep: 3, then: ['case4', 5] } },
      { label: 'Lui prêter un vélo, sur le plat', cost: 0.02, text: 'Il a fait le tour du parking, le dos très droit, en indiquant chaque virage du bras. Au troisième tour, il a sonné. Il n’y avait personne devant.', out: { sat: [5, 4], then: ['case4', 5] } },
    ],
  },
  {
    id: 'case4', title: 'Son dernier rapport', img: 'histoires/dernierrapport', followUp: true, once: true,
    text: 'Demain, Ambroise part à la retraite. Ton parc est le dernier de sa liste. Trente-cinq cases sont remplies, d’une écriture parfaite. Il a déjà sorti le tampon. Il ne regarde pas la dix-septième.',
    choices: [
      { label: 'L’emmener là-haut, ce soir, avec un casque', cost: 0.04, text: 'Il a demandé si c’était obligatoire. « Non. » Il a posé sa mallette, plié sa veste en quatre, et pris le casque le plus rouge du râtelier.', out: { sat: [4, 4], rep: 2, then: ['case5a', 6] } },
      { label: 'Retourner le formulaire : le parc le note, lui', text: 'Trente-six cases, un crayon, et tous ceux qu’il a mesurés. Il a protesté pour la forme. La forme, il connaît. Il a fini par s’asseoir.', out: { rep: 4, then: ['case5b', 6] } },
    ],
  },
  {
    id: 'case5a', title: 'La cravate est restée en haut', img: 'histoires/cravate', followUp: true, once: true,
    text: 'Il a crié dans le premier virage, et ri dans tous les autres. En bas, plus de cravate, un lacet défait, les lunettes de travers. Il a rempli la case dix-sept. Il a dépassé dans la marge.',
    choices: [
      { label: 'Laisser la cravate où elle est', text: 'Elle flotte à un piquet, dans le premier virage. Le lendemain, il y en avait une deuxième. Les gens montent en cravate, maintenant. Ils redescendent sans.', out: { gems: 7, demand: [14, 5], sat: [6, 5] } },
      { label: 'Encadrer la page du rapport', cost: 0.02, text: 'Une croix, un trait qui dépasse, et une tache de boue. Dessous, son écriture parfaite : « Voir aussi ma grand-mère. »', out: { gems: 7, rep: 7, sat: [5, 4] } },
    ],
  },
  {
    id: 'case5b', title: 'Rapport sur Ambroise', img: 'histoires/juryparc', followUp: true, once: true,
    text: 'Cent douze avis. Ponctualité : parfaite. Conversation : en progrès. Case dix-sept, quelqu’un a rayé « du contrôleur » et écrit : « Plaisir de l’avoir eu ici. » Tout le monde a coché. Il a demandé une minute.',
    choices: [
      { label: 'Lui proposer un poste, sans formulaire', text: 'Le voilà bénévole, le jeudi. Il tamponne un petit soleil sur les mains qui tremblent encore. Il dit que c’est la seule mesure fiable.', out: { gems: 7, sat: [7, 6], rep: 3 } },
      { label: 'Envoyer le rapport au Bureau', text: 'Le Bureau a répondu en trois lignes. La case dix-sept devient obligatoire. Les nouveaux contrôleurs partent désormais avec un casque.', out: { gems: 7, rep: 8, demand: [8, 4] } },
    ],
  },
]
