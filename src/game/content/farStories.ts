// Une deuxième longue histoire pour le canyon et pour l'île : cinq étapes, trois débuts d'enquête, deux fins.
import type { Dilemma } from './dilemmas'

/** Leur première étape sort plus souvent que les autres, comme celle des sagas. */
export const FAR_FIRSTS = ['reponse1', 'ilot1']

export const ECHO_DILEMMAS: Dilemma[] = [
  {
    id: 'reponse1', title: 'L’écho ne répète pas', img: 'histoires/falaise', world: ['canyon'], once: true, level: 5,
    text: 'Un rider a crié « ohé » au bord du canyon. Le canyon a répondu « oui, quoi ? ». Depuis, on fait la queue au bord du vide, et personne ne regarde la vue.',
    choices: [
      { label: 'Crier à ton tour', text: '« Il y a quelqu’un ? » Un long silence. Puis, d’en face : « Ça dépend. C’est pour quoi ? »', out: { sat: [3, 3], then: ['reponse2a', 3] } },
      { label: 'Confier l’affaire à la shérif', text: 'Elle a interrogé la falaise pendant trois heures. La falaise a demandé un avocat.', out: { rep: 2, then: ['reponse2b', 3] } },
      { label: 'Revenir écouter la nuit', text: 'À minuit, le canyon a chanté. Pas très juste, mais avec beaucoup de cœur. Puis il a dit bonne nuit.', out: { sat: [4, 2], then: ['reponse2c', 3] } },
    ],
  },
  {
    id: 'reponse2a', title: 'Une chaise, de l’autre côté', img: 'histoires/telescope', world: ['canyon'], followUp: true, once: true,
    text: 'Au télescope, sur l’autre bord : une chaise pliante, un thermos, et un entonnoir long de deux mètres. La chaise est vide. Le thermos fume encore.',
    choices: [
      { label: 'Agiter un grand drapeau', text: 'Une nappe à carreaux, au bout d’une perche. En face, quelqu’un a répondu avec un torchon. Assorti.', out: { rep: 3, then: ['reponse3', 4] } },
      { label: 'Noter ses horaires', text: 'Dix heures, midi, seize heures, et une petite dernière au coucher du soleil. Tu connais des commerces moins réguliers.', out: { sat: [4, 3], then: ['reponse3', 4] } },
    ],
  },
  {
    id: 'reponse2b', title: 'Le rapport de la shérif', img: 'histoires/virevoltants', world: ['canyon'], followUp: true, once: true,
    text: 'Trois pages. « Le suspect connaît l’heure des navettes. Il demande des nouvelles du petit au casque vert. Il trouve que l’on freine trop. Il a raison sur ce point. »',
    choices: [
      { label: 'Amener le petit au casque vert', text: 'Il a crié son prénom. D’en face : « Alors, ce genou ? » Il l’a montré, très haut. « C’est mieux. »', out: { sat: [4, 3], then: ['reponse3', 4] } },
      { label: 'Demander ce qu’il manque au suspect', text: '« Du sucre », a dit le canyon, sans hésiter. La shérif a refermé son carnet. On ne met pas quelqu’un en cellule pour ça.', out: { rep: 3, then: ['reponse3', 4] } },
    ],
  },
  {
    id: 'reponse2c', title: 'La chanson de minuit et quart', img: 'histoires/motel', world: ['canyon'], followUp: true, once: true,
    text: 'Le plus vieil habitant de la ville l’a reconnue tout de suite. « C’est ce que chantait la petite de l’autre bord, avant que le pont tombe. » Il s’est assis. « Ça ne nous rajeunit pas. »',
    choices: [
      { label: 'Chanter le deuxième couplet', text: 'Il s’en souvenait, à un mot près. En face, un grand rire, puis le bon mot. Soixante ans de retard, et pile en rythme.', out: { sat: [4, 4], then: ['reponse3', 4] } },
      { label: 'Apprendre la chanson à l’équipe', text: 'Elle parle d’un âne, d’un pont et d’un rendez-vous. La navette la fredonne en montant. L’âne a le plus beau rôle.', out: { rep: 3, then: ['reponse3', 4] } },
    ],
  },
  {
    id: 'reponse3', title: 'Elle s’appelle Opal', img: 'histoires/desert', world: ['canyon'], followUp: true, once: true,
    text: 'Quatre-vingt-quatre ans, et toute sa vie sur l’autre bord. Le pont est tombé, la route fait deux jours. « Avant vous, j’appelais, et ça répétait. C’est lassant, quelqu’un qui est toujours d’accord. »',
    choices: [
      { label: 'Tendre un fil et deux boîtes de conserve', text: 'Quatre cents mètres de ficelle, un archer, onze essais. Elle a décroché. « Allô ? Criez moins fort, je ne suis pas sourde. »', out: { sat: [5, 4], then: ['reponse4', 5] } },
      { label: 'Faire le tour avec du sucre', cost: 0.03, text: 'Deux jours de route pour un café de vingt minutes. Elle avait sorti la deuxième tasse. La poussière dessus avait soixante ans.', out: { rep: 4, then: ['reponse4', 5] } },
    ],
  },
  {
    id: 'reponse4', title: 'Quatre cents mètres', img: 'histoires/falaise', world: ['canyon'], followUp: true, once: true,
    text: '« Je vous vois rouler tous les jours », dit Opal. « Je connais vos virages par cœur. Je ne les ai jamais entendus de près. » L’équipe regarde le vide, puis te regarde.',
    choices: [
      { label: 'Tendre un câble et une nacelle', cost: 0.12, text: 'Un câble, une poulie, un panier pour deux. Le chef d’équipe l’a essayé avec un sac de sable, puis avec un mécano. Le sac avait moins peur.', out: { sat: [4, 4], rep: 2, then: ['reponse5a', 6] } },
      { label: 'Créer « L’heure d’Opal »', text: 'Chaque soir, tout le parc vient au bord lui raconter sa journée. Elle répond à chacun. Elle retient tout, surtout les chutes.', out: { rep: 4, then: ['reponse5b', 6] } },
    ],
  },
  {
    id: 'reponse5a', title: 'La traversée d’Opal', img: 'histoires/montgolfieres', world: ['canyon'], followUp: true, once: true,
    text: 'Elle est montée dans la nacelle au lever du soleil, avec son thermos et son plus beau chapeau. Au milieu du vide, elle a crié « ohé ». Personne n’a osé répondre. Elle attend.',
    choices: [
      { label: 'Répondre « oui, quoi ? »', text: 'Elle a ri si fort que la nacelle a tangué. Elle a posé le pied ici, elle a regardé en face, et elle a dit : « C’est donc là que j’habite. C’est joli. »', out: { gems: 7, sat: [7, 6], rep: 3 } },
      { label: 'Laisser rouler tout le monde', text: 'Cent roues libres d’un coup, sous elle, dans le soleil. Elle a fermé les yeux. « Voilà. C’était ça, le bruit qui me manquait. »', out: { gems: 7, demand: [16, 5], sat: [5, 4] } },
    ],
  },
  {
    id: 'reponse5b', title: 'Le soir où rien n’a répondu', img: 'histoires/telescope', world: ['canyon'], followUp: true, once: true,
    text: 'Hier, à l’heure d’Opal, le canyon s’est tu. Ce soir aussi. Tout le parc est resté au bord, sans oser rentrer. Puis une voix, juste derrière : « Poussez-vous un peu, je ne vois rien. »',
    choices: [
      { label: 'Lui donner ta chaise', text: 'Deux jours de marche, avec l’entonnoir sur le dos. « Je voulais voir qui criait si fort. » Elle est restée une semaine. On l’a raccompagnée à trente.', out: { gems: 7, sat: [6, 6], rep: 4 } },
      { label: 'Crier « ohé » avec elle', text: 'Deux cents voix, plus la sienne. Le canyon a tout répété, bien sagement. Elle a haussé les épaules. « Sans moi, il n’a aucune conversation. »', out: { gems: 7, rep: 8, sat: [4, 4] } },
    ],
  },
]

export const ISLET_DILEMMAS: Dilemma[] = [
  {
    id: 'ilot1', title: 'L’îlot du jeudi', img: 'histoires/alizes', world: ['ile'], once: true, level: 5,
    text: 'Certains jeudis, quand la mer descend très bas, un îlot sort de l’eau devant le parc. Un rond de sable, grand comme deux terrasses. Ce matin, il y avait un vélo dessus.',
    choices: [
      { label: 'Y aller à la rame', text: 'La marée est arrivée en même temps que toi, c’est-à-dire trop tôt. Le vélo n’était plus là. Il restait une trace, bien ronde, qui se mordait la queue.', out: { sat: [3, 3], then: ['ilot2a', 3] } },
      { label: 'Attendre la prochaine grande marée', text: 'L’équipe a installé des chaises face au large. Le jour venu, il y avait plus de monde que pour une course.', out: { rep: 2, then: ['ilot2b', 3] } },
      { label: 'Demander aux pêcheurs', text: 'Ils se sont regardés, ils ont regardé leurs pieds, puis ils ont parlé de la météo. Très longtemps, et tous en même temps.', out: { sat: [4, 2], then: ['ilot2c', 3] } },
    ],
  },
  {
    id: 'ilot2a', title: 'Une trace en rond', img: 'histoires/pirogue', world: ['ile'], followUp: true, once: true,
    text: 'Au retour, le chef shaper a étudié ton dessin. Un cercle, encore un cercle, et à côté, des marques de genoux. « Quelqu’un tourne en rond. Et quelqu’un tombe. »',
    choices: [
      { label: 'Y laisser des genouillères', text: 'Deux paires, dans une boîte étanche. À la marée suivante, elles avaient disparu. À la place, il y avait trois mangues et un merci.', out: { sat: [4, 3], then: ['ilot3', 4] } },
      { label: 'Revenir plus tôt, sans bruit', text: 'Deux silhouettes, un seul vélo, et des fous rires qui portent loin sur l’eau. Tu as fait demi-tour avant qu’elles te voient. Enfin, presque.', out: { rep: 3, then: ['ilot3', 4] } },
    ],
  },
  {
    id: 'ilot2b', title: 'Deux pirogues, deux villages', img: 'histoires/pirogue', world: ['ile'], followUp: true, once: true,
    text: 'Deux pirogues sont arrivées sur l’îlot. L’une venait du village du nord, l’autre du village du sud. Ces deux-là ne se parlent plus depuis quarante ans, à cause d’une chèvre.',
    choices: [
      { label: 'Ranger les jumelles', text: 'Tu as déclaré que la vue était bouchée. Il faisait un temps superbe. L’équipe a compris et a replié les chaises.', out: { rep: 3, then: ['ilot3', 4] } },
      { label: 'Se renseigner sur la chèvre', text: 'Elle s’appelait Princesse. Chaque village dit que l’autre l’a volée. D’après le facteur, elle est surtout partie toute seule.', out: { sat: [4, 3], then: ['ilot3', 4] } },
    ],
  },
  {
    id: 'ilot2c', title: 'Le secret des pêcheurs', img: 'histoires/bateau', world: ['ile'], followUp: true, once: true,
    text: 'Le plus jeune a craqué au bout de trois jours. « On a promis. Mais si quelqu’un devait leur apporter une chambre à air, elle devrait être en vingt-six pouces. »',
    choices: [
      { label: 'Glisser la chambre à air dans un filet', text: 'Avec une pompe, et des rustines en forme de poisson. Le lendemain, les pêcheurs t’ont offert un thon, sans aucune explication.', out: { sat: [4, 3], then: ['ilot3', 4] } },
      { label: 'Réviser le vélo en cachette', text: 'Il est arrivé la nuit, sous une bâche. Du sable jusque dans la sonnette. Il est reparti avant l’aube, et il chantait juste.', out: { rep: 3, then: ['ilot3', 4] } },
    ],
  },
  {
    id: 'ilot3', title: 'Heiata et Rosalie', img: 'histoires/alizes', world: ['ile'], followUp: true, once: true,
    text: 'Soixante-dix ans chacune, une de chaque village. Elles apprennent à faire du vélo. « Au nord, on se moquerait. Au sud, on dirait que c’est la chèvre qui recommence. L’îlot n’est à personne. »',
    choices: [
      { label: 'Leur donner une leçon', text: 'Une main sur la selle, et tu cours. Rosalie a tenu sept secondes. Heiata a crié si fort que les deux villages ont entendu. Ils ont accusé une mouette.', out: { sat: [5, 4], then: ['ilot4', 5] } },
      { label: 'Garder le secret', text: 'Tu as signé dans le sable. C’est le seul contrat qui s’efface tout seul, et le plus solide que tu aies jamais fait.', out: { rep: 4, then: ['ilot4', 5] } },
    ],
  },
  {
    id: 'ilot4', title: 'La mer reprend son sable', img: 'histoires/secousse', world: ['ile'], followUp: true, once: true,
    text: 'À chaque grande marée, l’îlot rétrécit. Elles tournent de plus en plus serré. « Encore deux jeudis », dit Heiata. « Et je ne sais toujours pas freiner », dit Rosalie.',
    choices: [
      { label: 'Leur faire une boucle dans le parc', cost: 0.12, text: 'Un rond de sable tassé, juste au milieu entre les deux villages. L’équipe l’a mesuré trois fois, pour que personne ne puisse dire qu’il penche d’un côté.', out: { sat: [4, 4], rep: 2, then: ['ilot5a', 6] } },
      { label: 'Être là pour le dernier jeudi', text: 'Tu as promis d’apporter le café. Elles ont promis de savoir freiner. L’une des deux promesses est plus facile à tenir.', out: { rep: 4, then: ['ilot5b', 6] } },
    ],
  },
  {
    id: 'ilot5a', title: 'Un rond pour deux villages', img: 'histoires/lanternes', world: ['ile'], followUp: true, once: true,
    text: 'Le nord s’est mis d’un côté, le sud de l’autre. Au milieu, Heiata et Rosalie, chacune sur son vélo. Personne ne parle. On entend une chèvre, au loin, et tout le monde fait semblant que non.',
    choices: [
      { label: 'Donner le départ', text: 'Un tour, deux tours, main dans la main au troisième. Au quatrième, on ne savait plus qui était du nord. Rosalie a freiné. Les deux villages ont applaudi le frein.', out: { gems: 7, sat: [7, 6], rep: 3 } },
      { label: 'Ouvrir la boucle à tous les débutants', text: 'Trente adultes ont levé la main, des deux côtés. Ils n’avaient jamais osé le dire. On manque de vélos, de genouillères et de mangues.', out: { gems: 7, demand: [16, 5], sat: [5, 4] } },
    ],
  },
  {
    id: 'ilot5b', title: 'Le dernier jeudi', img: 'histoires/pirogue', world: ['ile'], followUp: true, once: true,
    text: 'L’îlot n’est pas plus grand qu’une table. Tout autour, vingt pirogues, du nord et du sud mélangés. Le secret n’avait trompé personne. Heiata est en selle. Rosalie compte jusqu’à trois.',
    choices: [
      { label: 'Compter avec elle', text: 'Un tour complet, sur une table, au milieu de la mer. Puis l’eau est montée jusqu’aux moyeux. On a ramené le vélo comme un roi, dans la plus belle pirogue.', out: { gems: 7, sat: [6, 6], rep: 4 } },
      { label: 'Raccompagner les deux pirogues', text: 'Elles sont rentrées côte à côte, et les deux villages derrière. Sur la plage, on a mangé jusqu’à la nuit. Personne n’a servi de chèvre, par délicatesse.', out: { gems: 7, rep: 8, sat: [4, 4] } },
    ],
  },
]
export const FAR_STORIES: Dilemma[] = [...ECHO_DILEMMAS, ...ISLET_DILEMMAS]
