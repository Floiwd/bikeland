// Margaux grandit : trois décisions au fil de ses bulletins. Leur programmation est dans deeds.ts.
import type { Dilemma } from './dilemmas'

export const MARGAUX_DILEMMAS: Dilemma[] = [
  {
    id: 'margaux-equipe', title: 'Margaux recrute', img: 'histoires/inspecteurs', followUp: true, deed: true,
    text: 'L’inspectrice des bosses ne suffit plus. Elle a fait passer des entretiens à la récréation, et retenu sept adjoints. L’un d’eux est préposé aux cailloux. Il en a déjà les poches pleines.',
    choices: [
      { label: 'Leur ouvrir le parc un matin', cost: 0.04, text: 'Sept enfants, sept carnets, une seule règle : ne rien toucher sans le noter. Ils ont tout noté. Ils ont tout touché.', out: { sat: [6, 5], rep: 3, gems: 3 } },
      { label: 'Lui demander un rapport d’équipe', text: 'Onze pages, dont neuf de dessins. Le chef des cailloux propose un musée. L’équipe a libéré une étagère.', out: { rep: 5, gems: 3 } },
    ],
  },
  {
    id: 'margaux-doute', title: 'Margaux rend son badge', img: 'histoires/fillette', followUp: true, deed: true,
    text: 'Elle l’a posé sur le comptoir, sans rien dire. Hier, elle est tombée sur la petite bosse, devant tout le monde. « Une inspectrice qui tombe, ça ne compte plus. »',
    choices: [
      { label: 'Lui raconter ta pire chute', text: 'Tu n’épargnes aucun détail, surtout pas la mare. Elle rit, elle pose trois questions précises, et elle reprend son badge. « Je vais l’ajouter au rapport. »', out: { sat: [5, 5], gems: 3 } },
      { label: 'Refaire la bosse avec elle', text: 'La première fois en marchant. La deuxième en roulant. La troisième, elle a oublié que tu étais là.', out: { cond: 8, rep: 3, gems: 3 } },
    ],
  },
  {
    id: 'margaux-releve', title: 'La relève', img: 'histoires/relevemargaux', followUp: true, deed: true,
    text: 'Margaux n’est plus venue seule. Un petit de six ans se cache derrière elle, avec un casque trop grand. « C’est lui qui le portera après moi. Le badge. Enfin, pas tout de suite. »',
    choices: [
      { label: 'Fabriquer un deuxième badge', cost: 0.01, text: 'Celui-ci dit « stagiaire ». Il l’a mis à l’envers, pour pouvoir le lire. Margaux n’a rien corrigé. Elle a juste souri.', out: { sat: [6, 6], rep: 4, gems: 5 } },
      { label: 'Leur confier le premier ruban', text: 'Chaque matin, à deux, ils ouvrent la piste. Elle tient les ciseaux, il tient le ruban, et personne ne se presse.', out: { demand: [10, 6], rep: 4, gems: 5 } },
    ],
  },
]
/** Combien de bulletins avant chaque décision. */
export const MARGAUX_AFTER: Record<string, number> = { 'margaux-equipe': 2, 'margaux-doute': 5, 'margaux-releve': 9 }
