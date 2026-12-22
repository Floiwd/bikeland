// La deuxième carte au trésor : sous le premier coffre, quelqu'un d'autre raconte la même histoire. Six nouveaux endroits par montagne.
import type { WorldId } from '../data'
import type { Hunt } from './treasure'

export const SEQUELS: Record<WorldId, Hunt> = {
  alpes: {
    who: 'de Léonie, celle qui se plaignait du facteur',
    intro: 'Le coffre d’Anatole avait un double fond. Dessous, une deuxième carte, et une écriture bien plus droite : Léonie, 1923.',
    riddles: [
      { x: 62, y: 1445, reach: 65, place: 'La grande maison du village', clue: 'J’ai le plus grand toit du village, des fleurs au balcon et une boîte aux lettres qui s’ennuie.', help: 'Tout en bas à gauche, la maison la plus proche de la route.', page: '« 4 mai 1923. Pas de courrier. Le facteur est passé, trempé, avec un poisson dans la sacoche. Je n’ai rien demandé. »' },
      { x: 1045, y: 1150, reach: 90, place: 'Les dalles de l’est', clue: 'De la pierre en escalier, des sapins sur chaque marche. Aucun géant n’est jamais descendu par moi.', help: 'Bord droit de la carte, sous la vieille route.', page: '« 13 juin. Une petite maison vide a reçu une lettre, et la mienne, rien. J’ai écrit une réclamation. Trois pages. »' },
      { x: -335, y: 580, reach: 80, place: 'La falaise de l’ouest', clue: 'Je suis un mur sans maison, tout au bord de ton monde, là où le soleil se couche.', help: 'Bord gauche de la carte, à mi-hauteur.', page: '« 1er août. Vu d’en haut un facteur parler à un rocher. Il lui a montré une carte postale. Le rocher semblait touché. »' },
      { x: 995, y: 120, reach: 85, place: 'Le sentier des prés', clue: 'Un fil clair cousu dans l’herbe, du côté où le soleil se lève. Personne ne sait qui tient l’aiguille.', help: 'En haut à droite, dans les prés, au-dessus des sapins.', page: '« 9 août. Une choucroute est passée devant ma fenêtre, dans le torrent. Je commence à m’inquiéter pour lui. »' },
      { x: 425, y: -262, reach: 130, place: 'Le grand sommet blanc', clue: 'Je garde mon manteau en plein mois d’août, et tous les autres lèvent la tête pour me parler.', help: 'La plus haute de toutes, au fond, juste au-dessus de tes pistes.', page: '« 2 septembre. Je suis montée me plaindre en personne. Il m’a dit : je vous écris depuis juin. J’ai demandé : à quelle adresse ? Il l’avait oubliée. »' },
      { x: 275, y: 1410, reach: 60, place: 'La route du parc', clue: 'Tout le monde me prend pour venir, tout le monde me prend pour partir, et je ne bouge pas.', help: 'La route qui monte du village jusqu’au parking.', page: '« 22 octobre. Il a enterré sa sonnette. Depuis, je l’entends arriver quand même : il chante. Je laisse ici toutes ses lettres. Je les connais par cœur. »' },
    ],
    end: 'Quarante-deux lettres, toutes adressées à « La dame de la grande maison, je crois ». Le village les a lues à voix haute, un soir d’été. Le facteur d’aujourd’hui a dû s’asseoir.', prize: 'sonnette',
  },
  canyon: {
    who: 'de Walt, sellier et homme très poli',
    intro: 'Dans la doublure de la selle, il y avait un papier plié en huit. Une deuxième carte, signée Walt, « avec mes excuses pour l’écriture ».',
    riddles: [
      { x: -175, y: 1350, reach: 75, place: 'La grande maison de terre', clue: 'Mes murs sont en terre, mon toit est plat, et je garde le frais mieux que le secret.', help: 'En bas à gauche, à côté du château d’eau.', page: '« 4 mars 1884. Une dame est arrivée en ville sur une roue immense et une minuscule. J’ai salué les deux. »' },
      { x: 890, y: 40, reach: 80, place: 'La grande arche de l’est', clue: 'J’ai une sœur jumelle de l’autre côté de la montagne. On ne s’est jamais vues : aucune de nous ne veut passer la porte la première.', help: 'En haut à droite, derrière la table du sommet.', page: '« 28 mars. Tombé dans la rivière en cherchant mes bottes. Une dame m’a tamisé. Je l’ai remerciée. »' },
      { x: 1065, y: 380, reach: 80, place: 'La piste de l’est', clue: 'Je suis une piste, mais pas une des tiennes. Même les coyotes me prennent à l’heure du dîner.', help: 'Contre le bord droit de la carte, plus haut que le milieu.', page: '« 11 avril. Je lui ai dit que sa selle était une honte. C’était la vérité. J’ai aussi dit bonjour, mais après. C’était l’erreur. »' },
      { x: -35, y: -265, reach: 130, place: 'La forteresse de pierre', clue: 'Je ressemble à un château. Il n’y a pas de roi, pas de pont-levis, et la vue est comprise.', help: 'À l’horizon, à gauche, la plus grosse masse de roche.', page: '« 8 mai. Trois bandits à pied m’ont demandé de l’onguent. Ils marchaient de travers. J’ai compris qu’elle allait bien. »' },
      { x: 1055, y: 1480, reach: 85, place: 'Les gros cailloux ronds', clue: 'Nous sommes des boules rouges, grosses comme des maisons, abandonnées après la partie. Le géant avait perdu.', help: 'Dans le coin de la carte, tout en bas à droite.', page: '« 20 mai. Travaillé vingt nuits sur une selle. Cuir souple, ressorts doux. J’ai écrit un mot dessous. Elle ne regardera jamais dessous. »' },
      { x: 115, y: 1515, reach: 70, place: 'Le toit sans murs', clue: 'J’ai un toit et des poteaux. Les murs devaient arriver mardi. C’était en 1884.', help: 'Tout en bas de la carte, sous le village, à gauche de la route.', page: '« 2 juin. Elle a regardé dessous. Elle a dit oui. Nous ouvrons un atelier ici, dès que j’aurai fini les murs. Rien ne presse. »' },
    ],
    end: 'Un marteau, une boîte de clous jamais ouverte et une pancarte : « Calloway et Walt, selles et bicyclettes, bientôt ouvert ». On a accroché la pancarte à l’atelier du parc.', prize: 'selle',
  },
  ile: {
    who: 'de Quinquina, perroquet de la capitaine',
    intro: 'La couronne était emballée dans une page collante. Une deuxième carte, dictée au cuisinier du bateau par Quinquina, perroquet. L’orthographe est celle du cuisinier.',
    riddles: [
      { x: -45, y: 1270, reach: 50, place: 'La maison au toit rouge', clue: 'Au village, presque tout le monde a mis un chapeau bleu. Nous sommes deux en rouge. Cherche la plus haut perchée.', help: 'En haut du village, en bas à gauche de la carte.', page: '« Jour 5. La capitaine nage. Moi, je vole. Je lui ai dit “terre”. Elle a répondu “je sais”. Aucune reconnaissance. »' },
      { x: 88, y: 1165, reach: 60, place: 'La petite plage', clue: 'Je suis un croissant de sable, trop petit pour un parasol, assez grand pour un naufrage.', help: 'Juste sous le parc, à gauche, entre l’herbe et l’eau.', page: '« Jour 7. Trouvé une noix de coco. Je l’ai appelée Bernard. Le cuisinier l’a servie. Je ne lui parle plus, sauf pour dicter. »' },
      { x: -55, y: 970, reach: 75, place: 'Les cascades jumelles', clue: 'Nous tombons ensemble, côte à côte, sans jamais nous disputer pour savoir qui arrive en bas la première.', help: 'À gauche du parc, là où la rivière saute vers la mer.', page: '« Jour 14. Elle a caché l’or derrière une cascade, puis elle a oublié laquelle. Moi, je sais. Personne ne me demande. »' },
      { x: 1017, y: 360, reach: 75, place: 'Le fil blanc de l’est', clue: 'La plus mince de toutes les cascades. Une fuite, disent les jaloux.', help: 'À droite de la carte, loin des pistes, dans la falaise.', page: '« Jour 19. Répété “derrière la grande, derrière la grande”. On m’a donné un biscuit pour que je me taise. Bon biscuit. »' },
      { x: 1050, y: 820, reach: 85, place: 'Le chemin de la jungle', clue: 'Je tourne à gauche, je tourne à droite, je me perds dans les feuilles. Je ne mène pas au parc, j’hésite encore.', help: 'Contre le bord droit de la carte, un ruban clair parmi les arbres.', page: '« Jour 27. Croisé sur le chemin la capitaine, occupée à attacher deux roues de charrette. J’ai dit “mauvaise idée”. Personne n’écoute l’oiseau. »' },
      { x: 375, y: 1520, reach: 65, place: 'L’îlot noir', clue: 'Je prends mon bain depuis mille ans, tout au bord de ta carte, et je suis toujours aussi noir.', help: 'Tout en bas, au milieu, dans la mer.', page: '« Jour 28. C’était une excellente idée. Elle criait de joie. J’ai crié aussi. Je cache ici ma part : trois biscuits et la chaîne de rechange. »' },
    ],
    end: 'Trois biscuits, très secs, et une chaîne dorée toute neuve. Le perroquet du parc a mangé les biscuits en les regardant dans les yeux, puis il a dit : « Derrière la grande. »', prize: 'couronne',
  },
}
