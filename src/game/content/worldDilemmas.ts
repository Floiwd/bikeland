// Décisions propres à chaque montagne : une histoire en deux épisodes et deux imprévus par destination.
import type { Dilemma } from './dilemmas'

export const WORLD_DILEMMAS: Dilemma[] = [
  // --- Alpes ---
  {
    id: 'cloche', title: 'La cloche de la chapelle', img: 'histoires/cloche', world: ['alpes'], level: 3, once: true,
    text: 'La chapelle au-dessus des pistes a perdu sa cloche en 1952. Un shaper vient de la retrouver, sous une racine, en creusant un virage.',
    choices: [
      { label: 'La faire restaurer', cost: 0.25, text: 'Le fondeur la prend dans ses bras comme un nouveau-né. Il promet de faire vite.', out: { rep: 3, then: ['cloche2', 7] } },
      { label: 'L’exposer à la caisse', text: 'Tout le monde la touche en passant. Le village demande déjà quand elle remontera.', out: { sat: [3, 4], then: ['cloche2', 7] } },
    ],
  },
  {
    id: 'cloche2', title: 'Qui sonnera le premier coup ?', img: 'histoires/cloche', followUp: true, once: true, world: ['alpes'],
    text: 'La cloche est de retour là-haut. Le village entier est monté à pied, les riders à vélo, et la corde pend, toute neuve.',
    choices: [
      { label: 'La doyenne du village', text: 'Elle avait douze ans quand la cloche s’est tue. Elle sonne longtemps, et personne ne parle.', out: { rep: 6, sat: [4, 5] } },
      { label: 'Le shaper qui l’a trouvée', text: 'Il sonne si fort qu’on l’entend dans trois vallées. Deux clubs appellent pour savoir ce qui se passe chez toi.', out: { demand: [15, 5], rep: 3 } },
      { label: 'Tous ceux qui finissent la noire', text: 'La tradition est née. La noire n’a jamais eu autant de candidats, ni la chapelle autant de visiteurs.', out: { demand: [12, 7], gems: 6 } },
    ],
  },
  {
    id: 'brouillard', title: 'On ne voit plus ses pédales', img: 'histoires/brouillard', world: ['alpes'], weather: ['nuageux', 'pluie'],
    text: 'Le brouillard est tombé d’un coup sur le haut du parc. En bas, il fait presque beau et la file s’allonge.',
    choices: [
      { label: 'N’ouvrir que le bas', text: 'Les pistes du bas font le plein, dans une ambiance de ruche.', out: { demand: [-5, 1], rep: 2 } },
      { label: 'Poster l’équipe avec des lampes', cost: 0.06, text: 'Une guirlande de lampes guide les riders dans le coton. Beaucoup diront que c’était leur plus belle descente.', out: { sat: [5, 3] } },
    ],
  },
  {
    id: 'fromage', title: 'Le concours de fromage', img: 'histoires/tommes', world: ['alpes'], months: [3, 4, 5],
    text: 'Le syndicat d’alpage cherche un jury impartial pour départager onze tommes. Il a pensé à toi, à jeun de préférence.',
    choices: [
      { label: 'Accueillir le concours', cost: 0.1, text: 'Onze tommes, deux cents curieux et un vainqueur qui pleure dans son béret.', out: { demand: [14, 4], sat: [2, 3] } },
      { label: 'Juger sans rien dire', text: 'Tu mets la même note à tout le monde. Onze producteurs te saluent, avec un peu de déception.', out: { rep: 2 } },
    ],
  },
  // --- Canyon ---
  {
    id: 'route', title: 'Le motel abandonné', img: 'histoires/motel', world: ['canyon'], level: 3, once: true,
    text: 'Le vieux motel au bord de la route rouge est à louer pour presque rien. Son néon marche encore, enfin, une lettre sur deux.',
    choices: [
      { label: 'Réparer le néon', cost: 0.15, text: 'On le voit à dix kilomètres. Les voyageurs s’arrêtent sans savoir pourquoi.', out: { demand: [10, 6], then: ['route2', 7] } },
      { label: 'Le prêter à des artistes', text: 'Ils arrivent à six, avec quarante pots de peinture et un lama gonflable.', out: { rep: 3, then: ['route2', 7] } },
      { label: 'Laisser le désert le garder', text: 'Un hibou s’y installe. Il a très bon goût.', out: {} },
    ],
  },
  {
    id: 'route2', title: 'Chambre numéro 9', img: 'histoires/motel', followUp: true, once: true, world: ['canyon'],
    text: 'Dans la chambre 9, sous le papier peint, on a retrouvé des dessins de pistes datés de 1981. Ils ressemblent étrangement aux tiennes.',
    choices: [
      { label: 'Chercher l’auteur', text: 'Elle a 74 ans, tient une station-service et n’a jamais osé montrer ses dessins. Elle dessine ton prochain virage.', out: { rep: 6, sat: [5, 5] } },
      { label: 'Ouvrir la chambre au public', cost: 0.1, text: 'On fait la queue devant une porte de motel. Le hibou réclame un pourcentage.', out: { demand: [18, 6] } },
    ],
  },
  {
    id: 'poussiere', title: 'Un mur de sable à l’horizon', img: 'histoires/sable', world: ['canyon'], weather: ['soleil', 'nuageux'], months: [1, 2, 3],
    text: 'Une tempête de poussière avance droit sur le parc. Elle sera là dans quarante minutes.',
    choices: [
      { label: 'Tout le monde à l’abri', text: 'Deux cents personnes jouent aux cartes pendant une heure. Certaines n’ont pas voulu repartir.', out: { sat: [3, 3], rep: 2 } },
      { label: 'Bâcher les pistes d’abord', cost: 0.08, text: 'L’équipe court, le sable passe, les bâches tiennent. Dessous, la terre est intacte.', out: { cond: 10, rep: 1 } },
    ],
  },
  {
    id: 'rodeo', title: 'Le rodéo cherche une arène', img: 'histoires/rodeo', world: ['canyon'], months: [3, 4, 5], level: 2,
    text: 'L’arène du comté est en travaux. Les organisateurs proposent un rodéo sur ton parking, avec un taureau mécanique, promis.',
    choices: [
      { label: 'Dire oui', cost: 0.1, text: 'Personne ne tient plus de neuf secondes. Une grand-mère en tient douze.', out: { demand: [18, 3], sat: [3, 2] } },
      { label: 'Prêter seulement les bottes de paille', text: 'Le rodéo a lieu ailleurs, assis sur ta paille. Ton nom est cité au micro.', out: { rep: 2, demand: [5, 3] } },
    ],
  },
  // --- Île ---
  {
    id: 'phare', title: 'Le phare s’éteint', img: 'histoires/gardien', world: ['ile'], level: 3, once: true,
    text: 'Le phare de la pointe passe en automatique. Le gardien a trente jours pour partir, et il habite là depuis trente ans.',
    choices: [
      { label: 'Lui proposer un poste', cost: 0.15, text: 'Il accepte de veiller sur les pistes. Il allume une lampe chaque soir, par habitude.', out: { sat: [3, 6], then: ['phare2', 6] } },
      { label: 'Soutenir la pétition', text: 'L’île signe, les touristes signent, un bateau de croisière signe. Le gardien n’ose plus sortir.', out: { rep: 3, then: ['phare2', 6] } },
    ],
  },
  {
    id: 'phare2', title: 'La nuit des lanternes', img: 'histoires/lanternes', followUp: true, once: true, world: ['ile'],
    text: 'Pour la dernière nuit du phare, les pêcheurs veulent une descente aux lanternes, du volcan jusqu’au quai. Il leur faut une piste.',
    choices: [
      { label: 'Ouvrir la plus longue', cost: 0.12, text: 'Trois cents lumières glissent vers la mer. Au bout, le phare leur répond, trois éclats, puis reste allumé.', out: { rep: 6, demand: [15, 6], sat: [4, 4] } },
      { label: 'Ouvrir la plus facile', text: 'Les enfants descendent devant, les grands-parents derrière. Le gardien ferme la marche.', out: { rep: 5, sat: [5, 5] } },
    ],
  },
  {
    id: 'crabes', title: 'La grande marche des crabes', img: 'histoires/crabes', world: ['ile'], months: [0, 1, 5],
    text: 'Quelques milliers de crabes ont décidé de rejoindre la mer. Le plus court chemin passe par ta piste bleue.',
    choices: [
      { label: 'Leur laisser la priorité', text: 'Des panneaux « Passage de crabes » fleurissent. Les visiteurs les photographient autant que les crabes.', out: { rep: 4, demand: [-3, 1] } },
      { label: 'Construire un petit tunnel', cost: 0.1, text: 'Ils l’empruntent en file indienne, sur le côté, comme il se doit.', out: { sat: [4, 4], rep: 2 } },
    ],
  },
  {
    id: 'pirogue', title: 'La course de pirogues', img: 'histoires/pirogue', world: ['ile'], months: [2, 3, 4], level: 2,
    text: 'Le village défie ton équipe à la course de pirogues. Ton équipe sait rouler, sauter et réparer. Ramer, c’est moins sûr.',
    choices: [
      { label: 'Relever le défi', text: 'Vous gagnez, à la surprise générale et surtout à la vôtre !', out: { rep: 4, demand: [12, 4] }, risk: { chance: 0.6, text: 'La pirogue fait trois tours sur elle-même. Le village vous applaudit debout et vous garde à dîner.', out: { rep: 3, sat: [3, 3] } } },
      { label: 'Proposer une revanche à vélo', text: 'Match nul : une manche sur l’eau, une manche sur terre. On remet ça l’an prochain.', out: { demand: [8, 4], rep: 1 } },
    ],
  },
]
