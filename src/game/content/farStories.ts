// Une deuxième longue histoire par montagne : cinq étapes, trois débuts d'enquête, deux fins.
import type { Dilemma } from './dilemmas'

/** Leur première étape sort plus souvent que les autres, comme celle des sagas. */
export const FAR_FIRSTS = ['file1', 'reponse1', 'ilot1', 'pot1', 'relais1', 'tambour1']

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
    id: 'reponse2b', title: 'Le rapport de la shérif', img: 'histoires/rapport', world: ['canyon'], followUp: true, once: true,
    text: 'Trois pages. « Le suspect connaît l’heure des navettes. Il demande des nouvelles du petit au casque vert. Il trouve que l’on freine trop. Il a raison sur ce point. »',
    choices: [
      { label: 'Amener le petit au casque vert', text: 'Il a crié son prénom. D’en face : « Alors, ce genou ? » Il l’a montré, très haut. « C’est mieux. »', out: { sat: [4, 3], then: ['reponse3', 4] } },
      { label: 'Demander ce qu’il manque au suspect', text: '« Du sucre », a dit le canyon, sans hésiter. La shérif a refermé son carnet. On ne met pas quelqu’un en cellule pour ça.', out: { rep: 3, then: ['reponse3', 4] } },
    ],
  },
  {
    id: 'reponse2c', title: 'La chanson de minuit et quart', img: 'histoires/chansonsoir', world: ['canyon'], followUp: true, once: true,
    text: 'Le plus vieil habitant de la ville l’a reconnue tout de suite. « C’est ce que chantait la petite de l’autre bord, avant que le pont tombe. » Il s’est assis. « Ça ne nous rajeunit pas. »',
    choices: [
      { label: 'Chanter le deuxième couplet', text: 'Il s’en souvenait, à un mot près. En face, un grand rire, puis le bon mot. Soixante ans de retard, et pile en rythme.', out: { sat: [4, 4], then: ['reponse3', 4] } },
      { label: 'Apprendre la chanson à l’équipe', text: 'Elle parle d’un âne, d’un pont et d’un rendez-vous. La navette la fredonne en montant. L’âne a le plus beau rôle.', out: { rep: 3, then: ['reponse3', 4] } },
    ],
  },
  {
    id: 'reponse3', title: 'Elle s’appelle Opal', img: 'histoires/opal', world: ['canyon'], followUp: true, once: true,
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
    id: 'reponse5a', title: 'La traversée d’Opal', img: 'histoires/opalballon', world: ['canyon'], followUp: true, once: true,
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
    id: 'ilot1', title: 'L’îlot du jeudi', img: 'histoires/ilot', world: ['ile'], once: true, level: 5,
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
    id: 'ilot3', title: 'Heiata et Rosalie', img: 'histoires/heiata', world: ['ile'], followUp: true, once: true,
    text: 'Soixante-dix ans chacune, une de chaque village. Elles apprennent à faire du vélo. « Au nord, on se moquerait. Au sud, on dirait que c’est la chèvre qui recommence. L’îlot n’est à personne. »',
    choices: [
      { label: 'Leur donner une leçon', text: 'Une main sur la selle, et tu cours. Rosalie a tenu sept secondes. Heiata a crié si fort que les deux villages ont entendu. Ils ont accusé une mouette.', out: { sat: [5, 4], then: ['ilot4', 5] } },
      { label: 'Garder le secret', text: 'Tu as signé dans le sable. C’est le seul contrat qui s’efface tout seul, et le plus solide que tu aies jamais fait.', out: { rep: 4, then: ['ilot4', 5] } },
    ],
  },
  {
    id: 'ilot4', title: 'La mer reprend son sable', img: 'histoires/ilot', world: ['ile'], followUp: true, once: true,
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
    id: 'ilot5b', title: 'Le dernier jeudi', img: 'histoires/vingtpirogues', world: ['ile'], followUp: true, once: true,
    text: 'L’îlot n’est pas plus grand qu’une table. Tout autour, vingt pirogues, du nord et du sud mélangés. Le secret n’avait trompé personne. Heiata est en selle. Rosalie compte jusqu’à trois.',
    choices: [
      { label: 'Compter avec elle', text: 'Un tour complet, sur une table, au milieu de la mer. Puis l’eau est montée jusqu’aux moyeux. On a ramené le vélo comme un roi, dans la plus belle pirogue.', out: { gems: 7, sat: [6, 6], rep: 4 } },
      { label: 'Raccompagner les deux pirogues', text: 'Elles sont rentrées côte à côte, et les deux villages derrière. Sur la plage, on a mangé jusqu’à la nuit. Personne n’a servi de chèvre, par délicatesse.', out: { gems: 7, rep: 8, sat: [4, 4] } },
    ],
  },
]
export const COW_DILEMMAS: Dilemma[] = [
  {
    id: 'file1', title: 'Elle attend son tour', img: 'histoires/praline', world: ['alpes'], once: true, level: 5,
    text: 'Une vache fait la queue à la navette. C’est le troisième matin. Elle avance quand la file avance, elle ne double personne, et hier elle a laissé passer une poussette.',
    choices: [
      { label: 'La laisser monter', text: 'On a rabattu deux sièges. Elle a regardé par la fenêtre pendant tout le trajet. Au terminus, elle est descendue sans hésiter, comme quelqu’un qui a rendez-vous.', out: { sat: [3, 3], then: ['file2a', 3] } },
      { label: 'Chercher à qui elle est', text: 'Une boucle à l’oreille, le numéro 47. Le chef d’équipe l’a noté. Elle lui a soufflé dans le cou, pour l’encourager.', out: { rep: 2, then: ['file2b', 3] } },
      { label: 'Lui faire un forfait', text: 'Photo de face, photo de profil. Sur les deux, elle mâche. La caisse a coché « sénior ».', out: { sat: [4, 2], then: ['file2c', 3] } },
    ],
  },
  {
    id: 'file2a', title: 'Terminus, tout le monde descend', img: 'histoires/an-brume', world: ['alpes'], followUp: true, once: true,
    text: 'Là-haut, elle fait toujours les mêmes quarante pas, puis elle s’arrête au bord du pré. Elle regarde le versant d’en face jusqu’à la dernière navette. Ensuite, elle redescend.',
    choices: [
      { label: 'Regarder avec elle', text: 'Une heure côte à côte, sans rien dire. Puis le brouillard s’est levé, et en face, tout petit, il y avait un toit.', out: { sat: [4, 3], then: ['file3', 4] } },
      { label: 'Demander aux anciens du village', text: '« En face ? C’est l’alpage de Théophile. » Ils ont tous enlevé leur casquette. Théophile va très bien, d’ailleurs. C’est par habitude.', out: { rep: 3, then: ['file3', 4] } },
    ],
  },
  {
    id: 'file2b', title: 'Le numéro 47', img: 'histoires/perrin', world: ['alpes'], followUp: true, once: true,
    text: 'Mme Perrin n’a même pas regardé son registre. « La 47, c’est Praline. Je l’ai reprise à Théophile quand il a fermé son alpage. Une brave bête. Elle ouvre les barrières, et elle les referme. »',
    choices: [
      { label: 'Demander où est cet alpage', text: 'Elle a tendu le bras vers le versant d’en face. Un toit, un bout de pré. On le voit très bien, depuis le terminus de la navette.', out: { rep: 3, then: ['file3', 4] } },
      { label: 'La laisser aller et venir', text: '« Elle rentre toujours pour la traite », dit Mme Perrin. « Elle, au moins, elle prévient. » Il y avait de la tendresse, et un peu son mari, là-dedans.', out: { sat: [4, 3], then: ['file3', 4] } },
    ],
  },
  {
    id: 'file2c', title: 'Abonnée numéro 47', img: 'histoires/praline', world: ['alpes'], followUp: true, once: true,
    text: 'Elle présente son forfait elle-même, il pend à sa cloche. Elle monte à neuf heures, descend à cinq, et passe la journée au même endroit, tournée vers le même versant.',
    choices: [
      { label: 'Y installer un banc', text: 'Les riders s’assoient à côté d’elle pour manger. Un petit a suivi son regard. « Il y a une maison, là-bas. Elle regarde sa maison. »', out: { sat: [4, 3], then: ['file3', 4] } },
      { label: 'Lui prêter des jumelles', text: 'Elle n’en a pas voulu. Toi, si. En face, une porte fermée, une fontaine à sec, et un nom peint au-dessus : Théophile.', out: { rep: 3, then: ['file3', 4] } },
    ],
  },
  {
    id: 'file3', title: 'Théophile, deuxième étage', img: 'histoires/cloche', world: ['alpes'], followUp: true, once: true,
    text: 'Il habite au village, maintenant, à cause des genoux. Il a gardé une cloche sur le buffet. « Praline montait toujours la première. Je lui ai dit qu’on y retournerait. Je ne pensais pas qu’elle écoutait. »',
    choices: [
      { label: 'L’emmener au terminus', text: 'Elle l’a vu descendre de la navette. Elle a fait les quarante pas en courant, ce que personne ne croyait possible. Le chauffeur a eu une poussière dans l’œil.', out: { sat: [5, 4], then: ['file4', 5] } },
      { label: 'Lui apporter une photo d’elle', text: 'Celle du forfait, où elle mâche. Il l’a mise à côté de la cloche. Puis il a demandé à quelle heure passait la première navette.', out: { rep: 4, then: ['file4', 5] } },
    ],
  },
  {
    id: 'file4', title: 'Le toit d’en face', img: 'histoires/chalet', world: ['alpes'], followUp: true, once: true,
    text: 'Le chalet tient debout, le toit fuit un peu, le pré est superbe. Il manque un chemin que des genoux de quatre-vingts ans puissent monter. L’équipe a déjà mesuré, « juste comme ça ».',
    choices: [
      { label: 'Refaire le chemin et le toit', cost: 0.12, text: 'Des lacets tout doux, un par génération, dit Théophile. Il a surveillé le chantier depuis une chaise. Praline a surveillé Théophile.', out: { sat: [4, 4], rep: 2, then: ['file5a', 6] } },
      { label: 'Leur garder un pré au terminus', text: 'Une clôture, une fontaine, deux places réservées dans la navette. D’ici, on voit très bien le toit. « C’est bien aussi, de loin », a dit Théophile.', out: { rep: 4, then: ['file5b', 6] } },
    ],
  },
  {
    id: 'file5a', title: 'La clé tournait encore', img: 'histoires/alpage', world: ['alpes'], followUp: true, once: true,
    text: 'Praline est montée la première, comme avant. Théophile a suivi, à son rythme, avec tout le village derrière. Devant la porte, il cherche la clé. Elle, elle a déjà ouvert la barrière.',
    choices: [
      { label: 'Le laisser entrer seul', text: 'On a attendu dehors, un bon moment. Puis de la fumée est sortie de la cheminée, et sa tête de la fenêtre. « Alors ? Vous attendez que la soupe descende ? »', out: { gems: 7, sat: [7, 6], rep: 3 } },
      { label: 'Raccrocher la cloche', text: 'Il l’avait emportée sous son manteau. Un seul coup, et dans tout le parc, les riders ont levé la tête. Praline a refermé la barrière derrière elle.', out: { gems: 7, demand: [16, 5], sat: [5, 4] } },
    ],
  },
  {
    id: 'file5b', title: 'Deux abonnés', img: 'histoires/navette47', world: ['alpes'], followUp: true, once: true,
    text: 'Neuf heures, la navette. Théophile côté fenêtre, Praline côté couloir. Ce matin, quelqu’un a allumé une lampe dans le chalet d’en face. Ils se sont levés tous les deux.',
    choices: [
      { label: 'Aller voir qui c’est', text: 'Une jeune bergère, un sac à dos, et une question : « C’est à vous ? On m’a dit que c’était vide. » Théophile lui a tout appris, depuis le banc, en criant.', out: { gems: 7, sat: [6, 6], rep: 4 } },
      { label: 'Sonner la cloche', text: 'En face, la lampe a clignoté deux fois. Théophile a hoché la tête. « Quelqu’un s’en occupe. » Praline s’est rassise. Elle regarde plutôt les vélos, maintenant.', out: { gems: 7, rep: 8, sat: [4, 4] } },
    ],
  },
]
export const FAR_STORIES: Dilemma[] = [...COW_DILEMMAS, ...ECHO_DILEMMAS, ...ISLET_DILEMMAS]
