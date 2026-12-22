// La toute première décision, dès le deuxième jour : Margaux, qui a descendu la première, revient avec une demande. Une suite courte montre que les histoires continuent.
import type { Dilemma } from './dilemmas'

/** Prévue par planDilemma, jamais tirée au hasard. */
export const FIRST_DILEMMA = 'margaux1'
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
]
