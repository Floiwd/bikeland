// « Des nouvelles » : un mois après la fin d'une grande histoire, ses personnages repassent par le parc avec une dernière décision.
// Ces textes valent pour les deux fins : ne rien y raconter qui ne soit arrivé que dans l'une.
import type { Dilemma } from './dilemmas'
import type { GameState } from '../state'

/** Jours entre la fin d'une histoire et des nouvelles de ses personnages. */
export const NEWS_AFTER = 30
/** Toute longue histoire de TALES a ses fins ici, et sa suite ci-dessous (testé). */
export const ENDS_OF: Record<string, string[]> = {
  marthe1: ['marthe6a', 'marthe6b'], trace1: ['trace4a', 'trace4b'], pret1: ['pret5a', 'pret5b'], dernier1: ['dernier5a', 'dernier5b'],
  trou1: ['trou5a', 'trou5b'], case1: ['case5a', 'case5b'],
  'saga-lucette': ['saga-lucette4'], file1: ['file5a', 'file5b'], pot1: ['pot5a', 'pot5b'],
  'saga-radio': ['saga-radio4'], reponse1: ['reponse5a', 'reponse5b'], relais1: ['relais5a', 'relais5b'],
  'saga-bouteille': ['saga-bouteille4'], ilot1: ['ilot5a', 'ilot5b'], tambour1: ['tambour5a', 'tambour5b'],
}
export const newsId = (first: string) => 'nouvelles-' + first
/** L'histoire est finie depuis assez longtemps pour qu'on ait commencé à se demander ce qu'ils devenaient. */
export const newsReady = (s: GameState, first: string) => ENDS_OF[first].some((id) => s.totalDays - (s.content.seen[id] ?? Infinity) >= NEWS_AFTER)

const d: Pick<Dilemma, 'followUp' | 'once' | 'deed'> = { followUp: true, once: true, deed: true }
export const AFTERMATH: Dilemma[] = [
  {
    ...d, id: 'nouvelles-marthe1', title: 'Il y avait un deuxième carnet', img: 'histoires/nouvelles-marthe',
    text: 'La boulangère a déplacé le vieux pétrin. Derrière, un carnet de 1932, la même écriture. Sur la première page, Marthe a noté : « Si quelqu’un lit ceci, qu’il me dise d’abord s’il a roulé aujourd’hui. »',
    choices: [
      { label: 'Aller rouler, puis l’ouvrir', text: 'Tu as fait le sentier, la boulangère aussi. Vous avez lu assis par terre, encore essoufflés. C’est un carnet de recettes. Chacune finit par une descente.', out: { gems: 3, sat: [5, 5], rep: 3 } },
      { label: 'Faire goûter la page trois', cost: 0.03, text: 'Des petits pains aux raisins, « pour les jours où l’on a eu peur ». On les vend au départ de la plus raide. Les vendeurs ne posent aucune question.', out: { gems: 3, demand: [12, 5], sat: [3, 4] } },
    ],
  },
  {
    ...d, id: 'nouvelles-trace1', title: 'La dernière nuit d’Édith', img: 'histoires/nouvelles-trace',
    text: 'Demain, Édith ne travaille plus. Trente-quatre ans de nuits. Elle est passée ce matin, comme toujours, mais elle ne s’est pas arrêtée en bas. « Je ne sais pas à quelle heure on se lève, quand on dort. »',
    choices: [
      { label: 'Lui ouvrir le portail à neuf heures', text: 'Elle a découvert la piste en plein jour. « Il y a des couleurs ! » Elle a croisé cent personnes. La première, elle l’a soignée en 1998. Il s’en souvenait très bien.', out: { gems: 3, sat: [6, 5], rep: 3 } },
      { label: 'Lui laisser une clé, au cas où', text: 'À cinq heures et demie, le lendemain, il y avait une trace. Bien droite, bien fraîche. Et un mot : « Je me suis réveillée. Je n’allais pas gâcher ça. »', out: { gems: 3, rep: 5, sat: [3, 4] } },
    ],
  },
  {
    ...d, id: 'nouvelles-pret1', title: 'Quelqu’un a mis un antivol', img: 'histoires/nouvelles-pret',
    text: 'Un gros, tout neuf, autour d’un vélo jaune. Le râtelier s’est tu. Armande a mis ses lunettes, elle s’est penchée, elle s’est redressée. La clé est accrochée au guidon, avec un ruban.',
    choices: [
      { label: 'Lire l’étiquette', text: '« Pour qu’il se sente important, une fois. » Armande a ri jusqu’à devoir s’asseoir. On le ferme le dimanche, avec cérémonie, et on rend la clé au vélo.', out: { gems: 3, sat: [6, 5], rep: 2 } },
      { label: 'Prêter aussi l’antivol', text: 'Il a son propre carnet, maintenant. Page une : « M’a servi à attacher un cerf-volant. » Page deux : « À tenir une porte. » Personne n’a encore écrit « un vélo ».', out: { gems: 3, rep: 5, sat: [3, 4] } },
    ],
  },
  {
    ...d, id: 'nouvelles-dernier1', title: 'Honoré est en avance', img: 'histoires/nouvelles-dernier',
    text: 'Il est arrivé en bas à quatorze heures. On ne l’attendait pas avant dix-sept. Il tourne autour de la ligne, gêné. « Il n’y avait personne à saluer. Tout le monde roulait devant. J’ai peur d’avoir pris de la vitesse. »',
    choices: [
      { label: 'Redescendre avec lui, lentement', text: 'Vous avez salué onze cailloux, deux barrières et un papillon. Trois heures vingt. En bas, il a vérifié sa montre et soufflé. « Ah. Voilà. »', out: { gems: 3, sat: [6, 5], rep: 3 } },
      { label: 'Poster des gens le long de la piste', cost: 0.02, text: 'Une chaise tous les cent mètres, avec quelqu’un dessus qui a envie de parler. Le lendemain, il est rentré à la lampe. Les chaises sont restées. On s’y assoit.', out: { gems: 3, demand: [10, 5], sat: [4, 4] } },
    ],
  },
  {
    ...d, id: 'nouvelles-trou1', title: 'Félix a neuf ans', img: 'histoires/nouvelles-trou',
    text: 'Neuf ans depuis mardi. Il a posé sa cuillère sur le comptoir, bien droite. « Elle est trop petite pour ma main. » Il ne pleure pas du tout. Derrière lui, une fille de cinq ans regarde la cuillère très fort.',
    choices: [
      { label: 'Le laisser choisir', text: 'Il s’est retourné. Il a réfléchi longtemps. « Tu creuses où, toi ? » Elle a montré le ciel. Il a trouvé que c’était ambitieux, et il lui a donné la cuillère.', out: { gems: 3, sat: [6, 5], rep: 3 } },
      { label: 'Lui offrir une louche', cost: 0.01, text: 'Le cuisinier l’a choisie lui-même. Félix l’a pesée, il a creusé un petit coup pour voir. « C’est du matériel de grand. » Il a pris rendez-vous pour les dix-huit ans.', out: { gems: 3, rep: 5, sat: [3, 4] } },
    ],
  },
  {
    ...d, id: 'nouvelles-case1', title: 'Le remplaçant d’Ambroise', img: 'histoires/nouvelles-case',
    text: 'Costume gris, vingt-trois ans, et un formulaire tout neuf. C’est son premier parc. Il mesure la largeur d’un sourire, la main un peu tremblante. Ambroise, au fond, fait semblant de lire le menu.',
    choices: [
      { label: 'Le laisser se débrouiller', text: 'À la case dix-sept, il a relevé la tête. Il a regardé la piste, puis ses chaussures bien cirées. Ambroise lui a tendu un casque sans quitter le menu des yeux.', out: { gems: 3, sat: [5, 5], rep: 4 } },
      { label: 'Envoyer Ambroise l’accueillir', text: '« Jeune homme, votre règle est à l’envers. » Elle ne l’était pas. Ils sont descendus ensemble. Le formulaire est revenu avec trente-cinq cases vides, et une seule cochée.', out: { gems: 3, rep: 5, demand: [6, 4] } },
    ],
  },
  {
    ...d, id: 'nouvelles-saga-lucette', title: 'Le client de 1970', img: 'histoires/nouvelles-lucette', world: ['alpes'],
    text: 'Un monsieur attend devant le tire-fesses, un ticket à la main. Il est jauni, plié en quatre. « Il me reste une montée. J’avais dix ans, il s’est mis à pleuvoir, et le lendemain, c’était fermé. »',
    choices: [
      { label: 'Laisser Lucette poinçonner', text: 'Elle avait gardé la pince. Elle a regardé le ticket, puis lui. « Tu te retournais tout le temps, toi. » Il est monté sans se retourner. Presque.', out: { gems: 3, sat: [6, 6], rep: 3 } },
      { label: 'Lui offrir la saison', cost: 0.02, text: 'Il a refusé : une montée, c’est ce qu’il avait payé. En haut, il a changé d’avis. Il a cinquante ans de retard, dit-il, et il compte bien les rattraper.', out: { gems: 3, demand: [10, 5], rep: 3 } },
    ],
  },
  {
    ...d, id: 'nouvelles-file1', title: 'La petite nouvelle de la file', img: 'histoires/nouvelles-file', world: ['alpes'],
    text: 'Ce matin, il y a deux clientes devant la navette. Praline, et derrière elle, une génisse sur des pattes toutes neuves. Praline avance. La petite double tout le monde. Praline souffle, une fois.',
    choices: [
      { label: 'Laisser Praline faire l’éducation', text: 'La petite est retournée au bout de la file. Elle y est allée à reculons, vexée. Au troisième matin, elle a laissé passer une poussette. Théophile l’a appelée Meringue.', out: { gems: 3, sat: [6, 5], rep: 3 } },
      { label: 'Lui faire un forfait enfant', text: 'Photo de face, photo de profil, langue dans l’objectif. La caisse a coché « moins de six ans ». Elle a mangé le reçu, comme la plupart des moins de six ans.', out: { gems: 3, rep: 4, demand: [8, 4] } },
    ],
  },
  {
    ...d, id: 'nouvelles-pot1', title: 'Celui-là veut voir la mer', img: 'histoires/nouvelles-pot', world: ['alpes'],
    text: 'Sur le parking, un pot. Dedans, un petit pin parasol. Milo a lu l’étiquette tout haut : « Je suis né ici. J’aimerais voir la mer. Merci. » Il a regardé la route, qui descend. « C’est loin ? » Quatre cents kilomètres.',
    choices: [
      { label: 'Le poser deux mètres plus bas', text: 'Le lendemain, il était au rond-point. Le surlendemain, un camionneur a envoyé une photo. Milo a commencé une nouvelle carte. Il a demandé du fil bleu.', out: { gems: 3, sat: [6, 6], rep: 3 } },
      { label: 'Demander à ceux qui rentrent chez eux', text: 'Quinze voitures, quinze étapes, un sac de terreau. Neuf jours plus tard, une carte postale : du sable, un pot, et une écharpe. Il a une très belle vue.', out: { gems: 3, rep: 5, demand: [6, 4] } },
    ],
  },
  {
    ...d, id: 'nouvelles-saga-radio', title: 'Radio Coyote sans voix', img: 'histoires/nouvelles-radio', world: ['canyon'],
    text: 'Onze heures pile, et rien. Puis un souffle, trois petits coups sur le micro, et un papier qu’on froisse. Dolores a une extinction de voix. C’est la première fois en cinquante ans. Tout le canyon écoute le silence.',
    choices: [
      { label: 'Lire la météo à sa place', text: 'Elle t’a tendu la feuille de 1974. Tu as eu peur sur le mot « rafales ». Elle a levé le pouce. Trois auditeurs ont écrit : la nouvelle a du potentiel, mais elle respire trop fort.', out: { gems: 3, sat: [6, 5], rep: 3 } },
      { label: 'Laisser parler les auditeurs', text: 'Un talkie-walkie, une file, chacun son tour. Un routier a chanté. Une petite fille a souhaité bonne nuit à son cactus. Dolores écoutait, une main devant la bouche.', out: { gems: 3, demand: [10, 5], sat: [4, 4] } },
    ],
  },
  {
    ...d, id: 'nouvelles-reponse1', title: 'Les quatre-vingt-cinq ans d’Opal', img: 'histoires/nouvelles-reponse', world: ['canyon'],
    text: 'Elle a prévenu tout le monde : pas de cadeau, pas de discours, et surtout pas de surprise. Elle l’a répété trois fois, en criant, d’un bord à l’autre. Elle a aussi donné l’heure exacte.',
    choices: [
      { label: 'Crier « joyeux anniversaire » à l’heure exacte', text: 'Quatre cents voix. Un silence. « Vous êtes faux. » Un autre silence, plus long. « Recommencez. » On a recommencé onze fois, à sa demande, jusqu’à la nuit.', out: { gems: 3, sat: [6, 5], rep: 3 } },
      { label: 'Ne rien faire, comme elle l’a dit', text: 'À l’heure dite, pas un bruit. À l’heure cinq : « Il y a quelqu’un ? » Tout le parc a répondu : « Ça dépend. C’est pour quoi ? » Son rire a fait le tour du canyon.', out: { gems: 3, rep: 5, sat: [4, 4] } },
    ],
  },
  {
    ...d, id: 'nouvelles-relais1', title: 'Loretta prend trois jours', img: 'histoires/nouvelles-relais', world: ['canyon'],
    text: 'Ses premières vacances. Elle va voir la mer. Elle a laissé onze pages de consignes, dont trois sur les cygnes en serviette. « Et si quelqu’un arrive ? » Elle est restée la main sur la portière. Elle attend ta réponse.',
    choices: [
      { label: 'Promettre de faire les lits toi-même', text: 'Douze lits, trois matins. Tes cygnes ressemblaient à des bouilloires. Les clients les ont pris en photo. Elle est rentrée avec un coquillage par chambre, et n’a rien refait.', out: { gems: 3, sat: [6, 6], rep: 3 } },
      { label: 'Confier les clés aux habitués', text: 'Ils étaient neuf à la réception, tous très sérieux. Quelqu’un est arrivé à minuit. Il a été accueilli neuf fois. Il a demandé s’il était mort et si c’était le paradis.', out: { gems: 3, demand: [10, 5], sat: [4, 4] } },
    ],
  },
  {
    ...d, id: 'nouvelles-saga-bouteille', title: 'Une bouteille un peu lourde', img: 'histoires/nouvelles-bouteille', world: ['ile'],
    text: 'Elle est arrivée ce matin, si pleine qu’elle flottait à peine. Du sable, tassé jusqu’au bouchon. Et un mot de Teva : « Mon île a maintenant une pente. Voici ce qu’on a enlevé pour la faire. C’est pour vous. »',
    choices: [
      { label: 'Le verser dans la première courbe', text: 'Manoa l’a fait à genoux, grain par grain. Depuis, un petit bout de la piste vient d’ailleurs. Les riders ne le voient pas. Manoa leur dit où ralentir.', out: { gems: 3, sat: [6, 6], rep: 3 } },
      { label: 'Lui envoyer de la terre rouge', text: 'Bien tassée, bouchon ciré. Trois semaines de courant. Réponse : « Elle est dans la bosse. On roule un peu chez vous, maintenant. » Manoa a souligné « un peu ».', out: { gems: 3, rep: 5, sat: [4, 4] } },
    ],
  },
  {
    ...d, id: 'nouvelles-ilot1', title: 'Une chèvre se présente', img: 'histoires/nouvelles-ilot', world: ['ile'],
    text: 'Blanche, une tache sur l’œil, l’air de chercher quelqu’un. Le nord dit que c’est la petite-fille de Princesse. Le sud aussi. Heiata et Rosalie se regardent. Quarante ans de silence avaient commencé comme ça.',
    choices: [
      { label: 'Laisser la chèvre décider', text: 'Elle a regardé le nord, elle a regardé le sud, elle est montée dans la remorque du vélo et elle s’est couchée. Les deux villages ont applaudi, chacun croyant avoir gagné.', out: { gems: 3, sat: [6, 5], rep: 3 } },
      { label: 'Organiser une garde partagée', text: 'Le nord les jours pairs, le sud les jours impairs. Le jeudi, elle est à tout le monde. Elle s’appelle Duchesse, et elle a mangé le calendrier dès la première semaine.', out: { gems: 3, rep: 5, demand: [6, 4] } },
    ],
  },
  {
    ...d, id: 'nouvelles-tambour1', title: 'Le septième tambour', img: 'histoires/nouvelles-tambour', world: ['ile'],
    text: 'Un petit garçon arrive chaque soir avec son seau bleu et deux pompes. Il s’assoit au bout, et il attend. Hier, il a demandé à Tehani s’il y avait un temps pour lui. Elle a compté. Les six sont pris.',
    choices: [
      { label: 'Lui faire une place entre deux temps', text: 'Tout petit, juste après le sixième. Tehani a dû réécrire la fin. Il ne joue qu’un coup, il le prépare toute la journée, et on n’entend que lui.', out: { gems: 3, sat: [6, 6], rep: 3 } },
      { label: 'Lui confier le premier coup', text: 'Maintenant, personne ne commence avant lui. Il prend son temps. Il regarde la mer, il regarde les riders, il lève sa pompe. L’île entière retient son souffle.', out: { gems: 3, rep: 5, sat: [4, 4] } },
    ],
  },
]
