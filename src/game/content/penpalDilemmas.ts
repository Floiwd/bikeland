// La fin de la correspondance : Greta, Silas et Tavita se rencontrent enfin, chez Greta. Quand toutes les cartes postales sont arrivées.
import type { GameState } from '../state'
import type { Dilemma } from './dilemmas'
import { PENPALS, POSTCARDS, cardsFrom } from './postcards'

/** Toutes les cartes des deux autres montagnes sont dans la boîte. */
export const allCards = (s: GameState) => PENPALS.every((w) => cardsFrom(s, w) >= POSTCARDS[w].length)

export const PENPAL_DILEMMAS: Dilemma[] = [
  {
    id: 'rencontre', title: 'Trois inconnus qui se connaissent', img: 'histoires/refuge', once: true, priority: true, when: allCards,
    text: 'Silas a débarqué avec son râteau, Tavita avec ses chapeaux, et Greta attend sur le pas de sa porte. Ils s’écrivent depuis des mois et ne savent plus quoi se dire. Trois regards se tournent vers toi.',
    choices: [
      { label: 'Servir la soupe', text: 'À la première cuillère, Tavita demande où sont les amis de la recette. Greta montre la table. Ensuite, impossible de placer un mot jusqu’à minuit.', out: { sat: [4, 5], then: ['rencontre2', 3] } },
      { label: 'Sortir les vélos', text: 'Ils partent devant, tous les trois, sans s’attendre et sans se parler. En bas, ils parlent tous en même temps. Tu apprends que Silas rit très fort.', out: { demand: [14, 5], then: ['rencontre2', 3] } },
      { label: 'Lire leurs cartes à voix haute', text: 'Tu lis la première, chacun reconnaît son écriture et rougit. À la quatrième, ils se corrigent. À la dixième, ils se disputent sur la couleur d’un cheval. C’est gagné.', out: { rep: 4, then: ['rencontre2', 3] } },
    ],
  },
  {
    id: 'rencontre2', title: 'Silas voit la neige', img: 'histoires/neige', followUp: true,
    text: 'Il est six heures. Silas est dehors en chemise, une poignée de neige dans la main. Il ne l’a encore dit à personne : c’est la première fois. Tavita arrive, touche la neige, crie, et recommence.',
    choices: [
      { label: 'Les laisser tranquilles', text: 'Greta et toi regardez par la fenêtre. Silas en met un peu dans un bocal, « pour la rapporter ». Personne n’a le cœur de lui expliquer.', out: { sat: [5, 5], then: ['rencontre3', 4] } },
      { label: 'Lancer la première boule', text: 'Tavita vise très mal, mais avec les deux bras. Silas se protège derrière son râteau. Greta, soixante ans de pratique dans la famille, gagne sans décroiser les bras.', out: { sat: [3, 5], gems: 3, then: ['rencontre3', 4] } },
    ],
  },
  {
    id: 'rencontre3', title: 'Un virage à six mains', img: 'histoires/virage', followUp: true,
    text: 'Trois shapeurs, une seule journée, un seul virage à bâtir ensemble. Greta le veut haut, Silas le veut large, Tavita veut qu’on y voie la mer. Ils te demandent de trancher.',
    choices: [
      { label: 'Haut, comme Greta', text: 'On y entre en serrant les dents, on en sort en criant. Silas a passé la main dessus et a dit : « D’accord. » C’est le plus long compliment de la semaine.', out: { demand: [18, 6], then: ['rencontre4', 5] } },
      { label: 'Large, comme Silas', text: 'On y tient à quatre de front. Ils l’ont vérifié aussitôt, avec toi au milieu, et sans prévenir.', out: { cond: 14, sat: [3, 4], then: ['rencontre4', 5] } },
      { label: 'Avec vue, comme Tavita', text: 'Il n’y a pas la mer. Tavita a planté un petit panneau : « La mer, tout droit, trois cents kilomètres. » Tout le monde ralentit pour regarder.', out: { rep: 5, then: ['rencontre4', 5] } },
    ],
  },
  {
    id: 'rencontre4', title: 'La chaise du milieu', img: 'histoires/aube', followUp: true,
    text: 'Dernier matin, au-dessus des nuages. Silas a laissé son râteau à Greta, Greta a donné sa recette à Tavita, et Tavita a posé un chapeau sur la tête de chacun. Il reste une question : et maintenant ?',
    choices: [
      { label: 'Se revoir ici chaque année', text: 'Rendez-vous est pris, même date, mêmes chapeaux. Greta a gravé quatre noms sous la table. Le tien est au milieu, comme la chaise.', out: { rep: 6, gems: 8 } },
      { label: 'Changer de montagne à chaque fois', text: 'L’an prochain chez Silas, puis chez Tavita, puis chez toi. Le virevoltant en pot fera le voyage aussi : il a maintenant trois feuilles.', out: { demand: [22, 7], gems: 8 } },
    ],
  },
]
