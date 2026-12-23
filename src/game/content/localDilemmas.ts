// Trois histoires en deux temps par montagne : ce que l'on raconte des Alpes ne se raconte ni au canyon ni sur l'île.
import type { Dilemma } from './dilemmas'

export const LOCAL_DILEMMAS: Dilemma[] = [
  // --- Alpes ---
  {
    id: 'cabri', title: 'Le cabri qui voulait descendre', img: 'histoires/chamois', world: ['alpes'], months: [1, 2, 3], once: true,
    text: 'Un petit chamois suit les riders. Il attend au départ, il descend derrière le dernier, puis il remonte en trois bonds. Sa mère regarde de loin, l’air de penser à autre chose.',
    choices: [
      { label: 'Fermer la piste quand il descend', text: 'Un sifflet, un passage, quatre minutes d’attente. Personne ne râle : on parie sur son temps.', out: { sat: [5, 4], rep: 3, then: ['cabri2', 10] } },
      { label: 'Lui garder un couloir au bord', cost: 0.07, text: 'Deux cordes, trois piquets. Il a sauté par-dessus, regardé le couloir, puis il l’a adopté.', out: { rep: 5, then: ['cabri2', 10] } },
    ],
  },
  {
    id: 'cabri2', title: 'Il a grandi', img: 'histoires/chamois', world: ['alpes'], followUp: true, once: true,
    text: 'Le cabri a maintenant des cornes et une bande de copains. À sept, ils tiennent moins bien dans le couloir. La garde du parc naturel te demande ce que tu comptes faire.',
    choices: [
      { label: 'Leur rendre toute la crête', text: 'La trace monte un peu moins haut. En échange, chaque matin, sept silhouettes font la course au-dessus des pistes, et tout le monde lève la tête.', out: { rep: 8, sat: [3, 6] } },
      { label: 'Construire une passerelle pour eux', cost: 0.18, text: 'Un pont d’herbe, au-dessus du virage. Ils l’ont boudé deux jours. Le troisième, ils faisaient la queue.', out: { demand: [16, 7], rep: 4 } },
    ],
  },
  {
    id: 'reine', title: 'La reine de l’alpage', img: 'histoires/vache', world: ['alpes'], months: [2, 3, 4], once: true,
    text: 'Pâquerette, sept cents kilos, reine du troupeau, a choisi l’arrivée de la bleue pour ruminer. Son éleveuse est désolée : « On ne lui dit pas où aller. On lui demande. »',
    choices: [
      { label: 'Lui demander', text: 'Tu lui as parlé dix minutes. Elle a mâché, réfléchi, puis elle s’est décalée d’un mètre. L’éleveuse n’avait jamais vu ça.', out: { rep: 4, sat: [3, 3], then: ['reine2', 9] }, risk: { chance: 0.35, text: 'Tu lui as parlé dix minutes. Elle a mangé ta manche. L’arrivée est déplacée, provisoirement.', out: { sat: [4, 3], then: ['reine2', 9] } } },
      { label: 'Déplacer l’arrivée', cost: 0.05, text: 'La banderole passe vingt mètres plus haut. Le lendemain, Pâquerette aussi.', out: { rep: 3, then: ['reine2', 9] } },
    ],
  },
  {
    id: 'reine2', title: 'La descente en fleurs', img: 'histoires/vachefleurie', world: ['alpes'], followUp: true, once: true,
    text: 'C’est le jour où le troupeau redescend, couvert de fleurs. Pâquerette s’est arrêtée devant le parc et refuse d’aller plus loin. Trois villages attendent derrière elle.',
    choices: [
      { label: 'Lui ouvrir la bleue', text: 'Elle l’a descendue au pas, cloche au cou, avec quatre-vingts vaches et deux cents riders à pied. Son temps est affiché à l’accueil : une heure douze.', out: { demand: [20, 5], rep: 5, cond: -8 } },
      { label: 'Lui rendre les honneurs', text: 'L’équipe s’est alignée, casque à la main. Pâquerette a passé la haie d’honneur très lentement, puis elle a repris la route. L’éleveuse s’est mouchée.', out: { rep: 8, sat: [3, 4] } },
    ],
  },
  {
    id: 'aiguilles', title: 'Le tapis d’or', img: 'histoires/melezes', world: ['alpes'], months: [5, 6], once: true,
    text: 'Les mélèzes perdent leurs aiguilles et la piste est devenue dorée. C’est magnifique, et cela glisse comme du savon. Le râteau est prêt, personne n’ose commencer.',
    choices: [
      { label: 'Râteler la piste, garder les bords', cost: 0.05, text: 'Une ligne brune au milieu de l’or. Les photos sont encore plus belles, et tout le monde tient debout.', out: { demand: [14, 4], cond: 6, then: ['aiguilles2', 7] } },
      { label: 'Laisser l’or, et prévenir', text: 'La pancarte dit « Beau, mais glissant ». Un poète et trois plâtres plus tard, elle est très photographiée.', out: { sat: [4, 4], rep: 1, then: ['aiguilles2', 7] } },
    ],
  },
  {
    id: 'aiguilles2', title: 'Une montagne d’aiguilles', img: 'histoires/melezes', world: ['alpes'], followUp: true, once: true,
    text: 'Derrière l’atelier, le tas d’aiguilles fait maintenant deux mètres. Une matelassière du village le trouve « exactement comme il faut ». Un jardinier aussi.',
    choices: [
      { label: 'Tout donner à la matelassière', text: 'Elle a cousu douze coussins pour la file d’attente. Ils sentent la forêt. On s’assoit, on ferme les yeux, on laisse passer son tour.', out: { sat: [6, 7], rep: 2 } },
      { label: 'Tout donner au jardinier', text: 'Au printemps, il est revenu avec quarante pieds de myrtilles à planter au bord des pistes. « Un prêté pour un rendu. »', out: { rep: 6, demand: [8, 6] } },
    ],
  },
  // --- Canyon ---
  {
    id: 'saut-canyon', title: 'Au-dessus du vide', img: 'histoires/ruby', world: ['canyon'], once: true,
    text: 'Ruby, cascadeuse, veut sauter la faille du sud. Onze mètres. Elle a tout calculé, tout noté, et elle te tend le carnet : « Trouve l’erreur. S’il y en a une, je ne saute pas. »',
    choices: [
      { label: 'Vérifier avec toute l’équipe', cost: 0.06, text: 'Deux jours de calculs. L’atelier a trouvé une virgule. Ruby a pâli, corrigé, puis serré très fort la main du mécanicien.', out: { rep: 5, then: ['saut-canyon2', 8] } },
      { label: 'Lui proposer un airbag géant au fond', cost: 0.14, text: 'On le voit depuis la lune. Elle a sauté dessus vingt fois, et la vingt et unième, elle est passée au-dessus.', out: { demand: [14, 4], then: ['saut-canyon2', 8] } },
      { label: 'Refuser', text: 'Elle hoche la tête et range le carnet. « Tu es la première personne à dire non. Merci d’avoir lu. »', out: { rep: 4 } },
    ],
  },
  {
    id: 'saut-canyon2', title: 'Le jour du grand saut', img: 'histoires/ruby', world: ['canyon'], followUp: true, once: true,
    text: 'Le vent est bon, la rampe est prête. Une chaîne de télévision propose de retransmettre le saut. Ruby hausse les épaules : « C’est ton canyon. Moi, je serai occupée. »',
    choices: [
      { label: 'Accepter la télévision', text: 'Trois secondes en l’air, onze pays en direct. À l’arrivée, elle a demandé un sandwich. On l’a vu en direct aussi.', out: { demand: [26, 6], money: 0.5 } },
      { label: 'Le garder entre nous', text: 'Quarante personnes, pas un bruit, une ombre qui passe. Personne n’a filmé. On se le raconte encore, et la faille gagne un mètre chaque semaine.', out: { rep: 8, sat: [6, 5] } },
    ],
  },
  {
    id: 'fleur-rare', title: 'La fleur qui s’ouvre une nuit', img: 'histoires/desert', world: ['canyon'], months: [0, 1, 2], once: true,
    text: 'Un cactus au bord de la rouge va fleurir. Une seule fois dans l’année, une seule nuit. La botaniste a planté sa chaise devant et ne la quitte plus.',
    choices: [
      { label: 'Ouvrir le parc cette nuit-là', cost: 0.08, text: 'Deux cents personnes assises dans le noir. À minuit douze, la fleur s’est ouverte. On a entendu quelqu’un chuchoter « bravo ».', out: { demand: [16, 4], rep: 4, then: ['fleur-rare2', 9] } },
      { label: 'Laisser la botaniste seule avec elle', text: 'Au matin, elle avait les yeux rouges et un dessin magnifique. Elle l’a accroché au guichet, sans un mot.', out: { rep: 6, then: ['fleur-rare2', 9] } },
    ],
  },
  {
    id: 'fleur-rare2', title: 'Trois graines', img: 'histoires/desert', world: ['canyon'], followUp: true, once: true,
    text: 'La fleur a laissé trois graines. La botaniste te les pose dans la main. « Elles mettront trente ans à fleurir. Il faut quelqu’un de patient, ou d’optimiste. »',
    choices: [
      { label: 'Les planter au départ de la piste', text: 'Trois petits pots, trois pancartes : « Rendez-vous dans trente ans. » Les gens prennent la date en note, très sérieusement.', out: { sat: [5, 7], rep: 3 } },
      { label: 'Les confier à trois enfants', text: 'Ils ont signé un contrat au feutre. Chaque semaine, ils envoient des nouvelles. Pour l’instant, la nouvelle est : « Toujours rien. On y croit. »', out: { rep: 7 } },
    ],
  },
  {
    id: 'noces-ballon', title: 'Un oui à trois cents mètres', img: 'histoires/montgolfieres', world: ['canyon'], months: [2, 3, 4, 5], once: true,
    text: 'Deux riders veulent se marier en montgolfière au-dessus du parc. L’invité d’honneur est leur tandem. Le pilote demande combien pèse un tandem, et surtout pourquoi.',
    choices: [
      { label: 'Embarquer le tandem', cost: 0.06, text: 'Le ballon est monté de travers, le « oui » s’est entendu jusqu’au parking, et le tandem a sonné. Personne n’a touché la sonnette, tout le monde le jure.', out: { sat: [6, 4], rep: 3, then: ['noces-ballon2', 10] } },
      { label: 'Le faire suivre au sol, par la bleue', text: 'Leurs deux témoins ont descendu la piste en regardant le ciel. Ils sont arrivés avant le ballon, et dans un buisson.', out: { demand: [13, 4], then: ['noces-ballon2', 10] } },
    ],
  },
  {
    id: 'noces-ballon2', title: 'Le bouquet n’est jamais retombé', img: 'histoires/montgolfieres', world: ['canyon'], followUp: true, once: true,
    text: 'La mariée avait lancé son bouquet depuis la nacelle. Il vient d’être retrouvé, intact, sur la plus haute aiguille de roche. Neuf célibataires sont déjà en bas, avec des cordes.',
    choices: [
      { label: 'L’y laisser', text: 'On l’appelle maintenant l’Aiguille du Bouquet. Les couples s’y donnent rendez-vous. Les célibataires aussi, plus discrètement.', out: { demand: [12, 8], rep: 3 } },
      { label: 'Envoyer une grimpeuse le chercher', cost: 0.05, text: 'Elle l’a descendu entre les dents, puis elle l’a tendu au premier venu. Il a rougi. Ils prennent un café, à l’heure où je te parle.', out: { sat: [6, 6], rep: 3 } },
    ],
  },
  // --- Île ---
  {
    id: 'cerf-volant', title: 'Le cerf-volant de Noé', img: 'histoires/alizes', world: ['ile'], months: [1, 2, 3, 5], once: true,
    text: 'Noé, neuf ans, a fabriqué un cerf-volant grand comme une voile. Il voudrait le lancer depuis le haut des pistes, là où le vent ne s’arrête jamais. Il pèse vingt-six kilos. Noé, pas le cerf-volant.',
    choices: [
      { label: 'Tenir la corde avec lui, à six', text: 'Il est monté si haut que l’on ne voyait plus que le fil. Noé a dit : « Il voit ma maison. » Personne n’a parlé pendant un moment.', out: { rep: 6, sat: [4, 4], then: ['cerf-volant2', 9] } },
      { label: 'En faire une fête du vent', cost: 0.1, text: 'Quarante cerfs-volants au-dessus des pistes. Celui de Noé est au milieu, et il s’en rend très bien compte.', out: { demand: [18, 5], then: ['cerf-volant2', 9] } },
    ],
  },
  {
    id: 'cerf-volant2', title: 'Le fil a cassé', img: 'histoires/alizes', world: ['ile'], followUp: true, once: true,
    text: 'Le grand cerf-volant est parti ce matin, tout seul, vers le large. Noé n’a pas pleuré. Il a regardé la mer longtemps, puis il a demandé si l’on avait du papier.',
    choices: [
      { label: 'Construire le suivant avec lui', cost: 0.05, text: 'Toute l’équipe a peint un morceau. Sur la queue, Noé a écrit votre adresse. « Comme ça, s’il part, on pourra me le rendre. »', out: { sat: [6, 6], rep: 4 } },
      { label: 'Prévenir tous les bateaux', text: 'Un pêcheur l’a retrouvé à deux îles d’ici, posé sur le toit d’une école. Les enfants de là-bas ont écrit. Noé a répondu. Cela dure encore.', out: { rep: 8 } },
    ],
  },
  {
    id: 'baleine-jour', title: 'Elle s’arrête toujours là', img: 'histoires/baleines', world: ['ile'], months: [3, 4, 5], once: true,
    text: 'Chaque jour, vers onze heures, une baleine reste immobile en face de la bleue. Une chercheuse a une hypothèse, qu’elle n’ose pas écrire : « Je crois qu’elle écoute les roues libres. »',
    choices: [
      { label: 'Demander le silence à onze heures', text: 'Dix minutes sans un bruit, vélos à l’arrêt. La baleine a attendu, puis elle a soufflé, très fort. La chercheuse a noté : « Vexée ? »', out: { sat: [5, 4], rep: 4, then: ['baleine-jour2', 8] } },
      { label: 'Faire tourner cinquante roues en même temps', text: 'Un grésillement immense est descendu jusqu’à la mer. Elle a sauté. Entièrement. La chercheuse a refermé son carnet et s’est assise.', out: { demand: [19, 5], then: ['baleine-jour2', 8] } },
    ],
  },
  {
    id: 'baleine-jour2', title: 'Elle a amené quelqu’un', img: 'histoires/baleines', world: ['ile'], followUp: true, once: true,
    text: 'Ce matin, elles sont deux : une grande, et une toute petite qui saute de travers. Les tours en bateau se remplissent, et un armateur propose de t’associer.',
    choices: [
      { label: 'Refuser, et prêter des jumelles', cost: 0.05, text: 'Pas un moteur dans la baie. On regarde depuis la piste, coude à coude. La petite saute de mieux en mieux, on l’applaudit à chaque fois.', out: { rep: 9, sat: [4, 6] } },
      { label: 'Accepter, avec un seul bateau, à la voile', text: 'Douze places, pas un bruit, et la chercheuse à la barre. On réserve des semaines à l’avance.', out: { money: 0.6, demand: [10, 6] } },
    ],
  },
  {
    id: 'four-volcan', title: 'Le pain du volcan', img: 'histoires/volcan', world: ['ile'], once: true,
    text: 'Près du troisième virage, la terre est si chaude que l’on peut y cuire du pain. Une vieille boulangère l’a toujours su. Elle veut bien montrer comment, à condition que l’on se taise pendant la cuisson.',
    choices: [
      { label: 'Apprendre avec elle', text: 'Une heure sous la terre, dans des feuilles. En l’ouvrant, tout le virage a senti la brioche. Onze riders sont tombés, sans se faire mal, et en souriant.', out: { sat: [7, 5], rep: 3, then: ['four-volcan2', 9] } },
      { label: 'Lui installer une vraie table', cost: 0.07, text: 'Une nappe, un couteau, du beurre salé. Elle regarde les gens manger, bras croisés. Elle compte ceux qui ferment les yeux.', out: { demand: [15, 6], then: ['four-volcan2', 9] } },
    ],
  },
  {
    id: 'four-volcan2', title: 'Le volcan a refroidi', img: 'histoires/volcan', world: ['ile'], followUp: true, once: true,
    text: 'Le pain est resté cru. Le volcanologue explique que la chaleur s’est déplacée, que c’est normal, qu’elle reviendra. La boulangère, elle, dit que le volcan est fâché : on a parlé pendant la cuisson.',
    choices: [
      { label: 'Présenter des excuses au volcan', text: 'Toute l’équipe, casque bas, devant un trou. Trois jours plus tard, le pain était cuit à point. Le volcanologue a une explication. Personne ne la lui a demandée.', out: { sat: [6, 6], rep: 4 } },
      { label: 'Chercher la chaleur avec le volcanologue', cost: 0.05, text: 'Elle était quarante mètres plus loin, près d’un banc. La boulangère s’est assise dessus et a dit : « C’est mieux pour mes jambes. »', out: { rep: 6, demand: [10, 5] } },
    ],
  },
]
