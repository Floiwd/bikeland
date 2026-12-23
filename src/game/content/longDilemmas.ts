// Décisions en plusieurs épisodes : le parc rival, et des histoires propres à chaque montagne.
import type { Dilemma } from './dilemmas'

const RIVAL: Dilemma[] = [
  {
    id: 'rival-defi', title: 'Un défi signé Mega Ride', img: 'histoires/directeur', level: 6, once: true,
    when: (s) => s.content.seen.concurrent2 !== undefined,
    text: 'Le directeur de Mega Ride revient avec une idée : une rencontre annuelle entre vos deux parcs. Le perdant sert les burgers chez le gagnant pendant une journée.',
    choices: [
      { label: 'Accepter, chez toi', cost: 0.3, text: 'La date est posée. Ton équipe s’entraîne déjà, surtout à ne pas servir de burgers.', out: { demand: [12, 5], then: ['rival-equipe', 5] } },
      { label: 'Accepter, chez lui', text: 'Moins de travail pour toi, mais ses pistes, son public et sa sono.', out: { then: ['rival-equipe', 5] } },
      { label: 'Décliner', text: 'Il hausse les épaules. L’invitation reste punaisée dans l’atelier.', out: { rep: -1 } },
    ],
  },
  {
    id: 'rival-equipe', title: 'Qui courra pour le parc ?', img: 'histoires/equipe', followUp: true, once: true,
    text: 'Il te reste une place dans l’équipe. Trois candidats attendent devant ton bureau en faisant semblant de regarder ailleurs.',
    choices: [
      { label: 'Zoé, la mécano', text: 'Elle connaît chaque caillou des pistes, puisqu’elle répare ceux qui les ont trouvés.', out: { sat: [3, 4], then: ['rival-jour', 4] } },
      { label: 'Un pro de passage', cost: 0.35, text: 'Il est rapide, cher, et demande où se trouve la salle de massage.', out: { demand: [10, 4], then: ['rival-jour', 4] } },
      { label: 'Papi Roger', text: 'Le village entier annonce sa venue. Roger a ressorti son maillot de 1974.', out: { rep: 3, demand: [8, 4], then: ['rival-jour', 4] } },
    ],
  },
  {
    id: 'rival-jour', title: 'Tout se joue au dernier relais', img: 'histoires/sprint', followUp: true, once: true,
    text: 'Égalité parfaite avant la dernière descente. Ton relayeur te regarde : attaquer, ou assurer ?',
    choices: [
      { label: 'Attaquer', text: 'Victoire pour une demi-roue ! Le directeur de Mega Ride enfile un tablier.', out: { demand: [20, 5], rep: 5, gems: 8, then: ['rival-fin', 6] }, risk: { chance: 0.45, text: 'Chute sans gravité dans le dernier virage. Tu passes la journée à servir des burgers, et tu es plutôt doué.', out: { rep: 2, sat: [4, 3], then: ['rival-fin', 6] } } },
      { label: 'Assurer', text: 'Vous arrivez ensemble, exactement ensemble. Les deux directeurs servent les burgers.', out: { rep: 4, demand: [12, 4], then: ['rival-fin', 6] } },
    ],
  },
  {
    id: 'rival-fin', title: 'Mega Ride à vendre', img: 'histoires/directeur', followUp: true, once: true,
    text: 'Le propriétaire de Mega Ride veut raser le parc pour bâtir un entrepôt. Le directeur, lui, voudrait sauver ses pistes et son équipe.',
    choices: [
      { label: 'Embaucher son équipe', cost: 0.5, text: 'Huit shapers et un directeur qui sait très bien faire les burgers. Tes pistes n’ont jamais été aussi propres.', out: { cond: 25, sat: [6, 8], rep: 5 } },
      { label: 'Lancer une pétition commune', text: 'Douze mille signatures. L’entrepôt se fera ailleurs et Mega Ride devient ton voisin préféré.', out: { rep: 8, demand: [15, 8] } },
      { label: 'Racheter ses modules', cost: 0.3, text: 'Les sauts trouvent une seconde vie chez toi. Le directeur vient les saluer de temps en temps.', out: { gems: 15, demand: [10, 5] } },
    ],
  },
]

const ALPES: Dilemma[] = [
  {
    id: 'refuge', title: 'La gardienne du refuge', img: 'histoires/refuge', world: ['alpes'], months: [2, 3, 4], level: 4, once: true,
    text: 'La gardienne du refuge d’en haut propose une formule : montée le soir, soupe, nuit là-haut et première descente au lever du soleil.',
    choices: [
      { label: 'Lancer la formule', cost: 0.2, text: 'Complet pour trois semaines. Personne n’a dormi, à cause des étoiles et de la soupe à l’ail.', out: { demand: [15, 7], sat: [4, 7], then: ['refuge2', 16] } },
      { label: 'Essayer avec dix personnes', text: 'Dix personnes, dix photos du même lever de soleil, dix avis à cinq étoiles.', out: { rep: 5, then: ['refuge2', 16] } },
    ],
  },
  {
    id: 'transhumance', title: 'Huit cents brebis', img: 'histoires/brebis', world: ['alpes'], months: [2, 5, 6],
    text: 'Le troupeau du col doit traverser le parc ce matin. Le berger s’excuse, les brebis non.',
    choices: [
      { label: 'Ouvrir la voie et en faire une fête', cost: 0.06, text: 'Les riders applaudissent le défilé. Un agneau a fait la verte en entier.', out: { demand: [15, 2], sat: [4, 2] } },
      { label: 'Bloquer une piste une heure', text: 'Le troupeau passe. Il a laissé quelques souvenirs dans les virages.', out: { cond: -6, rep: 2 } },
    ],
  },
]

const CANYON: Dilemma[] = [
  {
    id: 'cinema', title: 'Silence, on tourne', img: 'histoires/tournage', world: ['canyon'], level: 3, once: true,
    text: 'Un studio veut filmer une poursuite à VTT dans tes virages. Le scénario prévoit une explosion. « Petite », précise le producteur.',
    choices: [
      { label: 'Oui, explosion comprise', text: 'Le chèque est grand. Le trou aussi.', out: { money: 1.2, cond: -15, then: ['cinema2', 8] } },
      { label: 'Oui, sans explosion', text: 'Le réalisateur soupire, puis trouve la lumière du soir bien plus belle que ses fumigènes.', out: { money: 0.6, rep: 2, then: ['cinema2', 8] } },
      { label: 'Refuser', text: 'Ils tournent sur un parking, avec un canyon ajouté à l’ordinateur.', out: { rep: 1 } },
    ],
  },
  {
    id: 'cinema2', title: 'L’avant-première', img: 'histoires/cinema', followUp: true, once: true, world: ['canyon'],
    text: 'Le film sort. Le studio propose une projection en plein air au pied des pistes, avec l’acteur principal, qui fait du vélo depuis mardi.',
    choices: [
      { label: 'Organiser la projection', cost: 0.2, text: 'La foule rit, crie et applaudit chaque virage qu’elle reconnaît.', out: { demand: [25, 5], sat: [4, 3] } },
      { label: 'Louer un vélo à l’acteur', text: 'Il tombe quatre fois, remercie tout le monde et poste la vidéo à ses neuf millions d’abonnés.', out: { demand: [18, 5] } },
    ],
  },
  {
    id: 'puits', title: 'Le vieux puits', img: 'histoires/fossile', world: ['canyon'], months: [2, 3, 4, 5], once: true,
    text: 'Derrière les rochers, l’équipe a retrouvé un puits de pionniers. L’eau est claire, et par quarante degrés tout le monde la regarde.',
    choices: [
      { label: 'Le restaurer', cost: 0.25, text: 'Analyses faites, margelle refaite. C’est devenu le point de rendez-vous du parc.', out: { sat: [6, 10], rep: 3, then: ['puits2', 18] } },
      { label: 'Le clôturer proprement', text: 'Un panneau raconte son histoire. Personne n’est tombé dedans, ce qui est un bon début.', out: { rep: 2, then: ['puits2', 18] } },
    ],
  },
  {
    id: 'crue', title: 'Le lit de la rivière sèche', img: 'histoires/crue', world: ['canyon'], weather: ['orage', 'pluie'],
    text: 'Orage en amont : la rivière sèche peut se remplir en vingt minutes. Il fait encore grand soleil au-dessus des riders.',
    choices: [
      { label: 'Évacuer tout de suite', text: 'Des râleurs, puis un grondement, puis plus aucun râleur.', out: { rep: 6, demand: [-5, 1] } },
      { label: 'Poster un guetteur', cost: 0.05, text: 'Il siffle à temps. Tout le monde regarde passer l’eau depuis le talus.', out: { rep: 3, sat: [2, 1] }, risk: { chance: 0.3, text: 'Il siffle un peu tard. Personne n’est blessé, mais trois vélos sont partis en vacances.', out: { rep: -4, money: -0.3 } } },
    ],
  },
]

const ILE: Dilemma[] = [
  {
    id: 'cacao', title: 'La plantation de Célestine', img: 'histoires/cacao', world: ['ile'], once: true, level: 3,
    text: 'Célestine cultive du cacao au-dessus de la piste. Elle propose que les riders traversent sa plantation, contre un coup de main à la récolte.',
    choices: [
      { label: 'Envoyer l’équipe récolter', cost: 0.12, text: 'Tout le monde revient plein de feuilles et de chocolat chaud. Le passage sous les cacaoyers est magnifique.', out: { sat: [6, 8], demand: [8, 5], then: ['cacao2', 16] } },
      { label: 'Proposer la récolte aux riders', text: 'Trente volontaires, deux cents cabosses et une bataille de pulpe. Célestine rit encore.', out: { rep: 5, then: ['cacao2', 16] }, risk: { chance: 0.3, text: 'Trois volontaires, dont deux allergiques au travail. Célestine reste très polie.', out: { rep: -1, then: ['cacao2', 16] } } },
    ],
  },
  {
    id: 'epave', title: 'Un coffre dans les filets', img: 'histoires/gardien', world: ['ile'], once: true, level: 4,
    text: 'Un pêcheur a remonté un coffre. Anselme dit que c’est celui du Capitaine Morel. Anselme dit aussi qu’il ne faut pas l’ouvrir.',
    choices: [
      { label: 'L’ouvrir devant tout le monde', text: 'Des cartes marines, un sextant et la recette d’un rhum. Le musée du port t’offre une récompense.', out: { gems: 12, demand: [18, 3], then: ['epave2', 9] }, risk: { chance: 0.35, text: 'Du sable. Beaucoup de sable. Anselme hoche la tête comme s’il l’avait toujours su.', out: { sat: [3, 2], then: ['epave2', 9] } } },
      { label: 'Le confier au musée du port', text: 'Ils l’ouvrent en laboratoire et t’envoient une copie de la carte. Un sentier y est dessiné, juste là où passe ta piste.', out: { rep: 6, then: ['epave2', 9] } },
    ],
  },
  {
    id: 'cyclone', title: 'Alerte cyclone', img: 'histoires/tempete', world: ['ile'], months: [4, 5, 6], weather: ['orage', 'pluie', 'nuageux'],
    text: 'La météo annonce un cyclone au large. Il devrait passer à côté. « Devrait » est écrit en gras.',
    choices: [
      { label: 'Tout attacher et renforcer', cost: 0.3, text: 'Il passe à côté. Les pistes n’ont pas bougé, et l’équipe dort enfin.', out: { cond: 10, rep: 3 } },
      { label: 'Ouvrir le parc comme abri', cost: 0.1, text: 'Une nuit de cartes, de soupe et de vent. Au matin, tout le monde aide à balayer.', out: { rep: 8, cond: -8 } },
      { label: 'Attendre', text: 'Trois feuilles de palmier et beaucoup de bruit pour rien.', out: {}, risk: { chance: 0.45, text: 'Il est passé moins à côté que prévu. Les virages du bas sont dans le lagon.', out: { cond: -30 } } },
    ],
  },
  {
    id: 'perroquet', title: 'Le perroquet qui annonce les départs', img: 'histoires/perroquet', world: ['ile'],
    text: 'Un perroquet a appris à dire « Partez ! ». Il s’en sert sans arrêt, et surtout pas au bon moment.',
    choices: [
      { label: 'Lui apprendre « Attendez »', cost: 0.03, text: 'Il alterne désormais les deux. Les départs sont devenus un jeu de nerfs que tout le monde adore.', out: { sat: [4, 3] } },
      { label: 'L’engager comme animateur', text: 'Payé en papayes, toujours à l’heure, très apprécié des enfants.', out: { demand: [10, 3] }, risk: { chance: 0.3, text: 'Il a aussi appris ce que crient les riders en tombant. Les parents sont moins ravis.', out: { rep: -2, sat: [2, 2] } } },
    ],
  },
]

export const LONG_DILEMMAS: Dilemma[] = [...RIVAL, ...ALPES, ...CANYON, ...ILE]
