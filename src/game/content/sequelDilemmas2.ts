// Suites lointaines, deuxième série : une décision déjà oubliée revient des semaines plus tard, avec ce qu'on en a fait.
import type { Dilemma } from './dilemmas'

export const MORE_SEQUELS: Dilemma[] = [
  {
    id: 'comete2', title: 'La comète a un fan-club', img: 'histoires/nuitclaire', followUp: true, once: true,
    text: 'Quarante personnes en pyjama attendent devant l’observatoire. Elles ont lu le nom de la comète dans une revue, et veulent la voir de leurs yeux.',
    choices: [
      { label: 'Ouvrir toute la nuit', cost: 0.08, text: 'Chacun a droit à dix secondes d’oculaire. On entend quarante fois « oh », jamais deux fois pareil.', out: { rep: 5, demand: [14, 5] } },
      { label: 'Installer des transats dehors', text: 'On ne voit pas la comète à l’œil nu. Personne ne le remarque : ils regardent tout le reste.', out: { sat: [5, 4], rep: 2 } },
    ],
  },
  {
    id: 'cabines2', title: 'La cabine que personne ne comprend', img: 'histoires/cabinepeinte', followUp: true, once: true,
    text: 'Une galerie d’art veut acheter la cabine que personne ne comprend. Son autrice a sept ans et refuse d’expliquer ce que c’est.',
    choices: [
      { label: 'Laisser l’artiste décider', text: 'Elle réfléchit, puis elle dit non : « Elle n’a pas fini de monter. » La galerie prend un forfait.', out: { rep: 5, sat: [3, 4] } },
      { label: 'Commander toute une collection', cost: 0.1, text: 'Douze nouvelles cabines. La plus belle s’appelle « Mardi ». On ne comprend toujours pas.', out: { demand: [16, 5] } },
    ],
  },
  {
    id: 'maillot2', title: 'Le maillot est parti loin', img: 'histoires/maillotpecheur', followUp: true, once: true,
    text: 'Une carte arrive de l’autre bout du monde, avec une photo. Un pêcheur porte ton maillot officiel. Il demande ce que c’est, le bike park.',
    choices: [
      { label: 'L’inviter', cost: 0.12, text: 'Il vient avec sa sœur et un poisson séché. Il descend une fois, très lentement, et décrit chaque virage à voix haute.', out: { rep: 6, sat: [4, 4] } },
      { label: 'Lui répondre par un dessin', text: 'Toute l’équipe a dessiné le même vélo. Il a répondu : « Beau bateau. »', out: { sat: [5, 4], rep: 1 } },
    ],
  },
  {
    id: 'fiances2', title: 'Le mariage, maintenant', img: 'histoires/maries', followUp: true, once: true,
    text: 'Les fiancés de seize heures ont fixé la date. Ils veulent dire oui au même endroit, à la même heure, avec quatre-vingt-dix invités.',
    choices: [
      { label: 'Tout organiser sur place', cost: 0.2, text: 'Les alliances arrivent en vélo, les témoins aussi, dans cet ordre. Quelqu’un a jeté du riz. Les oiseaux sont conquis.', out: { money: 0.35, rep: 5, demand: [8, 4] } },
      { label: 'Leur prêter seulement une minute', text: 'Une minute de silence dans tout le parc, puis une ovation de dix. Le dîner a eu lieu ailleurs, le souvenir ici.', out: { rep: 4, sat: [3, 3] } },
    ],
  },
  {
    id: 'velo-geant2', title: 'Un avion a fait demi-tour', img: 'histoires/velogeant', followUp: true, once: true,
    text: 'Un pilote de petit avion a vu ton parking peint depuis le ciel. Il a fait trois tours, puis il a téléphoné. Il voudrait savoir s’il manque un porte-bagages.',
    choices: [
      { label: 'Ajouter le porte-bagages', cost: 0.06, text: 'Quatre places de plus, réservées aux familles chargées. Le pilote est repassé. Il a battu des ailes.', out: { sat: [4, 5], demand: [8, 5] } },
      { label: 'Lui demander une photo', text: 'Elle est accrochée à la caisse. Les visiteurs cherchent leur voiture dessus, et la trouvent parfois.', out: { rep: 4, demand: [6, 4] } },
    ],
  },
  {
    id: 'train2', title: 'Le train de vélos a des imitateurs', img: 'histoires/train', followUp: true, once: true,
    text: 'Le club est de retour. Un parc lointain a formé un train de vélos encore plus long que le tien. Ils ont une idée : le même, mais en silence.',
    choices: [
      { label: 'Tenter le train silencieux', cost: 0.15, text: 'Trois cents riders, pas un mot. En bas, quelqu’un a dit « voilà ». Ça ne comptait plus, on était arrivés.', out: { demand: [22, 4], rep: 4 }, risk: { chance: 0.35, text: 'Au dixième virage, une sonnette. Puis un fou rire de trois cents personnes. Le certificat dit « presque ».', out: { sat: [6, 4], demand: [10, 3] } } },
      { label: 'Féliciter l’autre parc', text: 'Ils ont envoyé en retour un wagon en carton. Il est à l’entrée, et tout le monde s’assoit dedans.', out: { rep: 4, sat: [2, 4] } },
    ],
  },
  {
    id: 'pelle2', title: 'Une pelle pour deux', img: 'histoires/pelle', followUp: true, once: true,
    text: 'Le chef shaper a un petit-fils de six ans, et le petit-fils a une question : « Elle est à qui, après, la pelle ? » Le chef te regarde. Il a quelque chose dans l’œil.',
    choices: [
      { label: 'Commander la même, en petit', cost: 0.03, text: 'Quarante centimètres, manche en frêne. Ils creusent côte à côte. Le petit virage est un peu de travers, comme la première fois du grand.', out: { sat: [5, 6], cond: 6 } },
      { label: 'Les laisser parler tous les deux', text: 'Ils s’assoient au bord de la piste. On n’a pas écouté. Le lendemain, il y avait deux noms sur le manche.', out: { rep: 3, sat: [4, 5] } },
    ],
  },
  {
    id: 'cloche-pont2', title: 'La cloche a sonné toute seule', img: 'histoires/cadenas', followUp: true, once: true,
    text: 'Cette nuit, la cloche du pont a sonné une fois. Il n’y avait pas de vent. Ce matin, deux personnes âgées demandent si l’on a gardé un cadenas de 1987.',
    choices: [
      { label: 'Leur raconter la cloche', text: 'Leur cadenas est dedans, fondu avec les autres. Ils traversent en se tenant la main. Elle sonne très bien.', out: { rep: 5, sat: [4, 4] } },
      { label: 'Leur offrir la traversée et le goûter', cost: 0.03, text: 'Ils se sont rencontrés ici, bien avant les vélos. Ils ont repris de la tarte et raconté deux versions différentes.', out: { rep: 4, demand: [8, 4] } },
    ],
  },
  {
    id: 'tremplin2', title: 'Le premier de la file', img: 'histoires/encoreun', followUp: true, once: true,
    text: 'Le petit garçon du tremplin est revenu. Il ne saute plus : il s’est assis à côté des enfants qui hésitent, et il leur dit « encore un », d’un air très calme.',
    choices: [
      { label: 'Lui donner un badge de l’équipe', cost: 0.01, text: 'Il le porte sur son casque, son pyjama et la photo de classe. Neuf enfants ont sauté dans la journée.', out: { sat: [5, 5], rep: 2 } },
      { label: 'Ne rien dire et regarder', text: 'À la fermeture, son père saute à son tour. Le petit garçon a dit « encore un ». Son père a dit non.', out: { rep: 4 } },
    ],
  },
  {
    id: 'bascule2', title: 'La bascule passe à la radio', img: 'histoires/diapason', followUp: true, once: true,
    text: 'Le morceau du musicien passe à la radio. Des gens viennent écouter « la vraie ». Aujourd’hui, justement, elle est enrouée.',
    choices: [
      { label: 'Appeler un accordeur', cost: 0.05, text: 'Il a mis une heure, un diapason et une goutte d’huile. Le do dièse est revenu. On a applaudi une planche.', out: { demand: [14, 4], rep: 2 } },
      { label: 'Assumer la nouvelle note', text: 'C’est un ré, un peu triste. Le musicien pleure et annonce un deuxième album.', out: { rep: 4, sat: [2, 3] } },
    ],
  },
  {
    id: 'gratin2', title: 'Même table, même heure', img: 'histoires/gratin', followUp: true, once: true,
    text: 'Les quatre convives du gratin ont réservé de nouveau. Cette fois, ils ont écrit une vraie lettre, joint un menu et invité « tous ceux qui sautent ».',
    choices: [
      { label: 'Fermer la piste une heure', cost: 0.04, text: 'Soixante chaises entre deux virages. Le plat n’est jamais arrivé froid : tout le monde se le passait en descendant.', out: { sat: [7, 4], rep: 2 } },
      { label: 'Les installer à l’arrivée', text: 'Chaque rider qui finit reçoit une cuillère. Les temps de descente n’ont jamais été aussi bons.', out: { demand: [11, 4], sat: [3, 3] } },
    ],
  },
  {
    id: 'mercredi2', title: 'Un Mercredi à l’envers', img: 'histoires/figure', followUp: true, once: true,
    text: 'La rideuse du Mercredi revient avec une nouvelle version, à l’envers. Le jury d’une grande compétition demande s’il faut l’appeler « Jeudi » ou « Mardi ».',
    choices: [
      { label: 'Organiser un vote', cost: 0.02, text: '« Mardi » l’emporte de deux voix. Une minorité continue de dire « Jeudi » et se réunit le vendredi.', out: { demand: [12, 4], sat: [2, 3] } },
      { label: 'Lui demander à elle', text: '« Elle s’appelle Pause, parce qu’après, j’en ai besoin. » C’est dans le règlement, maintenant.', out: { rep: 5 } },
    ],
  },
  {
    id: 'facteur2', title: 'Le sac n’était pas vide', img: 'histoires/facteur', followUp: true, once: true,
    text: 'L’ancien facteur s’assoit en haut de l’escalier et ouvre son sac. Il y reste une seule lettre, jamais distribuée. L’adresse, c’est ici, avant le parc.',
    choices: [
      { label: 'Chercher à qui elle était', cost: 0.04, text: 'Une dame du village l’a lue debout, puis assise. Elle a dit : « Il aurait pu sonner. » Elle vient le jeudi, elle aussi.', out: { rep: 6, sat: [3, 4] } },
      { label: 'La garder avec lui, sans l’ouvrir', text: 'Il l’a remise dans le sac. « Alors je ne suis pas encore à la retraite. » Il avait l’air content.', out: { sat: [5, 4], rep: 2 } },
    ],
  },
  {
    id: 'skate2', title: 'Le bus est plein', img: 'histoires/skateurs', followUp: true, once: true,
    text: 'Les huit skateurs sont revenus. Ils sont vingt-trois, avec un gâteau en forme de quarter. Ils proposent une journée d’échange : une roue contre quatre.',
    choices: [
      { label: 'Organiser l’échange', cost: 0.06, text: 'Un champion de descente est tombé d’une planche à l’arrêt. Il a demandé une photo. Le gâteau n’a pas passé midi.', out: { demand: [15, 4], sat: [4, 3] } },
      { label: 'Aller chez eux avec l’équipe', text: 'Deux heures de bus, douze bleus, et un respect immense pour les petites roues. Ils ont affiché ton plan des pistes.', out: { rep: 5, demand: [7, 5] } },
    ],
  },
  {
    id: 'troll2', title: 'Le troll a écrit', img: 'histoires/troll', followUp: true, once: true,
    text: 'La classe a reçu une lettre du troll. L’écriture ressemble à celle de la maîtresse. Il se sent seul sous sa passerelle et demande un voisin.',
    choices: [
      { label: 'Construire une boîte aux lettres', cost: 0.02, text: 'Il reçoit quarante lettres par semaine. Quelqu’un répond à toutes. L’équipe fait semblant de ne pas savoir qui.', out: { sat: [5, 5], rep: 3 } },
      { label: 'Lui trouver un voisin', text: 'Un canard s’est installé le jour même. Les enfants sont formels : c’est arrangé.', out: { sat: [4, 4], demand: [6, 4] } },
    ],
  },
  {
    id: 'odile2', title: 'Quatre-vingts ans et des amies', img: 'histoires/mamie', followUp: true, once: true,
    text: 'Odile est de retour à la tyrolienne avec son club de tricot. Elles sont onze. Elles ont tricoté des housses de harnais, et la plus jeune a soixante-seize ans.',
    choices: [
      { label: 'Leur réserver la matinée', cost: 0.06, text: 'Onze passages, onze styles, une seule perruque perdue. Le cardiologue est venu regarder. Il a pris un billet.', out: { rep: 6, demand: [12, 5] } },
      { label: 'Vendre les housses à la boutique', text: 'Parties en deux heures. Le club de tricot parle maintenant de « deuxième collection ».', out: { money: 0.4, sat: [2, 3] } },
    ],
  },
]
