// Décisions des bâtiments, deuxième série : ceux qui n'avaient encore rien à raconter.
import type { Dilemma } from './dilemmas'

export const MORE_BUILDING_DILEMMAS: Dilemma[] = [
  {
    id: 'navette-detour', title: 'Un détour de douze minutes', img: 'histoires/car', needs: 'navette', once: true,
    text: 'La maison de retraite demande si la navette pourrait passer devant chez elle le matin. Personne n’y fait de vélo. Ils voudraient juste voir du monde.',
    choices: [
      { label: 'Faire le détour', cost: 0.08, text: 'Neuf passagers le premier jour, avec des couvertures et des jumelles. Ils notent les sauts sur dix, et ils sont sévères.', out: { rep: 4, sat: [3, 4], then: ['navette-detour2', 8] } },
      { label: 'Les inviter le dimanche seulement', cost: 0.02, text: 'Le dimanche devient leur jour. Ils arrivent en avance, et ils gardent les places.', out: { rep: 2 } },
      { label: 'Garder le trajet court', text: 'La navette reste à l’heure. Le chauffeur, lui, regarde chaque matin de ce côté-là.', out: { demand: [5, 3] } },
    ],
  },
  {
    id: 'navette-detour2', title: 'Un jury très officiel', img: 'histoires/chaises', followUp: true, once: true,
    text: 'Les pensionnaires ont fabriqué des pancartes de 1 à 10. Les riders demandent maintenant à être notés, et font la queue pour l’être.',
    choices: [
      { label: 'Leur installer une vraie tribune', cost: 0.2, text: 'Trois bancs, un parasol, une sonnette. Un champion est reparti avec un 4. Il a promis de revenir.', out: { demand: [14, 6], sat: [4, 6], gems: 4 } },
      { label: 'Laisser les pancartes et les chaises pliantes', text: 'Rien ne change, et c’est très bien ainsi.', out: { demand: [7, 4], sat: [2, 4] } },
    ],
  },
  {
    id: 'snack-recette', title: 'La sauce est trop bonne', img: 'histoires/sauce', needs: 'snack', once: true,
    text: 'Un industriel propose d’acheter la recette de la sauce du snack. La recette n’existe pas : elle change chaque jour selon ce qu’il reste.',
    choices: [
      { label: 'Avouer la vérité', text: 'Il rit, puis il reprend une barquette. Il en parle partout, ce qui est encore mieux qu’un chèque.', out: { rep: 3, demand: [10, 4] } },
      { label: 'Écrire une recette au hasard', text: 'Il paie comptant et repart content. Son usine produira bientôt douze mille pots de quelque chose.', out: { money: 0.7 }, risk: { chance: 0.4, text: 'Il goûte la recette devant toi. Un long silence s’installe, puis il redemande son chèque.', out: { rep: -3 } } },
    ],
  },
  {
    id: 'location-abime', title: 'Un vélo rendu en deux morceaux', img: 'histoires/deuxmorceaux', needs: 'location',
    text: 'Le client pose le vélo de location sur le comptoir, puis la roue avant à côté. Il assure qu’il était déjà comme ça.',
    choices: [
      { label: 'Garder la caution', text: 'C’est le règlement, et il le sait. Il raconte quand même sa version à tout le parking.', out: { money: 0.25, rep: -2 } },
      { label: 'Réparer et sourire', cost: 0.05, text: 'Il revient une heure plus tard, tout rouge, et raconte enfin la vraie chute. Elle valait le déplacement.', out: { rep: 3, sat: [2, 2] } },
      { label: 'Lui proposer de le réparer lui-même', text: 'Il y passe l’après-midi et repart fier comme un mécano.', out: { rep: 4 }, risk: { chance: 0.35, text: 'Il reste trois vis sur l’établi. Personne n’ose essayer le vélo.', out: { money: -0.15 } } },
    ],
  },
  {
    id: 'toilettes-poeme', title: 'Un poème sur la porte', img: 'histoires/poeme', needs: 'toilettes', once: true,
    text: 'Quelqu’un écrit des poèmes au feutre sur la porte des toilettes. Ils sont bons. La file s’allonge, car chacun prend le temps de lire.',
    choices: [
      { label: 'Repeindre la porte', cost: 0.03, text: 'La porte est impeccable et la file avance. Le lendemain, on y lit un seul mot : « Dommage. »', out: { sat: [1, 2] } },
      { label: 'Poser un tableau et des craies', cost: 0.05, text: 'En trois jours, il faut un deuxième tableau. Tu apprends que quatre riders et une factrice sont poètes.', out: { sat: [4, 5], rep: 3, then: ['toilettes-poeme2', 7] } },
      { label: 'Laisser faire', text: 'Un nouveau poème apparaît chaque matin. Tu te surprends à passer vérifier.', out: { sat: [2, 4] } },
    ],
  },
  {
    id: 'toilettes-poeme2', title: 'Le prix de la Porte', img: 'histoires/poeme', followUp: true, once: true,
    text: 'Une petite maison d’édition a vu les tableaux. Elle veut publier un recueil et demande un titre, avec le nom du parc sur la couverture.',
    choices: [
      { label: '« Occupé »', text: 'Le recueil se vend très bien. On te demande des dédicaces, et l’on te tend toujours un feutre.', out: { rep: 5, demand: [12, 4], gems: 4 } },
      { label: '« Poèmes de pleine pente »', text: 'Les critiques parlent d’un souffle nouveau. Personne n’a osé leur dire où tout a commencé.', out: { rep: 6, demand: [8, 5], gems: 4 } },
    ],
  },
  {
    id: 'hotel-ronfleur', title: 'La chambre 7 ronfle', img: 'histoires/ronfleur', needs: 'hebergement',
    text: 'Tout l’hébergement a entendu la chambre 7 cette nuit. Son occupant, lui, a très bien dormi et reste jusqu’à samedi.',
    choices: [
      { label: 'Offrir des bouchons d’oreilles', cost: 0.04, text: 'Une paire sur chaque oreiller, avec un mot d’excuse. Les clients en rient au petit déjeuner.', out: { sat: [2, 3], rep: 2 } },
      { label: 'Lui parler en tête à tête', text: 'Il l’ignorait complètement. Il change de chambre, et tout le couloir lui offre un café.', out: { rep: 2, sat: [2, 2] }, risk: { chance: 0.3, text: 'Il se vexe et part avant midi. Le silence de la nuit suivante est un peu gêné.', out: { rep: -2 } } },
      { label: 'Ne rien dire', text: 'Le deuxième matin, douze riders s’endorment sur leur tartine.', out: { sat: [-3, 2] } },
    ],
  },
  {
    id: 'telesiege-demande', title: 'Une demande en l’air', img: 'histoires/panne', needs: 'telesiege', once: true,
    text: 'Un rider voudrait que le télésiège s’arrête deux minutes, à mi-hauteur, à 16 h précises. Il a une bague dans son gant, et les mains qui tremblent.',
    choices: [
      { label: 'Arrêter le télésiège', text: 'Deux minutes de silence, puis un « oui » que l’on entend jusqu’au parking. Tous les sièges applaudissent.', out: { rep: 5, sat: [5, 3], then: ['fiances2', 32] }, risk: { chance: 0.25, text: 'La bague tombe. Quarante riders la cherchent jusqu’au soir, et c’est elle qui la retrouve. Elle dit oui.', out: { rep: 6, sat: [3, 3], then: ['fiances2', 32] } } },
      { label: 'Lui proposer plutôt l’arrivée', text: 'Il fait sa demande casque sur la tête, à bout de souffle. Elle dit oui avant la fin de la phrase.', out: { rep: 3, sat: [2, 2] } },
    ],
  },
  {
    id: 'teleski-record', title: 'Quatre sur une perche', img: 'histoires/perche', needs: 'teleski',
    text: 'Quatre copains veulent monter au téléski sur la même perche pour battre un record. Le record n’existe pas, ils viennent de l’inventer.',
    choices: [
      { label: 'Refuser poliment', text: 'Ils battent alors le record du plus long débat devant un téléski. Tu l’homologues.', out: { rep: 2 } },
      { label: 'Essayer, au ralenti, sur le plat', cost: 0.03, text: 'Onze mètres. Ils encadrent le certificat, que tu as rempli au dos d’un ticket.', out: { demand: [8, 3], sat: [2, 2] }, risk: { chance: 0.4, text: 'Trois mètres, puis un tas. Personne n’a mal, mais il faut remettre la perche en place.', out: { money: -0.12, sat: [1, 2] } } },
    ],
  },
  {
    id: 'lavage-eau', title: 'L’eau du lavage', img: 'histoires/boue', needs: 'lavage', once: true,
    text: 'Le lavage consomme beaucoup d’eau. Une rideuse, qui est aussi plombière, propose d’en récupérer et d’en filtrer la moitié.',
    choices: [
      { label: 'Installer ses cuves', cost: 0.3, text: 'Trois cuves, deux filtres, zéro gaspillage. L’eau ressort plus claire que certains riders.', out: { rep: 6, demand: [8, 6], gems: 3 } },
      { label: 'Limiter chaque lavage à deux minutes', text: 'On n’a jamais vu des gens frotter aussi vite. Certains reviennent pour battre leur temps.', out: { rep: 2, sat: [1, 3] } },
      { label: 'Garder le lavage comme il est', text: 'Les vélos brillent. La facture aussi.', out: { money: -0.1 } },
    ],
  },
  {
    id: 'bureau-reunion', title: 'La réunion sur les réunions', img: 'histoires/reunion', needs: 'bureau',
    text: 'Le bureau propose une réunion pour décider du nombre de réunions. Elle durerait la matinée, il fait beau, et tout le monde regarde par la fenêtre.',
    choices: [
      { label: 'La tenir en roulant', text: 'Tout est décidé en une descente. Le compte rendu tient en un mot : « Moins. »', out: { sat: [3, 3], rep: 1 } },
      { label: 'La tenir jusqu’au bout', text: 'Trois heures, quatre graphiques, et une vraie économie trouvée à la dernière minute.', out: { money: 0.35 } },
      { label: 'L’annuler', text: 'Un cri de joie monte du bureau. L’équipe travaille mieux que jamais, dehors.', out: { sat: [2, 2] } },
    ],
  },
  {
    id: 'solaire-surplus', title: 'Trop de soleil', img: 'histoires/guirlandes', needs: 'solaire', weather: ['soleil'],
    text: 'La centrale produit plus que le parc ne consomme. Il y a de l’électricité à ne savoir qu’en faire jusqu’à ce soir.',
    choices: [
      { label: 'La vendre au réseau', text: 'Le compteur tourne à l’envers, et tout le monde vient le regarder faire.', out: { money: 0.4 } },
      { label: 'Offrir la recharge à tous', text: 'Téléphones, vélos, et même une brosse à dents. Personne ne repart à plat.', out: { sat: [3, 2], rep: 2 } },
      { label: 'Allumer toutes les guirlandes en plein jour', text: 'Cela ne sert absolument à rien. Les photos sont superbes.', out: { demand: [9, 2] } },
    ],
  },
  {
    id: 'parking-peinture', title: 'Un dessin sur le parking', img: 'histoires/velogeant', needs: 'parking2', once: true,
    text: 'Les lignes du nouveau parking sont à peindre. Le peintre propose autre chose : un immense vélo, dont les rayons seraient les places.',
    choices: [
      { label: 'Peindre le vélo géant', cost: 0.12, text: 'Vu d’en haut, c’est magnifique. Vu d’en bas, personne ne sait où se garer, mais tout le monde trouve cela beau.', out: { rep: 4, demand: [12, 5], then: ['velo-geant2', 25] }, risk: { chance: 0.25, text: 'Le vélo a trois roues. Le peintre assure que c’est voulu. Les gens viennent les compter.', out: { rep: 2, demand: [9, 4], then: ['velo-geant2', 25] } } },
      { label: 'Des lignes droites, comme partout', cost: 0.03, text: 'Tout le monde se gare du premier coup. C’est moins beau, et très reposant.', out: { sat: [2, 5] } },
    ],
  },
  {
    id: 'piquenique-fourmis', title: 'La table des fourmis', img: 'histoires/fourmis', needs: 'piquenique',
    text: 'Une colonie de fourmis a choisi une table de l’aire de pique-nique. Elle a l’air de s’y plaire, et elle a une vraie organisation.',
    choices: [
      { label: 'Leur laisser la table', text: 'Une pancarte annonce « Réservée ». Les enfants y déposent une miette et saluent la reine.', out: { sat: [3, 3], rep: 2 } },
      { label: 'Déplacer la table de vingt mètres', cost: 0.02, text: 'Les fourmis restent, la table part, tout le monde est content. Elles ont mis une heure à s’en apercevoir.', out: { sat: [2, 2] } },
      { label: 'Installer un goûter plus loin pour elles', text: 'Elles changent d’adresse en file indienne. C’est la file la mieux tenue du parc.', out: { rep: 2 }, risk: { chance: 0.35, text: 'Elles gardent la table et prennent aussi le goûter. Bien joué.', out: { sat: [1, 2] } } },
    ],
  },
  {
    id: 'ebike-batterie', title: 'Une panne loin de tout', img: 'histoires/batterie', needs: 'ebike',
    text: 'Un rider en vélo électrique est à plat au point le plus éloigné du parc. Le vélo pèse vingt-cinq kilos, et la remontée est longue.',
    choices: [
      { label: 'Lui apporter une batterie', cost: 0.03, text: 'Il a préparé un discours de remerciement en t’attendant. Il a eu le temps d’en faire trois versions.', out: { rep: 3, sat: [2, 2] } },
      { label: 'Lui rappeler que le vélo a des pédales', text: 'Un silence, puis : « Ah oui. » Il arrive une heure plus tard, ravi, et raconte son exploit à tout le café.', out: { rep: 2 }, risk: { chance: 0.35, text: 'Il arrive deux heures plus tard, et il ne raconte rien du tout.', out: { rep: -2 } } },
    ],
  },
  {
    id: 'enfants-loi', title: 'Le règlement des enfants', img: 'histoires/reglement', needs: 'parcenfants', once: true,
    text: 'Les enfants du parc ont voté leur propre règlement. Article premier : les parents aussi doivent mettre leurs coudières. Ils demandent ta signature.',
    choices: [
      { label: 'Signer, et l’afficher à l’entrée', text: 'Des adultes en coudières partout. Les secours n’ont jamais eu une journée aussi calme.', out: { rep: 5, sat: [3, 4], then: ['enfants-loi2', 9] } },
      { label: 'Négocier l’article sept', text: 'Tu obtiens que la glace ne soit pas obligatoire au petit déjeuner. Le reste est adopté.', out: { rep: 3, sat: [2, 3] } },
    ],
  },
  {
    id: 'enfants-loi2', title: 'Une visite très sérieuse', img: 'histoires/reglement', followUp: true, once: true,
    text: 'La mairie a entendu parler du règlement et voudrait l’appliquer en ville. Les enfants acceptent de la recevoir, mais seulement au toboggan.',
    choices: [
      { label: 'Préparer la salle, enfin le toboggan', cost: 0.05, text: 'L’accord est signé au feutre rose. La ville paie une nouvelle balançoire, et les coudières de toute l’équipe municipale.', out: { rep: 5, demand: [12, 5], gems: 4 } },
      { label: 'Laisser les enfants tout organiser', text: 'La réunion dure onze minutes et se termine par un goûter. La mairie n’avait jamais rien conclu aussi vite.', out: { rep: 6, sat: [4, 4], gems: 3 } },
    ],
  },
  {
    id: 'secours-calme', title: 'Personne ne tombe', img: 'histoires/personnetombe', needs: 'secours',
    text: 'Pas une seule chute depuis ce matin. Les secouristes ont rangé trois fois l’armoire à pansements, et commencent à regarder les gens avec espoir.',
    choices: [
      { label: 'Leur offrir une descente', text: 'Ils roulent tous ensemble, prudemment, et se relèvent mutuellement à chaque virage par habitude.', out: { sat: [3, 2], rep: 1 } },
      { label: 'Organiser une leçon pour le public', cost: 0.03, text: 'Trente riders apprennent à faire un bandage. Beaucoup repartent momifiés, et fiers.', out: { rep: 4 } },
      { label: 'Ne surtout rien dire tout haut', text: 'Trop tard : quelqu’un l’a dit. Deux genoux écorchés dans l’heure, et une équipe ravie.', out: { sat: [1, 1] } },
    ],
  },
]
