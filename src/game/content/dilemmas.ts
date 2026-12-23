// Décisions : de petites histoires de la vie du parc, avec un choix et des conséquences.
import { toldHere } from './wordsHere'
import { PISTES, WORLD_ID, type BuildingId, type Weather, type WorldId } from '../data'
import type { GameState } from '../state'
import { isBuilt, monthIndex, parkLevel } from '../sim'
import { STORY_LENGTH, addJournal, count } from './state'
import { souvenirOf, type Souvenir } from './souvenirs'
import { BUILDING_DILEMMAS } from './buildingDilemmas'
import { MORE_BUILDING_DILEMMAS } from './buildingDilemmas2'
import { TRAIL_DILEMMAS } from './trailDilemmas'
import { MOUNTAIN_SAGAS } from './mountainSagas'
import { LONG_DILEMMAS } from './longDilemmas'
import { LIFE_DILEMMAS } from './lifeDilemmas'
import { RACE_DILEMMAS } from './raceDilemmas'
import { WORLD_DILEMMAS } from './worldDilemmas'
import { TEAM_DILEMMAS } from './teamDilemmas'
import { SEQUEL_DILEMMAS } from './sequelDilemmas'
import { MARTHE_DILEMMAS } from './martheDilemmas'
import { TRACE_DILEMMAS } from './traceDilemmas'
import { CROSSED_DILEMMAS, LOAN_DILEMMAS } from './loanDilemmas'
import { LAST_DILEMMAS } from './lastDilemmas'
import { HOLE_DILEMMAS } from './holeDilemmas'
import { BOX_DILEMMAS } from './boxDilemmas'
import { FAR_FIRSTS, FAR_STORIES } from './farStories'
import { AFTERMATH } from './aftermath'
import { FAR_STORIES_2 } from './farStories2'
import { MARGAUX_DILEMMAS } from './margauxDilemmas'
import { noteChoice } from './recall'
import { openPardon } from './pardons'
import { FIRSTS, FIRST_DAY, FIRST_DILEMMAS } from './firstDilemmas'
import { RESTARTS, RESTART_DILEMMAS } from './restartDilemmas'
import { MORE_SEQUELS } from './sequelDilemmas2'
import { SEASON_DILEMMAS } from './seasonDilemmas'
import { FAR_DILEMMAS } from './farDilemmas'
import { LOCAL_DILEMMAS } from './localDilemmas'
import { LEGACY_DILEMMAS } from './legacyDilemmas'
import { PENPAL_DILEMMAS } from './penpalDilemmas'
import { THEME_DILEMMAS } from './themeDilemmas'
import { STAR_DILEMMAS } from './starDilemmas'
import { GROUP_DILEMMAS } from './groupDilemmas'
import { TRIP_DILEMMAS } from './tripDilemmas'
import { NAME_DILEMMA, setParkName } from './parkname'
import { DEED_DILEMMAS } from './deedDilemmas'
import { STAFF_DILEMMAS } from './staffDilemmas'
import { seasonTheme } from './seasons'

/** Conséquences. L'argent est une fraction d'une journée de recette, pour rester juste à tous les niveaux. */
export interface Outcome {
  money?: number
  gems?: number
  rep?: number
  demand?: [pct: number, days: number]
  sat?: [pts: number, days: number]
  cond?: number // état de toutes les pistes ouvertes
  flag?: string
  name?: string // nouveau nom du parc
  then?: [id: string, days: number] // suite de l'histoire
}
export interface Choice {
  label: string
  cost?: number // fraction d'une journée de recette, payée tout de suite
  text: string // ce qui se passe
  out: Outcome
  risk?: { chance: number; text: string; out: Outcome } // autre issue possible
}
export interface Dilemma {
  id: string
  title: string
  img: string // 'portraits/…', 'ico-…' ou un sprite
  text: string
  choices: Choice[]
  followUp?: boolean // seulement comme suite d'une autre
  once?: boolean
  priority?: boolean // passe avant les autres quand elle est possible (jour de course, saga, saison à thème)
  level?: number
  theme?: string // seulement pendant cette saison à thème
  star?: string // seulement quand les quatre chapitres de cette star sont finis
  group?: string // proposée par ce groupe quand il devient fidèle (letters.ts)
  staff?: BuildingId // la demande de ce gérant (staffDilemmas.ts)
  trip?: string // la visite de retour après ce voyage du club réussi (trips.ts)
  deed?: boolean // déclenchée par un exploit (deeds.ts)
  parks?: number // nouveaux parcs déjà lancés : la saga des parcs
  months?: number[]
  weather?: Weather[]
  world?: WorldId[]
  needs?: BuildingId
  missing?: BuildingId
  element?: string // seulement si cet élément est posé sur une piste ouverte (trailDilemmas.ts)
  when?: (s: GameState) => boolean
}

const worn = (s: GameState) => PISTES.some((p) => s.pistes[p.id].open && s.pistes[p.id].cond < 60)

const EVERY: Dilemma[] = [
  {
    id: 'chien', title: 'Un chien sans collier', img: 'histoires/chien',
    text: 'Un border collie suit les riders depuis ce matin et attend la navette comme tout le monde. Personne ne le réclame.',
    choices: [
      { label: 'L’adopter comme mascotte', cost: 0.05, text: 'Il s’appelle désormais Dérailleur. Occupe-toi de lui chaque jour dans Gestion, onglet Vie : il apprend vite.', out: { sat: [4, 5], flag: 'mascotte', then: ['chien2', 6] } },
      { label: 'Prévenir le refuge', text: 'Le refuge retrouve ses maîtres dans l’après-midi. Ils te remercient.', out: { rep: 3 } },
    ],
    once: true,
  },
  {
    id: 'chien2', title: 'Dérailleur fait des siennes', img: 'histoires/gantvole', followUp: true, once: true,
    text: 'La mascotte a volé trois burgers et un gant. Une photo d’elle avec le gant dans la gueule fait le tour des réseaux.',
    choices: [
      { label: 'En faire l’affiche du parc', cost: 0.1, text: 'L’affiche est partout dans la région. Le propriétaire du gant l’a fait dédicacer.', out: { demand: [15, 4], then: ['chien3', 20] } },
      { label: 'Rembourser et passer à autre chose', cost: 0.03, text: 'Tout le monde a bien ri. Le gant est irrécupérable.', out: { sat: [3, 2], then: ['chien3', 20] } },
    ],
  },
  {
    id: 'agriculteur', title: 'Les vaches de Mme Perrin', img: 'histoires/vache',
    text: 'L’agricultrice voisine se plaint : des riders coupent par son pré et ses vaches ne donnent plus de lait.',
    choices: [
      { label: 'Poser une clôture', cost: 0.25, text: 'La clôture tient bon. Mme Perrin t’apporte un fromage et te propose une affaire.', out: { rep: 2, then: ['agriculteur2', 5] } },
      { label: 'Installer un panneau', cost: 0.04, text: 'Le panneau est clair, et la plupart des riders le respectent.', out: { rep: 1 }, risk: { chance: 0.4, text: 'Le panneau a été mangé par une vache. Mme Perrin en parle au marché.', out: { demand: [-8, 2] } } },
      { label: 'Laisser couler', text: 'Le journal local titre sur la guerre du pré.', out: { rep: -4, demand: [-10, 3] } },
    ],
    world: ['alpes'], once: true,
  },
  {
    id: 'agriculteur2', title: 'Le fromage de Mme Perrin', img: 'histoires/perrin', followUp: true, once: true,
    text: 'Elle propose de fournir le parc en fromage : son « Tomme-bée » plaît beaucoup aux riders qui l’ont goûtée.',
    choices: [
      { label: 'Signer pour la saison', cost: 0.15, text: 'Les croque-monsieur du parc deviennent une étape à eux seuls.', out: { sat: [5, 8] } },
      { label: 'Organiser une dégustation', cost: 0.05, text: 'Une centaine de curieux, et des photos plein la presse locale.', out: { demand: [12, 2] } },
      { label: 'Décliner poliment', text: 'Elle comprend. Elle te laisse quand même une tomme.', out: { rep: 1 } },
    ],
  },
  {
    id: 'inspecteur', title: 'Contrôle de sécurité', img: 'histoires/inspectrice', level: 2,
    text: 'Une inspectrice se présente à l’improviste. Elle veut voir les pistes, les panneaux et les registres.',
    choices: [
      { label: 'Tout remettre au propre avant la visite', cost: 0.2, text: 'Rien à signaler. Elle repart avec un autocollant du parc sur son casque.', out: { cond: 25, rep: 3 } },
      { label: 'La faire rouler avec toi', text: 'Elle ressort de la piste verte le sourire aux lèvres. Rapport excellent.', out: { rep: 5 }, risk: { chance: 0.35, text: 'Elle a fini dans un buisson. Le rapport parle d’« axes d’amélioration ».', out: { rep: -4, money: -0.1 } } },
      { label: 'L’accompagner à pied, sans rien cacher', text: 'Deux remarques mineures, réglées dans la journée.', out: { money: -0.05 } },
    ],
  },
  {
    id: 'youtubeur', title: 'Tournage demandé', img: 'portraits/star5', level: 3,
    text: 'Malik Diallo veut fermer une piste deux heures pour filmer sa prochaine vidéo. Il promet de citer le parc.',
    choices: [
      { label: 'Lui laisser la piste', text: 'Les riders patientent, puis se pressent pour apparaître à l’image. La vidéo dépasse le million de vues.', out: { sat: [-2, 1], demand: [20, 4] } },
      { label: 'Proposer un tournage au lever du soleil', cost: 0.08, text: 'Lumière dorée, brume au creux des virages : ses plus belles images.', out: { demand: [15, 3], rep: 2 } },
      { label: 'Refuser', text: 'Il tourne ailleurs. Dommage, mais les pistes sont restées ouvertes à tous.', out: { rep: 1 } },
    ],
  },
  {
    id: 'benevoles', title: 'Journée bénévoles', img: 'histoires/benevoles',
    text: 'Vingt habitués proposent de passer la matinée à remettre les pistes en état, pelle à la main.',
    choices: [
      { label: 'Leur offrir le repas', cost: 0.12, text: 'Les virages sont neufs et la tablée finit tard.', out: { cond: 40, sat: [3, 2] } },
      { label: 'Accepter et dire merci', text: 'Beau travail. Deux ou trois ont trouvé que ça manquait de sandwichs.', out: { cond: 25 } },
    ],
    when: worn,
  },
  {
    id: 'sponsor', title: 'Une boisson très verte', img: 'histoires/sponsorvert', level: 3,
    text: 'La marque « Volt-Gazon » veut repeindre l’arrivée à ses couleurs contre un chèque confortable.',
    choices: [
      { label: 'Signer le contrat', text: 'L’argent est sur le compte. L’arrivée est vraiment très, très verte.', out: { money: 0.6, sat: [-4, 4] } },
      { label: 'Négocier un simple panneau', text: 'Plus discret, moins payé, tout le monde s’y retrouve.', out: { money: 0.25 }, risk: { chance: 0.3, text: 'La marque n’a pas apprécié et part chez un concurrent.', out: {} } },
      { label: 'Refuser', text: 'Les habitués saluent la décision.', out: { sat: [3, 4] } },
    ],
  },
  {
    id: 'marmottes', title: 'Terrier sous la piste', img: 'histoires/marmottes', world: ['alpes'], months: [0, 1, 2],
    text: 'Une famille de marmottes a creusé sous un virage. Les petits sortent la tête à chaque passage de vélo.',
    choices: [
      { label: 'Dévier légèrement le tracé', cost: 0.18, text: 'Le nouveau virage est même plus fluide. Les marmottes ont leur propre panneau.', out: { sat: [5, 4], rep: 2 } },
      { label: 'Appeler un garde du parc naturel', text: 'Il installe un passage protégé et reste boire un café.', out: { rep: 3 } },
      { label: 'Ne rien changer', text: 'Le virage s’affaisse au bout de trois jours.', out: { cond: -20, rep: -2 } },
    ],
  },
  {
    id: 'foudre', title: 'Orage annoncé sur les crêtes', img: 'histoires/foudre', weather: ['orage', 'pluie'],
    text: 'Le ciel noircit au-dessus du sommet. Vingt personnes attendent encore la navette.',
    choices: [
      { label: 'Arrêter les montées une heure', cost: 0.1, text: 'La foudre tombe à cent mètres du départ. Tout le monde était à l’abri.', out: { rep: 6, sat: [2, 2] } },
      { label: 'Faire monter la dernière navette', text: 'L’orage passe à côté. Les riders parlent d’une descente mémorable.', out: { rep: 1 }, risk: { chance: 0.5, text: 'Une descente trempée sous les éclairs. Personne n’est blessé, mais on te le reproche.', out: { rep: -8, demand: [-10, 2] } } },
    ],
  },
  {
    id: 'velo-vole', title: 'Un vélo a disparu', img: 'histoires/antivol', level: 2,
    text: 'Un rider ne retrouve plus son vélo devant le café. Il avait mis trois ans à se le payer.',
    choices: [
      { label: 'Lui prêter un vélo et chercher', cost: 0.1, text: 'Retrouvé derrière la boutique : un autre client s’était trompé de vélo. Tout finit autour d’un verre.', out: { rep: 5 } },
      { label: 'Installer des râteliers sécurisés', cost: 0.3, text: 'Plus un seul vol depuis. Les riders le remarquent.', out: { sat: [4, 7] } },
      { label: 'Rappeler que le parc n’est pas responsable', text: 'C’est écrit sur le règlement. Son avis en ligne aussi, en majuscules.', out: { rep: -5 } },
    ],
  },
  {
    id: 'mariage', title: 'Un mariage au sommet', img: 'histoires/maries', months: [2, 3, 4, 5], level: 3,
    text: 'Deux riders qui se sont rencontrés sur ta piste bleue veulent s’y marier. Descente en tenue prévue.',
    choices: [
      { label: 'Leur offrir la navette', cost: 0.12, text: 'La robe a fini marron, le sourire est resté. Les photos sont superbes.', out: { sat: [5, 3], demand: [8, 3] } },
      { label: 'Louer le sommet à prix juste', text: 'Cérémonie courte, vue imprenable, facture réglée sur place.', out: { money: 0.3 } },
      { label: 'Refuser, il y a trop de monde', text: 'Ils comprennent et s’embrassent quand même à l’arrivée.', out: {} },
    ],
    once: true,
  },
  {
    id: 'hopital', title: 'Projet handisport', img: 'histoires/handisport', level: 4,
    text: 'Une association cherche un parc pour ses fauteuils de descente. Il faudrait élargir quelques passages.',
    choices: [
      { label: 'Adapter les pistes', cost: 0.45, text: 'Première descente aujourd’hui. Beaucoup de casques, quelques larmes, énormément de vitesse.', out: { rep: 6, demand: [10, 10], sat: [4, 6], then: ['hopital2', 8] } },
      { label: 'Leur réserver une matinée', cost: 0.1, text: 'Une matinée réussie. Ils aimeraient revenir plus souvent.', out: { rep: 4 } },
      { label: 'Pas cette saison', text: 'Ils gardent ton numéro.', out: {} },
    ],
    once: true,
  },
  {
    id: 'hopital2', title: 'Un prix pour le parc', img: 'histoires/handisport', followUp: true, once: true,
    text: 'L’association t’annonce que BikeLand reçoit le prix régional du sport accessible. Il y a une dotation.',
    choices: [
      { label: 'Reverser la dotation à l’association', text: 'Ils achètent deux fauteuils de plus. La salle se lève.', out: { gems: 15, sat: [5, 6] } },
      { label: 'L’investir dans le parc', text: 'Les passages élargis profitent maintenant à tous.', out: { money: 0.6, cond: 20 } },
    ],
  },
  {
    id: 'meteo-app', title: 'La météo s’est trompée', img: 'histoires/parkingvide', weather: ['soleil', 'nuageux'],
    text: 'Une application annonçait des orages toute la journée. Résultat : grand calme et parking à moitié vide.',
    choices: [
      { label: 'Publier une photo du ciel', text: 'La photo est partagée partout. Les voitures arrivent avant midi.', out: { demand: [20, 1] } },
      { label: 'Offrir un café aux présents', cost: 0.05, text: 'Une petite journée, mais des riders bichonnés.', out: { sat: [6, 1] } },
    ],
  },
  {
    id: 'mecano', title: 'Zoé veut partir', img: 'histoires/zoe', needs: 'atelier',
    text: 'Zoé, ta meilleure mécano, a reçu une offre d’une équipe de coupe du monde. Elle hésite.',
    choices: [
      { label: 'L’augmenter', cost: 0.25, text: 'Elle reste, et forme deux apprentis.', out: { sat: [5, 8] } },
      { label: 'L’encourager à partir', text: 'Elle pleure un peu, toi aussi. Elle promet de revenir avec toute l’équipe.', out: { rep: 2, then: ['mecano2', 9] } },
      { label: 'Lui demander de décider ce soir', text: 'Elle reste, sans grand enthousiasme.', out: { sat: [-2, 3] } },
    ],
    once: true,
  },
  {
    id: 'mecano2', title: 'Des nouvelles de Zoé', img: 'histoires/zoe', followUp: true, once: true,
    text: 'Promesse tenue : Zoé débarque avec le camion de son équipe et propose un entraînement public.',
    choices: [
      { label: 'Ouvrir l’entraînement à tous', cost: 0.1, text: 'Le public longe la piste sur trois rangs. Zoé règle des dérailleurs jusqu’à la nuit.', out: { demand: [30, 2], rep: 4 } },
      { label: 'Vendre des places', text: 'Complet en une heure.', out: { money: 0.5 } },
    ],
  },
  {
    id: 'cafe-gratuit', title: 'Machine à café en panne', img: 'histoires/cafetiere', needs: 'cafe',
    text: 'La machine a rendu l’âme en plein coup de feu. La file s’allonge et les regards se font lourds.',
    choices: [
      { label: 'En acheter une belle', cost: 0.2, text: 'Une machine italienne rutilante. Certains viennent juste pour le café.', out: { sat: [5, 6] } },
      { label: 'Sortir les cafetières de camping', text: 'Café au feu de bois et tasses en métal. Les gens adorent.', out: { sat: [2, 1] }, risk: { chance: 0.35, text: 'Le café a le goût de pneu.', out: { sat: [-4, 1] } } },
    ],
  },
  {
    id: 'toilettes-manque', title: 'La pétition des toilettes', img: 'histoires/petition', missing: 'toilettes',
    text: 'Trente-deux signatures sur une feuille gondolée : « Des toilettes, par pitié. »',
    choices: [
      { label: 'Louer des cabines pour la semaine', cost: 0.15, text: 'Pas glamour, mais très applaudi.', out: { sat: [5, 5] } },
      { label: 'Promettre d’en construire', text: 'Ils attendent. Ils t’ont à l’œil.', out: { rep: 1 } },
    ],
  },
  {
    id: 'record', title: 'Le chrono de Papi Roger', img: 'histoires/roger',
    text: 'Roger, 71 ans, prétend détenir le record de la piste verte et demande un chronométrage officiel.',
    choices: [
      { label: 'Sortir le grand chrono', cost: 0.04, text: 'Record battu de quatre secondes. Le village entier était en bas.', out: { demand: [10, 2], sat: [3, 2] }, risk: { chance: 0.3, text: 'Il rate son record d’une seconde et exige une revanche. Quelle ambiance !', out: { sat: [5, 2] } } },
      { label: 'Le croire sur parole', text: 'Il raconte son exploit à chaque client du parking.', out: { rep: 1 } },
    ],
  },
  {
    id: 'concurrent', title: 'Un parc s’ouvre à côté', img: 'histoires/concurrent', level: 5, once: true,
    text: 'À trente minutes de route, « Mega Ride » ouvre avec des forfaits cassés et une communication tapageuse.',
    choices: [
      { label: 'Miser sur l’accueil', cost: 0.25, text: 'Les riders qui sont allés voir ailleurs reviennent, et le disent.', out: { sat: [6, 6], then: ['concurrent2', 7] } },
      { label: 'Lancer une contre-campagne', cost: 0.4, text: 'Affiches contre affiches. Tu gagnes la bataille de la semaine.', out: { demand: [20, 5], then: ['concurrent2', 7] } },
      { label: 'Ne pas réagir', text: 'Quelques habitués manquent à l’appel.', out: { demand: [-15, 4], then: ['concurrent2', 7] } },
    ],
  },
  {
    id: 'concurrent2', title: 'Le directeur de Mega Ride', img: 'histoires/directeur', followUp: true, once: true,
    text: 'Il t’appelle, un peu gêné : leurs pistes se dégradent et il cherche quelqu’un qui sait les entretenir.',
    choices: [
      { label: 'Proposer un partenariat', text: 'Un forfait commun pour les deux parcs. Tout le monde y gagne.', out: { demand: [15, 10], money: 0.2 } },
      { label: 'Facturer tes conseils', text: 'Il paie sans discuter. Leurs virages ressemblent enfin à des virages.', out: { money: 0.9 } },
      { label: 'Lui souhaiter bonne chance', text: 'Il raccroche poliment. Ses clients, eux, changent de parking.', out: { demand: [10, 4] } },
    ],
  },
  {
    id: 'drone', title: 'Un drone dans les arbres', img: 'histoires/drone', level: 2,
    text: 'Un adolescent a perdu son drone dans un grand pin, juste au-dessus de la piste bleue.',
    choices: [
      { label: 'Envoyer un élagueur', cost: 0.06, text: 'Drone récupéré. Ses images aériennes du parc sont magnifiques, et il te les donne.', out: { demand: [8, 3] } },
      { label: 'Secouer l’arbre', text: 'Il tombe droit dans ses mains. Applaudissements.', out: { rep: 2 }, risk: { chance: 0.5, text: 'Il tombe droit sur un rocher. Silence gêné.', out: { money: -0.06 } } },
    ],
  },
  {
    id: 'secheresse', title: 'Restriction d’eau', img: 'histoires/ruisseau', months: [3, 4], weather: ['soleil'],
    text: 'La préfecture limite l’arrosage. Sans eau, les pistes partent en poussière.',
    choices: [
      { label: 'Louer une citerne d’eau recyclée', cost: 0.25, text: 'Les pistes tiennent et la mairie cite le parc en exemple.', out: { cond: 20, rep: 4 } },
      { label: 'Arroser moins, à la nuit tombée', text: 'Un compromis correct. Il reste de la poussière.', out: { cond: -8 } },
      { label: 'Fermer les yeux sur la règle', text: 'Personne n’a rien vu.', out: { cond: 20 }, risk: { chance: 0.5, text: 'Quelqu’un a vu. Amende et article dans le journal.', out: { money: -0.4, rep: -6 } } },
    ],
  },
  {
    id: 'fossile', title: 'Un os sous la pelle', img: 'histoires/fossile', world: ['canyon'], once: true,
    text: 'En refaisant un virage, l’équipe tombe sur une vertèbre grande comme une roue de VTT.',
    choices: [
      { label: 'Appeler les paléontologues', text: 'C’est un dinosaure, et il est presque entier. Les chercheurs campent au parc.', out: { rep: 5, then: ['fossile2', 6] } },
      { label: 'L’exposer à la caisse', cost: 0.08, text: 'Les enfants font la queue pour une photo. Un professeur t’écrit, contrarié.', out: { demand: [15, 3], rep: -2 } },
    ],
  },
  {
    id: 'fossile2', title: 'Il lui faut un nom', img: 'histoires/paleontologue', followUp: true, once: true,
    text: 'Nouvelle espèce ! Les chercheurs te laissent proposer le nom et veulent en installer un moulage.',
    choices: [
      { label: 'Pedalosaurus rex', text: 'La revue scientifique a hésité, puis accepté. Le moulage trône près du parking.', out: { demand: [20, 8], gems: 10 } },
      { label: 'Laisser les chercheurs choisir', text: 'Un nom latin de vingt-six lettres. Les spécialistes sont enchantés.', out: { rep: 5, gems: 15 } },
    ],
  },
  {
    id: 'serpent', title: 'Crotale au soleil', img: 'histoires/crotale', world: ['canyon'], weather: ['soleil'],
    text: 'Un crotale fait la sieste sur le départ. Il ne semble pas pressé.',
    choices: [
      { label: 'Appeler un spécialiste', cost: 0.08, text: 'Déplacé en douceur vers un rocher plus tranquille.', out: { rep: 3 } },
      { label: 'Attendre qu’il parte', text: 'Il part au bout de vingt minutes. Belle pause photo.', out: { sat: [1, 1] }, risk: { chance: 0.4, text: 'Il reste quatre heures. La navette redescend pleine.', out: { sat: [-5, 1] } } },
    ],
  },
  {
    id: 'tortues', title: 'Les tortues traversent', img: 'histoires/tortue', world: ['ile'], months: [2, 3, 4],
    text: 'C’est la saison des pontes : une dizaine de tortues traversent la fin de la piste chaque soir.',
    choices: [
      { label: 'Fermer plus tôt et poser des veilleuses', cost: 0.15, text: 'Les riders s’assoient en silence pour les regarder passer. On en parlera longtemps.', out: { sat: [6, 4], rep: 3 } },
      { label: 'Construire une petite passerelle', cost: 0.3, text: 'Les vélos passent dessus, les tortues dessous.', out: { sat: [4, 8], demand: [8, 5] } },
      { label: 'Mettre un bénévole avec un drapeau', text: 'Il prend son rôle très au sérieux.', out: { rep: 1 } },
    ],
  },
  {
    id: 'secousse', title: 'Petite secousse', img: 'histoires/secousse', world: ['ile'],
    text: 'Le sol a tremblé trois secondes. Quelques pierres sur la piste et beaucoup de messages inquiets.',
    choices: [
      { label: 'Inspecter toutes les pistes', cost: 0.2, text: 'Tout est solide, et c’est affiché à l’entrée. Les riders sont rassurés.', out: { cond: 15, rep: 4 } },
      { label: 'Vendre des tee-shirts « J’ai survécu »', text: 'Rupture de stock en deux heures.', out: { money: 0.25 }, risk: { chance: 0.3, text: 'Mauvais goût, disent certains. Il reste quatre cartons.', out: { money: -0.1, rep: -2 } } },
    ],
  },
  ...BUILDING_DILEMMAS, ...MORE_BUILDING_DILEMMAS, ...TRAIL_DILEMMAS, ...MOUNTAIN_SAGAS,
  ...LONG_DILEMMAS,
  ...LIFE_DILEMMAS, ...RACE_DILEMMAS, ...WORLD_DILEMMAS, ...TEAM_DILEMMAS, ...SEQUEL_DILEMMAS, ...MORE_SEQUELS, ...MARTHE_DILEMMAS, ...TRACE_DILEMMAS, ...LOAN_DILEMMAS, ...CROSSED_DILEMMAS, ...LAST_DILEMMAS, ...HOLE_DILEMMAS, ...BOX_DILEMMAS, ...FAR_STORIES, ...FAR_STORIES_2, ...FIRST_DILEMMAS, ...RESTART_DILEMMAS, ...MARGAUX_DILEMMAS, ...SEASON_DILEMMAS, ...FAR_DILEMMAS, ...LOCAL_DILEMMAS,
  ...PENPAL_DILEMMAS, ...LEGACY_DILEMMAS, ...THEME_DILEMMAS, ...STAR_DILEMMAS, ...GROUP_DILEMMAS, ...STAFF_DILEMMAS, ...DEED_DILEMMAS, ...AFTERMATH, ...TRIP_DILEMMAS, NAME_DILEMMA,
]
export const DILEMMAS: Dilemma[] = EVERY.map((d) => toldHere(d))
export const dilemmaById = (id: string | null) => DILEMMAS.find((d) => d.id === id)

/** Une journée de recette, arrondie : l'unité des coûts et des gains. */
export function dayScale(s: GameState): number {
  const d = s.lastDay
  return Math.max(400, d ? d.forfaits + d.services : 0)
}
export const amount = (s: GameState, frac: number) => Math.sign(frac) * Math.max(10, Math.round((Math.abs(frac) * dayScale(s)) / 10) * 10)
export const choiceCost = (s: GameState, c: Choice) => (c.cost ? amount(s, c.cost) : 0)

export const eligible = (s: GameState, d: Dilemma) =>
  !d.followUp
  && !(d.once && s.content.seen[d.id])
  && s.totalDays - (s.content.seen[d.id] ?? -99) >= 20
  && parkLevel(s) >= (d.level ?? 1)
  && (!d.star || (s.content.stories[d.star] ?? 0) >= STORY_LENGTH)
  && (!d.theme || seasonTheme(s)?.id === d.theme)
  && s.prestige.count >= (d.parks ?? 0)
  && (!d.months || d.months.includes(monthIndex(s)))
  && (!d.weather || d.weather.includes(s.weather))
  && (!d.world || d.world.includes(WORLD_ID))
  && (!d.needs || isBuilt(s, d.needs))
  && (!d.missing || !isBuilt(s, d.missing))
  && (!d.element || PISTES.some((p) => s.pistes[p.id].open && s.pistes[p.id].slots.includes(d.element!)))
  && (!d.when || d.when(s))

const DILEMMA_GAP = 1 // jours de calme entre deux décisions
/** Une partie croise une trentaine de décisions en 45 jours, sur plus de 200 : celles qui parlent de ce parc-ci sortent plus souvent. */
const SAGAS = new Set(MOUNTAIN_SAGAS.map((d) => d.id))
/** Les longues histoires communes : sans ce coup de pouce, on finirait une partie sans en croiser une seule. */
export const LONG_STORIES = ['marthe1', 'trace1', 'pret1', 'dernier1', 'trou1', 'case1']
/** Celles par lesquelles chaque montagne commence : qui ouvre un deuxième parc n'y retrouve pas d'abord les mêmes personnages. */
export const FIRST_LONG: Record<WorldId, [string, string]> = { alpes: ['marthe1', 'trace1'], canyon: ['trou1', 'case1'], ile: ['pret1', 'dernier1'] }
export function closeness(s: GameState, d: Dilemma, world: WorldId = WORLD_ID): number {
  if (SAGAS.has(d.id) || FAR_FIRSTS.includes(d.id)) return 20
  if (FIRST_LONG[world].includes(d.id)) return 24
  // les autres attendent que celles d'ici soient ouvertes
  if (LONG_STORIES.includes(d.id)) return [1, 5, 12][FIRST_LONG[world].filter((id) => s.content.seen[id] !== undefined).length]
  return d.world ? 8 : d.element || d.needs ? 4 : 1
}
const pick = (s: GameState, from: Dilemma[]): Dilemma | undefined => {
  let k = Math.random() * from.reduce((a, d) => a + closeness(s, d), 0)
  return from.find((d) => (k -= closeness(s, d)) < 0) ?? from[from.length - 1]
}
/** Groupes fidèles, gérants, exploits, voyages, parcs et saisons à thème : rien ne presse, un jour de plus ne change rien. */
const canWait = (d: Dilemma) => !!(d.group || d.staff || d.deed || d.trip || d.parks || d.theme)
/** Chaque matin : une décision est-elle prévue aujourd'hui ? */
export function planDilemma(s: GameState) {
  const c = s.content
  c.dilemmaNext = null
  c.dilemmaAt = 0
  if (c.dilemma) return // une décision attend déjà
  // le tout premier parc de chaque montagne : une décision dès le deuxième jour, avant midi
  if (s.totalDays === FIRST_DAY && !s.prestige.count && c.seen[FIRSTS[WORLD_ID]] === undefined) {
    c.dilemmaNext = FIRSTS[WORLD_ID]
    c.dilemmaAt = 11.25 * 60
    return
  }
  // les trois parcs suivants ont aussi la leur
  const restart = s.prestige.count > 0 && s.year === 1 && s.day === FIRST_DAY ? RESTARTS[s.prestige.count - 1] : undefined
  if (restart && c.seen[restart] === undefined) {
    c.dilemmaNext = restart
    c.dilemmaAt = 11.25 * 60
    return
  }
  const list = DILEMMAS.filter((d) => eligible(s, d))
  // après une demande qui pouvait attendre, une histoire du parc passe d'abord : sinon elles n'arrivent presque jamais
  const story = c.counters['decision-attente'] === 1 ? pick(s, list.filter((d) => !d.priority && c.seen[d.id] === undefined)) : undefined
  // après un nouveau parc, la demande d'un gérant attend que son bâtiment soit reconstruit
  const due = c.followUps.find((f) => {
    const d = dilemmaById(f.id)
    return f.day <= s.totalDays && (!d?.staff || isBuilt(s, d.staff)) && !(d && story && canWait(d))
  })
  let id = due?.id
  if (due) c.followUps = c.followUps.filter((f) => f !== due)
  else if (s.totalDays >= 3 && s.totalDays - c.lastDilemma > DILEMMA_GAP && Math.random() < 0.75) {
    const first = list.filter((d) => d.priority && !(story && canWait(d)))
    // les histoires jamais vues passent avant celles qui se répètent
    const fresh = list.filter((d) => c.seen[d.id] === undefined)
    id = first.length ? pick(s, first)?.id : (story ?? pick(s, fresh.length ? fresh : list))?.id
  }
  if (!id || !dilemmaById(id)) return
  c.counters['decision-attente'] = canWait(dilemmaById(id)!) ? 1 : 0
  c.dilemmaNext = id
  c.dilemmaAt = (10 + Math.random() * 5) * 60
}

/** Pendant la journée : la décision apparaît à son heure. */
export function tickDilemma(s: GameState) {
  const c = s.content
  if (!c.dilemmaNext || s.time < c.dilemmaAt) return
  c.dilemma = c.dilemmaNext
  c.dilemmaNext = null
  c.lastDilemma = s.totalDays
  c.seen[c.dilemma] = s.totalDays
}

export function applyOutcome(s: GameState, o: Outcome, label: string) {
  if (o.money) s.money += amount(s, o.money)
  if (o.gems) s.gems += o.gems
  if (o.rep) s.reputation = Math.max(0, Math.min(100, s.reputation + o.rep))
  if (o.cond) for (const p of PISTES) {
    const st = s.pistes[p.id]
    if (st.open) st.cond = Math.max(5, Math.min(100, st.cond + o.cond))
  }
  // un effet d'un jour compte aussi pour le reste de la journée en cours
  if (o.demand) s.content.effects.push({ label, demand: o.demand[0], until: s.totalDays + o.demand[1] })
  if (o.sat) s.content.effects.push({ label, sat: o.sat[0], until: s.totalDays + o.sat[1] })
  if (o.name) setParkName(s, o.name)
  if (o.flag) s.content.flags[o.flag] = true
  if (o.then) s.content.followUps.push({ id: o.then[0], day: s.totalDays + o.then[1] })
}

export interface Resolution { title: string; img: string; text: string; out: Outcome; cost: number; souvenir?: Souvenir; pardon?: string }
/** Répond à la décision en attente. Renvoie ce qui s'est passé, ou null si c'est impossible. */
export function resolveDilemma(s: GameState, choice: number, rnd = Math.random()): Resolution | null {
  const d = dilemmaById(s.content.dilemma)
  const c = d?.choices[choice]
  if (!d || !c) return null
  const cost = choiceCost(s, c)
  if (cost > 0 && s.money < cost) return null
  s.money -= cost
  // une histoire qui se répète ne redonne pas son souvenir
  const souvenir = s.content.flags['souvenir-' + d.id] ? undefined : souvenirOf(d.id)
  if (souvenir) s.content.flags['souvenir-' + d.id] = true
  const r = c.risk && rnd < c.risk.chance ? c.risk : c
  noteChoice(s, d.id, choice, r !== c, r.out)
  const before = s.reputation
  applyOutcome(s, r.out, d.title)
  const pardon = r !== c ? openPardon(s, d.id, r.out, before) : undefined
  s.content.dilemma = null
  count(s, 'decisions')
  addJournal(s, d.title, r.text, d.img)
  return { title: d.title, img: d.img, text: r.text, out: r.out, cost, souvenir, pardon }
}

/** Résumé court des conséquences, pour l'affichage. */
export function outcomeChips(s: GameState, o: Outcome): { text: string; good: boolean }[] {
  const sign = (n: number) => (n > 0 ? '+' : '−') + Math.abs(n).toLocaleString('fr-FR')
  const days = (n: number) => `${n} jour${n > 1 ? 's' : ''}`
  const out: { text: string; good: boolean }[] = []
  if (o.name) out.push({ text: `Nouveau nom : ${o.name}`, good: true })
  if (o.money) out.push({ text: `${sign(amount(s, o.money))} €`, good: o.money > 0 })
  if (o.gems) out.push({ text: `${sign(o.gems)} gemmes`, good: true })
  if (o.demand) out.push({ text: `${sign(o.demand[0])} % d’affluence, ${days(o.demand[1])}`, good: o.demand[0] > 0 })
  if (o.sat) out.push({ text: `${sign(o.sat[0])} satisfaction, ${days(o.sat[1])}`, good: o.sat[0] > 0 })
  if (o.rep) out.push({ text: `${sign(o.rep)} réputation`, good: o.rep > 0 })
  if (o.cond) out.push({ text: `${sign(o.cond)} % état des pistes`, good: o.cond > 0 })
  return out
}
