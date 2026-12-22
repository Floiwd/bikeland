// Une histoire par saison à thème : elle n'arrive que cette année-là, et passe avant les autres.
import type { Dilemma } from './dilemmas'

export const THEME_DILEMMAS: Dilemma[] = [
  {
    id: 'an-familles', title: 'Quarante remorques à l’entrée', img: 'histoires/an-familles', once: true, priority: true, theme: 'familles',
    text: 'Quarante remorques pour enfants sont garées devant la caisse. Elles sont toutes rouges. Un père cherche la sienne depuis vingt minutes, avec méthode.',
    choices: [
      { label: 'Créer un vrai parking à remorques', cost: 0.15, text: 'Des places peintes au sol, avec un animal par place. Le père est garé au hérisson. Il est très content du hérisson.', out: { sat: [5, 7], demand: [10, 5] } },
      { label: 'Prêter des rubans de couleur', text: 'Chaque remorque a son ruban. Les enfants en ont mis partout, y compris sur le directeur.', out: { sat: [4, 5], rep: 2 } },
    ],
  },
  {
    id: 'an-shapers', title: 'Une bosse un peu grande', img: 'histoires/an-shapers', once: true, priority: true, theme: 'shapers',
    text: 'Les élèves de l’école de shape ont fini leur bosse de fin d’année. Elle fait quatre mètres de trop. Ils sont extrêmement fiers.',
    choices: [
      { label: 'La raboter avec eux', text: 'Une journée de pelle en plus et une leçon : on construit pour ceux qui roulent. La terre en trop a refait toutes tes pistes.', out: { cond: 25, rep: 2 } },
      { label: 'La garder comme belvédère', cost: 0.08, text: 'Un escalier, une rambarde, une vue superbe. Personne ne l’a jamais sautée. Tout le monde y a pique-niqué.', out: { demand: [16, 6], sat: [3, 4] } },
    ],
  },
  {
    id: 'an-dolce', title: 'La grève des chronos', img: 'histoires/an-dolce', once: true, priority: true, theme: 'dolce',
    text: 'Entre deux pistes, des riders ont tendu une dizaine de hamacs. Ils appellent ça « la troisième discipline ». Il n’y a déjà plus de place.',
    choices: [
      { label: 'Ajouter trente hamacs', cost: 0.12, text: 'La sieste de 14 h devient un rendez-vous. On entend les sauterelles, et parfois un ronflement technique.', out: { sat: [7, 7] } },
      { label: 'Organiser un championnat de lenteur', text: 'Le vainqueur a mis onze minutes à faire quarante mètres, sans poser le pied. La foule retenait son souffle, puis s’est endormie.', out: { demand: [18, 5], rep: 2 } },
    ],
  },
  {
    id: 'an-jeux', title: 'Tout le monde devant l’écran', img: 'histoires/an-jeux', once: true, priority: true, theme: 'jeux',
    text: 'La finale du championnat passe à 15 h. Tes riders veulent la voir, et rouler, et la voir encore.',
    choices: [
      { label: 'Installer un écran géant', cost: 0.2, text: 'Huit cents personnes crient au même virage, au même moment. Dans la foulée, elles veulent toutes le même virage.', out: { demand: [24, 5], sat: [3, 3] } },
      { label: 'La commenter au micro', text: 'Roger commente la course sans la voir, d’après les cris du parking. Il se trompe de vainqueur, avec un immense talent.', out: { sat: [5, 5], rep: 2 } },
    ],
  },
  {
    id: 'an-retro', title: 'Concours de fluo', img: 'histoires/an-retro', once: true, priority: true, theme: 'retro',
    text: 'Trois combinaisons fluo sont arrivées ce matin. À midi, elles sont trente. On distingue désormais le parc depuis l’autre versant.',
    choices: [
      { label: 'Élire la plus belle tenue', cost: 0.06, text: 'Le jury a demandé des lunettes de soleil. La gagnante a offert les siennes au parc : elles brillent encore dans la vitrine.', out: { demand: [18, 5], sat: [3, 4] } },
      { label: 'Louer de vieux vélos rigides', text: 'Pas de suspension, pas de freins à disque, pas de regrets. Un rider ébloui a oublié ses lunettes à la caisse. Personne n’ose les porter.', out: { money: 0.35, rep: 2 } },
    ],
  },
  {
    id: 'an-brume', title: 'La photo que tout le monde veut', img: 'histoires/an-brume', once: true, priority: true, theme: 'brume',
    text: 'Une photographe attend depuis six matins. Il lui faut la brume, le soleil et un rider au bon endroit, tous les trois en même temps.',
    choices: [
      { label: 'Lui prêter un rider tous les matins', text: 'Le neuvième matin, tout s’aligne pendant quatre secondes. La photo fait la couverture d’un magazine que même le dentiste reçoit.', out: { demand: [20, 7], rep: 3 } },
      { label: 'Ouvrir à l’aube pour tout le monde', cost: 0.1, text: 'Des dizaines de lève-tôt glissent dans la ouate. On ne les voit pas, on les entend sourire.', out: { sat: [6, 6], cond: 8 } },
    ],
  },
  {
    id: 'an-clubs', title: 'La guerre des maillots', img: 'histoires/an-clubs', once: true, priority: true, theme: 'clubs',
    text: 'Quatre clubs, quatre villages, un seul problème : deux d’entre eux ont choisi exactement le même vert. Le ton monte autour de la fontaine.',
    choices: [
      { label: 'Trancher par un relais', text: 'Le perdant change de couleur. Le perdant est magnifique en violet et ne veut plus du vert.', out: { demand: [20, 6], sat: [2, 3] } },
      { label: 'Leur offrir une teinture commune', cost: 0.1, text: 'Un accident de cuve plus tard, les quatre clubs sont orange. Ils viennent de fusionner, à l’unanimité.', out: { rep: 6 } },
    ],
  },
  {
    id: 'an-etoiles', title: 'Lequel est le critique ?', img: 'histoires/an-etoiles', once: true, priority: true, theme: 'etoiles',
    text: 'Un critique anonyme est dans le parc. L’équipe suspecte le monsieur au journal, la dame aux jumelles et, sans vraie raison, le livreur de pain.',
    choices: [
      { label: 'Traiter tout le monde comme le critique', cost: 0.15, text: 'Le livreur de pain n’a jamais été aussi bien reçu. C’était bien lui. Il a mis la note maximale.', out: { rep: 8, sat: [3, 3] } },
      { label: 'Ne rien changer', text: '« Un parc sincère, avec une poignée de porte qui grince. » L’équipe a huilé la poignée. Les habitués ont réclamé le grincement.', out: { rep: 4, demand: [8, 5] } },
    ],
  },
  {
    id: 'an-cinema', title: 'On cherche une doublure', img: 'histoires/an-cinema', once: true, priority: true, theme: 'cinema',
    text: 'Une équipe de film cherche une doublure pour la grande descente. Le chef de cascade regarde ton moniteur, puis sa perruque, puis encore ton moniteur.',
    choices: [
      { label: 'Laisser partir le moniteur deux jours', text: 'Il revient avec une fausse moustache et un vrai chèque pour le parc. Il a gardé la moustache toute la semaine.', out: { money: 0.5, sat: [2, 3] } },
      { label: 'Proposer un casting ouvert', text: 'Deux cents candidats, tous persuadés de ressembler à l’acteur. La file était plus drôle que le film.', out: { demand: [24, 5] }, risk: { chance: 0.3, text: 'Le rôle est allé à un poney. Il paraît qu’il prend mieux la lumière.', out: { demand: [12, 4], sat: [2, 3] } } },
    ],
  },
  {
    id: 'an-anciens', title: 'La table des premiers', img: 'histoires/an-anciens', once: true, priority: true, theme: 'anciens',
    text: 'Tes tout premiers riders ont réservé la grande table. Ils ont apporté un album photo, où tu es sur la page trois, en train de tomber.',
    choices: [
      { label: 'T’asseoir avec eux', text: 'Trois heures, deux desserts, et la même chute racontée de sept façons. En partant, ils t’ont laissé l’album.', out: { sat: [5, 6], rep: 3 } },
      { label: 'Leur ouvrir la piste d’origine', cost: 0.08, text: 'Ils la descendent comme à l’époque, en criant les mêmes bêtises. L’album est resté sur la table, avec un mot : « À compléter. »', out: { demand: [16, 6], sat: [3, 4] } },
    ],
  },
]
