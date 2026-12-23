// Le retour des stars : quand ses quatre chapitres sont finis, chacune revient une fois avec une demande à elle.
import type { Dilemma } from './dilemmas'

const back = (star: string, d: Omit<Dilemma, 'id' | 'img' | 'once' | 'star'>): Dilemma => ({ id: 'retour-' + star, img: 'portraits/' + star, once: true, priority: true, star, ...d })

export const STAR_DILEMMAS: Dilemma[] = [
  back('star1', {
    title: 'Le plâtre de Léa',
    text: 'Léa a retrouvé son vieux plâtre, signé par toute l’équipe de l’hôpital. Elle voudrait qu’il serve à quelqu’un qui a peur de remonter sur un vélo.',
    choices: [
      { label: 'Ouvrir des matinées de reprise', cost: 0.12, text: 'Neuf blessés, neuf histoires de chute, et Léa qui descend devant, tout doucement. Au bas de la piste, personne ne parle plus de sa cicatrice.', out: { rep: 6, sat: [4, 5] } },
      { label: 'L’exposer au poste de secours', text: 'Les secouristes l’ont accroché à l’envers. Chaque blessé ajoute sa signature. Il n’y a déjà plus de place.', out: { rep: 3, sat: [3, 5] } },
    ],
  }),
  back('star2', {
    title: 'Gus veut raccrocher. Encore.',
    text: 'Gus annonce sa retraite pour la quatrième fois. Il a prévu un discours, un mouchoir, et son vélo est curieusement déjà prêt pour demain.',
    choices: [
      { label: 'Fêter ses adieux en grand', cost: 0.2, text: 'Trois cents personnes, une ovation, une larme. Le lendemain à 9 h, il était premier dans la file de la navette.', out: { demand: [26, 5], rep: 3 } },
      { label: 'Lui donner un vestiaire à son nom', text: '« Comme ça, je n’aurai plus à emporter mes affaires. » La retraite est reportée sans date.', out: { sat: [5, 6], rep: 3 } },
    ],
  }),
  back('star3', {
    title: 'La mère de Théo s’inscrit',
    text: 'Une dame demande un cours de saut, sans donner son nom. Elle a la même façon que Théo de regarder les bosses. Lui, il ne sait rien.',
    choices: [
      { label: 'Garder le secret', text: 'Après deux semaines de cours, elle le double en l’air. Il a mis quatre secondes à la reconnaître, et une semaine à s’en remettre.', out: { sat: [6, 5], demand: [14, 5] } },
      { label: 'Prévenir Théo', text: 'Il a dit « pas trop haut, maman » avec une voix que tout le parc a reconnue : c’était exactement la sienne à elle.', out: { rep: 4, sat: [4, 4] } },
    ],
  }),
  back('star4', {
    title: 'Le carnet au stylo',
    text: 'Claire a égaré son carnet, celui où tout est écrit. L’étape Vidal approche. Elle est très calme, ce qui inquiète tout le monde.',
    choices: [
      { label: 'Mobiliser le parc entier', cost: 0.08, text: 'Il était dans la poche de sa veste. Elle a remercié chacun par son prénom, puis noté : « acheter une ficelle ».', out: { sat: [4, 4], rep: 4 } },
      { label: 'Lui proposer d’improviser', text: 'Première course sans plan de sa vie. Tout a fonctionné, sauf une banderole. Elle en parle encore comme d’une aventure.', out: { demand: [20, 5] }, risk: { chance: 0.3, text: 'Le départ a été donné depuis l’arrivée. Les coureurs ont trouvé le parcours original et très montant.', out: { demand: [12, 4], sat: [2, 3] } } },
    ],
  }),
  back('star5', {
    title: 'La scène coupée',
    text: 'Malik a retrouvé une scène coupée de son film : toi, un matin, seul sur la piste, en train de parler à un virage. Il demande s’il peut la montrer.',
    choices: [
      { label: 'La montrer à tout le monde', text: 'Rires, puis un silence. Depuis, on voit des riders saluer ce virage en passant. Toi aussi, mais discrètement.', out: { demand: [20, 6], rep: 3 } },
      { label: 'La garder pour l’équipe', text: 'Projection privée dans l’atelier, entre deux roues. Le mécano a avoué qu’il parlait aux dérailleurs.', out: { sat: [5, 5], cond: 12 } },
    ],
  }),
  back('star6', {
    title: 'Le club de Yuna déménage ?',
    text: 'Le club du mardi compte désormais cent douze membres et un chien. La mairie voisine lui propose un vrai local, à dix kilomètres d’ici.',
    choices: [
      { label: 'Leur construire un coin à eux', cost: 0.3, text: 'Une cabane, un tuyau d’arrosage, une étagère à gâteaux. Yuna a posé la première pierre. Le chien l’a déplacée.', out: { demand: [18, 9], sat: [4, 6] } },
      { label: 'Les encourager à partir', text: 'Ils ont visité le local, dit merci, et sont revenus le mardi suivant. « C’était très bien. Ce n’était pas ici. »', out: { rep: 6 } },
    ],
  }),
  back('star7', {
    title: 'Marguerite corrige le panneau',
    text: 'Marguerite a relu toute la signalétique du parc, au stylo rouge. Elle a trouvé trente et une fautes. Elle a mis 12, avec encouragements.',
    choices: [
      { label: 'Tout refaire proprement', cost: 0.12, text: 'Nouvelle note : 19. « Vingt, c’est pour la montagne », dit-elle en rebouchant son stylo.', out: { rep: 6, sat: [2, 4] } },
      { label: 'Garder les corrections en rouge', text: 'Les visiteurs s’arrêtent devant chaque panneau pour chercher la faute. Jamais les consignes n’ont été aussi bien lues.', out: { demand: [15, 6], sat: [3, 4] } },
    ],
  }),
  back('star8', {
    title: 'Capucine a grandi',
    text: 'Capucine mesure un mètre quarante-deux. Son vélo est trop petit, et elle refuse absolument de s’en séparer. Ils ont gagné ensemble.',
    choices: [
      { label: 'Créer une bourse aux petits vélos', cost: 0.08, text: 'Elle a choisi elle-même à qui le donner, après un entretien très sérieux. La nouvelle propriétaire a six ans et zéro peur.', out: { rep: 5, demand: [12, 6] } },
      { label: 'Le suspendre au-dessus du pumptrack', text: 'Il tourne doucement quand il y a du vent. Les petits le touchent du bout du casque avant de s’élancer, pour la chance.', out: { sat: [6, 7] } },
    ],
  }),
  back('star9', {
    title: 'Samuel cherche un copilote',
    text: 'Une rideuse malvoyante a écrit à Samuel : elle veut descendre. Il a trouvé un tandem de descente. Il lui manque quelqu’un pour le siège avant.',
    choices: [
      { label: 'Former des pilotes volontaires', cost: 0.12, text: 'Quinze pilotes se sont présentés. En bas, elle a décrit la piste mieux que ceux qui l’avaient vue.', out: { rep: 8, sat: [3, 4] } },
      { label: 'Te proposer toi-même', text: 'Elle a crié « plus vite » du départ à l’arrivée. Tu as freiné deux fois. Elle a compté.', out: { sat: [5, 5], rep: 4 } },
    ],
  }),
  back('star10', {
    title: 'Solveig regarde la route',
    text: 'Le vélo de Solveig a quitté le mur de la caisse. Elle l’a graissé, regonflé, et elle regarde beaucoup la route. Personne n’ose poser la question.',
    choices: [
      { label: 'Lui préparer des sacoches', cost: 0.06, text: 'Elle est partie un lundi. Une carte postale arrive de chaque pays, avec la même phrase : « Je rentre bientôt chez nous. »', out: { rep: 5, demand: [16, 8] } },
      { label: 'Lui poser la question', text: '« Partir ? Je vais chercher du pain. » Elle est revenue quatre jours plus tard, avec du pain d’un autre pays.', out: { sat: [6, 5], rep: 2 } },
    ],
  }),
  back('star11', {
    title: 'Nour arrête l’horloge',
    text: 'L’horloge du départ s’est arrêtée à midi. Nour l’a ouverte, l’a regardée longtemps et l’a refermée. « Elle n’a rien. Elle avait envie de rester. » Que faire ?',
    choices: [
      { label: 'La laisser à midi', text: 'Il est toujours midi au départ de la navette. Les gens mangent un peu plus, courent un peu moins et rentrent plus tard.', out: { sat: [7, 6], demand: [10, 5] } },
      { label: 'Lui commander une horloge neuve', cost: 0.12, text: 'Elle y a caché un petit vélo de laiton qui descend une pente à chaque heure pleine. On vient de loin pour voir quatorze heures.', out: { rep: 5, gems: 8 } },
    ],
  }),
  back('star12', {
    title: 'Maialen prend un jour de congé',
    text: 'Maialen veut rouler seule, une fois, sans clochette. Iñaki est d’accord. Il cherche quelqu’un pour le guider, et il a demandé à tout le parc de ne pas se battre.',
    choices: [
      { label: 'Tirer un guide au sort', text: 'C’est le comptable. Il a annoncé chaque virage avec deux décimales. Iñaki dit qu’il n’a jamais été aussi bien informé.', out: { sat: [6, 5], rep: 4 } },
      { label: 'Former dix guides pour toujours', cost: 0.2, text: 'Dix clochettes, dix guides, et des riders malvoyants qui viennent de toute l’Europe. Maialen a pris goût aux jours de congé.', out: { rep: 9, demand: [16, 7] } },
    ],
  }),
  back('star13', {
    title: 'Le colis sans adresse',
    text: 'Fatou garde un paquet depuis trois ans. Pas de nom, pas d’adresse, et l’étiquette dit seulement : « Pour l’endroit où l’on rit le plus. » Elle le pose sur ton comptoir.',
    choices: [
      { label: 'L’ouvrir avec tout le parc', text: 'Trois cents cartes postales vierges, et un mot : « Écrivez à quelqu’un. » Tout le monde a écrit. Fatou a tout livré, en onze jours.', out: { rep: 6, sat: [5, 5] } },
      { label: 'Créer la tournée des cartes', cost: 0.2, text: 'Une boîte jaune en haut de chaque piste, une carte offerte à chaque rider. La ville reçoit de la poussière et de bonnes nouvelles. Elle vient voir d’où cela tombe.', out: { demand: [24, 7], rep: 5 } },
    ],
  }),
  back('star14', {
    title: 'La troupe cherche un toit',
    text: 'Le chapiteau de Wassim part en réparation pour deux semaines. Dix-neuf artistes, une fanfare et un tigre en peluche de deux mètres attendent sur le parking.',
    choices: [
      { label: 'Leur prêter le pré', cost: 0.18, text: 'Un spectacle chaque soir. Le tigre a fait la queue à la navette, avec un forfait. Au départ de la troupe, il est resté. Il garde la caisse.', out: { demand: [26, 6], rep: 5 } },
      { label: 'Échanger le pré contre des cours', text: 'Le matin, dix-neuf artistes apprennent aux riders à tomber. Les secouristes ont ressorti le jeu de cartes.', out: { sat: [7, 6], rep: 3 } },
    ],
  }),
]
