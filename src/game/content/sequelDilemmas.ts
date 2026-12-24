// Suites lointaines : des histoires déjà vécues reviennent des semaines plus tard, quand on les avait presque oubliées.
import type { Dilemma } from './dilemmas'

export const SEQUEL_DILEMMAS: Dilemma[] = [
  {
    id: 'demande2', title: 'Hugo, Inaya et un tout petit casque', img: 'histoires/remorque', followUp: true, once: true,
    text: 'Ils reviennent à l’endroit de la demande, avec une remorque derrière le vélo. Dedans, Lison, cinq mois, dort à poings fermés.',
    choices: [
      { label: 'Lui offrir un forfait à vie', text: 'Numéro 0001, au nom de Lison. Elle bave dessus, ce qui vaut signature.', out: { rep: 5, sat: [4, 4] } },
      { label: 'Planter un arbre à l’arrivée', cost: 0.05, text: 'Un tout petit arbre, avec un grand ruban. Les habitués le contournent déjà avec un signe de tête.', out: { sat: [5, 6] } },
    ],
  },
  {
    id: 'stagiaire2', title: 'Sacha revient, avec un plan', img: 'histoires/sachaplan', followUp: true, once: true,
    text: 'Le stagiaire a grandi de douze centimètres et rempli un carnet entier. Page 1 : « Ce que je changerais au parc ». Il y a 63 pages.',
    choices: [
      { label: 'Lui confier un virage', cost: 0.08, text: 'Il y passe trois week-ends. Le virage n’a pas de nom officiel, mais tout le monde dit « chez Sacha ».', out: { cond: 12, demand: [10, 5] } },
      { label: 'Tout lire avec lui', text: 'La page 41 est excellente. La page 42 propose un volcan. On garde la 41.', out: { sat: [5, 5], rep: 2 } },
    ],
  },
  {
    id: 'chien3', title: 'Dérailleur est amoureux', img: 'histoires/chiots', followUp: true, once: true,
    text: 'La mascotte passe ses nuits devant la ferme d’en face, et la ferme d’en face vient d’avoir quatre chiots. Ils ont tous une oreille de travers, comme lui.',
    choices: [
      { label: 'Les baptiser avec les visiteurs', text: 'Pignon, Pédale, Rustine et Jean-Pierre. On ne sait pas qui a voté pour Jean-Pierre.', out: { demand: [16, 5], sat: [3, 4] } },
      { label: 'Garder Rustine au parc', cost: 0.05, text: 'Elle suit son père partout et vole déjà des gants, mais des plus petits.', out: { sat: [6, 6] } },
    ],
  },
  {
    id: 'refuge2', title: 'La soupe passe à la télé', img: 'histoires/refuge', followUp: true, once: true, world: ['alpes'],
    text: 'Une émission de cuisine veut la recette de la soupe à l’ail du refuge. La gardienne accepte, à une condition : les cuisiniers montent à vélo.',
    choices: [
      { label: 'Prêter des vélos à l’équipe', cost: 0.06, text: 'Le chef étoilé arrive rouge, essoufflé et ravi. Il reprend trois fois de la soupe.', out: { demand: [22, 6] } },
      { label: 'Les accompagner à pied', text: 'Quatre heures de montée. Le tournage dure dix minutes. La recette reste secrète.', out: { rep: 5, demand: [8, 4] } },
    ],
  },
  {
    id: 'puits2', title: 'Une lettre au fond du puits', img: 'histoires/lettre', followUp: true, once: true, world: ['canyon'],
    text: 'En nettoyant le puits, l’équipe remonte une boîte en fer. Dedans, une lettre de 1889 : « À celui qui trouvera ceci : l’eau est bonne, mais méfie-toi du coyote. »',
    choices: [
      { label: 'Répondre par une autre lettre', text: 'Tout le parc signe. On remet la boîte au fond, pour quelqu’un, dans cent ans. On prévient aussi pour le coyote.', out: { rep: 6, sat: [4, 5] } },
      { label: 'Retrouver la famille', cost: 0.08, text: 'L’arrière-petite-fille vit à deux heures d’ici. Elle vient, elle boit l’eau du puits, et elle prend un forfait.', out: { rep: 4, demand: [12, 5] } },
    ],
  },
  {
    id: 'cacao2', title: 'La première tablette', img: 'histoires/cacao', followUp: true, once: true, world: ['ile'],
    text: 'Célestine a fini sa première tablette, « 70 % cacao, 30 % descente ». Elle voudrait la vendre ici, et connaître ton avis sincère.',
    choices: [
      { label: 'Organiser une dégustation', cost: 0.05, text: 'Il n’en reste pas une miette. Un visiteur a demandé s’il pouvait lécher la table.', out: { demand: [14, 5], sat: [3, 4] } },
      { label: 'Donner un avis sincère', text: 'Un peu moins de sel. Elle te regarde longtemps, puis elle rit : elle avait confondu les pots.', out: { sat: [5, 5], rep: 2 } },
    ],
  },
  {
    id: 'epave2', title: 'Une croix sur la carte', img: 'histoires/carnet', followUp: true, once: true, world: ['ile'],
    text: 'Anselme a regardé la carte du Capitaine Morel toute la nuit. Il y a une croix. Elle est juste sous le départ de ta piste.',
    choices: [
      { label: 'Creuser', cost: 0.1, text: 'Un coffret, douze pièces d’argent et un mot : « Bravo. — M. » Le musée expose les pièces, et toi le mot.', out: { gems: 15, demand: [15, 4] }, risk: { chance: 0.4, text: 'Une bouteille de rhum, vide, et un mot : « Trop tard. » Anselme rit pour la première fois depuis 1987.', out: { sat: [6, 4], rep: 2 } } },
      { label: 'Ne rien toucher', text: 'Le départ s’appelle maintenant « la Croix de Morel ». Les riders tapent du pied dessus, pour la chance.', out: { rep: 4, sat: [3, 5] } },
    ],
  },
]
