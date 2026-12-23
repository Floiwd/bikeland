// Événements du jour : ce qui rend chaque journée de la saison différente.
// Fichiers de données purs (types seulement), importé par data.ts.
import { MORE_EVENTS } from './dayEvents2'
import { ECHO_EVENTS } from './dayEvents3'
import { BUILDING_EVENTS, SKY_EVENTS } from './dayEvents4'
import type { BuildingId, Weather, WorldId } from '../data'

export interface EventDef {
  id: string
  name: string
  desc: string
  demand: number // multiplicateur d'affluence
  sat?: number // points de satisfaction à l'arrivée
  wear?: number // multiplicateur d'usure des pistes
  group?: { size: number; kind: 'debutant' | 'confirme'; at: number; skin?: string }
  icon?: string // icône de l'annonce (ui/ico-*.png)
  scene?: string // scène peinte (histoires/*.png), montrée dans le bilan et l'album
  // conditions
  months?: number[] // 0 = avril … 6 = octobre
  weather?: Weather[]
  level?: number // niveau du parc minimum
  world?: WorldId[]
  needs?: BuildingId // bâtiment requis
  after?: string // décision déjà vécue : l'événement en est l'écho (dayEvents3.ts)
  weight?: number // fréquence relative (1 par défaut)
}

const H = (h: number) => h * 60

export const DAY_EVENTS: EventDef[] = [
  // --- toute la saison (les 4 premiers existaient déjà : garder leurs identifiants) ---
  { id: 'compet', scene: 'sprint', name: 'Compétition locale', desc: 'Des riders confirmés viennent s’entraîner : +40 % d’affluence.', demand: 1.4, icon: 'competition', wear: 1.3 },
  { id: 'ecole', scene: 'scolaire', name: 'Sortie scolaire', desc: 'Un groupe de 15 jeunes débutants arrive à 10 h.', demand: 1, group: { size: 15, kind: 'debutant', at: H(10) }, icon: 'riders', months: [0, 1, 2, 5, 6] },
  { id: 'club', scene: 'an-clubs', name: 'Club VTT en visite', desc: 'Un club de 12 riders confirmés arrive à 11 h.', demand: 1, group: { size: 12, kind: 'confirme', at: H(11) }, icon: 'riders' },
  { id: 'influence', scene: 'tournage', name: 'Vidéo virale', desc: 'Une vidéo de ton parc tourne sur les réseaux : +25 % d’affluence.', demand: 1.25, icon: 'marketing' },
  { id: 'evg', scene: 'tutu', name: 'Enterrement de vie de garçon', desc: 'Dix copains déguisés débarquent à 11 h. Le futur marié roule en tutu.', demand: 1, sat: 2, group: { size: 10, kind: 'debutant', at: H(11) }, icon: 'sat-bon', months: [1, 2, 3, 4, 5] },
  { id: 'seminaire', scene: 'seminaire', name: 'Séminaire d’entreprise', desc: 'Une équipe de 18 collègues teste la cohésion sur piste verte dès 10 h.', demand: 1, group: { size: 18, kind: 'debutant', at: H(10) }, icon: 'personnel', level: 3 },
  { id: 'test-velos', scene: 'brocante', name: 'Journée de test vélos', desc: 'Une marque prête ses nouveaux modèles : +20 % d’affluence et des riders ravis.', demand: 1.2, sat: 4, icon: 'star', level: 3 },
  { id: 'greve-route', scene: 'travaux', name: 'Travaux sur la route', desc: 'Circulation alternée sur la route du parc : 20 % de riders en moins.', demand: 0.8, icon: 'chrono' },
  { id: 'panne-reseau', scene: 'reseau', name: 'Coupure de réseau', desc: 'Plus de téléphone dans le coin. Les riders râlent un peu, puis profitent.', demand: 0.95, sat: 1, icon: 'cloud', weight: 0.6 },
  { id: 'journaliste', scene: 'tournage', name: 'Reportage de la télé locale', desc: 'Une équipe filme les pistes toute la journée : +15 % d’affluence, tout le monde se donne.', demand: 1.15, sat: 2, icon: 'marketing', level: 4 },
  { id: 'stage-pilotage', scene: 'peur', name: 'Stage de pilotage', desc: 'Les moniteurs encadrent 12 stagiaires motivés à partir de 9 h 30.', demand: 1.05, group: { size: 12, kind: 'debutant', at: H(9.5) }, icon: 'personnel', needs: 'ecole' },
  { id: 'equipe-nationale', scene: 'sprint', name: 'Équipe nationale à l’entraînement', desc: 'Neuf pros reconnaissent tes pistes à 10 h. Le public se déplace pour les voir.', demand: 1.2, group: { size: 9, kind: 'confirme', at: H(10), skin: 'pro' }, icon: 'competition', level: 6, weight: 0.7 },
  { id: 'nuit-etoiles', scene: 'guitare', name: 'Rassemblement de vans', desc: 'Le camping affiche complet : +20 % d’affluence, ambiance guitare et réchauds.', demand: 1.2, sat: 3, icon: 'nuit', needs: 'camping' },
  { id: 'e-bike-tour', scene: 'habitues', name: 'Randonnée électrique', desc: 'Quatorze seniors en e-bike s’offrent une journée en altitude.', demand: 1, sat: 1, group: { size: 14, kind: 'debutant', at: H(10.5) }, icon: 'riders', needs: 'ebike' },
  // --- printemps ---
  { id: 'ouverture', scene: 'an-familles', name: 'Semaine d’ouverture', desc: 'Les mordus attendaient ça depuis octobre : +30 % d’affluence.', demand: 1.3, sat: 3, icon: 'calendrier', months: [0], weight: 2 },
  { id: 'paques', scene: 'oeufs', name: 'Vacances de Pâques', desc: 'Une chasse aux œufs sur la piste verte attire les familles : +20 % d’affluence.', demand: 1.2, sat: 2, icon: 'sat-bon', months: [0], weight: 1.5 },
  { id: 'neige-tardive', scene: 'neige', name: 'Neige au sommet', desc: 'Dix centimètres sont tombés cette nuit. Beau, mais le départ est boueux.', demand: 0.8, sat: -1, wear: 1.6, icon: 'nuage', months: [0], world: ['alpes'] },
  { id: 'pont-mai', scene: 'vacanciers', name: 'Pont du mois de mai', desc: 'Tout le monde a posé son vendredi : +35 % d’affluence.', demand: 1.35, icon: 'calendrier', months: [1], weight: 2 },
  { id: 'nature', scene: 'marmottes', name: 'Fête de la nature', desc: 'Un garde du parc naturel fait découvrir marmottes et rapaces. Les visiteurs repartent ravis.', demand: 1.1, sat: 4, icon: 'soleil', months: [1], weather: ['soleil', 'nuageux'], world: ['alpes'] },
  { id: 'nature-canyon', scene: 'mustang', name: 'Fête du désert', desc: 'Une garde du parc naturel montre où dorment les mustangs et ce que boivent les cactus. Les visiteurs repartent ravis, et assoiffés.', demand: 1.1, sat: 4, icon: 'soleil', months: [1], weather: ['soleil', 'nuageux'], world: ['canyon'] },
  { id: 'nature-ile', scene: 'tortue', name: 'Fête du lagon', desc: 'Un garde de la réserve présente les tortues par leur prénom. Elles répondent, avec un peu de retard.', demand: 1.1, sat: 4, icon: 'soleil', months: [1], weather: ['soleil', 'nuageux'], world: ['ile'] },
  // --- été ---
  { id: 'musique', scene: 'concert', name: 'Fête de la musique', desc: 'Un groupe du village joue au pied des pistes : +20 % d’affluence et belle ambiance.', demand: 1.2, sat: 4, icon: 'son', months: [2], weather: ['soleil', 'nuageux'], weight: 1.5 },
  { id: 'canicule', scene: 'canicule', name: 'Canicule', desc: '36 degrés à l’ombre : 15 % de riders en moins, et la terre s’effrite.', demand: 0.85, sat: -2, wear: 1.5, icon: 'soleil', months: [2, 3, 4], weather: ['soleil'] },
  { id: 'fete-nationale', scene: 'artifice', name: '14 Juillet', desc: 'Jour férié et feu d’artifice au village : +40 % d’affluence.', demand: 1.4, sat: 3, icon: 'calendrier', months: [3], weight: 2 },
  { id: 'colonie', scene: 'minibus', name: 'Colonie de vacances', desc: 'Vingt enfants en gilet jaune arrivent à 10 h. Courage aux moniteurs.', demand: 1, group: { size: 20, kind: 'debutant', at: H(10) }, icon: 'riders', months: [3, 4] },
  { id: 'chasse-croise', scene: 'travaux', name: 'Chassé-croisé des vacanciers', desc: 'Bouchons sur l’autoroute le matin, parking plein l’après-midi : +20 % d’affluence.', demand: 1.2, icon: 'chrono', months: [3, 4] },
  { id: 'etrangers', scene: 'car', name: 'Bus de riders étrangers', desc: 'Seize riders venus d’Allemagne et d’Italie arrivent à 11 h avec leurs vélos de descente.', demand: 1.05, group: { size: 16, kind: 'confirme', at: H(11) }, icon: 'riders', months: [2, 3, 4], level: 5 },
  { id: 'aout', scene: 'fetevillage', name: 'Fête du village', desc: 'Fanfare, tombola et tartes géantes : +25 % d’affluence.', demand: 1.25, sat: 3, icon: 'sat-bon', months: [4], weight: 1.5 },
  // --- automne ---
  { id: 'rentree', scene: 'scolaire', name: 'Jour de rentrée', desc: 'Les enfants sont en classe : 20 % de monde en moins, mais des pistes tranquilles.', demand: 0.8, sat: 3, icon: 'calendrier', months: [5], weight: 1.5 },
  { id: 'terre-parfaite', scene: 'terre', name: 'Terre parfaite', desc: 'Une petite pluie cette nuit, du grip partout. Les connaisseurs appellent ça « hero dirt ».', demand: 1.15, sat: 6, wear: 0.6, icon: 'star', months: [0, 1, 5, 6], weather: ['soleil', 'nuageux'] },
  { id: 'couleurs', scene: 'melezes', name: 'Forêt d’automne', desc: 'Les mélèzes sont dorés et les photographes de sortie : +15 % d’affluence.', demand: 1.15, sat: 4, icon: 'soleil', months: [6], weather: ['soleil', 'nuageux'], world: ['alpes'], weight: 1.5 },
  { id: 'halloween', scene: 'halloween', name: 'Descente d’Halloween', desc: 'Casques-citrouilles et squelettes sur les pistes : +30 % d’affluence.', demand: 1.3, sat: 4, icon: 'nuit', months: [6], weight: 2 },
  { id: 'brouillard', scene: 'brouillard', name: 'Brouillard givrant', desc: 'On ne voit pas à vingt mètres : 25 % de riders en moins.', demand: 0.75, sat: -2, icon: 'nuage', months: [0, 6], weather: ['nuageux', 'pluie'] },
  // --- météo ---
  { id: 'boue', scene: 'boue', name: 'Concours de boue', desc: 'Il pleut, et alors ? Les irréductibles se mesurent au plus sale : +25 % d’affluence.', demand: 1.25, sat: 5, wear: 1.8, icon: 'pluie', weather: ['pluie'] },
  { id: 'arbre-tombe', scene: 'sapin', name: 'Arbre couché par l’orage', desc: 'Un sapin barre un virage. L’équipe tronçonne, les riders patientent.', demand: 0.9, sat: -2, icon: 'orage', weather: ['orage'], world: ['alpes'] },
  { id: 'cocotier-tombe', scene: 'cocotiertombe', name: 'Un cocotier en travers', desc: 'L’orage en a couché un sur un virage. L’équipe tronçonne, les riders boivent les noix.', demand: 0.9, sat: -2, icon: 'orage', weather: ['orage'], world: ['ile'] },
  // --- Canyon Rouge ---
  { id: 'tournage', scene: 'tournage', name: 'Tournage de western', desc: 'Une équipe de cinéma s’installe dans le canyon. Les curieux affluent : +30 %.', demand: 1.3, sat: 2, icon: 'star', world: ['canyon'] },
  { id: 'vent-sable', scene: 'sable', name: 'Vent de sable', desc: 'Lunettes obligatoires : 25 % de riders en moins et des pistes qui s’ensablent.', demand: 0.75, sat: -3, wear: 1.7, icon: 'nuage', world: ['canyon'] },
  { id: 'freeride-canyon', scene: 'falaise', name: 'Rassemblement freeride', desc: 'Quatorze freeriders viennent chercher de grosses lignes à 11 h.', demand: 1.15, group: { size: 14, kind: 'confirme', at: H(11), skin: 'pro' }, icon: 'competition', world: ['canyon'], level: 4 },
  // --- Île Volcanique ---
  { id: 'croisiere', scene: 'bateau', name: 'Paquebot au port', desc: 'Vingt-deux croisiéristes tentent le VTT à 10 h 30. Certains sont en sandales.', demand: 1.1, group: { size: 22, kind: 'debutant', at: H(10.5) }, icon: 'riders', world: ['ile'] },
  { id: 'volcan', scene: 'volcan', name: 'Le volcan fume', desc: 'Sans danger d’après l’observatoire. Tout le monde veut voir ça : +30 % d’affluence.', demand: 1.3, sat: 2, icon: 'nuage', world: ['ile'] },
  { id: 'alizes', scene: 'alizes', name: 'Alizés', desc: 'Un vent frais balaie l’île. Conditions idéales : +15 % d’affluence.', demand: 1.15, sat: 4, icon: 'soleil', world: ['ile'], weather: ['soleil', 'nuageux'] },
  // --- selon les bâtiments ---
  { id: 'glace-gratuite', scene: 'glacier', name: 'Journée de la glace', desc: 'Une boule offerte avec chaque forfait : +20 % d’affluence et des moustaches au chocolat.', demand: 1.2, sat: 4, icon: 'soleil', needs: 'glacier', months: [2, 3, 4], weather: ['soleil'] },
  { id: 'expo-photo', scene: 'photochute', name: 'Exposition en plein air', desc: 'Les meilleurs clichés de la saison bordent les pistes : +15 % d’affluence.', demand: 1.15, sat: 3, icon: 'star', needs: 'photo', level: 3 },
  { id: 'session-airbag', scene: 'airbag', name: 'Session figures', desc: 'Dix jeunes viennent apprendre le backflip sur l’airbag à 14 h.', demand: 1.05, group: { size: 10, kind: 'confirme', at: H(14) }, icon: 'riders', needs: 'airbag' },
  { id: 'festival', scene: 'concert', name: 'Festival au pied des pistes', desc: 'Trois groupes sur scène jusqu’au soir : +45 % d’affluence.', demand: 1.45, sat: 5, icon: 'son', needs: 'scene', months: [2, 3, 4, 5], weather: ['soleil', 'nuageux'] },
  { id: 'nuit-musees', scene: 'prototype', name: 'Journée du patrimoine', desc: 'Le musée du vélo est cité dans le journal : +20 % d’affluence.', demand: 1.2, sat: 3, icon: 'star', needs: 'musee', months: [1, 5] },
  { id: 'scolaire-musee', scene: 'scolaire', name: 'Visite scolaire au musée', desc: 'Dix-huit élèves découvrent le grand-bi à 10 h, puis filent sur les pistes.', demand: 1, group: { size: 18, kind: 'debutant', at: H(10) }, icon: 'riders', needs: 'musee', months: [0, 1, 2, 5, 6] },
  { id: 'banquet', scene: 'banquet', name: 'Banquet d’entreprise', desc: 'Seize collègues déjeunent au restaurant panoramique, puis descendent, prudemment.', demand: 1.05, group: { size: 16, kind: 'debutant', at: H(13) }, icon: 'riders', needs: 'resto' },
  { id: 'tyro-nuit', scene: 'mamie', name: 'Défi de la tyrolienne', desc: 'Le meilleur cri de la journée gagne un forfait. On vous entend de loin : +15 % d’affluence.', demand: 1.15, sat: 4, icon: 'son', needs: 'tyrolienne' },
  { id: 'coupole-ouverte', scene: 'nuitclaire', name: 'La grande nuit des étoiles', desc: 'L’observatoire ouvre sa coupole à tout le monde ce soir. On vient tôt pour avoir une chaise longue : +20 % d’affluence.', demand: 1.2, sat: 5, icon: 'nuit', needs: 'observatoire', weather: ['soleil', 'nuageux'] },
  { id: 'cure', scene: 'bains', name: 'Week-end récupération', desc: 'Massages et bains chauds après la descente : les riders repartent ravis.', demand: 1.1, sat: 7, icon: 'sat-bon', needs: 'spa', months: [0, 1, 5, 6] },
  { id: 'vue-cabine', scene: 'aube', name: 'Mer de nuages', desc: 'Le sommet dépasse du brouillard et la télécabine offre le spectacle : +25 % d’affluence.', demand: 1.25, sat: 4, icon: 'nuage', needs: 'telecabine', weather: ['nuageux'] },
  // --- petits riens et grands jours ---
  { id: 'duos', scene: 'duo', name: 'Journée des duos', desc: 'Père et fille, voisins, vieux copains : on roule à deux aujourd’hui. +15 % d’affluence et beaucoup de tapes dans le dos.', demand: 1.15, sat: 4, icon: 'riders' },
  { id: 'debutantes', scene: 'debutantes', name: 'Premières descentes', desc: 'Une association amène douze débutantes à 10 h. À midi, il faudra les convaincre de déjeuner.', demand: 1, sat: 1, group: { size: 12, kind: 'debutant', at: H(10) }, icon: 'riders', months: [1, 2, 3, 4, 5] },
  { id: 'facteurs', scene: 'facteurs', name: 'Sortie des facteurs', desc: 'Quatorze facteurs à la retraite arrivent à 11 h. Ils connaissent la pente et craignent les chiens.', demand: 1, sat: 2, group: { size: 14, kind: 'confirme', at: H(11) }, icon: 'riders', level: 2 },
  { id: 'pompiers', scene: 'secours', name: 'Entraînement des pompiers', desc: 'Les secours répètent un sauvetage sur les pistes. Impressionnant, et rassurant.', demand: 0.95, sat: 4, icon: 'orage', level: 3 },
  { id: 'panne-gps', scene: 'vacanciers', name: 'Erreur de GPS', desc: 'Une application envoie tous les vacanciers sur ton parking. Certains restent : +20 % d’affluence.', demand: 1.2, icon: 'chrono', months: [2, 3, 4] },
  { id: 'match', scene: 'parkingvide', name: 'Grand match à la télé', desc: 'Les rues sont vides et tes pistes aussi : 20 % de riders en moins, zéro file d’attente.', demand: 0.8, sat: 4, icon: 'star', months: [0, 1, 2] },
  { id: 'brocante', scene: 'brocante', name: 'Bourse aux vélos', desc: 'On vend, on troque, on repart avec le même vélo qu’en arrivant : +25 % d’affluence.', demand: 1.25, sat: 2, icon: 'calendrier', months: [0, 1, 5], level: 2 },
  { id: 'classement', scene: 'trophee', name: 'Bien classé', desc: 'Un guide place ton parc dans ses coups de cœur : +25 % d’affluence.', demand: 1.25, icon: 'star', level: 4 },
  { id: 'photo-presse', scene: 'virageune', name: 'Photo à la une', desc: 'Ton virage du bas fait la couverture d’un magazine. Tout le monde veut la même photo : +20 %.', demand: 1.2, sat: 2, wear: 1.2, icon: 'marketing', level: 3 },
  { id: 'silence', scene: 'sansmoteur', name: 'Journée sans moteur', desc: 'Toute la région roule à vélo aujourd’hui. On entend les roues libres jusqu’au sommet : +20 % d’affluence.', demand: 1.2, sat: 3, icon: 'sat-bon', months: [5] },
  { id: 'perseides', scene: 'cinema', name: 'Pluie d’étoiles filantes', desc: 'Les visiteurs restent pour les étoiles filantes et font un vœu, souvent des genoux neufs.', demand: 1.15, sat: 5, icon: 'nuit', months: [4], weather: ['soleil', 'nuageux'], weight: 1.5 },
  { id: 'moustiques', scene: 'moustiques', name: 'Invasion de moustiques', desc: 'Il faut rouler vite ou se gratter longtemps. Les riders roulent très vite.', demand: 0.9, sat: -2, icon: 'sat-mauvais', months: [2, 3, 4], weather: ['nuageux', 'pluie'] },
  { id: 'arc-en-ciel', scene: 'arcenciel', name: 'Double arc-en-ciel', desc: 'Il tombe pile sur la ligne d’arrivée. Personne ne se plaint de la pluie.', demand: 1, sat: 7, icon: 'pluie', weather: ['pluie'] },
  { id: 'premiere-gelee', scene: 'neige', name: 'Première gelée', desc: 'La terre craque sous les pneus et le café fume. Les courageux ont les pistes pour eux.', demand: 0.85, sat: 3, wear: 0.7, icon: 'nuage', months: [6], world: ['alpes'] },
  { id: 'cloture', scene: 'cloture', name: 'Dernière semaine', desc: 'La saison se termine, chacun veut sa dernière descente, puis la vraie dernière : +30 % d’affluence.', demand: 1.3, sat: 4, icon: 'calendrier', months: [6], weight: 2 },
  // --- montagnes ---
  { id: 'chamois', scene: 'chamois', name: 'Famille de chamois', desc: 'Ils broutent au-dessus de la piste sans un regard pour les vélos. Les vélos, eux, s’arrêtent.', demand: 1.05, sat: 5, icon: 'soleil', world: ['alpes'], months: [0, 1, 5, 6] },
  { id: 'alpage', scene: 'vache', name: 'Descente des alpages', desc: 'Cloches, fleurs et fromage : la vallée est en fête, +30 % d’affluence.', demand: 1.3, sat: 4, icon: 'son', world: ['alpes'], months: [5], weight: 2 },
  { id: 'montgolfieres', scene: 'montgolfieres', name: 'Montgolfières à l’aube', desc: 'Trente ballons se lèvent derrière la mesa. Le parc est plein avant 9 h : +30 % d’affluence.', demand: 1.3, sat: 5, icon: 'soleil', world: ['canyon'], weather: ['soleil'], weight: 1.5 },
  { id: 'desert-fleuri', scene: 'desert', name: 'Désert en fleurs', desc: 'Une pluie, et le canyon devient rose. Les photographes accourent : +25 % d’affluence.', demand: 1.25, sat: 5, icon: 'star', world: ['canyon'], months: [0, 1] },
  { id: 'baleines', scene: 'baleines', name: 'Baleines au large', desc: 'Du haut des pistes, on voit les souffles. Les pauses durent un peu plus longtemps.', demand: 1.15, sat: 6, icon: 'star', world: ['ile'], months: [3, 4, 5] },
  { id: 'fete-port', scene: 'feteport', name: 'Fête du port', desc: 'Guirlandes, poisson grillé et accordéon jusqu’à la mer : +30 % d’affluence.', demand: 1.3, sat: 4, icon: 'son', world: ['ile'], months: [2, 3, 4], weight: 1.5 },
  { id: 'mustangs', scene: 'mustang', name: 'Passage des mustangs', desc: 'Une harde traverse la vallée au galop. Les appareils photo aussi : +20 % d’affluence.', demand: 1.2, sat: 4, icon: 'star', world: ['canyon'], months: [0, 1, 2] },
  { id: 'jour-chili', scene: 'chili', name: 'Journée du chili', desc: 'Le relais offre une assiette à chacun. Les fontaines à eau sont très demandées.', demand: 1.2, sat: 3, icon: 'star', world: ['canyon'], months: [3, 4, 5] },
  { id: 'diligences', scene: 'diligence', name: 'Fête des diligences', desc: 'Chapeaux, chevaux et poussière jusqu’au soir : +25 % d’affluence.', demand: 1.25, sat: 3, icon: 'star', world: ['canyon'], months: [2, 3, 4] },
  { id: 'ciel-noir', scene: 'telescope', name: 'Rendez-vous des astronomes', desc: 'Quarante télescopes attendent la nuit et passent la journée sur les pistes : +15 % d’affluence.', demand: 1.15, sat: 4, icon: 'star', world: ['canyon'] },
  { id: 'marche-plage', scene: 'chapeaux', name: 'Marché sur la plage', desc: 'Chapeaux tressés, mangues et musique au pied des pistes : +20 % d’affluence.', demand: 1.2, sat: 4, icon: 'star', world: ['ile'] },
  { id: 'arrivage', scene: 'bateau', name: 'Le bateau des vélos', desc: 'Une cargaison de vélos neufs débarque. Tout le port veut les essayer : +20 %.', demand: 1.2, sat: 2, icon: 'riders', world: ['ile'] },
  { id: 'cascade-pleine', scene: 'cascade', name: 'La cascade déborde', desc: 'Après la pluie, la baignade est magnifique. Les pauses s’allongent, les sourires aussi.', demand: 1.1, sat: 7, icon: 'star', world: ['ile'], weather: ['soleil', 'nuageux'] },
  ...MORE_EVENTS,
  ...ECHO_EVENTS,
  ...BUILDING_EVENTS,
  ...SKY_EVENTS,
]
