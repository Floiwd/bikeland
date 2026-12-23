// « Le sentier de Marthe » : une histoire en six étapes, commune aux trois montagnes. Deux embranchements : ce que l'on trouve en chemin, et la fin.
import type { Dilemma } from './dilemmas'

export const MARTHE_DILEMMAS: Dilemma[] = [
  {
    id: 'marthe1', title: 'Un carnet derrière le mur', img: 'histoires/carnet', once: true, level: 8,
    text: 'En réparant une cloison, l’équipe trouve un carnet de 1931. Une certaine Marthe y a dessiné un sentier, « de tout en haut jusqu’au pain chaud ». Il ne figure sur aucune carte.',
    choices: [
      { label: 'Partir le chercher tout de suite', text: 'Deux heures de marche, trois piqûres, et une pierre taillée en flèche. Il existe. Il est juste très bien caché.', out: { rep: 2, then: ['marthe2', 4] } },
      { label: 'Montrer d’abord le carnet au village', cost: 0.02, text: 'La boulangère reconnaît l’écriture : c’est celle de la recette du pain. Marthe tenait le fournil, et livrait à vélo.', out: { rep: 3, then: ['marthe2', 4] } },
    ],
  },
  {
    id: 'marthe2', title: 'Quatre-vingt-dix ans de ronces', img: 'histoires/ronces', followUp: true, once: true,
    text: 'Le début du sentier est là, sous les ronces. Le chef shaper pose sa pelle et compte sur ses doigts. Il n’a pas assez de doigts.',
    choices: [
      { label: 'Appeler tout le monde à l’aide', cost: 0.05, text: 'Soixante personnes, vingt sécateurs, une seule paire de gants droite. À midi, on voit le premier virage.', out: { sat: [5, 4], then: ['marthe3a', 5] } },
      { label: 'Avancer doucement, en petite équipe', cost: 0.02, text: 'Dix mètres par soir, sans rien abîmer. Chaque pierre de Marthe est remise à sa place.', out: { cond: 5, rep: 2, then: ['marthe3b', 5] } },
    ],
  },
  {
    id: 'marthe3a', title: 'Ils ont tous appris avec elle', img: 'histoires/marthe', followUp: true, once: true,
    text: 'Pendant la pause, les plus anciens regardent le carnet et se taisent. Puis ils parlent tous à la fois : enfants, c’est Marthe qui leur a appris à tenir sur un vélo.',
    choices: [
      { label: 'Enregistrer leurs souvenirs', cost: 0.03, text: 'Onze voix, et onze versions de la même chute. Dans toutes, elle dit : « Regarde devant, pas ta peur. »', out: { rep: 5, then: ['marthe4', 6] } },
      { label: 'Leur demander de montrer le chemin', text: 'Ils partent devant, à petits pas, sans hésiter une fois. Au troisième virage, l’un d’eux tapote un rocher, comme une épaule.', out: { sat: [6, 5], then: ['marthe4', 6] } },
    ],
  },
  {
    id: 'marthe3b', title: 'Un banc au milieu de rien', img: 'histoires/vieuxbanc', followUp: true, once: true,
    text: 'À mi-pente, sous la mousse, un banc de pierre. Gravé dessous, à l’envers, pour ceux qui tombent : « Repose-toi. Le plus dur est derrière. M. »',
    choices: [
      { label: 'Nettoyer le banc et s’y asseoir', text: 'Toute l’équipe s’assoit, serrée. Personne ne parle pendant un long moment. Puis quelqu’un sort les sandwichs.', out: { sat: [5, 5], then: ['marthe4', 6] } },
      { label: 'En copier un pour l’arrivée du parc', cost: 0.06, text: 'Le même banc, la même phrase, au même endroit. On voit des adultes se coucher par terre pour la lire.', out: { rep: 4, demand: [8, 5], then: ['marthe4', 6] } },
    ],
  },
  {
    id: 'marthe4', title: 'Deux voisins et une clôture', img: 'histoires/deuxvoisins', followUp: true, once: true,
    text: 'Le sentier traverse deux jardins. Leurs propriétaires ne se parlent plus depuis une histoire d’échelle prêtée. Aucun ne veut ouvrir si l’autre ouvre.',
    choices: [
      { label: 'Les inviter à la même table', cost: 0.04, text: 'Au dessert, on retrouve l’échelle : elle était chez un troisième voisin. Les deux grilles s’ouvrent le soir même.', out: { rep: 5, then: ['marthe5', 6] }, risk: { chance: 0.35, text: 'Ils se disputent jusqu’au café, puis se réconcilient contre toi. Les grilles s’ouvrent quand même. On ne cherche pas à comprendre.', out: { rep: 2, sat: [3, 3], then: ['marthe5', 6] } } },
      { label: 'Tracer un détour', cost: 0.08, text: 'Quarante mètres de plus, et une très jolie vue. Le lendemain, les deux voisins demandent pourquoi l’on ne passe plus chez eux.', out: { cond: 5, demand: [6, 4], then: ['marthe5', 6] } },
    ],
  },
  {
    id: 'marthe5', title: 'La dernière page', img: 'histoires/maquette', followUp: true, once: true,
    text: 'Tout est dégagé, sauf la fin. La dernière page du carnet est blanche, avec un seul mot en bas : « Continue. » C’est donc à toi de dessiner l’arrivée.',
    choices: [
      { label: 'Étroit et secret, comme le reste', text: 'On ne met pas de panneau. Une flèche en pierre, et c’est tout. Ceux qui cherchent trouveront.', out: { rep: 4, then: ['marthe6a', 6] } },
      { label: 'Large et facile, pour les débutants', cost: 0.1, text: 'Des virages ronds, une pente douce, et de la place pour tomber sans se faire mal. Elle aurait aimé, disent les anciens.', out: { sat: [6, 5], then: ['marthe6b', 6] } },
    ],
  },
  {
    id: 'marthe6a', title: 'Le sentier qu’on se raconte', img: 'histoires/painchaud', followUp: true, once: true,
    text: 'Aucune affiche, et pourtant ils viennent. À l’aube, par deux ou trois, en silence. Ce matin, quelqu’un a laissé un pain encore chaud sur la dernière pierre.',
    choices: [
      { label: 'Partager le pain avec eux', text: 'On coupe des tranches trop grosses, sur le guidon. Personne ne demande qui l’a posé là. La boulangère a de la farine sur les manches.', out: { gems: 8, sat: [8, 6], rep: 4 } },
      { label: 'Écrire leurs noms dans le carnet', text: 'La page blanche se remplit. Il a fallu en coudre une deuxième. En bas, quelqu’un a ajouté : « Continue. »', out: { gems: 8, rep: 8 } },
    ],
  },
  {
    id: 'marthe6b', title: 'Marthe a de nouveaux élèves', img: 'histoires/minibus', followUp: true, once: true,
    text: 'Vingt enfants attendent en haut du sentier, casques de travers. Ils veulent savoir qui était Marthe, si elle allait vite, et s’il y a vraiment du pain à la fin.',
    choices: [
      { label: 'Leur lire le carnet, puis les lancer', cost: 0.03, text: '« Regarde devant, pas ta peur. » Vingt descentes, dix-neuf cris de joie, et un « encore » très ferme. Il y avait bien du pain.', out: { gems: 8, demand: [20, 6], sat: [5, 5] } },
      { label: 'Laisser les anciens leur raconter', text: 'Onze versions, toutes vraies. À la fin, la plus petite demande si elle peut être Marthe, plus tard. On lui a dit oui.', out: { gems: 8, rep: 7, sat: [5, 5] } },
    ],
  },
]
