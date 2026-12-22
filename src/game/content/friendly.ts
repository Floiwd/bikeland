// Après la huitième victoire, Mega Ride n'est plus un rival : on continue de se mesurer, pour rire, et il demande conseil.
import type { Ploy } from './ploys'

export const FRIEND_REST = 5 // jours de calme entre deux matchs amicaux
export const FRIEND_GEMS = { won: 3, lost: 1, advice: 2 }

/** Ses invitations, par terrain, dans l'ordre de DUEL_KINDS. */
export const FRIEND_BOASTS: string[][] = [
  ['On compte encore les voitures ? J’ai gardé le compteur. Il me manque, quand il ne tourne pas.', 'Celui qui perd offre le café à la file de l’autre. J’ai déjà acheté le café, je me connais.', 'J’ai dit à mes visiteurs d’aller aussi chez toi. Je me rends compte que ce n’est pas malin.'],
  ['Concours de sourires, comme avant. Les miens ne sont plus fournis avec le forfait. Ils viennent tout seuls.', 'Mon équipe a demandé une revanche. C’est la première fois qu’elle demande quelque chose en riant.', 'Une semaine de bonne humeur. J’ai enlevé mon badge « Directeur ». Déjà deux points de gagnés.'],
  ['À la fin de la semaine, on additionne les deux caisses et on compare quand même. Par habitude.', 'Le perdant porte la cravate de l’autre. Tu n’en as pas ? Alors je t’en prête une, au cas où.', 'Mon comptable trouve ces matchs « peu sérieux ». Je l’ai emmené rouler. Il compte les points.'],
]
/** Un mot après chaque match, qui change à chaque fois. */
export const FRIEND_WON = [
  'Encore toi. Je t’applaudis, et cette fois personne ne me l’a demandé.',
  'Perdu ! J’ai raconté ta victoire à mes visiteurs. Ils ont pris ton adresse. Zut.',
  'Tu gagnes. J’ai mis ta photo dans le hall, à la place de la mienne. On voit enfin quelqu’un sourire.',
  'Bien joué. J’ai servi les burgers aux deux équipes. J’en ai mangé trois, pour me consoler de rien du tout.',
  'Battu d’un cheveu. Il est à moi, je l’ai retrouvé sur le classement.',
  'Mes shapers ont fêté ta victoire. Je n’ai pas osé leur demander pourquoi. Je crois qu’ils t’aiment bien. Moi aussi.',
]
export const FRIEND_LOST = [
  'J’ai gagné ! J’ai voulu crier dans le micro, et puis j’ai pensé à toi, et j’ai juste sonné la cloche.',
  'Gagné. C’est moins drôle que prévu : j’avais préparé un très beau discours de perdant.',
  'Victoire de Mega Ride. Je t’envoie un tee-shirt. Il n’y a rien écrit dessus, il est seulement confortable.',
  'Cette fois, c’est moi. J’ai fait comme tu m’avais dit. Donc, au fond, c’est un peu toi.',
  'J’ai gagné, et mon équipe m’a porté en triomphe sur quatre mètres. Ensuite, on m’a posé.',
  'Une victoire chacun, ou presque. On devrait compter en burgers, ce serait plus juste.',
]
/** Il demande conseil : trois problèmes par terrain, et les trois idées proposées sont leurs solutions. `plan` : ce qui arrive avec une autre idée. */
export const ADVICE: Ploy[][] = [
  [
    { rumour: 'Mes visiteurs arrivent tous à dix heures. À dix heures cinq, je n’ai plus de parking, ni de voix.', answer: 'Étaler les navettes sur la matinée', win: 'Une navette par demi-heure, et tout le monde se gare sans crier. Il a retrouvé sa voix. Il s’en sert pour te remercier.', plan: 'Bonne idée, mais ils sont toujours venus à dix heures. Il aurait fallu étaler les navettes.' },
    { rumour: 'J’ai une piste formidable, derrière la butte. Personne ne la trouve. Moi non plus, hier.', answer: 'Planter des panneaux en bois', win: 'Trois panneaux, une flèche, zéro néon. La piste est pleine, et lui retrouve enfin la sortie.', plan: 'C’était gentil, mais la piste est toujours perdue. Il lui fallait des panneaux.' },
    { rumour: 'Les familles s’arrêtent à l’entrée, voient ma piste noire, et repartent sur la pointe des pieds.', answer: 'Ouvrir une piste pour débuter', win: 'Une pente toute douce, avec deux bosses polies. Une fillette de cinq ans l’a jugée « presque trop facile ». Il l’a embauchée comme testeuse.', plan: 'Les familles ont trouvé cela charmant, puis elles ont revu la piste noire. Il leur fallait une pente pour débuter.' },
  ],
  [
    { rumour: 'Ils sourient en haut, plus du tout en bas. En bas, il y a vingt minutes de queue pour remonter.', answer: 'Installer des musiciens dans la file', win: 'Un accordéon, une guitare, et la file chante. Certains refont la queue sans même prendre leur vélo.', plan: 'La file était toujours aussi longue, et toujours aussi muette. Il aurait fallu de la musique.' },
    { rumour: 'On m’a écrit : “Beau parc, nulle part où s’asseoir.” Pourtant, j’ai quatorze écrans.', answer: 'Échanger un écran contre dix bancs', win: 'Dix bancs, tous occupés, et personne ne regarde les treize autres écrans. Il va en échanger encore un.', plan: 'Les gens étaient ravis, debout. Il leur fallait des bancs.' },
    { rumour: 'Mon équipe est épuisée. Hier, quelqu’un a souhaité une bonne journée à un poteau.', answer: 'Offrir un vrai jour de repos à chacun', win: 'Ils sont revenus reposés, avec des gâteaux. Le poteau a reçu des excuses.', plan: 'L’équipe a dit merci en bâillant. Elle avait surtout besoin de dormir.' },
  ],
  [
    { rumour: 'Mon snack vend des glaces. Le jour où tout le monde grelotte, il vend encore des glaces.', answer: 'Ajouter une soupe à la carte', win: 'La marmite était vide à midi. Une visiteuse a demandé la recette. C’était la tienne, il l’a dit.', plan: 'C’était malin, mais au snack, on grelotte toujours. Une soupe aurait suffi.' },
    { rumour: 'Je loue trente vélos le matin. Le soir, il m’en revient vingt-huit, dont neuf en morceaux.', answer: 'Embaucher quelqu’un à l’atelier', win: 'Les neuf roulent de nouveau, et on a retrouvé les deux autres : ils attendaient derrière l’atelier, un petit mot sur la selle.', plan: 'Les morceaux sont restés des morceaux. Il lui fallait quelqu’un à l’atelier.' },
    { rumour: 'Personne n’achète ma peluche. Elle a de trop grands yeux. Le soir, j’ai l’impression qu’elle me suit.', answer: 'La faire redessiner par des enfants', win: 'La nouvelle a trois roues, un seul œil et une cape. Tout est vendu. Il a gardé l’ancienne, « pour ne pas la vexer ».', plan: 'La peluche est toujours en rayon, et elle regarde toujours. Des enfants l’auraient mieux dessinée.' },
  ],
]
