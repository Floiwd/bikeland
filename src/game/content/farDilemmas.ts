// Décisions du Canyon Rouge et de l'Île Volcanique : ce qui n'arrive que là-bas.
import type { Dilemma } from './dilemmas'

export const FAR_DILEMMAS: Dilemma[] = [
  // --- Canyon ---
  {
    id: 'mustang', title: 'Un mustang sur la piste', img: 'histoires/mustang', world: ['canyon'], once: true,
    text: 'Un cheval sauvage s’est planté au milieu de la bleue. Il regarde passer les riders comme on regarde une mauvaise émission.',
    choices: [
      { label: 'Contourner poliment', text: 'La déviation passe derrière un rocher superbe que personne n’avait remarqué. Le cheval, si.', out: { sat: [4, 4], then: ['mustang2', 11] } },
      { label: 'Installer un abreuvoir plus loin', cost: 0.06, text: 'Il s’y rend à pas lents, comme si l’idée venait de lui.', out: { rep: 4, then: ['mustang2', 11] } },
    ],
  },
  {
    id: 'mustang2', title: 'Il est revenu, et pas seul', img: 'histoires/mustang', world: ['canyon'], followUp: true, once: true,
    text: 'Le mustang est de retour avec onze amis. Au lever du soleil, ils longent la piste au galop, côte à côte avec les premiers riders.',
    choices: [
      { label: 'Ouvrir une heure plus tôt', cost: 0.06, text: 'On vient de très loin pour rouler avec les chevaux. Eux viennent peut-être pour rouler avec nous.', out: { demand: [22, 6], sat: [4, 4] } },
      { label: 'Leur laisser le matin', text: 'De huit à neuf, le canyon est à eux. Personne n’a protesté, et beaucoup viennent juste écouter.', out: { rep: 8, sat: [3, 5] } },
    ],
  },
  {
    id: 'chili', title: 'Le défi du chili', img: 'histoires/chili', world: ['canyon'], level: 2,
    text: 'Le cuisinier du relais propose son « Chili de la Veuve » à tes riders. Qui finit l’assiette roule gratuitement. Personne n’a jamais fini l’assiette.',
    choices: [
      { label: 'Accepter le défi', text: 'Trente-deux candidats, zéro vainqueur, et une fontaine prise d’assaut.', out: { demand: [14, 3], sat: [3, 2] }, risk: { chance: 0.2, text: 'Une dame de soixante-dix ans a fini l’assiette et demandé du pain. Elle roule gratuitement, à vie.', out: { demand: [22, 4], rep: 3 } } },
      { label: 'Demander une version douce', text: 'Il l’a goûtée, il a soupiré, il a appelé cela « la soupe ». Les enfants adorent.', out: { sat: [4, 3] } },
    ],
  },
  {
    id: 'orpailleur', title: 'De l’or dans le ruisseau', img: 'histoires/orpailleur', world: ['canyon'], level: 3, once: true,
    text: 'Le vieux Clarence tamise ton ruisseau depuis trois semaines. Ce matin, il est venu te montrer sa main fermée, sans l’ouvrir.',
    choices: [
      { label: 'Garder le secret avec lui', text: 'Une pépite grosse comme une lentille. Il l’a échangée contre un café par jour, jusqu’à la fin des temps.', out: { gems: 8, rep: 3 } },
      { label: 'Louer des tamis aux visiteurs', cost: 0.05, text: 'Les enfants trouvent des cailloux magnifiques. Clarence les expertise un par un, avec beaucoup de sérieux.', out: { money: 0.15, sat: [4, 4] } },
      { label: 'L’annoncer partout', text: 'Quatre cents chercheurs d’or arrivent le lendemain. Le ruisseau en a eu assez, et Clarence aussi.', out: { demand: [25, 2], cond: -12, rep: -2 } },
    ],
  },
  {
    id: 'torrent', title: 'L’orage est tombé ailleurs', img: 'histoires/torrent', world: ['canyon'], weather: ['pluie', 'orage'], level: 3,
    text: 'Il a plu à trente kilomètres d’ici. Dans un canyon, cela veut dire que l’eau arrive. Le passage étroit est encore sec, pour l’instant.',
    choices: [
      { label: 'Fermer le passage tout de suite', text: 'Vingt minutes plus tard, un torrent rouge traverse là où l’on roulait. Plus personne ne discute les fermetures.', out: { rep: 6, demand: [-8, 1] } },
      { label: 'Creuser une dérivation', cost: 0.14, text: 'L’eau hésite, puis choisit ton fossé. Les pistes n’ont rien, l’équipe a de la boue jusqu’aux sourcils.', out: { cond: 12, rep: 3 } },
    ],
  },
  {
    id: 'telescope', title: 'Éteindre pour mieux voir', img: 'histoires/telescope', world: ['canyon'], level: 4, once: true,
    text: 'Odile chasse une comète depuis onze ans. Elle passera cette nuit, juste au-dessus du parc. Il faudrait que tout soit noir pendant une heure.',
    choices: [
      { label: 'Tout éteindre', text: 'Cent personnes couchées dans la poussière, le nez en l’air. La comète est passée. Odile n’a pas crié, elle a pris ta main.', out: { rep: 7, sat: [6, 4] } },
      { label: 'Louer d’autres télescopes', cost: 0.1, text: 'On a vu la comète, Saturne, et le chat du motel sur un toit, avec une netteté remarquable.', out: { demand: [18, 5], rep: 3 } },
    ],
  },
  {
    id: 'buse', title: 'Quatre œufs au bord du vide', img: 'histoires/buse', world: ['canyon'], months: [0, 1, 2], level: 2,
    text: 'Une buse a niché à deux mètres du départ de la rouge. Elle n’attaque que les casques jaunes, on ne sait pas pourquoi.',
    choices: [
      { label: 'Décaler le départ', cost: 0.05, text: 'Vingt mètres plus bas, et la paix est signée. Les petits ont pris leur envol un mardi.', out: { rep: 5 } },
      { label: 'Prêter des casques d’une autre couleur', text: 'Elle ignore superbement le bleu. Les casques jaunes du parc font une pause.', out: { sat: [3, 3], rep: 1 } },
    ],
  },
  {
    id: 'virevoltants', title: 'L’invasion des buissons', img: 'histoires/virevoltants', world: ['canyon'], weather: ['soleil', 'nuageux'],
    text: 'Le vent a poussé trois cents buissons secs dans la nuit. On ne voit plus la table de saut. On ne voit plus le shaper non plus.',
    choices: [
      { label: 'Tout ramasser', cost: 0.06, text: 'On a retrouvé la table, le shaper, et deux gants gauches.', out: { cond: 8 } },
      { label: 'En faire un labyrinthe', text: 'Les enfants y passent la journée. Trois parents aussi, mais pas exprès.', out: { sat: [5, 3], demand: [8, 2] } },
      { label: 'Attendre le vent contraire', text: 'Il est venu. Il en apportait d’autres.', out: { cond: -8 } },
    ],
  },
  {
    id: 'diligence', title: 'La navette de 1880', img: 'histoires/diligence', world: ['canyon'], level: 5, once: true,
    text: 'Un passionné a restauré une diligence. Il propose de monter les riders au sommet, avec huit places, quatre chevaux et aucune suspension.',
    choices: [
      { label: 'La mettre en service', cost: 0.2, text: 'La montée secoue plus que la descente. Tout le monde veut recommencer, surtout la montée.', out: { demand: [22, 7], sat: [3, 4] } },
      { label: 'Une course contre la vraie navette', text: 'La diligence gagne d’une encolure. Le chauffeur de la navette demande des chevaux.', out: { demand: [14, 3], rep: 3 } },
    ],
  },
  // --- Île ---
  {
    id: 'chapeaux', title: 'Les chapeaux de Mama Léontine', img: 'histoires/chapeaux', world: ['ile'], once: true,
    text: 'Mama Léontine tresse des chapeaux de palme sur la plage. Un rider lui en a demandé un pour son casque. Elle a trouvé l’idée ridicule, puis très bonne.',
    choices: [
      { label: 'Lui installer un auvent à la caisse', cost: 0.05, text: 'Elle tresse, elle parle, elle sait tout sur tout le monde. La file d’attente est devenue l’endroit où il faut être.', out: { sat: [6, 5], then: ['chapeaux2', 13] } },
      { label: 'En commander cinquante', cost: 0.1, text: 'Livrés en quatre jours, tous différents. Elle a refusé d’en faire deux pareils, par principe.', out: { demand: [12, 4], then: ['chapeaux2', 13] } },
      { label: 'Rester à la crème solaire', text: 'Elle t’a tressé un chapeau quand même. Il est un peu trop petit. C’est un message.', out: { sat: [1, 2], then: ['chapeaux2', 13] } },
    ],
  },
  {
    id: 'chapeaux2', title: 'Léontine cherche des mains', img: 'histoires/chapeaux', world: ['ile'], followUp: true, once: true,
    text: 'Un magasin du continent veut mille chapeaux. Léontine a deux mains, quatre-vingts ans et aucune envie de se presser. Mais elle veut bien apprendre à d’autres.',
    choices: [
      { label: 'Ouvrir un atelier au parc', cost: 0.12, text: 'Douze apprentis le premier jour, dont le gardien du phare. Le continent attendra, il a l’habitude.', out: { rep: 8, sat: [4, 6] } },
      { label: 'Vendre les siens, et rien d’autre', text: 'Trois par semaine, numérotés. Il y a une liste d’attente de six ans, et Léontine compte bien l’honorer.', out: { money: 0.12, rep: 4 } },
    ],
  },
  {
    id: 'bateau', title: 'Des vélos à la mer', img: 'histoires/velosmer', world: ['ile'], level: 3,
    text: 'Le bateau de livraison a pris une vague de travers. Quatorze vélos neufs flottent dans la baie, enfin, ils flottaient.',
    choices: [
      { label: 'Appeler les plongeurs', cost: 0.08, text: 'Treize vélos remontés et rincés. Le quatorzième sert de maison à un poulpe, qui a l’air satisfait.', out: { rep: 4, sat: [3, 3] } },
      { label: 'Organiser une pêche aux vélos', text: 'Quarante pirogues, des crochets, des paris. On a aussi remonté une ancre et une statue.', out: { demand: [15, 3], sat: [3, 2] }, risk: { chance: 0.3, text: 'On a surtout pêché des chaussures. Mais tout le monde était là, et le poisson était bon.', out: { sat: [4, 2] } } },
      { label: 'Faire jouer l’assurance', text: 'Le dossier demande si la vague avait une plaque d’immatriculation.', out: { money: 0.06 } },
    ],
  },
  {
    id: 'cascade', title: 'Le bain interdit', img: 'histoires/cascade', world: ['ile'], months: [1, 2, 3, 4, 5],
    text: 'Au milieu de la bleue, tout le monde s’arrête pour se baigner sous la cascade. Un vieux panneau dit que c’est interdit. Personne ne sait qui l’a posé.',
    choices: [
      { label: 'Aménager l’endroit', cost: 0.08, text: 'Un ponton, un râtelier à vélos, des serviettes. On chronomètre maintenant la descente, baignade comprise.', out: { sat: [7, 6] } },
      { label: 'Enquêter sur le panneau', text: 'C’était Anselme, en 1987. « Je voulais me baigner tranquille. » Il l’a retiré lui-même.', out: { sat: [4, 4], rep: 2 } },
      { label: 'Faire respecter le panneau', text: 'Le secouriste de garde a tenu onze minutes. Il est rentré mouillé, et content.', out: { sat: [-2, 2] } },
    ],
  },
  {
    id: 'cocotier', title: 'Attention, chute de noix', img: 'histoires/cocotier', world: ['ile'],
    text: 'Un cocotier penche au-dessus du virage. Il a lâché quatre noix aujourd’hui. Il vise de mieux en mieux.',
    choices: [
      { label: 'Tendre un filet', cost: 0.04, text: 'Le filet attrape onze noix le premier jour. Le café a inventé une boisson.', out: { sat: [3, 4], money: 0.04 } },
      { label: 'Embaucher un grimpeur', cost: 0.05, text: 'Il monte en huit secondes, pieds nus, et salue depuis le sommet. Les riders s’arrêtent plus pour lui que pour la vue.', out: { rep: 3, demand: [8, 3] } },
      { label: 'Poser un panneau', text: 'La cinquième noix est tombée sur le panneau.', out: { sat: [-1, 2] } },
    ],
  },
]
