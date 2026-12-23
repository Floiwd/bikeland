// Décisions liées à un élément de piste : ce que le joueur a construit finit toujours par attirer quelqu'un.
import type { Dilemma } from './dilemmas'

export const TRAIL_DILEMMAS: Dilemma[] = [
  {
    id: 'piste-chauves', title: 'Les locataires du tunnel', img: 'histoires/chauves', element: 'tunnel', once: true,
    text: 'Onze chauves-souris se sont installées au plafond du tunnel. Elles dorment très bien, sauf quand quelqu’un crie dedans. Tout le monde crie dedans.',
    choices: [
      { label: 'Poser un panneau « Chut »', cost: 0.02, text: 'Les riders traversent en chuchotant. C’est devenu le passage le plus drôle du parc, à voix basse.', out: { rep: 3, sat: [3, 4] } },
      { label: 'Leur bâtir un abri à côté', cost: 0.1, text: 'Elles déménagent en une semaine. Les moustiques du bas de piste, eux, ont disparu.', out: { sat: [5, 6], rep: 2 }, risk: { chance: 0.3, text: 'Elles visitent l’abri, puis retournent dans le tronc. Le menuisier est vexé.', out: { rep: 2 } } },
    ],
  },
  {
    id: 'piste-fresque', title: 'Un mur qui demande de la couleur', img: 'histoires/fresque', element: 'wallride', once: true,
    text: 'Salomé peint des façades dans toute l’Europe. En voyant ton wallride, elle a freiné net. « Donnez-moi trois jours et de l’échafaudage. »',
    choices: [
      { label: 'Lui laisser le mur', cost: 0.12, text: 'Trois jours de peinture, une montagne violette et un oiseau immense. Les riders ralentissent pour regarder, puis accélèrent pour l’attraper.', out: { demand: [14, 4], rep: 3, then: ['piste-fresque2', 8] } },
      { label: 'Garder le bois nu', text: 'Elle comprend. Elle laisse un tout petit oiseau dans un coin, que seuls les plus rapides verront.', out: { rep: 1 } },
    ],
  },
  {
    id: 'piste-fresque2', title: 'La fresque s’efface', img: 'histoires/fresque', followUp: true, once: true,
    text: 'À force de passages, l’oiseau a perdu une aile et la montagne a des traces de pneus. Salomé l’a appris et ne semble pas fâchée du tout.',
    choices: [
      { label: 'Poser un vernis', cost: 0.08, text: 'Les couleurs tiendront des années. Le mur glisse un peu plus, et personne ne s’en plaint.', out: { rep: 3 } },
      { label: 'La laisser vivre', text: '« C’est vous qui la finissez », dit Salomé. Chacun cherche maintenant sa trace dans le ciel.', out: { sat: [5, 5], rep: 1 } },
    ],
  },
  {
    id: 'piste-cadenas', title: 'Deux cents kilos d’amour', img: 'histoires/cadenas', element: 'pont', once: true,
    text: 'Les couples accrochent des cadenas au pont suspendu et jettent la clé dans le ravin. C’est romantique. C’est aussi deux cents kilos de métal.',
    choices: [
      { label: 'Installer un arbre à cadenas', cost: 0.1, text: 'Un arbre en acier attend les amoureux au bout du pont. Le pont remonte de quatre centimètres.', out: { rep: 4, demand: [8, 5] } },
      { label: 'Tout couper à la pince', text: 'Un cadenas portait la date de 1987, trente ans avant le pont. Personne ne sait l’expliquer.', out: { rep: -2, sat: [-2, 2] } },
      { label: 'Les fondre en cloche', cost: 0.05, text: 'La cloche sonne à l’entrée du pont quand un couple traverse. Elle sonne aussi pour les autres, elle n’est pas difficile.', out: { sat: [4, 5], then: ['cloche-pont2', 22] } },
    ],
  },
  {
    id: 'piste-charpentier', title: 'Le charpentier range son marteau', img: 'histoires/charpentier', element: 'northshore', once: true,
    text: 'Augustin a posé chaque planche du northshore. À soixante-dix ans, il s’arrête. Il voudrait laisser son maillet à Maud, qui a dix-neuf ans et plein d’idées.',
    choices: [
      { label: 'Embaucher Maud', cost: 0.1, text: 'Elle ouvre un carnet couvert de croquis. Augustin fait semblant de ne pas être ému, assez mal.', out: { cond: 12, rep: 2, then: ['piste-charpentier2', 9] } },
      { label: 'Demander à Augustin de rester', text: 'Il reste « jusqu’aux premières feuilles ». Il n’a pas dit de quelle année.', out: { cond: 6, sat: [2, 3] } },
    ],
  },
  {
    id: 'piste-charpentier2', title: 'La planche numéro mille', img: 'histoires/charpentier', followUp: true, once: true,
    text: 'Maud va poser la millième planche. Elle veut y graver quelque chose, et Augustin a déjà donné onze avis.',
    choices: [
      { label: 'Graver le nom d’Augustin', text: 'Il la trouve « un peu voyante ». Il vient la vérifier tous les matins.', out: { rep: 3, sat: [3, 4] } },
      { label: 'Ne rien graver, et bien la visser', text: 'Augustin hoche la tête longuement. C’était la bonne réponse, d’après lui.', out: { cond: 10 } },
    ],
  },
  {
    id: 'piste-baleine', title: 'Quelqu’un a peint la baleine', img: 'histoires/baleinepeinte', element: 'baleine', once: true,
    text: 'Ce matin, le dos de baleine a un œil, un sourire et une queue bleue. Quatre enfants très propres du visage et très bleus des mains disent ne rien savoir.',
    choices: [
      { label: 'Leur commander la suite', cost: 0.04, text: 'Un poulpe apparaît sur la bosse suivante. Les parents viennent voir, avec leur vélo.', out: { demand: [10, 4], sat: [3, 3] } },
      { label: 'Leur tendre un arrosoir', text: 'Ils nettoient tout en riant. Il reste l’œil. L’œil ne part pas.', out: { cond: 4 } },
    ],
  },
  {
    id: 'piste-rocher', title: 'Il manque un rocher', img: 'histoires/rocher', element: 'rockgarden', once: true,
    text: 'Le jardin de rochers en compte un de moins. Une trace de brouette part vers le village et s’arrête devant un très joli jardin.',
    choices: [
      { label: 'Sonner et demander', text: 'M. Lucas rougit et rend le rocher, avec un panier de tomates. Il l’avait appelé Gérard.', out: { rep: 2, sat: [2, 2] } },
      { label: 'Le lui laisser', text: 'Il expose le rocher avec une pancarte à la gloire du parc. Tout le quartier vient le voir.', out: { rep: 3, demand: [6, 3] }, risk: { chance: 0.25, text: 'Le lendemain, il en manque deux.', out: { cond: -6 } } },
    ],
  },
  {
    id: 'piste-bol', title: 'Soixante-deux tours', img: 'histoires/habitues', element: 'bol', once: true,
    text: 'Odile, soixante-huit ans, tourne dans le bol depuis ce matin. Elle vise le record du monde, elle en est à soixante-deux tours, et la file s’allonge.',
    choices: [
      { label: 'Fermer le bol pour elle', text: 'Cent quatre tours. Odile sort du bol, fait trois pas de côté et salue un piquet.', out: { rep: 4, demand: [8, 3], sat: [-1, 1] } },
      { label: 'La laisser finir ce soir', cost: 0.03, text: 'Après la fermeture, à la lampe, avec quinze personnes qui comptent tout haut. Cent onze.', out: { rep: 3, sat: [3, 3] } },
    ],
  },
  {
    id: 'piste-tremplin', title: 'Le dernier de la file', img: 'histoires/peur', element: 'tremplin', once: true,
    text: 'Un petit garçon laisse passer tout le monde devant le petit tremplin. Cela fait deux heures. Son père propose de rentrer, il répond : « Encore un. »',
    choices: [
      { label: 'Lui envoyer un moniteur', cost: 0.03, text: 'Ils regardent le tremplin ensemble, un long moment. Puis il y va. Dix centimètres. Il veut dormir ici.', out: { sat: [4, 4], rep: 2, then: ['tremplin2', 20] } },
      { label: 'Lui laisser le temps', text: 'À la fermeture, quand il n’y a plus personne, on entend un petit « tac », et un très grand cri.', out: { rep: 3, then: ['tremplin2', 20] }, risk: { chance: 0.35, text: 'Il repart sans sauter. Le lendemain, il est le premier devant la grille.', out: { sat: [3, 2] } } },
    ],
  },
  {
    id: 'piste-gap', title: 'Deux mètres de plus', img: 'histoires/photochute', element: 'gap', once: true,
    text: 'Un groupe de confirmés trouve le gap « un peu court ». Ils ont mesuré, dessiné, et proposent de creuser eux-mêmes.',
    choices: [
      { label: 'Allonger le gap', cost: 0.05, text: 'Le premier passe large et disparaît dans les buissons. On l’entend rire. Le parc a un nouveau repère.', out: { demand: [13, 4], rep: 1 }, risk: { chance: 0.35, text: 'Trois chutes dans l’après-midi. On remet les deux mètres à leur place.', out: { rep: -3, cond: -5 } } },
      { label: 'Leur prêter la pelle ailleurs', text: 'Ils passent l’après-midi à refaire toutes les réceptions. Finalement, il était très bien, ce gap.', out: { cond: 10 } },
    ],
  },
  {
    id: 'piste-arete', title: 'Cinq minutes de soleil', img: 'histoires/aube', element: 'arete', once: true,
    text: 'Une photographe attend depuis trois ans la bonne lumière. Elle tombera demain, sur l’arête de terre, à l’aube, pendant cinq minutes.',
    choices: [
      { label: 'Ouvrir la piste à l’aube', cost: 0.05, text: 'Un rider, une ligne de terre, un ciel rose. La photo fera le tour des chambres d’adolescents.', out: { demand: [15, 4], rep: 2 }, risk: { chance: 0.25, text: 'Un nuage. Un seul, juste devant. Elle éclate de rire et range tout : « Dans trois ans, alors. »', out: { rep: 2 } } },
      { label: 'Garder l’arête au repos', text: 'La terre a séché tranquillement. La photographe a pris le dos d’un cycliste qui dort. C’est joli aussi.', out: { cond: 6 } },
    ],
  },
  {
    id: 'piste-bascule', title: 'La bascule chante', img: 'histoires/mecanos', element: 'bascule', once: true,
    text: 'La bascule grince, toujours la même note. Un musicien de passage assure que c’est un do dièse parfait et supplie de ne pas la graisser.',
    choices: [
      { label: 'La graisser', cost: 0.01, text: 'Silence. Le musicien enlève son chapeau. L’équipe, elle, dort enfin.', out: { cond: 6 } },
      { label: 'La laisser chanter', text: 'Il enregistre un morceau entier avec elle. Elle est créditée « bascule, percussions et caractère ».', out: { rep: 2, demand: [7, 3], then: ['bascule2', 28] } },
    ],
  },
  {
    id: 'piste-rampe', title: 'On vous voit de la route', img: 'histoires/maires', element: 'rampe', once: true,
    text: 'La grande rampe se voit depuis la vallée. Les conducteurs ralentissent pour regarder les sauts, et le maire a reçu une pétition du facteur.',
    choices: [
      { label: 'Aménager un point de vue', cost: 0.15, text: 'Six places, un banc, une longue-vue. La moitié des curieux finit par acheter un forfait.', out: { demand: [14, 5], rep: 2 } },
      { label: 'Planter une haie', cost: 0.05, text: 'La circulation reprend. Le facteur laisse un mot de remerciement, avec dix minutes d’avance.', out: { rep: 3 } },
    ],
  },
  {
    id: 'piste-racines', title: 'L’arbre avait un nom', img: 'histoires/melezes', element: 'racines', world: ['alpes'], once: true,
    text: 'Une forestière s’est agenouillée devant le tapis de racines. L’arbre a trois cent quarante ans, et il figure sur une carte de l’époque.',
    choices: [
      { label: 'Protéger ses racines', cost: 0.05, text: 'Une fine couche de terre et d’écorce, là où les pneus tapent. L’arbre n’a rien dit, mais il a l’air content.', out: { rep: 4, cond: 5 } },
      { label: 'Lui poser une plaque', text: '« Né en 1686. Merci de lever la roue. » Tout le monde lève la roue.', out: { rep: 2, sat: [2, 4] } },
    ],
  },
  {
    id: 'piste-gue', title: 'Des truites au passage', img: 'histoires/ruisseau', element: 'gue', world: ['alpes'], once: true,
    text: 'Des truites remontent le ruisseau et traversent le gué. Elles choisissent toujours le moment où quelqu’un arrive.',
    choices: [
      { label: 'Poser trois grosses pierres', cost: 0.05, text: 'Les truites ont leur passage et les riders ont le leur. Il y a parfois des regards.', out: { rep: 4 } },
      { label: 'Poster un bénévole avec un fanion', text: 'Fanion vert pour les vélos, rouge pour les truites. Elles sont plus disciplinées.', out: { sat: [3, 3], rep: 1 } },
    ],
  },
  {
    id: 'piste-dalle', title: 'La dalle a d’autres amis', img: 'histoires/randonneurs', element: 'dalle', once: true,
    text: 'Un club d’escalade a trouvé la grande dalle « magnifique, vraiment ». Ils sont huit, avec des chaussons, au milieu de la descente.',
    choices: [
      { label: 'Leur réserver une heure', text: 'De huit à neuf, la dalle est à eux. À neuf heures cinq, plusieurs demandent le prix d’une location de vélo.', out: { rep: 2, demand: [7, 4] } },
      { label: 'Leur montrer un autre rocher', cost: 0.02, text: 'Il est plus haut, plus dur, et il n’y a pas de vélos dessus. Ils t’envoient une carte postale.', out: { rep: 2 } },
    ],
  },
  {
    id: 'piste-spirale', title: 'Il tourne encore', img: 'histoires/stagiaire', element: 'spirale', once: true,
    text: 'Le stagiaire a testé la spirale quarante fois « pour la science ». Il est assis sur un banc et assure que c’est le banc qui tourne.',
    choices: [
      { label: 'Lui offrir un sirop et sa journée', cost: 0.01, text: 'Il rend quand même un rapport de six pages. La conclusion : « Très bien. À refaire. »', out: { sat: [2, 3], cond: 4 } },
      { label: 'Publier son rapport', text: 'Le graphique est en forme de spirale. Il est partagé dans tout le pays.', out: { demand: [8, 3] } },
    ],
  },
  {
    id: 'piste-toboggan', title: 'La voie rapide des marmottes', img: 'histoires/marmottes', element: 'toboggan', world: ['alpes'], once: true,
    text: 'Au lever du jour, une famille de marmottes descend le toboggan de terre sur le ventre. Puis elle remonte à pied, et recommence.',
    choices: [
      { label: 'Ouvrir dix minutes plus tard', text: 'Elles finissent leur dernière descente et saluent, ou presque. Les premiers riders viennent en avance pour les voir.', out: { rep: 3, sat: [4, 4] } },
      { label: 'Leur creuser le leur', cost: 0.06, text: 'Un toboggan de marmotte, à l’écart. Elles l’inspectent, puis préfèrent le grand. Les hérissons, eux, sont ravis.', out: { rep: 4, cond: 3 } },
    ],
  },
  {
    id: 'piste-cascade', title: 'La cascade est en panne', img: 'histoires/torrent', element: 'cascade', world: ['canyon'], once: true,
    text: 'Ce matin, plus une goutte. En amont, deux campeurs ont construit un barrage de galets « pour garder les sodas au frais ».',
    choices: [
      { label: 'Démonter le barrage ensemble', text: 'L’eau revient d’un coup, avec quatre sodas. Ils étaient très frais.', out: { rep: 2, sat: [3, 3] } },
      { label: 'Garder un petit bassin', cost: 0.05, text: 'Un peu d’eau pour la cascade, un peu pour les pieds des campeurs. Tout le monde y passe à midi.', out: { sat: [5, 5] } },
    ],
  },
  {
    id: 'piste-cascade-ile', title: 'Baignade sous la piste', img: 'histoires/cascade', element: 'cascade', world: ['ile'], once: true,
    text: 'Des vacanciers ont trouvé le bassin de la cascade. Ils applaudissent chaque rider qui passe derrière l’eau, et certains riders s’arrêtent pour saluer.',
    choices: [
      { label: 'Installer une petite terrasse', cost: 0.08, text: 'Des serviettes, des jus de fruits, et un jury improvisé qui note les passages sur dix.', out: { money: 0.15, demand: [9, 4] } },
      { label: 'Leur prêter des casques', text: 'Ils voulaient seulement regarder. À quinze heures, ils sont tous sur la piste, en maillot de bain.', out: { sat: [4, 3], rep: 1 } },
    ],
  },
  {
    id: 'piste-virage', title: 'Ovale ou pas ovale ?', img: 'histoires/virage2', element: 'virage', once: true,
    text: 'Deux shapers se disputent devant le virage relevé. L’un le voudrait plus rond, l’autre plus long. Ils ont apporté chacun leur mètre ruban.',
    choices: [
      { label: 'Les faire rouler dedans', text: 'Dix passages chacun. Ils ressortent d’accord sur un point : il faut encore dix passages.', out: { cond: 6, sat: [2, 2] } },
      { label: 'Suivre les traces des riders', cost: 0.04, text: 'Les pneus ont déjà dessiné la bonne courbe. Les deux shapers déclarent l’avoir toujours dit.', out: { sat: [4, 5] } },
    ],
  },
  {
    id: 'piste-bosses', title: 'Le code secret des bosses', img: 'histoires/pumpages', element: 'bosses', once: true,
    text: 'Une professeure de musique affirme que les bosses jouent un rythme : court, court, long. Elle voudrait en ajouter une, « pour finir la phrase ».',
    choices: [
      { label: 'Ajouter la bosse', cost: 0.05, text: 'Court, court, long, court. Les riders arrivent en bas en fredonnant sans savoir quoi.', out: { sat: [4, 5] } },
      { label: 'Garder le suspense', text: 'La phrase reste ouverte. La professeure revient chaque semaine l’écouter, avec ses élèves.', out: { demand: [7, 3] } },
    ],
  },
  {
    id: 'piste-passerelle', title: 'Un troll sous la passerelle', img: 'histoires/scolaire', element: 'passerelle', once: true,
    text: 'Une classe refuse de traverser : il y aurait un troll dessous. La maîtresse a vérifié. Elle dit qu’elle n’a « presque rien » vu.',
    choices: [
      { label: 'Négocier avec le troll', text: 'Il accepte un caillou par passage. Les enfants paient volontiers, et le tas dépasse déjà un mètre.', out: { sat: [4, 4], rep: 1, then: ['troll2', 21] } },
      { label: 'Déguiser un moniteur', cost: 0.03, text: 'Le troll sort, salue et demande l’heure. Vingt-six cris, vingt-six inscriptions pour l’an prochain.', out: { demand: [9, 4], then: ['troll2', 21] } },
    ],
  },
  {
    id: 'piste-table', title: 'Réservation pour quatre', img: 'histoires/banquet', element: 'table', once: true,
    text: 'Quelqu’un a pris le nom au sérieux. Une nappe, quatre couverts et un gratin attendent sur la table de saut.',
    choices: [
      { label: 'Servir le dessert', cost: 0.02, text: 'Vingt minutes de pause, un gratin partagé en trente. Les sauts de l’après-midi sont plus bas, mais plus heureux.', out: { sat: [5, 3], rep: 1, then: ['gratin2', 28] } },
      { label: 'Montrer les vraies tables', text: 'Ils déménagent avec dignité. La nappe reste trois jours dans un arbre.', out: { sat: [1, 2] } },
    ],
  },
  {
    id: 'piste-stepdown', title: 'La marche de trop', img: 'histoires/secours', element: 'stepdown', once: true,
    text: 'Le step-down fait trébucher les mêmes riders, au même endroit, à la même heure. Les secours ont trouvé : à seize heures, le soleil tape pile en face.',
    choices: [
      { label: 'Planter deux arbres', cost: 0.05, text: 'De l’ombre à seize heures. Les secouristes terminent enfin leur partie de cartes.', out: { sat: [4, 5], rep: 1 } },
      { label: 'Peindre le bord en blanc', cost: 0.01, text: 'On le voit même les yeux plissés. Un rider demande quand arrivera la piscine.', out: { sat: [3, 3] } },
    ],
  },
  {
    id: 'piste-drop', title: 'La file des hésitants', img: 'histoires/debutantes', element: 'drop', once: true,
    text: 'En haut du drop, on ne saute plus : on discute. Douze personnes comparent leurs raisons d’attendre. Certaines sont excellentes.',
    choices: [
      { label: 'Installer un banc', cost: 0.02, text: 'Le banc des hésitants est toujours plein. On y a fêté deux anniversaires et un premier saut.', out: { sat: [4, 4], rep: 1 } },
      { label: 'Compter à voix haute jusqu’à trois', text: 'À « deux », il en est parti quatre. À « trois », il ne restait que toi.', out: { demand: [7, 3] }, risk: { chance: 0.3, text: 'Tout le monde a crié « trois », et personne n’a bougé.', out: { sat: [1, 1] } } },
    ],
  },
  {
    id: 'piste-hip', title: 'La figure sans nom', img: 'histoires/tournage', element: 'hip', once: true,
    text: 'Sur le hip, une rideuse vient de poser une figure que personne n’a jamais vue. Même la caméra a l’air surprise. Il lui faut un nom.',
    choices: [
      { label: 'La laisser choisir', text: 'Elle l’appelle « le Mercredi », parce que c’est mercredi. Samedi, tout le monde essaie un Mercredi.', out: { demand: [12, 4], then: ['mercredi2', 26] } },
      { label: 'Lui donner le nom du parc', text: 'Les commentateurs le prononcent mal dans quatre pays. C’est une forme de gloire.', out: { rep: 4 }, risk: { chance: 0.3, text: 'Un forum prouve que la figure existait en 1998. Le forum est très long.', out: { rep: 1 } } },
    ],
  },
  {
    id: 'piste-escalier', title: 'Le facteur préfère l’escalier', img: 'histoires/vieuxbanc', element: 'escalier', once: true,
    text: 'L’escalier de granit était un raccourci bien avant les vélos. Un ancien facteur le remonte à pied tous les jeudis et ne compte pas s’arrêter.',
    choices: [
      { label: 'Lui réserver le jeudi matin', text: 'Il monte, un sac vide sur l’épaule, « pour l’équilibre ». Les riders le saluent en attendant leur tour.', out: { rep: 3, sat: [2, 3], then: ['facteur2', 27] } },
      { label: 'Poser une main courante à côté', cost: 0.05, text: 'Il la trouve très bien. Il ne la tient jamais, mais il la trouve très bien.', out: { rep: 4 } },
    ],
  },
  {
    id: 'piste-rondin', title: 'Ça pousse sur le rondin', img: 'histoires/champignons', element: 'rondin', world: ['alpes'], once: true,
    text: 'Trois champignons parfaits ont poussé au milieu du rondin raboté. Les riders les évitent depuis dix jours avec une précision admirable.',
    choices: [
      { label: 'Garder l’obstacle', text: 'Le passage s’appelle désormais « l’omelette ». Personne n’a jamais cassé un champignon.', out: { sat: [4, 4] } },
      { label: 'En faire une omelette', text: 'Elle est excellente. Un silence gêné suit, puis quelqu’un en redemande.', out: { sat: [2, 2], money: 0.05 } },
    ],
  },
  {
    id: 'piste-quarter', title: 'La bande du skatepark', img: 'histoires/sprint', element: 'quarter', once: true,
    text: 'Huit skateurs ont fait deux heures de bus pour voir le quarter. Ils n’ont pas de vélo. Ils ont apporté leurs planches, au cas où.',
    choices: [
      { label: 'Leur ouvrir à la fermeture', cost: 0.03, text: 'Une heure de roulettes et d’applaudissements. Le lendemain, trois d’entre eux louent un vélo.', out: { rep: 3, demand: [9, 4], then: ['skate2', 24] } },
      { label: 'Leur prêter des vélos', cost: 0.05, text: 'Ils tombent beaucoup, et avec style. Leur chauffeur de bus aussi.', out: { sat: [3, 2], demand: [7, 3] } },
    ],
  },
]
