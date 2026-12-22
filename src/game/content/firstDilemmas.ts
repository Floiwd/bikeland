// La première décision sur chaque montagne, dès le deuxième jour, et sa suite deux jours après : elle montre que les histoires continuent.
import type { WorldId } from '../data'
import type { Dilemma } from './dilemmas'

/** Margaux, qui a descendu la première, revient avec une demande. */
export const FIRST_DILEMMA = 'margaux1'
/** Prévues par planDilemma, jamais tirées au hasard. */
export const FIRSTS: Record<WorldId, string> = { alpes: FIRST_DILEMMA, canyon: 'sherif1', ile: 'bienvenue1' }
export const FIRST_DAY = 2
export const FIRST_DILEMMAS: Dilemma[] = [
  {
    id: 'margaux1', title: 'Margaux veut un poste', img: 'histoires/fillette', followUp: true, once: true,
    text: 'C’est elle qui a descendu ta piste la première. Neuf ans, un casque trop grand, une enveloppe : « Je vous écris pour devenir inspectrice des bosses. J’ai de l’expérience. J’ai commencé hier. »',
    choices: [
      { label: 'L’engager sur-le-champ', text: 'Tu lui dessines un badge sur un coin de carton. Elle le met à l’endroit, puis à l’envers, pour pouvoir le lire elle-même. Elle commence tout de suite.', out: { sat: [3, 3], then: ['margaux2a', 2] } },
      { label: 'Lui demander une période d’essai', text: 'Elle réfléchit, elle négocie. Deux jours d’essai, payés en chocolat chaud. Elle te serre la main très fort.', out: { rep: 2, then: ['margaux2b', 2] } },
    ],
  },
  {
    id: 'margaux2a', title: 'Le premier rapport', img: 'histoires/carnet', followUp: true, once: true,
    text: '« Bosse 1 : très bien. Bosse 2 : bien, mais timide. Virage : il manque un oiseau. » L’équipe a lu le rapport debout, en silence, comme un vrai.',
    choices: [
      { label: 'Corriger la bosse timide', text: 'Trois coups de pelle. Margaux a vérifié avec une règle d’école. « Voilà. Maintenant, elle ose. »', out: { cond: 8, gems: 2 } },
      { label: 'Trouver un oiseau', text: 'Personne n’en a trouvé. Elle en a dessiné un, et l’a planté dans le virage au bout d’un bâton. Les riders le saluent.', out: { sat: [5, 4], gems: 2 } },
    ],
  },
  {
    id: 'margaux2b', title: 'Fin de la période d’essai', img: 'histoires/carnet', followUp: true, once: true,
    text: 'Elle revient avec un carnet rempli de croquis, et un bulletin de notes. Ce n’est pas le sien, c’est le tien : « Le parc fait des efforts. Peut encore sauter plus haut. »',
    choices: [
      { label: 'Afficher le bulletin à la caisse', text: 'Les parents le lisent dans la file. Certains rentrent chez eux avec des idées pour le leur.', out: { rep: 4, gems: 2 } },
      { label: 'Signer le bulletin', text: 'Elle vérifie la signature, range le carnet, et annonce la prochaine évaluation. Elle n’a pas dit quand. L’équipe balaie plus souvent.', out: { cond: 6, sat: [3, 4], gems: 2 } },
    ],
  },
  // --- le canyon : la lettre du premier courrier ---
  {
    id: 'sherif1', title: 'La shérif veut voir tes papiers', img: 'histoires/diligence', world: ['canyon'], followUp: true, once: true,
    text: 'La lettre d’hier venait d’elle. Cassidy, shérif du canyon, a flashé un vélo à quarante-deux à l’heure. Elle ignore s’il existe une limite. Elle aimerait qu’on en parle.',
    choices: [
      { label: 'Lui prêter un vélo pour comparer', text: 'Elle est descendue avec son étoile et son chapeau. Le radar affiche quarante-trois. Elle s’est mise à l’amende elle-même, puis elle a demandé un deuxième tour.', out: { sat: [3, 3], then: ['sherif2a', 2] } },
      { label: 'Proposer d’écrire la loi ensemble', text: 'Article un : on roule à droite du cactus. Article deux : le cactus a toujours raison. Il était tard, on s’est arrêtés là.', out: { rep: 2, then: ['sherif2b', 2] } },
    ],
  },
  {
    id: 'sherif2a', title: 'Le chapeau de la shérif', img: 'histoires/virevoltants', world: ['canyon'], followUp: true, once: true,
    text: 'Il s’est envolé au dernier virage. Trois buissons roulants plus loin, on ne sait plus lequel l’a avalé. Cassidy tient son casque et refuse de rentrer en ville sans rien d’autre.',
    choices: [
      { label: 'Fouiller les buissons un par un', text: 'Il y avait le chapeau, deux gants, une carte routière et un lézard très surpris. Elle a remis le chapeau par-dessus le casque.', out: { sat: [5, 4], gems: 2 } },
      { label: 'Lui dire que le casque lui va bien', text: 'Elle s’est regardée dans une fourche. Depuis, toute la ville roule casquée, même le facteur, même à pied.', out: { rep: 4, gems: 2 } },
    ],
  },
  {
    id: 'sherif2b', title: 'Première infraction', img: 'histoires/crotale', world: ['canyon'], followUp: true, once: true,
    text: 'Un crotale dort en travers de la piste, côté gauche. La loi est formelle : on roule à droite. Cassidy a sorti son carnet et attend de voir ce que tu fais.',
    choices: [
      { label: 'Fermer la piste jusqu’à son réveil', text: 'Deux heures de sieste, douze riders assis à bonne distance, un silence de musée. Il est parti par la droite. Dossier classé.', out: { rep: 3, sat: [3, 3], gems: 2 } },
      { label: 'Ajouter un article à la loi', text: 'Article trois : priorité aux serpents. Cassidy a tamponné la page. Le panneau est très beau, et tout le monde le respecte.', out: { cond: 6, rep: 2, gems: 2 } },
    ],
  },
  // --- l'île : l'accueil du village ---
  {
    id: 'bienvenue1', title: 'La coutume du quai', img: 'histoires/pirogue', world: ['ile'], followUp: true, once: true,
    text: 'Les six rameurs sont revenus, sans prospectus cette fois. Ici, qui s’installe offre quelque chose à la mer, et la mer répond. « Pas un vélo », précise le premier. « On a déjà essayé. »',
    choices: [
      { label: 'Offrir une clochette de guidon', text: 'Un petit « ding », puis des ronds dans l’eau. Les rameurs hochent la tête. L’un d’eux dit que la mer n’en avait pas.', out: { sat: [3, 3], then: ['bienvenue2a', 2] } },
      { label: 'Offrir une journée à ramer', text: 'Tu as ramé dans le bon sens presque tout le temps. Au retour, on t’a donné une place : la troisième, celle de ceux qui apprennent.', out: { rep: 2, then: ['bienvenue2b', 2] } },
    ],
  },
  {
    id: 'bienvenue2a', title: 'La mer a répondu', img: 'histoires/crabes', world: ['ile'], followUp: true, once: true,
    text: 'Ce matin, un crabe traverse la piste en faisant « ding ». Il porte la clochette sur le dos, avec beaucoup de dignité. Trois autres le suivent.',
    choices: [
      { label: 'Lui laisser la clochette', text: 'On l’entend venir de loin, c’est même pratique. Les riders s’arrêtent, il passe, et tout le monde repart en saluant.', out: { sat: [5, 4], gems: 2 } },
      { label: 'Lui tracer un passage', text: 'Deux planches et une bande peinte en blanc. Les crabes marchent à côté. Les enfants du village, eux, l’empruntent tous les matins.', out: { cond: 6, rep: 2, gems: 2 } },
    ],
  },
  {
    id: 'bienvenue2b', title: 'Ta place dans la pirogue', img: 'histoires/pirogue', world: ['ile'], followUp: true, once: true,
    text: 'Le deuxième rameur est enrhumé et la course du village commence dans une heure. Les cinq autres sont devant ton bureau. Personne ne demande rien. Ils ont juste apporté une rame.',
    choices: [
      { label: 'Prendre la rame', text: 'Avant-derniers, à une vague près. Le village a crié ton nom, un peu déformé. Il paraît que c’est comme ça que l’on commence à être d’ici.', out: { rep: 4, gems: 2 } },
      { label: 'Leur prêter ton meilleur grimpeur', text: 'De très bonnes jambes, aucun sens du rythme. Il a fini à l’eau, ravi. Depuis, les rameurs viennent rouler le jeudi.', out: { sat: [4, 4], rep: 2, gems: 2 } },
    ],
  },
]
