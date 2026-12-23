// Les groupes fidèles : après sa troisième visite réussie, chaque groupe revient une fois avec une proposition.
import { LETTERS } from './letters'
import type { Dilemma } from './dilemmas'

// Les propositions qui ont leur propre scène ; les autres gardent celle de la lettre du groupe.
const SCENES: Record<string, string> = {
  equipe: 'histoires/valise', colonie: 'histoires/chorale', secouristes: 'histoires/victime',
  aines: 'histoires/raymond', guides: 'histoires/piolet', croisiere: 'histoires/commandant',
}

const ask = (group: string, d: Omit<Dilemma, 'id' | 'img' | 'once' | 'followUp' | 'group'>): Dilemma => ({ id: 'fidele-' + group, img: SCENES[group] ?? LETTERS[group].img, once: true, followUp: true, group, ...d })

export const GROUP_DILEMMAS: Dilemma[] = [
  ask('scolaire', {
    title: 'La piste dessinée en classe',
    text: 'La classe de CM1 a dessiné la piste de ses rêves : deux loopings, un dragon et un distributeur de frites. La maîtresse demande si « quelque chose » est faisable.',
    choices: [
      { label: 'Sculpter le dragon', cost: 0.15, text: 'Le dragon est en bois, long de quatre mètres, et légèrement de travers, comme sur le dessin. Les enfants ont trouvé son nom en une seconde : Kevin.', out: { demand: [18, 7], rep: 3 } },
      { label: 'Exposer les dessins à la caisse', text: 'Vingt-quatre dessins, vingt-quatre familles venues vérifier que le leur était bien placé.', out: { demand: [10, 4], rep: 3 } },
    ],
  }),
  ask('club', {
    title: 'Le vestiaire du club',
    text: 'Le club régional aimerait laisser ses affaires ici entre deux sorties. Le président parle d’« un petit coin ». Le trésorier, lui, a déjà mesuré.',
    choices: [
      { label: 'Leur aménager un vrai local', cost: 0.18, text: 'Ils ont posé des étagères, une coupe de 1994 et une odeur. Ils sont chez eux.', out: { demand: [16, 9] } },
      { label: 'Leur prêter une armoire', text: 'Trente et un maillots dans une armoire prévue pour six. Elle ferme si deux personnes s’assoient dessus.', out: { sat: [3, 5], rep: 3 } },
    ],
  }),
  ask('famille', {
    title: 'La recette de tante Odile',
    text: 'Tante Odile veut transmettre sa tarte aux myrtilles au parc, « avant que Gérard ne la donne à n’importe qui ». Elle exige seulement qu’on ne touche pas au sucre.',
    choices: [
      { label: 'Organiser un goûter géant', cost: 0.12, text: 'Deux cents parts en une heure. L’oncle Gérard a repris trois fois du dessert en disant qu’il en avait mangé de meilleures.', out: { sat: [6, 5], rep: 3 } },
      { label: 'Garder la recette dans le coffre', text: 'Le secret attire les curieux. On a surpris deux pâtissiers près de la caisse, en tenue de vélo toute neuve.', out: { demand: [14, 5] } },
    ],
  }),
  ask('entreprise', {
    title: 'La réunion du vendredi',
    text: 'L’entreprise voudrait tenir une réunion par mois dans la navette. Le directeur trouve que « dans les virages, les gens vont droit au but ».',
    choices: [
      { label: 'Leur réserver la navette de neuf heures', text: 'La réunion dure désormais le temps de la montée. Trois autres entreprises ont appelé.', out: { money: 0.25, demand: [8, 5] } },
      { label: 'Proposer plutôt un pique-nique', text: 'Personne n’a parlé de travail, sauf le directeur, qui parlait à un écureuil. L’équipe trouve l’année excellente.', out: { sat: [5, 5], rep: 3 } },
    ],
  }),
  ask('agence', {
    title: 'La photo de couverture',
    text: 'L’agence prépare son nouveau catalogue. Le photographe demande un ciel bleu, un rider souriant et, si possible, un aigle. Il est là jusqu’à ce soir.',
    choices: [
      { label: 'Tout préparer pour lui', cost: 0.14, text: 'Pistes ratissées, casques lustrés, sourire répété. L’aigle est venu tout seul et a volé le sandwich du photographe. C’est la couverture.', out: { demand: [24, 7], cond: 10 } },
      { label: 'Le laisser se promener', text: 'Il a choisi une photo du mécano qui bâille devant l’aube. Le catalogue n’a jamais été aussi demandé.', out: { demand: [14, 6] } },
    ],
  }),
  ask('equipe', {
    title: 'Le quatrième athlète',
    text: 'Le quatrième athlète de l’équipe nationale est revenu avec une valise. Il propose de s’entraîner ici et d’aider le matin. Son entraîneuse n’est pas au courant.',
    choices: [
      { label: 'L’accueillir pour deux semaines', text: 'Il ouvre les pistes à l’aube, à une vitesse que l’équipe préfère ne pas regarder. Tout est impeccable à neuf heures.', out: { cond: 25, demand: [12, 6] } },
      { label: 'Appeler l’entraîneuse', text: '« Je sais, dit-elle. J’ai la chambre d’à côté. » Elle donne une leçon publique pour s’excuser du dérangement.', out: { rep: 5, sat: [3, 4] } },
    ],
  }),
  ask('colonie', {
    title: 'Le dix-neuvième couplet',
    text: 'La colonie veut enregistrer sa chanson sur le parc, avec un vrai micro. Il manque un couplet. Les enfants insistent pour que ce soit toi qui le chantes.',
    choices: [
      { label: 'Chanter', text: 'Tu as chanté. Tu as même déraillé. Les enfants ont crié « encore ». La vidéo tourne dans toute la région, et ta voix aussi.', out: { demand: [20, 6] } },
      { label: 'Envoyer le mécano', text: 'Voix de baryton, larme à l’œil, silence dans l’atelier. Il était dans une chorale. Personne ne le savait.', out: { sat: [5, 5], rep: 3 } },
    ],
  }),
  ask('aines', {
    title: 'Raymond veut être moniteur',
    text: 'Raymond, soixante-dix-huit ans, trouve que les débutants freinent mal. Il propose de leur montrer, gratuitement, le jeudi, à la place du loto.',
    choices: [
      { label: 'Lui confier le jeudi', text: 'Il appelle tout le monde « jeune homme », y compris les grands-mères. On n’a jamais aussi bien freiné sur la verte.', out: { sat: [5, 7], rep: 4 } },
      { label: 'Créer un cours pour aînés', cost: 0.1, text: 'Dix-huit inscrits la première semaine. Le club de pétanque a envoyé un observateur, qui n’est jamais reparti.', out: { demand: [16, 7] } },
    ],
  }),
  ask('celibataire', {
    title: 'Le tutu porte-bonheur',
    text: 'Le tutu rose est revenu par la poste, lavé et repassé. Un mot l’accompagne : « Il a vu deux mariages. Il faut qu’il continue. »',
    choices: [
      { label: 'Lancer la descente en tutu', cost: 0.1, text: 'Quatre-vingts participants, dont le maire. Le photographe a demandé une pause pour s’essuyer les yeux.', out: { demand: [24, 5] } },
      { label: 'Le prêter aux futurs mariés', text: 'Un cahier de réservations a été ouvert. Le tutu est pris jusqu’en septembre.', out: { rep: 4, sat: [3, 5] } },
    ],
  }),
  ask('secouristes', {
    title: 'Former toute l’équipe',
    text: 'Les secouristes offrent une journée de formation à l’équipe du parc. Il faut seulement un volontaire pour jouer la victime, longtemps, et sans se plaindre.',
    choices: [
      { label: 'Former tout le monde', cost: 0.1, text: 'Chacun sait maintenant faire un bandage. Le mécano en porte onze. Les familles, elles, se sentent bien entourées.', out: { rep: 7, sat: [3, 5] } },
      { label: 'Jouer la victime toi-même', text: 'Quatre heures sur un brancard, face au ciel. Tu as enfin remarqué une branche dangereuse, trois panneaux tordus et un très beau nuage.', out: { cond: 18, rep: 3 } },
    ],
  }),
  ask('handisport', {
    title: 'La première leçon',
    text: 'L’école de fauteuil tout-terrain ouvre bientôt. Inès cherche un lieu pour la toute première leçon. Elle n’a visité qu’un seul endroit : ici.',
    choices: [
      { label: 'Élargir les départs de piste', cost: 0.2, text: 'Un mètre de plus à chaque portillon, et sept élèves au départ. Inès est partie devant. Il a fallu lui rappeler que c’était une leçon.', out: { rep: 8, demand: [12, 7] } },
      { label: 'Leur offrir une matinée au calme', text: 'Pistes réservées jusqu’à dix heures. À dix heures cinq, les autres riders applaudissaient encore au bord du chemin.', out: { rep: 5, sat: [4, 4] } },
    ],
  }),
  ask('guides', {
    world: ['alpes'], title: 'Le piolet et le casque',
    text: 'Le plus ancien des guides propose d’emmener un petit groupe voir le lever du soleil au sommet, puis de redescendre à vélo. Départ : trois heures et demie du matin.',
    choices: [
      { label: 'Ouvrir l’aube des guides', cost: 0.12, text: 'Vingt personnes, une thermos, et un soleil très ponctuel. En bas, à sept heures, personne n’avait envie de parler ni de rentrer.', out: { demand: [18, 6], rep: 4 } },
      { label: 'Y aller seul avec lui', text: 'Il n’a dit que deux phrases de toute la montée. Tu les as notées. L’équipe trouve que tu es plus calme depuis.', out: { sat: [5, 6] } },
    ],
  }),
  ask('fouilles', {
    world: ['canyon'], title: 'Le petit fossile grognon',
    text: 'L’équipe de fouilles cherche où montrer le fossile qui porte le nom du parc. Le musée de la ville est intéressé. Le fossile, lui, a toujours l’air fâché.',
    choices: [
      { label: 'Lui construire une vitrine ici', cost: 0.16, text: 'Les enfants imitent sa grimace devant la vitre. On vend déjà plus de photos de lui que de toi.', out: { demand: [20, 7] } },
      { label: 'Le confier au musée', text: 'Le nom du parc est gravé sur une plaque en laiton, au rez-de-chaussée, entre un mammouth et la sortie.', out: { rep: 6, gems: 4 } },
    ],
  }),
  ask('croisiere', {
    world: ['ile'], title: 'Le commandant descend à terre',
    text: 'Le commandant n’a pas quitté son navire depuis onze ans. Il demande, tout bas, s’il existe une piste où l’on ne tangue pas.',
    choices: [
      { label: 'L’accompagner sur la verte', text: 'Il a tenu son guidon comme une barre de navire et annoncé chaque virage. L’escale est désormais inscrite au programme de l’année.', out: { demand: [18, 7] } },
      { label: 'Organiser une fête sur le quai', cost: 0.15, text: 'Lampions, guitare, vélos alignés. Le bateau est parti avec deux heures de retard et a salué trois fois à la corne.', out: { sat: [5, 5], rep: 5 } },
    ],
  }),
]
