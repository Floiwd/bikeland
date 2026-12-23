// Une troisième longue histoire par montagne : cinq étapes, trois débuts d'enquête, deux fins (comme dans farStories.ts).
import type { Dilemma } from './dilemmas'

const w: Pick<Dilemma, 'world' | 'once'> = { world: ['alpes'], once: true }
export const FIR_DILEMMAS: Dilemma[] = [
  {
    ...w, id: 'pot1', title: 'Un sapin sur le parking', img: 'histoires/potparking', level: 5,
    text: 'Un tout petit sapin, dans un pot, avec une écharpe rouge. Lundi, il était sur le parking. Mardi, à la caisse. Ce matin, il est au départ de la bleue. Personne ne l’a vu bouger.',
    choices: [
      { label: 'Le surveiller toute la nuit', text: 'Tu as tenu jusqu’à quatre heures. À quatre heures dix, tu as cligné des yeux. À quatre heures onze, il était trois mètres plus haut.', out: { sat: [3, 3], then: ['pot2a', 3] } },
      { label: 'Noter sa position sur une carte', text: 'L’équipe a planté une épingle par jour, reliées par un fil de laine. Le fil fait des détours, mais il ne redescend jamais.', out: { rep: 2, then: ['pot2b', 3] } },
      { label: 'Interroger les promeneurs', text: 'Une dame a rougi. Un monsieur a parlé du temps. Un facteur a demandé un avocat. Ils avaient tous de la terre sur les manches.', out: { sat: [4, 2], then: ['pot2c', 3] } },
    ],
  },
  {
    ...w, id: 'pot2a', title: 'Des cailloux dans la nuit', img: 'histoires/potnuit', followUp: true,
    text: 'Derrière lui, quelqu’un a posé un petit caillou blanc à chaque étape. Il y en a soixante-deux, bien alignés, depuis le parking. Devant lui, il n’y a que la pente.',
    choices: [
      { label: 'Poser le soixante-troisième', text: 'Tu l’as porté sur deux mètres. Juste pour l’aider. En te relevant, tu as croisé le regard de la dame aux bâtons. Elle a mis un doigt sur sa bouche.', out: { sat: [4, 3], then: ['pot3', 4] } },
      { label: 'Laisser un arrosoir', text: 'Au matin, l’arrosoir était vide et le pot humide. Quelqu’un avait aussi resserré l’écharpe. La nuit avait été fraîche.', out: { rep: 3, then: ['pot3', 4] } },
    ],
  },
  {
    ...w, id: 'pot2b', title: 'Deux mètres par jour', img: 'histoires/cartefil', followUp: true,
    text: 'Le chef d’équipe a fait le calcul au crayon. À ce rythme, il sera au sommet dans quatre ans et demi. « Il a pris le bon côté de la crête », a-t-il ajouté, avec respect.',
    choices: [
      { label: 'Lui réserver une place dans la navette', text: 'Il a voyagé attaché, côté fenêtre. Le chauffeur a freiné tout doucement. Il jure qu’il a senti qu’on le remerciait.', out: { sat: [4, 3], then: ['pot3', 4] } },
      { label: 'Lui dégager le chemin', cost: 0.02, text: 'Trois branches, une ornière, un panneau : « Priorité au petit. » Le lendemain, il avait gagné quatre mètres. Le chef a refait son calcul.', out: { rep: 3, then: ['pot3', 4] } },
    ],
  },
  {
    ...w, id: 'pot2c', title: 'Ils ont tous avoué', img: 'histoires/potrando', followUp: true,
    text: 'La dame aux bâtons l’avait porté de dix pas, « parce qu’il avait l’air de vouloir monter ». Le facteur aussi. Le boulanger aussi. Trente-huit personnes, et chacune se croyait la seule.',
    choices: [
      { label: 'Leur demander qui a commencé', text: 'Personne. Le premier soir, il était déjà sur le parking, avec une étiquette au pot. Le facteur l’a gardée. L’écriture penche, et il manque un r.', out: { rep: 3, then: ['pot3', 4] } },
      { label: 'Avouer aussi', text: 'Hier soir, trois mètres, en regardant derrière toi. Ils ont éclaté de rire. Le boulanger a sorti une brioche. Il se doutait de quelque chose.', out: { sat: [5, 3], then: ['pot3', 4] } },
    ],
  },
  {
    ...w, id: 'pot3', title: 'Milo n’a pas de jardin', img: 'histoires/milo', followUp: true,
    text: 'Sur l’étiquette : « Il a passé Noël sur notre balcon. Il ne voyait que le garage. Il voudrais voir la montagne. Merci. » Milo a sept ans. Il croyait que quelqu’un l’avait jeté.',
    choices: [
      { label: 'Lui montrer la carte et les cailloux', text: 'Il a suivi le fil du doigt, sans parler. En haut, il a compté. « Tout ça, c’est des gens ? » Il a refait ses lacets. Il voulait monter tout de suite.', out: { sat: [5, 4], then: ['pot4', 5] } },
      { label: 'L’emmener lui dire bonjour', text: 'Il s’est assis à côté du pot, et il lui a tout raconté : l’école, le garage, la voisine. Le sapin a pris dix centimètres. Milo est formel.', out: { rep: 4, then: ['pot4', 5] } },
    ],
  },
  {
    ...w, id: 'pot4', title: 'La dernière pente', img: 'histoires/potsommet', followUp: true,
    text: 'Le voilà en haut du dernier pré. Après, c’est raide, il y a des rochers, et on ne passe pas seul avec un pot dans les bras. Tout le monde s’est arrêté au même endroit. On te regarde. Milo aussi.',
    choices: [
      { label: 'Faire une chaîne jusqu’au sommet', cost: 0.1, text: 'Des cordes, des casques, et une annonce au micro. À midi, ils étaient cent quarante sur la pente, un tous les deux mètres. Le cuisinier avait gardé sa toque.', out: { sat: [4, 4], rep: 2, then: ['pot5a', 6] } },
      { label: 'Le laisser choisir son endroit ici', text: 'Milo a tourné autour du pré avec le pot. Il s’est arrêté trois fois. À la quatrième, il a mis la main sur la terre. « Là, il voit tout. »', out: { rep: 4, then: ['pot5b', 6] } },
    ],
  },
  {
    ...w, id: 'pot5a', title: 'De main en main', img: 'histoires/chainepot', followUp: true,
    text: 'Il est passé entre deux cent quatre-vingts mains, et personne ne l’a lâché. Le dernier maillon, c’est Milo. Il tient le pot, là-haut, et il ne dit rien. Le vent fait bouger l’écharpe.',
    choices: [
      { label: 'Lui prêter une petite pelle', text: 'Il l’a planté tout seul. Il a reculé pour vérifier, puis il lui a présenté les sommets, un par un. Il en a inventé deux. On ne les a pas corrigés.', out: { gems: 7, sat: [7, 6], rep: 3 } },
      { label: 'Ouvrir le chemin à tout le monde', text: 'On monte le voir le dimanche. Chacun apporte un peu d’eau, dans un bidon, et un caillou blanc. La pente s’appelle maintenant « La chaîne ».', out: { gems: 7, demand: [16, 5], sat: [5, 4] } },
    ],
  },
  {
    ...w, id: 'pot5b', title: 'Il a cessé d’avancer', img: 'histoires/miloplante', followUp: true,
    text: 'Ce soir, on le sort de son pot. L’équipe a retiré ses casquettes. Milo a creusé avec les mains, pour bien faire. Trente-huit personnes regardent leurs chaussures. Elles ne le porteront plus, et cela leur fait drôle.',
    choices: [
      { label: 'Garder le pot vide sur le parking', text: 'Le lendemain, il y avait un petit érable dedans. Avec une étiquette, et une autre écriture. Mercredi, il était à la caisse.', out: { gems: 7, sat: [6, 6], rep: 4 } },
      { label: 'Donner à Milo la clé du pré', text: 'Il n’y a pas de barrière, donc pas de serrure. Il porte la clé autour du cou, et il vient tous les mercredis vérifier que c’est bien ouvert.', out: { gems: 7, rep: 8, sat: [4, 4] } },
    ],
  },
]

const c: Pick<Dilemma, 'world' | 'once'> = { world: ['canyon'], once: true }
export const INN_DILEMMAS: Dilemma[] = [
  {
    ...c, id: 'relais1', title: 'Une flèche dans le noir', img: 'histoires/flecheloin', level: 5,
    text: 'Chaque soir, très loin dans le désert, une flèche jaune s’allume. Quarante ampoules, bien rangées. Elle montre le sol. Sur la carte, à cet endroit, il n’y a rien. Pas même une route.',
    choices: [
      { label: 'Y aller à vélo, à la fraîche', text: 'Onze kilomètres de sable. Au bout, un petit relais rose, douze portes turquoise, pas une trace de pneu. Et une fenêtre qui sentait la lessive.', out: { sat: [3, 3], then: ['relais2a', 3] } },
      { label: 'Chercher une carte plus ancienne', text: 'La shérif en a une, de 1968, qui sert à caler son armoire. L’armoire penche, maintenant. Mais la carte est très intéressante.', out: { rep: 2, then: ['relais2b', 3] } },
      { label: 'Lui répondre avec une lampe', text: 'Deux éclats, une pause, deux éclats. Rien pendant une minute. Puis la flèche s’est éteinte et rallumée. Deux fois.', out: { sat: [4, 2], then: ['relais2c', 3] } },
    ],
  },
  {
    ...c, id: 'relais2a', title: 'Douze lits bien faits', img: 'histoires/litcygne', followUp: true,
    text: 'Personne à la réception. Dans chaque chambre, des draps propres, un savon neuf et une serviette pliée en cygne. Sur le comptoir, un mot : « Je suis au puits. Installez-vous, j’arrive. »',
    choices: [
      { label: 'Sonner et attendre', text: 'La sonnette a fait un bruit magnifique, comme si elle s’était retenue longtemps. Des pas ont couru dehors. Très vite, pour quelqu’un qui revenait du puits.', out: { sat: [4, 3], then: ['relais3', 4] } },
      { label: 'Signer le registre', text: 'La page était prête, avec la date du jour. Tu as tourné la précédente, puis encore une. Toutes les dates y sont. Aucun nom.', out: { rep: 3, then: ['relais3', 4] } },
    ],
  },
  {
    ...c, id: 'relais2b', title: 'La route qui a déménagé', img: 'histoires/vieillecarte', followUp: true,
    text: 'Un trait rouge traverse la carte et passe juste devant la flèche. En 1971, on a refait la route cinq kilomètres plus au sud. Le trait a disparu en une nuit. Pas la flèche.',
    choices: [
      { label: 'Suivre l’ancien tracé', text: 'Il en reste un pointillé, sous le sable. Au bout, une boîte aux lettres, bien peinte. Dedans, un prospectus de 1971, et des fleurs fraîches.', out: { rep: 3, then: ['relais3', 4] } },
      { label: 'Demander qui habitait là', text: '« Habitait ? », a dit la shérif. Elle s’est levée d’un coup. « Tu veux dire que Loretta y est toujours ? » L’armoire est tombée.', out: { sat: [4, 3], then: ['relais3', 4] } },
    ],
  },
  {
    ...c, id: 'relais2c', title: 'Une conversation en ampoules', img: 'histoires/lampefalaise', followUp: true,
    text: 'Trois soirs que cela dure. Un ancien de la compagnie du téléphone a regardé et noté. « Elle dit toujours la même chose. » Il a retiré sa casquette. « Elle dit : chambre libre. »',
    choices: [
      { label: 'Répondre « On arrive »', text: 'Il a fallu quarante éclats et deux erreurs. D’après l’ancien, la première version disait : « Un âne arrive. » La flèche a clignoté de joie quand même.', out: { sat: [5, 3], then: ['relais3', 4] } },
      { label: 'Demander « Depuis quand ? »', text: 'La réponse a pris du temps. L’ancien comptait à voix basse. Il s’est arrêté au milieu, il s’est mouché, et il a dit : « Longtemps. »', out: { rep: 3, then: ['relais3', 4] } },
    ],
  },
  {
    ...c, id: 'relais3', title: 'Loretta fait les chambres', img: 'histoires/loretta', followUp: true,
    text: 'Soixante-dix-huit ans, un chignon très haut, douze clés à la ceinture. Elle fait les douze lits chaque matin. « Le dernier client a dit : je reviens. Il a laissé son chapeau. On ne ferme pas à quelqu’un qui a laissé son chapeau. »',
    choices: [
      { label: 'Prendre une chambre', cost: 0.02, text: 'La numéro sept a la meilleure vue. Elle t’a apporté des crêpes à six heures, et elle a regardé l’assiette vide un long moment. « C’est donc encore bon. »', out: { sat: [5, 4], then: ['relais4', 5] } },
      { label: 'Lui changer ses ampoules', text: 'Neuf étaient mortes. Elle tenait l’échelle, tu tenais le reste. Quand tout s’est rallumé, elle a dit « oh », comme une enfant devant un gâteau.', out: { rep: 4, then: ['relais4', 5] } },
    ],
  },
  {
    ...c, id: 'relais4', title: 'La flèche faiblit', img: 'histoires/ampoules', followUp: true,
    text: 'L’installation date de 1959, et le fil chauffe. « Elle tiendra encore un été », dit Loretta en regardant ailleurs. Au parc, on est en train de se demander où dormir. L’équipe te regarde. Toi, tu regardes la flèche.',
    choices: [
      { label: 'Tracer un chemin et remplir le relais', cost: 0.1, text: 'Onze kilomètres de piste toute plate, balisée d’ampoules. Trente riders ont réservé. Loretta a repassé les rideaux, puis le tapis, puis son tablier, deux fois.', out: { sat: [4, 4], rep: 2, then: ['relais5a', 6] } },
      { label: 'Installer la flèche devant le parc', text: 'Il a fallu une remorque et beaucoup de couvertures. « Ici, au moins, il y a une route », a dit Loretta. Elle a gardé l’interrupteur dans sa poche.', out: { rep: 4, then: ['relais5b', 6] } },
    ],
  },
  {
    ...c, id: 'relais5a', title: 'Le deuxième bouton', img: 'histoires/interrupteur', followUp: true,
    text: 'Douze chambres, douze portes ouvertes, des vélos partout. Loretta est devant le tableau. À côté de « libre », il y a un bouton « complet ». Il est encore sous son plastique. Elle n’ose pas.',
    choices: [
      { label: 'Compter jusqu’à trois avec elle', text: 'À trois, tout le désert l’a su. Elle a gardé la main sur le bouton. « Il fait clac. Je m’étais toujours demandé quel bruit il faisait. »', out: { gems: 7, sat: [7, 6], rep: 3 } },
      { label: 'Dormir dehors, pour lui faire de la place', text: 'Vingt riders ont fait pareil, sur des transats. Elle est passée border tout le monde, avec des couvertures et une lampe. Les cygnes en serviette ont eu leur chaise.', out: { gems: 7, demand: [16, 5], sat: [5, 4] } },
    ],
  },
  {
    ...c, id: 'relais5b', title: 'Il avait laissé son chapeau', img: 'histoires/chapeaurendu', followUp: true,
    text: 'Une vieille voiture s’est arrêtée sous la flèche. Un monsieur à moustache blanche en est sorti, avec une valise. Il l’a regardée longtemps. « Je l’ai cherchée partout. On avait déplacé la route. »',
    choices: [
      { label: 'Aller chercher Loretta', text: 'Elle est arrivée avec le chapeau, brossé, comme chaque dimanche. « Vous aviez dit : je reviens. » « J’ai pris du retard. » La chambre sept était prête.', out: { gems: 7, sat: [6, 6], rep: 4 } },
      { label: 'Lui tendre les clés de la navette', cost: 0.02, text: 'Tu l’as déposé devant le relais, et tu as fait demi-tour. Dans le rétroviseur, une porte turquoise s’est ouverte. Le soir, la fenêtre de la réception est restée allumée très tard.', out: { gems: 7, rep: 8, sat: [4, 4] } },
    ],
  },
]

const i: Pick<Dilemma, 'world' | 'once'> = { world: ['ile'], once: true }
export const DRUM_DILEMMAS: Dilemma[] = [
  {
    ...i, id: 'tambour1', title: 'Il manque un temps', img: 'histoires/tambourloin', level: 5,
    text: 'Le soir, on entend les tambours du village depuis les pistes. Un, deux, trois, quatre, cinq… et un trou. Toujours au même endroit. Tous les riders freinent dessus sans le vouloir.',
    choices: [
      { label: 'Descendre écouter de près', text: 'Cinq personnes jouent, sous un grand toit de palmes. Il y a six tambours. Sur le sixième, un tissu bleu, bien plié. Personne ne le regarde.', out: { sat: [3, 3], then: ['tambour2a', 3] } },
      { label: 'Compter avec l’équipe', text: 'Deux carnets, quatre pieds qui battent la mesure. À la fin, tout le monde est d’accord : ce n’est pas une erreur. Une erreur, ça bouge.', out: { rep: 2, then: ['tambour2b', 3] } },
      { label: 'Taper le temps qui manque', text: 'Un coup de pompe sur le cadre, pile dans le trou. En bas, tout s’est arrêté. Un silence énorme. Même les grenouilles ont attendu la suite.', out: { sat: [4, 2], then: ['tambour2c', 3] } },
    ],
  },
  {
    ...i, id: 'tambour2a', title: 'Le tissu bleu', img: 'histoires/tamboursix', followUp: true,
    text: 'Le tissu est propre. Il n’a pas un grain de sable, et pourtant la plage est à dix pas. Quelqu’un le lave, le repasse et le replie. D’après le facteur, cela fait vingt-deux ans.',
    choices: [
      { label: 'Venir chaque soir, sans rien demander', text: 'Au quatrième soir, on t’a gardé une place sur le tronc. Au cinquième, une moitié de mangue. On ne t’a rien dit, mais on te l’a dit gentiment.', out: { sat: [4, 3], then: ['tambour3', 4] } },
      { label: 'Aider à ranger les tambours', text: 'Ils sont lourds, et le sixième plus que les autres. Une femme à longue tresse l’a pris de l’autre côté. « Celui-là, je préfère qu’on soit deux. »', out: { rep: 3, then: ['tambour3', 4] } },
    ],
  },
  {
    ...i, id: 'tambour2b', title: 'Ce n’est pas une erreur', img: 'histoires/compterdoigts', followUp: true,
    text: 'L’équipe a tout écrit avec des points. Au milieu de chaque ligne, un vide, toujours de la même largeur. « On dirait une chaise qu’on n’a pas enlevée », a dit le chef shaper.',
    choices: [
      { label: 'Montrer le carnet au village', text: 'Ils se sont penchés dessus à cinq. Une femme a posé son doigt sur le vide. Elle a dit un prénom, tout bas. Puis elle a demandé si elle pouvait garder la page.', out: { rep: 3, then: ['tambour3', 4] } },
      { label: 'Apprendre le rythme en entier', text: 'Trois jours, des casseroles, un seau. L’équipe sait tout jouer, sauf le vide. C’est le plus difficile : il faut ne rien faire, exactement au bon moment.', out: { sat: [5, 3], then: ['tambour3', 4] } },
    ],
  },
  {
    ...i, id: 'tambour2c', title: 'Un silence énorme', img: 'histoires/baguettes', followUp: true,
    text: 'Tu es descendu t’excuser, les baguettes à la main. Les cinq te regardent. « C’était toi ? » Personne ne crie. C’est presque pire. « Ce temps-là, on ne le joue pas. On le garde. »',
    choices: [
      { label: 'Demander pour qui', text: '« Pour quelqu’un qui est en retard. » Une femme à longue tresse a repris les baguettes et les a rangées avec les autres. Il y en a six paires.', out: { rep: 3, then: ['tambour3', 4] } },
      { label: 'Apporter un gâteau le lendemain', cost: 0.01, text: 'À la banane, coupé en cinq. La femme à la longue tresse l’a recoupé en six. Elle a mis la dernière part sur le tissu bleu. Les fourmis ont été ravies.', out: { sat: [4, 3], then: ['tambour3', 4] } },
    ],
  },
  {
    ...i, id: 'tambour3', title: 'La place de Teiki', img: 'histoires/tehani', followUp: true,
    text: 'Elle s’appelle Tehani. « Mon frère est parti sur les cargos il y a vingt-deux ans. Il écrit. Il dit toujours “bientôt”. Alors on laisse son temps vide. Si on le remplissait, il ne saurait plus où entrer. »',
    choices: [
      { label: 'Lui demander comment il jouait', text: 'Elle a ri. « Trop fort, et un tout petit peu en retard. » Elle a montré, sur son genou. Puis encore une fois, plus lentement, pour elle.', out: { rep: 4, then: ['tambour4', 5] } },
      { label: 'L’emmener rouler', text: 'Elle n’avait jamais essayé. Dans les bosses, elle a crié « un, deux, trois ! ». En bas, elle a regardé la piste d’un drôle d’air. « Mais elle compte, ta piste. »', out: { sat: [5, 4], then: ['tambour4', 5] } },
    ],
  },
  {
    ...i, id: 'tambour4', title: 'Bientôt', img: 'histoires/cargo', followUp: true,
    text: 'Une lettre est arrivée. Son cargo passe au large samedi, à la tombée du jour. Il ne s’arrête pas. « Il sera sur le pont, dit Tehani. Il écoutera. Il faudrait que cela porte loin. »',
    choices: [
      { label: 'Construire un pont qui joue son temps', cost: 0.12, text: 'Des bambous, des planches, réglés à l’oreille par Tehani. Un vélo passe dessus, et la piste donne un coup, un seul. Trop fort, et un tout petit peu en retard.', out: { sat: [4, 4], rep: 2, then: ['tambour5a', 6] } },
      { label: 'Jouer pour lui, avec le vide, tout le parc', text: 'Trois cents riders au bord de l’eau, avec des pompes, des seaux et des gourdes. Tehani leur a appris une seule règle : « Au sixième, vous vous taisez. »', out: { rep: 4, then: ['tambour5b', 6] } },
    ],
  },
  {
    ...i, id: 'tambour5a', title: 'La piste a joué', img: 'histoires/pontbambou', followUp: true,
    text: 'Samedi, le soleil touche l’eau. Cinq tambours en bas, les riders en file là-haut. Au sixième temps, une roue passe sur le pont. Au large, le cargo est tout petit. Puis on entend sa corne. Un seul coup. Au bon endroit.',
    choices: [
      { label: 'Continuer jusqu’à la nuit', text: 'On a joué jusqu’à ce que ses lumières passent l’horizon. Tehani a replié le tissu bleu, et elle l’a noué au pont. Lundi, une lettre : « J’ai demandé mon congé. »', out: { gems: 7, sat: [7, 6], rep: 3 } },
      { label: 'Garder le pont ouvert chaque soir', text: 'On vient de toute l’île pour être le sixième tambour. Il faut rouler juste. Les débutants passent un peu en retard. Tehani dit que c’est exactement ça.', out: { gems: 7, demand: [16, 5], sat: [5, 4] } },
    ],
  },
  {
    ...i, id: 'tambour5b', title: 'Le bateau de six heures', img: 'histoires/teiki', followUp: true,
    text: 'Il a entendu trois cents personnes se taire en même temps, pour lui. Le mardi suivant, un homme en veste marine descend du bateau de six heures. Il reste sur le quai. « Je ne sais pas si je me souviens. »',
    choices: [
      { label: 'Commencer sans lui', text: 'Un, deux, trois, quatre, cinq. Ses mains sont parties toutes seules. Trop fort, et un tout petit peu en retard. Tehani a perdu le compte. C’était la première fois.', out: { gems: 7, sat: [6, 6], rep: 4 } },
      { label: 'Lui prêter un vélo pour descendre au village', cost: 0.02, text: 'Il a pris le chemin le plus long. On a entendu sa sonnette s’approcher, virage après virage. Quand il est entré, le tissu bleu était déjà rangé.', out: { gems: 7, rep: 8, sat: [4, 4] } },
    ],
  },
]
export const FAR_STORIES_2: Dilemma[] = [...FIR_DILEMMAS, ...INN_DILEMMAS, ...DRUM_DILEMMAS]
