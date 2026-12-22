// Une longue histoire par montagne, en quatre épisodes. Aucun choix ne la termine trop tôt : chacun change seulement la façon d'y arriver.
import type { Dilemma } from './dilemmas'

export const MOUNTAIN_SAGAS: Dilemma[] = [
  // --- Alpes : le tire-fesses de Lucette ---
  {
    id: 'saga-lucette', title: 'Des poteaux dans les ronces', img: 'histoires/tirefesses', world: ['alpes'], level: 4, once: true,
    text: 'Deux riders perdus ont trouvé des poteaux, des roues et un câble sous les ronces. Un tire-fesses entier dort là depuis 1970. Une plaque dit : « Ne pas se retourner. »',
    choices: [
      { label: 'Dégager les ronces', cost: 0.05, text: 'Trois jours, quarante volontaires, soixante épines par personne. Il est presque complet. Il manque la manivelle.', out: { rep: 2, sat: [2, 3], then: ['saga-lucette2', 5] } },
      { label: 'Interroger les anciens', text: 'Au café, tout le monde se tait, puis tout le monde parle en même temps. Un prénom revient toujours : Lucette.', out: { rep: 3, then: ['saga-lucette2', 4] } },
    ],
  },
  {
    id: 'saga-lucette2', title: 'Lucette et la manivelle', img: 'histoires/tirefesses2', world: ['alpes'], followUp: true, once: true,
    text: 'Lucette a quatre-vingt-sept ans. Elle a tenu ce levier douze hivers, et le dernier soir, elle est partie avec la manivelle. « On ne m’avait pas dit merci. »',
    choices: [
      { label: 'Lui dire merci, tout simplement', text: 'Elle pose la manivelle sur la table, enveloppée dans un torchon. Elle l’a graissée chaque printemps, cinquante-cinq fois.', out: { rep: 4, then: ['saga-lucette3', 6] } },
      { label: 'Organiser la fête qu’elle n’a pas eue', cost: 0.12, text: 'Un accordéon, un gâteau, et cent personnes qui crient merci avec cinquante-cinq ans de retard. Elle a mis son pull de 1958.', out: { rep: 3, sat: [5, 4], demand: [8, 3], then: ['saga-lucette3', 6] } },
    ],
  },
  {
    id: 'saga-lucette3', title: 'Rouge, forcément rouge', img: 'histoires/tirefesses2', world: ['alpes'], followUp: true, once: true,
    text: 'Le tire-fesses est réparé. L’équipe propose un gris discret. Lucette, elle, a apporté un pot de peinture rouge et un très grand pinceau.',
    choices: [
      { label: 'Rouge', cost: 0.05, text: 'Il se voit depuis l’autre versant. Le maire voisin a appelé pour savoir ce que c’était, et si l’on pouvait en avoir un.', out: { demand: [12, 4], then: ['saga-lucette4', 5] } },
      { label: 'Laisser les riders voter', text: 'Trois cent douze voix pour le rouge, une pour le gris. L’équipe nie.', out: { sat: [4, 4], then: ['saga-lucette4', 5] } },
    ],
  },
  {
    id: 'saga-lucette4', title: 'Premier tour depuis 1970', img: 'histoires/tirefesses2', world: ['alpes'], followUp: true, once: true,
    text: 'Les vélos sont accrochés, le câble chante. Lucette a la main sur le levier. Elle demande qui monte en premier.',
    choices: [
      { label: 'Elle', text: 'Un mécano tient le levier, elle prend la perche. Tout en haut, elle s’est retournée. Elle attendait cela depuis longtemps.', out: { rep: 6, sat: [5, 5], gems: 8 } },
      { label: 'Les deux riders perdus', text: 'Ils montent, très droits, très fiers. En haut, ils se perdent encore, par principe.', out: { demand: [14, 5], rep: 3, gems: 8 } },
      { label: 'Tout le monde, à tour de rôle', text: 'La file fait le tour du parking. Lucette ne lâche pas le levier avant le dernier, à la nuit tombée.', out: { demand: [10, 7], sat: [3, 5], gems: 8 } },
    ],
  },
  // --- Canyon : la radio qui n'existe pas ---
  {
    id: 'saga-radio', title: 'La radio qui n’existe pas', img: 'histoires/radiopirate', world: ['canyon'], level: 4, once: true,
    text: 'Chaque nuit, à onze heures, les talkies-walkies de l’équipe captent la même voix : elle passe un disque et donne la météo de 1974. Elle ne se trompe jamais.',
    choices: [
      { label: 'Suivre le signal à vélo', text: 'Le signal monte, tourne, redescend. Au fond du canyon, une fenêtre est allumée. Quelqu’un y danse.', out: { rep: 1, sat: [2, 3], then: ['saga-radio2', 4] } },
      { label: 'Lui répondre au talkie', text: 'Un silence. Puis la voix dit : « Enfin. Cela fait cinquante ans que je demande si quelqu’un m’entend. »', out: { rep: 3, then: ['saga-radio2', 3] } },
    ],
  },
  {
    id: 'saga-radio2', title: 'Dolores, en direct', img: 'histoires/radiopirate2', world: ['canyon'], followUp: true, once: true,
    text: 'Dolores anime Radio Coyote depuis 1974, seule, avec mille disques. La station a fermé la même année. Personne n’a pensé à la prévenir.',
    choices: [
      { label: 'Lui dire la vérité', text: 'Elle baisse la musique, réfléchit, puis la remonte. « Alors je n’ai aucun retard. Parfait. »', out: { rep: 4, then: ['saga-radio3', 6] } },
      { label: 'Lui demander un disque', text: 'Elle le trouve sans regarder. C’est celui que tu avais en tête, et tu ne l’avais pas dit.', out: { sat: [4, 4], then: ['saga-radio3', 6] } },
    ],
  },
  {
    id: 'saga-radio3', title: 'L’antenne penche', img: 'histoires/radiopirate', world: ['canyon'], followUp: true, once: true,
    text: 'Le vent a plié l’antenne. Sans elle, plus d’émission à onze heures. Dolores a commencé à ranger ses disques, par ordre de tristesse.',
    choices: [
      { label: 'La redresser avec l’équipe', text: 'Six mécanos, une corde, un cadre de vélo en guise de cale. L’antenne tient. Elle capte aussi un match de base-ball, on ne sait d’où.', out: { rep: 3, sat: [3, 3], then: ['saga-radio4', 5] } },
      { label: 'En offrir une neuve', cost: 0.2, text: 'On entend désormais Radio Coyote jusque dans l’État voisin. Trois camions se sont arrêtés pour danser.', out: { demand: [14, 6], then: ['saga-radio4', 5] } },
    ],
  },
  {
    id: 'saga-radio4', title: 'Onze heures pile', img: 'histoires/radiopirate2', world: ['canyon'], followUp: true, once: true,
    text: 'Ce soir, tout le parc a une radio à la main. Dolores a une question avant de lancer la musique : à qui dédier la première chanson ?',
    choices: [
      { label: 'À ceux qui roulent la nuit', text: 'Des dizaines de lampes s’allument dans le canyon, une par une. Dolores les compte à l’antenne, et sa voix tremble un peu.', out: { rep: 5, demand: [12, 5], gems: 8 } },
      { label: 'À Dolores', text: 'Un long silence sur les ondes. Puis : « Celle-là, je ne l’avais pas prévue. » Et le disque part de travers.', out: { rep: 6, sat: [4, 5], gems: 8 } },
      { label: 'À la météo de 1974', text: 'Grand soleil, vent faible. Le lendemain, exactement cela. Elle refuse d’expliquer.', out: { demand: [10, 6], sat: [4, 4], gems: 8 } },
    ],
  },
  // --- Île : la bouteille à la mer ---
  {
    id: 'saga-bouteille', title: 'Une bouteille au bas de la piste', img: 'histoires/bouteille', world: ['ile'], level: 4, once: true,
    text: 'Manoa a trouvé une bouteille dans le sable. Dedans, un mot d’enfant : « Je m’appelle Teva, j’ai un vélo mais mon île n’a pas de pente. Et chez toi ? »',
    choices: [
      { label: 'Répondre par bouteille', text: 'Manoa dessine la piste du volcan, en très penchée, et lance la bouteille au bout du ponton. Elle attend. Quatre minutes, puis tous les jours.', out: { sat: [3, 3], rep: 1, then: ['saga-bouteille2', 6] } },
      { label: 'Y glisser un forfait', cost: 0.01, text: 'Valable un jour, sans date. Le caissier a tamponné la bouteille aussi, par sécurité.', out: { rep: 3, then: ['saga-bouteille2', 6] } },
    ],
  },
  {
    id: 'saga-bouteille2', title: 'La réponse de Teva', img: 'histoires/bouteille', world: ['ile'], followUp: true, once: true,
    text: 'Une bouteille est revenue. Teva a construit une bosse avec des noix de coco. Elle fait vingt centimètres. Son île entière est venue la voir.',
    choices: [
      { label: 'Lui envoyer des plans', text: 'Les shapers dessinent une bosse en noix de coco de quarante centimètres. C’est leur projet le plus sérieux de l’année.', out: { cond: 6, rep: 2, then: ['saga-bouteille3', 7] } },
      { label: 'L’afficher à la caisse', text: 'Chaque visiteur ajoute un mot. Il faut une bouteille plus grande, puis une dame-jeanne.', out: { demand: [10, 4], then: ['saga-bouteille3', 7] } },
    ],
  },
  {
    id: 'saga-bouteille3', title: 'Plus de nouvelles', img: 'histoires/bateau', world: ['ile'], followUp: true, once: true,
    text: 'Dix marées, et pas une bouteille. Manoa regarde l’horizon en mangeant très lentement. Un pêcheur connaît l’île de Teva : une journée de mer, si le vent veut.',
    choices: [
      { label: 'Affréter le bateau du pêcheur', cost: 0.18, text: 'Il part à l’aube, avec un casque de taille enfant accroché au mât.', out: { rep: 4, then: ['saga-bouteille4', 4] } },
      { label: 'Attendre avec Manoa', text: 'Le soir, tout le bas du parc regarde la mer avec elle. Personne ne parle, sauf un perroquet, qui s’excuse.', out: { sat: [5, 5], then: ['saga-bouteille4', 5] } },
    ],
  },
  {
    id: 'saga-bouteille4', title: 'Une voile à l’horizon', img: 'histoires/bouteille2', world: ['ile'], followUp: true, once: true,
    text: 'Une voile arc-en-ciel approche du ponton. À bord, Teva fait de grands signes, avec son petit vélo. Il n’a plus écrit parce qu’il était déjà en route.',
    choices: [
      { label: 'Leur ouvrir la piste rien qu’à eux', text: 'Manoa devant, Teva derrière. On les entend rire depuis la plage, de la première courbe à la dernière.', out: { rep: 6, sat: [4, 5], gems: 8 } },
      { label: 'Les faire descendre avec tout le parc', text: 'Cent cinquante riders dans leur sillage. Teva n’avait jamais vu cent cinquante personnes au même endroit, ni une pente.', out: { demand: [15, 5], sat: [3, 3], gems: 8 } },
      { label: 'Lui faire dessiner une bosse', text: 'Il la fait en noix de coco. Elle est à l’entrée du parc, et il est interdit de la déplacer.', out: { demand: [10, 7], rep: 3, gems: 8 } },
    ],
  },
]
