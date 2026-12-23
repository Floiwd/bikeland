// « La trace du matin » : une histoire en quatre étapes, commune aux trois montagnes. On peut chercher de trois façons, et finir de deux.
import type { Dilemma } from './dilemmas'

export const TRACE_DILEMMAS: Dilemma[] = [
  {
    id: 'trace1', title: 'Une trace avant tout le monde', img: 'histoires/aurore', once: true, level: 5,
    text: 'Chaque matin, avant l’ouverture, une seule trace de pneu descend la piste fraîchement ratissée. Une ligne parfaite. Le portail est fermé, et toute l’équipe jure qu’elle dormait.',
    choices: [
      { label: 'Veiller toute une nuit', cost: 0.02, text: 'Trois couvertures, deux thermos, une équipe endormie à quatre heures. Au réveil, il y a la trace. Et quelqu’un a remonté les couvertures.', out: { sat: [4, 3], then: ['trace2a', 3] } },
      { label: 'Laisser un mot au départ', text: '« Belle ligne. Qui êtes-vous ? » Le lendemain, le mot a disparu. À sa place, un biscuit, emballé avec soin.', out: { rep: 2, then: ['trace2b', 3] } },
      { label: 'Faire mouler l’empreinte', cost: 0.03, text: 'Le chef de l’atelier examine le plâtre à la loupe : un vieux pneu de vingt-six pouces, usé, très bien gonflé. « Quelqu’un de soigneux. »', out: { cond: 4, then: ['trace2c', 3] } },
    ],
  },
  {
    id: 'trace2a', title: 'Les couvertures sentaient le savon', img: 'histoires/premiernuit', followUp: true, once: true,
    text: 'Le savon d’hôpital, précise la secouriste. La personne qui vous a couverts termine donc son travail quand les autres se lèvent.',
    choices: [
      { label: 'Laisser un thermos plein au départ', cost: 0.01, text: 'Le soir, il est vide, lavé, et posé bien droit. Avec un mot : « Il manquait un peu de sucre. Merci. É. »', out: { sat: [3, 3], then: ['trace3', 4] } },
      { label: 'Se lever à cinq heures, sans se cacher', text: 'Une silhouette s’arrête en haut de la piste, hésite, puis lève la main. Tu lèves la tienne. Elle descend. C’est très beau.', out: { rep: 3, then: ['trace3', 4] } },
    ],
  },
  {
    id: 'trace2b', title: 'Une correspondance au biscuit', img: 'histoires/petitmot', followUp: true, once: true,
    text: 'Le deuxième mot est arrivé sous un caillou : « Je ne dérange personne. Je répare toujours ce que j’abîme. » C’est vrai. Le virage du haut n’a jamais été aussi propre.',
    choices: [
      { label: 'Répondre : « Revenez quand vous voulez »', text: 'Troisième biscuit, au citron cette fois. L’équipe a commencé à discuter du suivant.', out: { sat: [4, 3], then: ['trace3', 4] } },
      { label: 'Demander la recette', text: '« Deux cents grammes de patience », répond le mot. Puis la vraie recette, au dos. Le café en vend trente dans la journée.', out: { money: 0.2, rep: 2, then: ['trace3', 4] } },
    ],
  },
  {
    id: 'trace2c', title: 'Un vélo de vingt-huit ans', img: 'histoires/vieuxvtt', followUp: true, once: true,
    text: 'L’atelier a retrouvé le modèle. On n’en fabrique plus depuis longtemps, les pièces non plus. Celui-ci roule encore, donc quelqu’un l’aime beaucoup.',
    choices: [
      { label: 'Laisser une chaîne neuve au départ', cost: 0.03, text: 'Prise dans la nuit, posée avant l’aube. Le lendemain, la trace est la même, un peu plus rapide.', out: { rep: 3, then: ['trace3', 4] } },
      { label: 'Interroger les vieux habitués', text: 'Un seul se souvient du vélo. Il sourit, il se tait, et il refuse poliment un deuxième café. Il sait.', out: { sat: [3, 3], then: ['trace3', 4] } },
    ],
  },
  {
    id: 'trace3', title: 'Elle s’appelle Édith', img: 'histoires/edith', followUp: true, once: true,
    text: 'Ce matin, elle attend au portail. Soixante et un ans, infirmière de nuit. « Après certaines nuits, il me faut une descente avant de rentrer. Je suis désolée pour la clôture. »',
    choices: [
      { label: 'Lui donner une clé', text: 'Elle la regarde longtemps. Elle dit qu’on lui en confie beaucoup, des clés, mais jamais pour elle.', out: { rep: 5, then: ['trace4a', 7] } },
      { label: 'Ouvrir le matin à tous ceux de la nuit', cost: 0.08, text: 'Le mardi suivant, ils sont neuf : une boulangère, deux pompiers, un veilleur, des infirmières. Personne ne parle avant le premier virage.', out: { rep: 4, demand: [8, 6], then: ['trace4b', 7] } },
    ],
  },
  {
    id: 'trace4a', title: 'La trace a changé', img: 'histoires/duo', followUp: true, once: true,
    text: 'Ce matin, il y a deux traces. L’une est parfaite. L’autre zigzague, s’arrête, repart. Au départ, un mot : « Ma petite-fille. Elle freine trop. C’est de famille. É. »',
    choices: [
      { label: 'Ne pas ratisser avant midi', text: 'Tout le parc est venu voir. On a roulé à côté, jamais dessus. À midi, personne n’a voulu tenir le râteau.', out: { gems: 6, sat: [7, 5], rep: 3 } },
      { label: 'Laisser un biscuit pour la petite', cost: 0.01, text: 'Le papier est revenu plié en forme de vélo. Une des roues est carrée. Il est accroché à la caisse.', out: { gems: 6, sat: [5, 6], rep: 4 } },
    ],
  },
  {
    id: 'trace4b', title: 'Le club de cinq heures et demie', img: 'histoires/aurore', followUp: true, once: true,
    text: 'Ils sont vingt-six, maintenant. Ils apportent le pain, le café et le silence. Édith voudrait savoir s’ils pourraient, une fois, montrer la piste à leurs collègues de jour.',
    choices: [
      { label: 'Organiser une descente à l’aube', cost: 0.06, text: 'Ceux de la nuit devant, ceux du jour derrière. En bas, les uns disent bonjour, les autres bonne nuit. Tout le monde rit.', out: { gems: 6, demand: [18, 5], sat: [5, 4] } },
      { label: 'Leur laisser ce moment à eux', text: 'Édith hoche la tête. « Vous avez compris. » Le portail grince moins, ces temps-ci : quelqu’un l’a huilé.', out: { gems: 6, rep: 8, sat: [4, 5] } },
    ],
  },
]
