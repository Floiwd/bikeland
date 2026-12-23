// Décisions liées à un bâtiment : chaque construction amène sa propre histoire.
import type { Dilemma } from './dilemmas'

export const BUILDING_DILEMMAS: Dilemma[] = [
  {
    id: 'glace-parfum', title: 'Un parfum à inventer', img: 'histoires/glacier', needs: 'glacier', months: [1, 2, 3, 4], once: true,
    text: 'Le glacier veut lancer un parfum maison. Il hésite entre une valeur sûre et une idée venue d’un enfant de six ans.',
    choices: [
      { label: 'Myrtille du coin', cost: 0.05, text: 'Simple et très bon. La file ne désemplit pas de l’après-midi.', out: { sat: [4, 4], money: 0.1 } },
      { label: 'Terre de piste (chocolat, biscuit)', cost: 0.08, text: 'Servie dans un petit casque. Tout le monde la photographie avant de la manger.', out: { demand: [15, 4], then: ['glace-parfum2', 7] }, risk: { chance: 0.3, text: 'Le nom fait fuir les parents. Les bacs repartent presque pleins.', out: { sat: [-2, 2] } } },
    ],
  },
  {
    id: 'glace-parfum2', title: 'La glace qui voyage', img: 'histoires/glacier', followUp: true, once: true,
    text: 'Une chaîne de magasins veut vendre la « Terre de piste » dans toute la région, avec le nom du parc sur le pot.',
    choices: [
      { label: 'Vendre la recette', text: 'Le chèque est joli. La glace du supermarché, un peu moins.', out: { money: 1.2, rep: -1 } },
      { label: 'La garder pour le parc', text: 'Il faut venir ici pour la goûter, et les gens viennent.', out: { rep: 4, demand: [12, 5] } },
    ],
  },
  {
    id: 'photo-chute', title: 'La photo de trop', img: 'histoires/photochute', needs: 'photo',
    text: 'Le studio a saisi une chute magnifique : le rider, le vélo et la chaussure partent dans trois directions. Personne n’est blessé.',
    choices: [
      { label: 'Lui demander son accord', text: 'Il éclate de rire et signe tout de suite. Il veut même le poster.', out: { demand: [12, 3], rep: 1 }, risk: { chance: 0.35, text: 'Il préfère oublier. Tu lui offres le tirage et l’affaire s’arrête là.', out: { rep: 2 } } },
      { label: 'L’afficher sans demander', text: 'La photo fait rire tout le parc, sauf une personne, qui a un avocat.', out: { demand: [15, 2], rep: -5, money: -0.4 } },
      { label: 'L’effacer', text: 'Le photographe soupire. Le rider ne saura jamais.', out: { rep: 1 } },
    ],
  },
  {
    id: 'airbag-record', title: 'Premier backflip', img: 'histoires/airbag', needs: 'airbag', once: true,
    text: 'Inès, 14 ans, s’entraîne sur l’airbag depuis des semaines. Aujourd’hui, elle veut poser son premier backflip sur la terre.',
    choices: [
      { label: 'Lui prêter un coach', cost: 0.12, text: 'Encore vingt essais sur l’airbag, puis elle le pose. Tout le bas de piste hurle.', out: { rep: 5, demand: [12, 3], then: ['airbag-record2', 9] } },
      { label: 'Lui demander d’attendre', text: 'Elle boude une heure, puis retourne s’entraîner. Sa mère te remercie discrètement.', out: { rep: 2 } },
    ],
  },
  {
    id: 'airbag-record2', title: 'Inès cherche un club', img: 'histoires/airbag', followUp: true, once: true,
    text: 'Depuis son backflip, douze ados réclament un entraînement. Inès propose de monter une équipe aux couleurs du parc.',
    choices: [
      { label: 'Financer les maillots', cost: 0.3, text: 'L’équipe s’appelle « Les Retournés ». Leurs parents mangent sur place tous les mercredis.', out: { demand: [15, 8], gems: 5, flag: 'equipe' } },
      { label: 'Prêter le créneau du mercredi', text: 'Pas de maillots, mais une bande de fidèles.', out: { demand: [7, 6] } },
    ],
  },
  {
    id: 'scene-programme', title: 'Qui jouera ce week-end ?', img: 'histoires/groupes', needs: 'scene', weather: ['soleil', 'nuageux'],
    text: 'Deux groupes sont libres. Le premier fait du folk tranquille. Le second s’appelle « Pignon Fixe » et demande une prise de 32 ampères.',
    choices: [
      { label: 'Le folk tranquille', cost: 0.1, text: 'Les gens restent dîner, les enfants s’endorment sur les tables.', out: { sat: [5, 3], money: 0.15 } },
      { label: 'Pignon Fixe', cost: 0.2, text: 'Le son porte jusqu’au village. Le village monte voir, et reste.', out: { demand: [25, 2] }, risk: { chance: 0.35, text: 'Le son porte jusqu’à la gendarmerie. Fin du concert au troisième morceau.', out: { demand: [8, 1], rep: -3 } } },
      { label: 'Scène ouverte', text: 'Un moniteur sort une flûte. C’est étonnamment bien.', out: { sat: [3, 2] } },
    ],
  },
  {
    id: 'musee-don', title: 'Un vélo dans une bâche', img: 'histoires/prototype', needs: 'musee', once: true,
    text: 'Une vieille dame apporte le vélo de son mari : un prototype de 1981 soudé dans leur garage. Elle voudrait qu’il serve à quelque chose.',
    choices: [
      { label: 'Le restaurer et l’exposer', cost: 0.3, text: 'Il trône à l’entrée, avec une photo du garage. Elle vient le voir chaque dimanche.', out: { rep: 6, sat: [4, 5], then: ['musee-don2', 8] } },
      { label: 'L’exposer tel quel', text: 'La rouille a son charme. Elle est contente, et c’est ce qui compte.', out: { rep: 3 } },
      { label: 'Lui conseiller un collectionneur', text: 'Elle en tire un bon prix et t’envoie une carte de vœux.', out: { rep: 1 } },
    ],
  },
  {
    id: 'musee-don2', title: 'L’expert a appelé', img: 'histoires/prototype', followUp: true, once: true,
    text: 'Le prototype de 1981 serait l’un des trois premiers vélos de descente au monde. Un musée étranger propose de l’emprunter un mois.',
    choices: [
      { label: 'Le prêter', text: 'Il revient avec une plaque et le nom de ton parc en quatre langues.', out: { gems: 8, demand: [15, 6] } },
      { label: 'Le garder au parc', text: 'Les passionnés font le voyage pour le voir ici.', out: { demand: [18, 4], money: 0.3 } },
    ],
  },
  {
    id: 'resto-critique', title: 'Un client qui prend des notes', img: 'histoires/critique', needs: 'resto',
    text: 'Table 7, un homme seul goûte tout et écrit beaucoup. Le chef est persuadé que c’est un critique gastronomique.',
    choices: [
      { label: 'Sortir le grand jeu', cost: 0.15, text: 'C’en était un. Son article parle de « la meilleure tartiflette servie à des gens couverts de boue ».', out: { rep: 5, demand: [15, 4] }, risk: { chance: 0.45, text: 'C’était un professeur qui corrigeait des copies. Il a très bien mangé.', out: { sat: [2, 1] } } },
      { label: 'Le servir comme les autres', text: 'Il repart content, sans dire qui il était.', out: { rep: 1 } },
    ],
  },
  {
    id: 'resto-surplus', title: 'Trente parts de trop', img: 'histoires/surplus', needs: 'resto',
    text: 'La pluie a fait annuler un groupe et le chef a trente repas prêts sur les bras.', weather: ['pluie', 'orage'],
    choices: [
      { label: 'Les offrir aux riders trempés', text: 'Une soupe chaude pour chacun, et une salle pleine de gens qui fument de vapeur.', out: { sat: [7, 2], rep: 2 } },
      { label: 'Les vendre à moitié prix', text: 'Tout part en vingt minutes.', out: { money: 0.15 } },
    ],
  },
  {
    id: 'tyro-mamie', title: 'Quatre-vingts ans aujourd’hui', img: 'histoires/mamie', needs: 'tyrolienne', once: true,
    text: 'Odile fête ses 80 ans et veut faire la tyrolienne. Sa famille est contre, son cardiologue est pour.',
    choices: [
      { label: 'L’équiper et l’applaudir', text: 'Elle crie de joie du début à la fin, puis demande à recommencer sans les mains.', out: { rep: 4, demand: [14, 4], then: ['odile2', 24] } },
      { label: 'Fermer pour elle et sa famille', cost: 0.12, text: 'Toute la famille y passe, le gendre en dernier et les yeux fermés.', out: { rep: 6, sat: [3, 2], then: ['odile2', 24] } },
      { label: 'Refuser poliment', text: 'Elle te regarde longuement. Tu te sens tout petit.', out: { rep: -2 } },
    ],
  },
  {
    id: 'observatoire-lampes', title: 'Trop de lumière', img: 'histoires/nuit', needs: 'observatoire',
    text: 'Aïssatou a compté les étoiles visibles : il en manque deux mille. Les lampes du parking les effacent. Elle demande une soirée dans le noir complet.',
    choices: [
      { label: 'Tout éteindre un soir', text: 'Le parc a disparu, et le ciel est arrivé d’un coup. Personne n’a trouvé sa voiture avant minuit. Personne n’a cherché.', out: { sat: [7, 4], rep: 4 } },
      { label: 'Poser des lampes orientées vers le sol', cost: 0.18, text: 'On voit ses pieds et la Voie lactée. Les papillons de nuit ont envoyé, à leur façon, des remerciements.', out: { rep: 7, demand: [10, 6] } },
    ],
  },
  {
    id: 'observatoire-comete', title: 'Une comète sans nom', img: 'histoires/nuitclaire', needs: 'observatoire', once: true,
    text: 'Une petite tache floue bouge un peu chaque nuit dans le télescope. Aïssatou a vérifié onze fois : personne ne l’a encore signalée. Il faut lui trouver un nom.',
    choices: [
      { label: 'Lui donner le nom du parc', text: 'L’union des astronomes a accepté. Elle repassera dans quatre cent douze ans. Il faudra garder les pistes en état.', out: { rep: 8, demand: [18, 6], then: ['comete2', 30] } },
      { label: 'Laisser choisir les enfants de l’école', text: 'Elle s’appelle donc « Pouêt ». C’est officiel, c’est imprimé, et Aïssatou l’annonce avec un sérieux admirable.', out: { sat: [8, 6], gems: 10, then: ['comete2', 30] } },
    ],
  },
  {
    id: 'spa-panne', title: 'Le jacuzzi est froid', img: 'histoires/chaudiere', needs: 'spa',
    text: 'La chaudière du spa a lâché. Le technicien peut venir tout de suite au tarif urgence, ou demain au tarif normal.',
    choices: [
      { label: 'Tarif urgence', cost: 0.25, text: 'L’eau fume de nouveau à 16 h. Personne n’a rien vu.', out: { sat: [3, 2] } },
      { label: 'Attendre demain', cost: 0.1, text: 'Le spa reste fermé, avec un mot d’excuse sur la porte.', out: { sat: [-3, 1] } },
      { label: 'Lancer le « bain nordique »', text: 'Eau glacée, récupération musculaire : les pros adorent, et c’est le même bassin.', out: { demand: [8, 2] }, risk: { chance: 0.4, text: 'Le premier client a crié si fort que la navette s’est arrêtée.', out: { sat: [-4, 1], rep: -1 } } },
    ],
  },
  {
    id: 'telecabine-pub', title: 'Des cabines à décorer', img: 'histoires/cabinepeinte', needs: 'telecabine', once: true,
    text: 'Une banque veut couvrir les cabines de publicité. L’école du village propose de les faire peindre par les élèves.',
    choices: [
      { label: 'La banque', text: 'Le contrat tombe tous les mois. Les cabines sont grises.', out: { money: 1.5, sat: [-2, 5] } },
      { label: 'Les élèves', cost: 0.1, text: 'Il y a la cabine dragon, la cabine fromage et une cabine que personne ne comprend. Les familles attendent leur préférée.', out: { rep: 5, demand: [15, 6], then: ['cabines2', 26] } },
    ],
  },
  {
    id: 'telecabine-bloquee', title: 'Coincés à douze mètres', img: 'histoires/cabine', needs: 'telecabine', weather: ['orage', 'pluie', 'nuageux'],
    text: 'La télécabine s’est arrêtée par sécurité. Huit personnes attendent là-haut depuis dix minutes. Aucun danger, mais le moral baisse.',
    choices: [
      { label: 'Leur parler à l’interphone', text: 'Tu racontes l’histoire du parc. À la remise en route, ils réclament la fin.', out: { rep: 3 } },
      { label: 'Offrir le forfait et le goûter', cost: 0.1, text: 'Ils redescendent avec le sourire et une bonne anecdote.', out: { rep: 4, sat: [2, 2] } },
      { label: 'Attendre que ça passe', text: 'Ils ont eu le temps d’écrire huit avis.', out: { rep: -5 } },
    ],
  },
  {
    id: 'ecole-peur', title: 'Tom ne veut plus descendre', img: 'histoires/peur', needs: 'ecole',
    text: 'Au milieu d’un cours, Tom, 9 ans, s’est assis au bord de la piste. Le groupe attend et le moniteur te demande quoi faire.',
    choices: [
      { label: 'Descendre à pied avec lui', text: 'Vous parlez de dinosaures jusqu’en bas. Le lendemain, il redemande un cours.', out: { rep: 4 } },
      { label: 'Lui payer un cours particulier', cost: 0.08, text: 'Une heure plus tard, il double son moniteur. Ses parents réservent la semaine.', out: { rep: 3, money: 0.2 } },
    ],
  },
  {
    id: 'camping-guitare', title: 'Une guitare à deux heures du matin', img: 'histoires/guitare', needs: 'camping', months: [1, 2, 3, 4],
    text: 'Au camping, un groupe chante tous les soirs. Les tentes voisines ont des cernes, mais connaissent maintenant toutes les paroles.',
    choices: [
      { label: 'Couvre-feu à 22 h', text: 'Le silence revient. On entend enfin les grenouilles, qui chantent aussi.', out: { sat: [3, 3] } },
      { label: 'Installer un feu de camp à l’écart', cost: 0.08, text: 'Les chanteurs ont leur coin, les dormeurs aussi, et chacun change de camp selon la soirée.', out: { sat: [5, 4], demand: [6, 4] } },
      { label: 'Ne rien dire', text: 'Quatre tentes sont parties avant le petit déjeuner.', out: { rep: -3 } },
    ],
  },
  {
    id: 'boutique-collection', title: 'Le maillot du parc', img: 'histoires/maillots', needs: 'boutique', once: true, level: 4,
    text: 'La boutique veut sortir un maillot officiel. Il faut décider combien en commander avant ce soir.',
    choices: [
      { label: 'Une petite série numérotée', cost: 0.2, text: 'Épuisé en un jour. Le numéro 1 est accroché dans l’atelier.', out: { money: 0.4, rep: 2, then: ['maillot2', 35] } },
      { label: 'Voir grand', cost: 0.5, text: 'On voit ton maillot dans toute la région.', out: { money: 1.1, demand: [10, 6], then: ['maillot2', 35] }, risk: { chance: 0.4, text: 'Le logo est imprimé à l’envers. Tout part en solde, et devient culte malgré toi.', out: { money: 0.2, demand: [6, 3] } } },
      { label: 'Attendre la saison prochaine', text: 'La vendeuse garde le dessin au mur. On le lui réclame déjà.', out: { rep: 1 } },
    ],
  },
  {
    id: 'pumptrack-ages', title: 'Bouchon au pumptrack', img: 'histoires/pumpages', needs: 'pumptrack',
    text: 'Les ados tournent trop vite pour les petits, et les petits tournent trop lentement pour les ados.',
    choices: [
      { label: 'Des créneaux par âge', text: 'Un panneau, deux horaires, plus une larme.', out: { sat: [4, 3] } },
      { label: 'Un tournoi en duo grand-petit', cost: 0.06, text: 'Chaque ado entraîne son petit coéquipier. Certains se donnent rendez-vous la semaine suivante.', out: { rep: 3, demand: [10, 3] } },
    ],
  },
]
