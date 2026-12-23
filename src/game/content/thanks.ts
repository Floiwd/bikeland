// Les remerciements : une douzaine de jours après, le propriétaire d'un objet rendu donne des nouvelles, avec un petit colis.
// Seulement les textes : lostfound.ts choisit le matin. Tout nouvel objet trouvé doit y avoir le sien (testé).
export const THANKS: Record<string, string> = {
  chaussette: 'Un paquet mou : deux chaussettes bleues, neuves. « Gardez-les ensemble. Moi, j’ai recousu les miennes l’une à l’autre. »',
  dentier: 'Une carte, avec une trace de morsure dans une pomme en papier. « Je siffle à nouveau. Ma femme demande si vous pouvez le reperdre. »',
  cle: 'Une clé, sans étiquette. « Vous avez changé la serrure, alors je vous envoie la mienne. Passez quand vous voulez, il y a du café. »',
  lunettes: 'La lettre est adressée au distributeur de boissons. « Merci de votre patience. » Elle est affichée dessus.',
  nain: 'Une photo : le nain devant une pyramide. Au dos : « Il est reparti. Il dit que chez vous, c’était mieux signalé. »',
  ourson: 'Un dessin au feutre. L’ourson est premier, tu es deuxième, et tout le monde a trois bras. On l’a encadré.',
  sandwich: 'Un sandwich entier, dans du papier. « Pour la prochaine personne qu’on interrompra. » Il n’a pas tenu jusqu’à midi.',
  moumoute: '« Le chapeau va bien. Il est sorti par grand vent, il est revenu seul. » Le monsieur joint un vrai chapeau, pour le comptoir.',
  talkie: 'Le talkie du comptoir a grésillé. « Ici Gérard. Je vous reçois. Merci. Terminé. » Il est à quatre cents kilomètres. On cherche encore comment.',
  flute: 'Une invitation au concert de fin d’année. Les parents ont ajouté au crayon : « Venez nombreux. Ne nous laissez pas seuls. »',
  cactus: 'Un tout petit pot. « Bernard a eu un enfant. Il s’appelle Comptoir. Il boit peu et il écoute bien. »',
  noeud: 'La photo du mariage. Le marié a de la boue côté gauche, la mariée aussi, exprès. Tout le premier rang porte un casque.',
  masque: '« J’ai vu la vraie mer. Elle est très bien, mais il n’y a pas de virages. » Une carte postale, encore humide.',
  canard: 'La station de lavage a envoyé une photo d’équipe. Le canard est au centre. Il a eu une promotion.',
  carte: 'Une nouvelle carte, dessinée par les enfants. La croix est sur ton bureau. On a creusé un peu. Il y avait un bonbon.',
  chausson: 'Une paire de chaussons roses, à ta taille. « Le gauche est le plus confortable. Je ne le dis pas à tout le monde. »',
  montre: '« Elle marche. Elle s’arrête chaque jour à 10 h 10, le temps d’un café, puis elle repart. L’horloger dit de ne toucher à rien. »',
  rouleau: 'Une tarte, parfaitement plate. Pas de signature, mais des traces de râteau sur le bord.',
  gateau: 'Une bougie dans une enveloppe. « Il avait sept ans, il en a sept et demi. Il raconte que son gâteau est tombé du ciel. Merci de ne pas démentir. »',
  escarpin: 'La mécano a posé l’autre escarpin sur le comptoir. « Bal samedi. J’ai besoin des deux, et de quelqu’un qui sait danser. »',
  rape: 'Un colis de Mme Perrin, très lourd et très parfumé. Le facteur l’a livré à bout de bras. Il a demandé s’il pouvait rester déjeuner.',
  accordeon: 'Le berger a téléphoné, il a posé le combiné et il a joué. Toute la valse. Puis il a raccroché, ému, sans dire son nom.',
  moufle: 'Trois mètres de ficelle et un mot : « J’en ai mis plus long. Comme ça, je peux prêter l’autre moufle à mon frère. »',
  coucou: 'L’horlogère écrit que le coucou vous réclame. À midi, il ne dit plus « coucou ». Il attend un instant, puis il soupire.',
  botte: 'Un fer à cheval, poli, avec un ruban. « Pour la porte. Mettez-le vers le haut. Moi, je l’avais mis à l’envers, d’où la botte. »',
  harmonica: 'Une cassette. Dessus, il y a un blues de quatre minutes qui raconte toute l’affaire. Le coyote est crédité au dos.',
  etoile: 'Un avis officiel, avec tampon : « Le comptoir est nommé adjoint. » Le comptoir a été très digne.',
  lasso: '« J’ai eu la navette de 14 h ! Le chauffeur a été charmant. Nous dînons jeudi. » Elle joint une photo du nœud.',
  ukulele: 'Une chanson de deux couplets, écrite pour toi. Il manque une note au refrain. « C’est la corde. Je m’y suis attachée. »',
  palme: 'Il a calculé : avec deux baskets, il gagne neuf minutes. Il t’envoie la palme. « Je n’en ai plus besoin. Enfin, d’une seule. »',
  coco: 'Douze noix de coco, livrées sans un mot. Dans la dernière, il y avait un mot : « Santé. »',
  chemise: 'Neuf chemises à fleurs, une par personne. Le propriétaire a deviné toutes les tailles. L’équipe est méconnaissable, et ravie.',
}
export const THANKS_AFTER = 12 // jours après la restitution
export const THANKS_REST = 3 // jours entre deux colis
export const THANKS_GEMS = 1
