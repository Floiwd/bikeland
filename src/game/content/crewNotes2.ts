// Le mot de l'équipe d'entretien, la suite : l'équipe laisse un mot chaque matin, et les beaux jours durent longtemps.
import type { WorldId } from '../data'
import type { CrewMood } from './crewNotes'

export const MORE_CREW: Record<WorldId, Record<CrewMood, string[]>> = {
  alpes: {
    usee: [
      '{piste} : on a bouché ce qu’on a vu. Il faisait très noir.',
      '{piste} : trois brouettes de terre, et elle en redemande.',
    ],
    pluie: [
      'On a travaillé sous le parapluie. Léonce tenait le parapluie. Longtemps.',
      'L’eau a voulu prendre le raccourci. On lui a montré le chemin.',
    ],
    impeccable: [
      'Râteau, thermos, râteau. Nuit parfaite. Le thermos était au tilleul.',
      'On a tout refait hier, donc on a tout regardé aujourd’hui.',
      'Marcelin a trouvé un défaut. C’était son ombre.',
      'Piste nette, bottes nettes. On n’ose plus rentrer par le milieu.',
    ],
    nuit: [
      'Une marmotte dormait dans le relevé. On a contourné. Demain, elle paie le loyer.',
      'Léonce a sifflé toute la nuit. Le même air. Marcelin demande un changement d’équipe.',
      'On a compté les virages pour rester éveillés. Il y en a un de plus qu’hier.',
      'Quatre heures du matin, le boulanger nous a fait signe de la route. On sent encore le pain.',
      'Brouillard. On s’est retrouvés au bout de la corde, chacun à un bout.',
    ],
  },
  canyon: {
    usee: [
      '{piste} : deux seaux de cailloux sortis. Ils avaient leurs habitudes.',
      '{piste} : Ramona a dit un gros mot au dernier virage. Il s’est tassé.',
    ],
    pluie: [
      'Il a plu dans nos chapeaux. On a arrosé les virages avec.',
      'La terre a bu toute la nuit. Au matin, elle était de bonne humeur.',
    ],
    impeccable: [
      'Tout est lisse. Chico a marché en chaussettes pour ne rien abîmer.',
      'On a fini si tôt qu’on a regardé la lune se coucher. Elle prend son temps.',
      'Pas un gravier de travers. Ramona a vérifié à la lampe, puis au doigt.',
      'Nuit calme, piste prête. Même le vent a contourné.',
    ],
    nuit: [
      'Un tatou a creusé pendant qu’on rebouchait. Match nul.',
      'Chico a peur du noir. Il travaille la nuit pour lui montrer qui commande.',
      'On a mis le café au chaud sur un rocher. Le rocher avait gardé tout l’après-midi.',
      'Une étoile a filé. On a tous les deux souhaité un râteau neuf.',
      'Le froid pince, la terre craque. On a dansé entre deux virages, pour les doigts.',
    ],
  },
  ile: {
    usee: [
      '{piste} : on a remis du sable noir. Il en manque encore deux brouettes.',
      '{piste} : une liane avait pris le relevé. Elle l’a rendu, sans rancune.',
    ],
    pluie: [
      'On a vidé nos bottes trois fois. La troisième, il y avait un poisson. Tout petit.',
      'Il pleuvait si fort que Tama parlait avec les mains. Il a perdu la pelle.',
    ],
    impeccable: [
      'Tout est prêt. Tama a balayé jusqu’à la plage, il ne savait plus s’arrêter.',
      'On a fini avant la lune. Heiva a fait la planche, moi le petit déjeuner.',
      'Rien à redire. Un gecko a essayé, puis il s’est tu.',
      'La piste brille. On a marché sur les bords, comme sur un gâteau.',
    ],
    nuit: [
      'On a trouvé une tortue près du départ. On l’a raccompagnée à la mer, à son allure.',
      'Heiva a chanté, les grenouilles ont fait les chœurs. Tama a fait la pelle.',
      'La lune était si ronde qu’on a coupé les lampes. Personne n’a vu la différence.',
      'Un bateau est passé au large, tout allumé. On lui a fait signe avec le râteau.',
      'On a mangé des bananes au troisième virage. On a retiré les peaux, promis.',
    ],
  },
}
