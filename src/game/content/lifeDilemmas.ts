// La vie du parc, suite : l'équipe, les visiteurs, et les duos de stars devenues ambassadrices.
import type { GameState } from '../state'
import type { Dilemma } from './dilemmas'
import { STORY_LENGTH } from './state'

const both = (a: string, b: string) => (s: GameState) => (s.content.stories[a] ?? 0) >= STORY_LENGTH && (s.content.stories[b] ?? 0) >= STORY_LENGTH

const LIFE: Dilemma[] = [
  {
    id: 'gant', title: 'La caisse des objets trouvés', img: 'histoires/gants',
    text: 'Quarante et un gants, tous de la main gauche. Une chaussure. Un dentier. La caisse déborde et l’équipe attend tes consignes.',
    choices: [
      { label: 'Exposer le tout à l’entrée', text: 'Les gens s’arrêtent, rient, et repartent avec leur gant. Le dentier attend toujours.', out: { sat: [3, 3] } },
      { label: 'Une vente pour le club des jeunes', cost: 0.02, text: 'Le marché du gant unique existe. Le club s’offre des casques neufs.', out: { rep: 4 } },
    ],
  },
  {
    id: 'demande', title: 'Une demande très spéciale', img: 'histoires/demande', months: [1, 2, 3, 4], level: 2, once: true,
    text: 'Hugo veut demander Inaya en mariage à l’arrivée de la bleue. Il a une bague, un discours et un peu mal au ventre.',
    choices: [
      { label: 'Mettre toute l’équipe dans le coup', cost: 0.06, text: 'Fanions, musique, silence, et un « oui » que l’on entend du parking. Même la mécano a pleuré.', out: { sat: [6, 3], demand: [10, 3], then: ['demande2', 28] } },
      { label: 'Rester discret', text: 'Juste eux deux, et onze riders cachés derrière un rocher.', out: { sat: [3, 2], rep: 2, then: ['demande2', 28] } },
    ],
  },
  {
    id: 'greve', title: 'L’équipe a une demande', img: 'histoires/pausecafe', level: 5,
    text: 'La saison est belle, mais longue. L’équipe te demande une journée de repos de plus, ou au moins une machine à café qui marche.',
    choices: [
      { label: 'Le jour de repos', cost: 0.35, text: 'Tout le monde revient reposé, et les pistes n’ont jamais été aussi bien peignées.', out: { cond: 20, sat: [4, 6] } },
      { label: 'La machine à café', cost: 0.1, text: 'Elle fait aussi le chocolat chaud. L’affaire est classée.', out: { cond: 8, sat: [2, 3] } },
      { label: 'Promettre d’y réfléchir', text: 'Un râteau est resté planté au milieu de la verte toute la journée. C’était un message.', out: { cond: -10 } },
    ],
  },
  {
    id: 'stagiaire', title: 'Le stagiaire de troisième', img: 'histoires/stagiaire', once: true, months: [0, 1, 6],
    text: 'Sacha, 14 ans, commence son stage d’observation. Il a déjà observé pendant une heure et s’ennuie beaucoup.',
    choices: [
      { label: 'Lui confier les réseaux du parc', text: 'Sa vidéo de la navette, montée sur de l’opéra, a été vue deux cent mille fois.', out: { demand: [18, 3], then: ['stagiaire2', 25] }, risk: { chance: 0.3, text: 'Il a filmé ta sieste. Trois cent mille vues.', out: { demand: [12, 2], rep: -2, then: ['stagiaire2', 25] } } },
      { label: 'Lui apprendre à shaper', text: 'Il rend un virage parfait et des ampoules magnifiques. Il reviendra l’été prochain.', out: { cond: 6, rep: 2, then: ['stagiaire2', 25] } },
    ],
  },
  {
    id: 'vieux-rival', title: 'Deux chaises longues', img: 'histoires/chaises', level: 3, once: true,
    text: 'Papi Roger et son rival de toujours, Marcel, ont installé deux chaises longues au bord de la piste. Ils commentent chaque passage, très fort.',
    choices: [
      { label: 'Leur donner un micro', cost: 0.04, text: 'Leurs commentaires deviennent une attraction. Les riders repassent exprès pour être critiqués.', out: { sat: [7, 5], demand: [8, 4], then: ['vieux-rival2', 7] } },
      { label: 'Leur offrir un café et un peu de distance', text: 'Ils commentent maintenant le café.', out: { rep: 2 } },
    ],
  },
  {
    id: 'vieux-rival2', title: 'Marcel n’est pas venu', img: 'histoires/roger', followUp: true, once: true,
    text: 'Une seule chaise longue ce matin. Marcel s’est cassé la cheville en descendant de la sienne. Roger regarde les pistes sans rien dire.',
    choices: [
      { label: 'Installer une liaison vidéo', cost: 0.08, text: 'Marcel commente depuis son lit d’hôpital, et tout le service écoute. Roger a retrouvé sa voix.', out: { rep: 6, sat: [4, 4] } },
      { label: 'Emmener Roger lui rendre visite', text: 'Ils se sont disputés pendant deux heures. Ils étaient ravis.', out: { rep: 4 } },
    ],
  },
  {
    id: 'essaim', title: 'Un essaim sur la caisse', img: 'histoires/essaim', months: [1, 2], weather: ['soleil', 'nuageux'],
    text: 'Vingt mille abeilles ont choisi l’enseigne de la caisse pour se reposer. La file d’attente a, elle, choisi de s’éloigner.',
    choices: [
      { label: 'Appeler une apicultrice', cost: 0.05, text: 'Elle les installe à l’écart des pistes. Le premier pot de miel porte le nom du parc.', out: { rep: 3, sat: [3, 4] } },
      { label: 'Attendre qu’elles repartent', text: 'Elles partent à quatorze heures précises, comme prévu par personne.', out: { demand: [-5, 1] } },
    ],
  },
  {
    id: 'record-monde', title: 'Le plus long train de vélos', img: 'histoires/train', level: 6, once: true, months: [2, 3, 4, 5],
    text: 'Un club propose de battre un record : le plus long train de vélos en descente. Il faut trois cents personnes et aucun freinage brusque.',
    choices: [
      { label: 'Tenter le record', cost: 0.25, text: 'Trois cent douze ! L’officielle a levé le pouce avant de signer le certificat.', out: { demand: [30, 4], gems: 10, rep: 4, then: ['train2', 40] }, risk: { chance: 0.4, text: 'Le numéro 84 a voulu saluer sa mère. Pas de record, mais la photo du tas est splendide.', out: { demand: [15, 3], sat: [3, 2] } } },
      { label: 'Préférer un train d’enfants', text: 'Quarante petits en file indienne, une sonnette chacun. On les entendait depuis le sommet.', out: { sat: [5, 3], rep: 3 } },
    ],
  },
  {
    id: 'panneau', title: 'La faute d’orthographe', img: 'histoires/panneau',
    text: 'Le nouveau panneau annonce « Piste réservée aux conffirmés ». Une institutrice t’a déjà écrit deux fois.',
    choices: [
      { label: 'Le refaire', cost: 0.04, text: 'L’institutrice t’envoie un bon point, un vrai, en carton.', out: { rep: 2 } },
      { label: 'Le garder et en rire', text: 'Le tee-shirt « Je suis conffirmé » devient le plus porté du parc.', out: { money: 0.15, sat: [2, 3] } },
    ],
  },
]

const DUOS: Dilemma[] = [
  {
    id: 'duo-lea-theo', title: 'Léa et Théo font un pari', img: 'portraits/star3', once: true, when: both('star1', 'star3'),
    text: 'Théo jure qu’il peut suivre Léa en descente. Léa jure qu’elle peut poser un saut de Théo. Ils te demandent d’arbitrer.',
    choices: [
      { label: 'Organiser la double épreuve', cost: 0.2, text: 'Léa pose le saut du premier coup. Théo finit la descente dans un buisson, hilare. La foule en redemande.', out: { demand: [28, 5], gems: 10 } },
      { label: 'Leur faire donner un cours à deux', text: 'Vitesse le matin, figures l’après-midi. La liste d’attente est plus longue que la verte.', out: { sat: [8, 6], rep: 4 } },
    ],
  },
  {
    id: 'duo-gus-malik', title: 'Le film de Gus', img: 'portraits/star5', once: true, when: both('star2', 'star5'),
    text: 'Malik a retrouvé les cassettes de Gus, filmées en 1993. Il veut en faire un documentaire. Gus préférerait qu’on brûle celles où il porte du fluo.',
    choices: [
      { label: 'Tout garder, surtout le fluo', cost: 0.15, text: 'La salle rit, puis se tait, puis se lève. Gus aussi, en veste fluo.', out: { demand: [25, 6], rep: 6, gems: 10 } },
      { label: 'Laisser Gus choisir les images', text: 'Il garde trois minutes. Ce sont les bonnes.', out: { rep: 8, sat: [4, 4] } },
    ],
  },
  {
    id: 'duo-claire-lea', title: 'L’école des championnes', img: 'portraits/star4', once: true, when: both('star1', 'star4'),
    text: 'Claire et Léa veulent créer un stage pour les filles du coin. Il leur faut un lieu, des vélos et quelqu’un qui y croie.',
    choices: [
      { label: 'Financer la première année', cost: 0.5, text: 'Vingt inscrites le premier jour, soixante le troisième. L’une d’elles a déjà ton record sur la bleue.', out: { rep: 10, demand: [18, 10], gems: 10 } },
      { label: 'Prêter les pistes le mercredi', text: 'Elles arrivent à huit heures et repartent quand on éteint les lumières.', out: { rep: 6, demand: [8, 8] } },
    ],
  },
  {
    id: 'duo-marguerite-capucine', title: 'Cinquante-six ans d’écart', img: 'portraits/star7', once: true, when: both('star7', 'star8'),
    text: 'Marguerite apprend à Capucine les accords du participe passé. Capucine lui apprend à sauter. Elles veulent une course en duo, une ancienne et une petite par équipe.',
    choices: [
      { label: 'Créer la course des duos', cost: 0.2, text: 'Quarante équipes, dont un grand-père porté par sa petite-fille sur les dix derniers mètres. Règlement muet sur ce point.', out: { demand: [25, 6], rep: 6, gems: 10 } },
      { label: 'Leur prêter la verte chaque mercredi', text: 'On entend rire d’en bas. On entend aussi des dictées.', out: { sat: [7, 7], rep: 4 } },
    ],
  },
  {
    id: 'duo-samuel-claire', title: 'Une étape pour tous', img: 'portraits/star9', once: true, when: both('star4', 'star9'),
    text: 'Claire a son étape d’enduro, Samuel a son club. Ils posent deux feuilles sur ton bureau : le même parcours, le même jour, le même podium.',
    choices: [
      { label: 'Adapter tout le parcours', cost: 0.45, text: 'Des passages plus larges, des repères au sol, des bénévoles formés. La presse parle du parc, et les concurrents parlent entre eux.', out: { rep: 10, demand: [20, 9], gems: 10 } },
      { label: 'Commencer par une spéciale commune', text: 'Une seule descente, chronométrée pour tous. Le meilleur temps du jour n’est pas celui que l’on croyait.', out: { rep: 6, sat: [5, 5] } },
    ],
  },
  {
    id: 'duo-solveig-malik', title: 'Le livre et la caméra', img: 'portraits/star10', once: true, when: both('star5', 'star10'),
    text: 'Malik veut filmer le livre de Solveig. Solveig dit que ses meilleures pages sont celles où il ne se passe rien. Malik n’a jamais filmé rien.',
    choices: [
      { label: 'Produire le film', cost: 0.3, text: 'Quatre-vingt-dix minutes de silence, de pluie et de chemins. La salle est restée assise jusqu’à la dernière ligne du générique.', out: { demand: [28, 6], rep: 5, gems: 10 } },
      { label: 'Une lecture au coin du feu', text: 'Elle lit, il ne filme pas. Tout le monde s’en souvient mieux.', out: { sat: [8, 6] } },
    ],
  },
  {
    id: 'duo-nour-inaki', title: 'Le tic-tac et la clochette', img: 'portraits/star12', once: true, when: both('star11', 'star12'),
    text: 'Nour a fabriqué pour Iñaki un petit boîtier à fixer sur chaque virage : il fait tic à gauche et tac à droite. Il reste à savoir combien en poser.',
    choices: [
      { label: 'Équiper toute une piste', cost: 0.3, text: 'De loin, la piste ressemble à un magasin de pendules. Iñaki l’a descendue sans clochette, sans guide et sans un mot. En bas, il a serré Nour très fort.', out: { rep: 9, sat: [6, 6], gems: 10 } },
      { label: 'Commencer par un seul virage', text: 'Il l’a pris quarante fois dans la journée. La quarante et unième, Nour l’a pris derrière lui, les yeux fermés.', out: { rep: 4, sat: [6, 5] } },
    ],
  },
  {
    id: 'duo-yuna-marguerite', title: 'La sortie qui ne finit pas', img: 'portraits/star6', once: true, when: both('star6', 'star7'),
    text: 'Le club de Yuna roule vite. Le club des grands débutants de Marguerite roule longtemps. Hier, ils sont partis ensemble par erreur. Ils sont rentrés à la nuit, tous enrhumés de rire. Ils veulent recommencer.',
    choices: [
      { label: 'Créer la sortie des deux clubs', cost: 0.18, text: 'Les rapides ouvrent les barrières, les lents choisissent où l’on s’arrête. On s’arrête souvent. On n’a jamais eu autant d’inscrits.', out: { demand: [22, 7], rep: 5, gems: 10 } },
      { label: 'Leur prêter la grande table', text: 'Quarante-huit couverts et une dictée au dessert. Bruno a fait deux fautes. Il demande une autre dictée.', out: { sat: [7, 6], rep: 4 } },
    ],
  },
  {
    id: 'duo-solveig-fatou', title: 'Un colis pour le bout du monde', img: 'histoires/stars-colis', once: true, when: both('star10', 'star13'),
    text: 'Solveig a oublié son carnet au parc. Elle est déjà à trois cents kilomètres. Fatou a resserré son casque avant la fin de ta phrase. Elle n’a jamais quitté la ville à vélo.',
    choices: [
      { label: 'Équiper Fatou pour le voyage', cost: 0.15, text: 'Quatre jours, deux crevaisons, un carnet livré en main propre. Elles sont rentrées ensemble, très lentement. Le carnet a un chapitre de plus.', out: { rep: 8, demand: [18, 7], gems: 10 } },
      { label: 'Organiser un relais de riders', text: 'Trente-deux riders, dix kilomètres chacun. Le carnet est arrivé avec trente-deux signatures. Fatou a fait le dernier relais, au sprint, comme il se doit.', out: { rep: 5, sat: [6, 6], gems: 5 } },
    ],
  },
  {
    id: 'duo-theo-wassim', title: 'L’école de la chute', img: 'histoires/stars-roue', once: true, when: both('star3', 'star14'),
    text: 'Wassim a passé une planche entière sur une seule roue. Théo a compté les secondes, puis il a dit : « Apprends-moi. » Wassim accepte, à une condition : d’abord, un mois de chutes.',
    choices: [
      { label: 'Ouvrir le cours à tout le monde', cost: 0.2, text: 'Soixante élèves, trois tapis, zéro bobo. Théo est tombé quatre cents fois. La quatre cent unième, il est resté debout, et il a eu l’air déçu.', out: { rep: 7, sat: [6, 7], gems: 10 } },
      { label: 'Les laisser répéter le soir', text: 'On entend « boum », puis « bravo », puis « boum ». Un soir, on n’a plus entendu que « bravo ».', out: { sat: [7, 6], rep: 3 } },
    ],
  },
]

export const LIFE_DILEMMAS: Dilemma[] = [...LIFE, ...DUOS]
