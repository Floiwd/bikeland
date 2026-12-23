// « Le meilleur des derniers » : une histoire en cinq étapes, commune aux trois montagnes, pour les parcs qui ont déjà organisé des courses. Trois débuts, deux fins.
import type { Dilemma } from './dilemmas'

export const LAST_DILEMMAS: Dilemma[] = [
  {
    id: 'dernier1', title: 'Le meilleur des derniers', img: 'histoires/honore', once: true, level: 5, when: (s) => (s.content.counters.races ?? 0) >= 2,
    text: 'Honoré, soixante ans, combinaison fluo, finit dernier de toutes tes courses. Pas de peu : de vingt minutes. À la dernière, la moitié du public est restée jusqu’au soir pour l’applaudir.',
    choices: [
      { label: 'Lui proposer un entraînement', cost: 0.03, text: 'Il a accepté, puis il a demandé si c’était obligatoire d’aller plus vite. On a dit « un peu ».', out: { rep: 2, then: ['dernier2a', 3] } },
      { label: 'Créer un prix du dernier', cost: 0.02, text: 'Une lanterne rouge, une vraie. Il l’a tenue comme un bébé. Deux pros ont demandé comment on s’inscrivait.', out: { sat: [5, 3], then: ['dernier2b', 3] } },
      { label: 'Lui demander ce qu’il fait, là-haut', text: '« La même chose que les autres, avec le paysage en plus. » Il a sorti une fleur séchée, trois photos et un peigne qui n’est pas à lui.', out: { sat: [3, 4], then: ['dernier2c', 3] } },
    ],
  },
  {
    id: 'dernier2a', title: 'L’entraînement d’Honoré', img: 'histoires/debutantes', followUp: true, once: true,
    text: 'La monitrice rend son rapport. « Technique : bonne. Souffle : bon. Problème : il s’arrête pour dire bonjour. Onze fois sur une descente. »',
    choices: [
      { label: 'Lui apprendre à saluer en roulant', text: 'Il lève la main, il perd l’équilibre, il s’excuse auprès du buisson. Au troisième jour, il salue du menton.', out: { sat: [4, 3], then: ['dernier3', 4] } },
      { label: 'Compter les bonjours, pas les minutes', text: 'Quarante-deux en une matinée. C’est un record, et cette fois, il est premier.', out: { rep: 3, then: ['dernier3', 4] } },
    ],
  },
  {
    id: 'dernier2b', title: 'Tout le monde veut être dernier', img: 'histoires/sansmoteur', followUp: true, once: true,
    text: 'Depuis la lanterne rouge, c’est la pagaille : à l’entraînement, neuf riders attendent derrière un buisson que les huit autres passent. Honoré les a tous salués. Il est arrivé avant eux.',
    choices: [
      { label: 'Exiger que l’on roule sans s’arrêter', text: 'Le règlement tient en une ligne : « Dernier, mais de bonne foi. » Honoré l’a recopié dans son casque.', out: { rep: 3, then: ['dernier3', 4] } },
      { label: 'Laisser le buisson décider', cost: 0.02, text: 'Ils y ont pique-niqué. L’équipe a fini par y apporter une table. C’est devenu un endroit agréable.', out: { sat: [5, 4], then: ['dernier3', 4] } },
    ],
  },
  {
    id: 'dernier2c', title: 'La collection d’Honoré', img: 'histoires/gantsperdus', followUp: true, once: true,
    text: 'Vingt-deux gants, neuf bouchons, un dentier. En passant le dernier, il ramasse tout ce que les autres perdent, puis il note le virage dans un carnet. « Le quatrième vous secoue trop. »',
    choices: [
      { label: 'Corriger le quatrième virage', cost: 0.04, text: 'Une heure de râteau. À la course suivante, plus personne n’y perd ses dents.', out: { cond: 6, rep: 2, then: ['dernier3', 4] } },
      { label: 'Exposer la collection', text: 'Une étagère près de la caisse. Le dentier est reparti le premier soir, sans un mot, mais avec un sourire.', out: { sat: [4, 4], then: ['dernier3', 4] } },
    ],
  },
  {
    id: 'dernier3', title: 'Scandale : il finit avant-dernier', img: 'histoires/sprint', followUp: true, once: true,
    text: 'Un concurrent a crevé, et Honoré l’a doublé sans le voir. Le public est consterné. Lui aussi. Une pancarte dit déjà : « Rendez-nous notre dernier. »',
    choices: [
      { label: 'Publier les images de la crevaison', text: 'On y voit Honoré ralentir, chercher un bouchon par terre, et passer sans lever les yeux. Le public pardonne.', out: { rep: 3, then: ['dernier4', 5] } },
      { label: 'Le laisser s’expliquer au micro', text: '« Je n’ai pas fait exprès. Cela ne se reproduira plus. » Trois minutes d’applaudissements.', out: { sat: [6, 3], then: ['dernier4', 5] }, risk: { chance: 0.3, text: 'Le micro grésille. On n’entend que « exprès ». Il a fallu toute la soirée pour rétablir la vérité.', out: { sat: [2, 2], rep: -1, then: ['dernier4', 5] } } },
    ],
  },
  {
    id: 'dernier4', title: 'Sa centième course', img: 'histoires/plaque', followUp: true, once: true,
    text: 'Honoré a tenu les comptes : la prochaine sera la centième, tous parcs confondus. Il dit que ce sera peut-être la dernière. Il regarde ses chaussures en le disant.',
    choices: [
      { label: 'Lui offrir une vraie ligne droite', cost: 0.05, text: 'Une piste balayée, un virage de moins, et un public prié de ne pas répondre à ses bonjours.', out: { sat: [3, 3], then: ['dernier5a', 5] } },
      { label: 'Ne rien changer du tout', text: 'Il a hoché la tête. « C’est ce que j’espérais. » Il a quand même fait repasser la combinaison fluo.', out: { rep: 3, then: ['dernier5b', 5] } },
    ],
  },
  {
    id: 'dernier5a', title: 'Honoré, trente et unième', img: 'histoires/victoire', followUp: true, once: true,
    text: 'Trente et unième sur trente-quatre. On l’a porté comme un vainqueur. Il a demandé qu’on le repose : il en restait trois derrière, et personne ne les attendait.',
    choices: [
      { label: 'Aller attendre les trois derniers avec lui', text: 'Toute la foule a suivi. Le vrai dernier a cru à une erreur, puis il a pleuré. Honoré lui a tendu la lanterne rouge et son peigne.', out: { gems: 7, sat: [7, 5], rep: 3 } },
      { label: 'Lui donner le départ des prochaines courses', cost: 0.02, text: 'Il salue chaque concurrent par son prénom. Les départs ont vingt minutes de retard. Personne n’a réclamé.', out: { gems: 7, rep: 7, demand: [6, 5] } },
    ],
  },
  {
    id: 'dernier5b', title: 'Deux heures et quart', img: 'histoires/lampes', followUp: true, once: true,
    text: 'La nuit tombe, et Honoré n’est toujours pas là. Personne n’est parti. Les riders ont posé leurs lampes le long de la piste, une tous les dix mètres, jusqu’en bas.',
    choices: [
      { label: 'Arrêter le chrono', text: 'Il est arrivé tout doucement, en saluant chaque lampe. Il avait un concurrent blessé au genou sur le porte-bagages. Le temps officiel dit : « Le temps qu’il fallait. »', out: { gems: 7, sat: [6, 6], rep: 4 } },
      { label: 'Laisser tourner le chrono', text: 'Deux heures, seize minutes, quatre secondes. C’est le record du parc, dans l’autre sens. Il compte bien le battre l’an prochain.', out: { gems: 7, rep: 6, demand: [12, 5] } },
    ],
  },
]
