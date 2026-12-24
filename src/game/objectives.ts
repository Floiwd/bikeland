// Objectifs : une suite de missions qui guident la progression, avec argent et gemmes à la clé.
import { cleanDescents, descents } from './content/descent'
import { rivalsBeaten } from './content/rivals'
import { bikesFixed } from './content/bikesFixed'
import { ordersServed } from './content/ordersServed'
import { mudWashed } from './content/mudWashed'
import { pumpLaps } from './content/pumpLaps'
import { datesPlaced } from './content/datesPlaced'
import { photosTaken } from './content/photosTaken'
import { landmarksSeen } from './content/landmarks'
import { EATERS, napkinsUp } from './content/eaters'
import { TAGS } from './content/tags'
import { unearthedCount } from './content/capsule'
import { dinnerCount } from './content/seating'
import { STARS } from './events'
import { VERSES, campsDone } from './content/pitchCamp'
import { SAFES, safesOpened } from './content/safes'
import { WHISPERS, lockersDone } from './content/lockers'
import { STORED, panelsDone } from './content/panels'
import { CARVED, tablesSet } from './content/tilt'
import { WORDS, wordsKnown } from './content/lexicon'
import { PUZZLES, puzzlesFull } from './content/puzzles'
import { CRAVINGS, menuCount } from './content/flavors'
import { notebook } from './content/notebooks'
import { placesVisited } from './content/placesAgain'
import { marcelPages, toursDone } from './content/memoirs'
import { excusesHeard } from './content/excuses'
import { species, talesDone } from './content/animals'
import { wellTold } from './content/askers'
import { clientsRemembered } from './content/clients'
import { duoSeen } from './content/duos'
import { epiloguesRead } from './content/epilogues'
import { plaquesTotal } from './content/plaques'
import { REGULARS, storiesDone } from './content/regulars'
import { nightsAgain, nightsSeen } from './content/nights'
import { NOTES, notesSent } from './content/littleNotes'
import { convincedCount } from './content/tailored'
import { autographs } from './content/autographs'
import { learned } from './content/dog'
import { posters } from './content/festival'
import { cluesFound, hunt, secondClues, sequel } from './content/treasure'
import { PUPILS, graduates } from './content/pupils'
import { LOST_ITEMS, isFound, thanked } from './content/lostfound'
import { loyalGroups } from './content/letters'
import { surprisesFound, tagsRead } from './content/surprises'
import { tripsSeen } from './content/trips'
import { featsDone } from './content/feats'
import { BUILDINGS, LOTS, PISTES, SEASON_DAYS, WORLD_ID, type BuildingId } from './data'
import type { GameState } from './state'
import { isBuilt, parkLevel } from './sim'
import { CHRONICLE_LENGTH } from './content/state'
import { souvenirCount } from './content/souvenirs'
import { hasCombo, kinds, named } from './content/stories'

export interface Objective {
  id: string
  title: string
  progress: (s: GameState) => [number, number]
  money: number
  gems: number
}

const builds = new Set<Objective['progress']>() // objectifs « construis tel bâtiment »
const built = (b: BuildingId): Objective['progress'] => {
  const f = (s: GameState): [number, number] => [isBuilt(s, b) ? 1 : 0, 1]
  builds.add(f)
  return f
}
const elements = (s: GameState) => Object.values(s.pistes).reduce((a, p) => a + p.slots.filter(Boolean).length, 0)
const upgrades = (s: GameState) =>
  Object.values(s.buildings).reduce((a, b) => a + Object.values(b.levels).reduce((x, y) => x + y, 0), 0)
const managers = (s: GameState) => Object.values(s.buildings).filter((b) => b.manager).length
const dayRevenue = (s: GameState) => Math.max(s.stats.bestDay, s.today.forfaits + s.today.services)
const reinforced = (s: GameState) => Object.values(s.pistes).reduce((a, p) => a + p.lv.reduce((x, y) => x + y, 0), 0)
const bestManager = (s: GameState) => Math.max(0, ...Object.values(s.buildings).map((b) => (b.manager ? b.mlv : 0)))
const talentLevels = (s: GameState) => Object.values(s.prestige.talents).reduce((a, x) => a + x, 0)
const counter = (key: string, max: number) => (s: GameState): [number, number] => [Math.min(max, s.content.counters[key] ?? 0), max]
const loyal = (max: number) => (s: GameState): [number, number] => [Math.min(max, loyalGroups(s)), max]
const openPistes = (s: GameState) => PISTES.filter((p) => s.pistes[p.id].open).length

export const ALL_OBJECTIVES: Objective[] = [
  { id: 'amenager1', title: 'Aménage une piste (touche une pastille +)', progress: (s) => [Math.min(1, elements(s)), 1], money: 200, gems: 3 },
  { id: 'recolte', title: 'Récolte la caisse (bulle jaune)', progress: (s) => [s.money > 1500 || s.stats.revenue > 0 ? 1 : 0, 1], money: 100, gems: 2 },
  { id: 'cafe', title: 'Achète un terrain et construis un café', progress: built('cafe'), money: 300, gems: 5 },
  { id: 'toilettes', title: 'Construis des toilettes', progress: built('toilettes'), money: 300, gems: 5 },
  { id: 'amenager4', title: 'Aménage 4 places sur tes pistes', progress: (s) => [Math.min(4, elements(s)), 4], money: 500, gems: 5 },
  { id: 'upgrade3', title: 'Fais 3 améliorations de bâtiments', progress: (s) => [Math.min(3, upgrades(s)), 3], money: 600, gems: 5 },
  { id: 'riders80', title: 'Accueille 80 riders en une journée', progress: (s) => [Math.min(80, Math.max(s.today.riders, s.lastDay?.riders ?? 0)), 80], money: 800, gems: 8 },
  { id: 'combo1', title: 'Réussis un enchaînement (deux éléments qui vont bien ensemble)', progress: named(1), money: 600, gems: 5 },
  { id: 'gerant', title: 'Engage un premier gérant', progress: (s) => [Math.min(1, managers(s)), 1], money: 500, gems: 8 },
  { id: 'niveau2', title: 'Atteins le niveau 2 du parc', progress: (s) => [Math.min(2, parkLevel(s)), 2], money: 500, gems: 10 },
  { id: 'foret', title: 'Ouvre La Forestière', progress: (s) => [s.pistes.foret?.open ? 1 : 0, 1], money: 1000, gems: 10 },
  { id: 'location', title: 'Construis la location de vélos', progress: built('location'), money: 800, gems: 8 },
  { id: 'snack', title: 'Construis le snack', progress: built('snack'), money: 800, gems: 8 },
  { id: 'decisions3', title: 'Prends 3 décisions dans les histoires du parc', progress: counter('decisions', 3), money: 1000, gems: 8 },
  { id: 'atelier', title: 'Construis l’atelier', progress: built('atelier'), money: 900, gems: 8 },
  { id: 'sat80', title: 'Termine une journée à 80 % de satisfaction', progress: (s) => [Math.min(80, s.lastDay?.satisfaction ?? 0), 80], money: 1200, gems: 10 },
  { id: 'ca3000', title: 'Encaisse 3 000 € en une journée', progress: (s) => [Math.min(3000, dayRevenue(s)), 3000], money: 1500, gems: 12 },
  { id: 'elements6', title: 'Installe 6 éléments différents', progress: kinds(6), money: 1500, gems: 10 },
  { id: 'boutique', title: 'Ouvre la boutique', progress: built('boutique'), money: 1500, gems: 10 },
  { id: 'secours', title: 'Construis le poste de secours', progress: built('secours'), money: 1500, gems: 10 },
  { id: 'managers3', title: 'Aie 3 gérants', progress: (s) => [Math.min(3, managers(s)), 3], money: 2000, gems: 12 },
  { id: 'rouge', title: 'Ouvre la piste rouge et son télésiège', progress: (s) => [s.pistes.rouge?.open ? 1 : 0, 1], money: 4000, gems: 20 },
  { id: 'hotel', title: WORLD_ID === 'alpes' ? 'Construis le chalet-hôtel' : `Construis l’${BUILDINGS.hebergement.name}`, progress: built('hebergement'), money: 4000, gems: 15 },
  { id: 'chronique1', title: 'Termine un chapitre de la chronique', progress: counter('chronique', 1), money: 3000, gems: 12 },
  { id: 'riders200', title: 'Accueille 200 riders en une journée', progress: (s) => [Math.min(200, Math.max(s.today.riders, s.lastDay?.riders ?? 0)), 200], money: 5000, gems: 20 },
  { id: 'noire', title: 'Ouvre la piste noire et son téléski', progress: (s) => [s.pistes.noire?.open ? 1 : 0, 1], money: 8000, gems: 30 },
  { id: 'pistes5', title: 'Fais tourner les 5 pistes', progress: (s) => [openPistes(s), 5], money: 5000, gems: 20 },
  { id: 'ligne', title: 'Réussis une « Ligne de rêve » (3 enchaînements de suite)', progress: hasCombo('Ligne de rêve'), money: 6000, gems: 20 },
  { id: 'ca15000', title: 'Encaisse 15 000 € en une journée', progress: (s) => [Math.min(15000, dayRevenue(s)), 15000], money: 10000, gems: 40 },
  { id: 'pique', title: 'Installe une aire de pique-nique', progress: built('piquenique'), money: 800, gems: 6 },
  { id: 'pump', title: 'Construis un pumptrack', progress: built('pumptrack'), money: 2000, gems: 10 },
  { id: 'ecole', title: 'Ouvre une école VTT', progress: built('ecole'), money: 4000, gems: 15 },
  { id: 'agrandir', title: 'Achète un terrain hors du parc', progress: (s) => [['l-x1','l-x2','l-x3','l-x4','l-x5','l-x6','l-x7'].filter((l) => s.lots[l]?.owned).length ? 1 : 0, 1], money: 3000, gems: 15 },
  { id: 'camping', title: 'Ouvre le camping', progress: built('camping'), money: 6000, gems: 20 },
  { id: 'saison2', title: 'Termine ta première saison', progress: (s) => [Math.min(1, Math.floor((s.totalDays - 1) / SEASON_DAYS)), 1], money: 8000, gems: 25 },
  { id: 'solaire', title: 'Construis la centrale solaire', progress: built('solaire'), money: 8000, gems: 25 },
  { id: 'ebike', title: 'Lance la location d’e-bikes', progress: built('ebike'), money: 12000, gems: 30 },
  { id: 'managers6', title: 'Aie 6 gérants', progress: (s) => [Math.min(6, managers(s)), 6], money: 12000, gems: 30 },
  { id: 'ca30000', title: 'Encaisse 30 000 € en une journée', progress: (s) => [Math.min(30000, dayRevenue(s)), 30000], money: 20000, gems: 50 },
  { id: 'niveau10', title: 'Atteins le niveau 10 : bike park de référence', progress: (s) => [Math.min(10, parkLevel(s)), 10], money: 20000, gems: 60 },
  { id: 'enfants', title: 'Ouvre le parc enfants', progress: built('parcenfants'), money: 15000, gems: 40 },
  { id: 'terrains7', title: 'Achète les 7 terrains autour du parc', progress: (s) => [['l-x1','l-x2','l-x3','l-x4','l-x5','l-x6','l-x7'].filter((l) => s.lots[l]?.owned).length, 7], money: 40000, gems: 80 },
  { id: 'upgrades60', title: 'Fais 60 améliorations de bâtiments', progress: (s) => [Math.min(60, upgrades(s)), 60], money: 40000, gems: 80 },
  { id: 'glacier', title: 'Installe un camion à glaces', progress: built('glacier'), money: 1000, gems: 6 },
  { id: 'photo', title: 'Ouvre le studio photo', progress: built('photo'), money: 3000, gems: 12 },
  { id: 'course3', title: 'Organise 3 compétitions', progress: (s) => [Math.min(3, s.content.counters.races ?? 0), 3], money: 8000, gems: 25 },
  { id: 'scene', title: 'Construis la scène de concert', progress: built('scene'), money: 8000, gems: 25 },
  { id: 'champion', title: 'Sacre un champion en fin de saison', progress: (s) => [Math.min(1, s.content.championship.palmares.length), 1], money: 12000, gems: 30 },
  { id: 'resto', title: 'Ouvre le restaurant panoramique', progress: built('resto'), money: 15000, gems: 35 },
  { id: 'chapitres6', title: 'Termine 6 chapitres avec les riders stars', progress: (s) => [Math.min(6, s.content.counters.chapters ?? 0), 6], money: 15000, gems: 40 },
  { id: 'chronique6', title: 'Termine la première chronique de la montagne', progress: counter('chronique', CHRONICLE_LENGTH), money: 20000, gems: 50 },
  { id: 'observatoire', title: 'Construis l’observatoire', progress: built('observatoire'), money: 25000, gems: 50 },
  { id: 'spa', title: `Construis le ${BUILDINGS.spa.name}`, progress: built('spa'), money: 30000, gems: 60 },
  { id: 'souvenirs5', title: 'Rassemble 5 souvenirs dans la vitrine', progress: (s) => [Math.min(5, souvenirCount(s)), 5], money: 40000, gems: 50 },
  { id: 'telecabine', title: 'Lance la télécabine panoramique', progress: built('telecabine'), money: 50000, gems: 90 },
  { id: 'saison5', title: 'Tiens 5 saisons', progress: (s) => [Math.min(5, Math.floor((s.totalDays - 1) / SEASON_DAYS)), 5], money: 30000, gems: 100 },
  { id: 'decisions25', title: 'Prends 25 décisions', progress: counter('decisions', 25), money: 60000, gems: 60 },
  { id: 'equipe1', title: 'Gagne une course avec l’équipe du parc', progress: counter('equipe-victoires', 1), money: 60000, gems: 50 },
  { id: 'niveau16', title: 'Atteins le niveau 16 : légende du VTT', progress: (s) => [Math.min(16, parkLevel(s)), 16], money: 50000, gems: 200 },
  // suite longue : label, groupes, équipe et records
  { id: 'groupe1', title: 'Reçois un groupe et rends-le heureux', progress: (s) => [Math.min(1, s.stats.groups), 1], money: 10000, gems: 20 },
  { id: 'fidele1', title: 'Rends un premier groupe fidèle (3 visites réussies)', progress: loyal(1), money: 25000, gems: 20 },
  { id: 'record1', title: 'Fais tomber un record de piste en course', progress: counter('records', 1), money: 30000, gems: 20 },
  { id: 'chien3', title: 'Apprends 3 tours à la mascotte', progress: (s) => [Math.min(3, learned(s).length), 3], money: 25000, gems: 15 },
  { id: 'objets5', title: 'Retrouve 5 objets perdus en touchant les riders', progress: (s) => [Math.min(5, LOST_ITEMS.filter((x) => isFound(s, x.id)).length), 5], money: 25000, gems: 15 },
  { id: 'animaux4', title: 'Photographie 4 animaux sauvages sur la carte', progress: (s) => [Math.min(4, species(s).length), 4], money: 20000, gems: 15 },
  { id: 'tresor', title: 'Retrouve le trésor de la carte déchirée', progress: (s) => [cluesFound(s), hunt.riddles.length], money: 50000, gems: 20 },
  { id: 'lieux4', title: 'Touche 4 endroits du paysage', progress: (s) => [Math.min(4, landmarksSeen(s)), 4], money: 15000, gems: 10 },
  { id: 'excuses5', title: 'Écoute 5 excuses de riders tombés', progress: (s) => [Math.min(5, excusesHeard(s)), 5], money: 25000, gems: 15 },
  { id: 'farfelus4', title: 'Fais homologuer 4 records farfelus', progress: (s) => [Math.min(4, featsDone(s)), 4], money: 40000, gems: 15 },
  { id: 'annonces5', title: 'Réponds à 5 petites annonces de la gazette', progress: counter('annonces', 5), money: 40000, gems: 15 },
  { id: 'coffre10', title: 'Trouve 10 objets au fond des coffres', progress: counter('coffre-n', 10), money: 30000, gems: 15 },
  { id: 'surprises6', title: 'Ramasse 6 objets posés au bord des pistes', progress: (s) => [Math.min(6, surprisesFound(s)), 6], money: 40000, gems: 15 },
  { id: 'course15', title: 'Organise 15 compétitions, et ouvre tous les formats', progress: (s) => [Math.min(15, s.content.counters.races ?? 0), 15], money: 90000, gems: 30 },
  { id: 'tresor2', title: 'Retrouve le deuxième trésor, sous le premier', progress: (s) => [secondClues(s), sequel.riddles.length], money: 80000, gems: 25 },
  { id: 'voyages6', title: 'Envoie le minibus du club vers 6 destinations', progress: (s) => [Math.min(6, tripsSeen(s)), 6], money: 60000, gems: 20 },
  { id: 'affiche1', title: 'Réussis une fête du parc : 3 bons choix sur 3', progress: (s) => [Math.min(1, posters(s).length), 1], money: 40000, gems: 15 },
  { id: 'eleves3', title: 'Mène 3 élèves jusqu’au diplôme', progress: (s) => [Math.min(3, graduates(s).length), 3], money: 60000, gems: 25 },
  { id: 'pub3', title: 'Lance 3 campagnes de pub', progress: counter('campagnes', 3), money: 50000, gems: 20 },
  { id: 'descente5', title: 'Descends toi-même 5 fois, depuis la fiche d’une piste', progress: (s) => [Math.min(5, descents(s)), 5], money: 25000, gems: 10 },
  { id: 'descente-or5', title: 'Réussis 5 descentes sans faute', progress: (s) => [Math.min(5, cleanDescents(s)), 5], money: 70000, gems: 25 },
  { id: 'champions6', title: 'Bats le chrono de 6 champions sur tes pistes', progress: (s) => [Math.min(6, rivalsBeaten(s)), 6], money: 60000, gems: 20 },
  { id: 'velos15', title: 'Trouve 15 pannes à l’établi de l’atelier', progress: (s) => [Math.min(15, bikesFixed(s)), 15], money: 40000, gems: 15 },
  { id: 'commandes15', title: 'Sers 15 commandes justes au snack', progress: (s) => [Math.min(15, ordersServed(s)), 15], money: 30000, gems: 15 },
  { id: 'gestes15', title: 'Fais 15 bons gestes au poste de secours', progress: (s) => [Math.min(15, bikesFixed(s, 'secours')), 15], money: 50000, gems: 15 },
  { id: 'photos15', title: 'Réussis 15 photos au studio', progress: (s) => [Math.min(15, photosTaken(s)), 15], money: 40000, gems: 15 },
  { id: 'boue15', title: 'Reconnais 15 objets sous la boue, au lavage', progress: (s) => [Math.min(15, mudWashed(s)), 15], money: 25000, gems: 15 },
  { id: 'dates15', title: 'Range 15 dates sur la frise du musée', progress: (s) => [Math.min(15, datesPlaced(s)), 15], money: 50000, gems: 15 },
  { id: 'rythme15', title: 'Réussis 15 tours en rythme au pumptrack', progress: (s) => [Math.min(15, pumpLaps(s)), 15], money: 25000, gems: 15 },
  { id: 'ciel6', title: 'Trouve 6 constellations à l’observatoire', progress: counter('ciel-trouvees', 6), money: 60000, gems: 25 },
  { id: 'sauts12', title: 'Pose 12 tours complets à l’airbag', progress: counter('saut-tours', 12), money: 40000, gems: 20 },
  { id: 'rappel20', title: 'Rejoue 20 phrases sur la scène de concert', progress: counter('rappel-phrases', 20), money: 45000, gems: 20 },
  { id: 'range24', title: 'Range 24 objets au parc enfants', progress: counter('rangement-objets', 24), money: 45000, gems: 20 },
  { id: 'coudes6', title: 'Bats 6 champions au coude à coude, en roue libre', progress: (s) => [Object.keys(s.content.counters).filter((k) => k.startsWith('coude:')).length, 6], money: 45000, gems: 15 },
  { id: 'coudes18', title: 'Bats les 18 champions au coude à coude', progress: (s) => [Object.keys(s.content.counters).filter((k) => k.startsWith('coude:')).length, 18], money: 160000, gems: 30 },
  { id: 'roue-etoiles6', title: 'Gagne 6 étoiles en roulant tes pistes', progress: counter('roue-etoiles', 6), money: 45000, gems: 15 },
  { id: 'roue1000', title: 'Roule 1 000 mètres en roue libre', progress: counter('roue-record', 1000), money: 20000, gems: 15 },
  { id: 'colis20', title: 'Livre 20 colis depuis la tyrolienne', progress: counter('colis-livres', 20), money: 55000, gems: 20 },
  { id: 'numero', title: 'Donne le Grand Numéro avec les cinq élèves', progress: counter('numero:scenes', 7), money: 120000, gems: 30 },
  { id: 'numero-tournee', title: 'Emmène le Grand Numéro en tournée, huit étapes', progress: (s) => { const n = s.content.counters['numero:scenes']; return [Number.isFinite(n) ? Math.max(0, Math.min(8, n - 7)) : 0, 8] }, money: 90000, gems: 25 },
  { id: 'enquetes3', title: 'Résous 3 enquêtes d’Hippolyte', progress: counter('enquete:resolues', 3), money: 30000, gems: 15 },
  { id: 'accueil5', title: 'Réussis l’accueil parfait de 5 stars', progress: counter('accueil:amis', 5), money: 50000, gems: 20 },
  { id: 'tournee3', title: 'Remplis 3 cartes de tournée', progress: counter('tournee:cartes', 3), money: 50000, gems: 20 },
  { id: 'aube10', title: 'Roule dix matins à l’aube sur le vélo offert par l’équipe', progress: (s) => { const n = s.content.counters['tournee:cartes']; return [Number.isFinite(n) ? Math.max(0, Math.min(10, n - 8)) : 0, 10] }, money: 90000, gems: 25 },
  { id: 'lieux12', title: 'Touche les 12 endroits du paysage', progress: (s) => [landmarksSeen(s), 12], money: 60000, gems: 20 },
  { id: 'animaux10', title: 'Photographie 10 espèces d’une même montagne', progress: (s) => [Math.min(10, species(s).length), 10], money: 70000, gems: 25 },
  { id: 'plaques8', title: 'Fais visser 8 plaques au départ des pistes', progress: (s) => [Math.min(8, plaquesTotal(s)), 8], money: 50000, gems: 20 },
  { id: 'clients12', title: 'Garde le souvenir de 12 clients mémorables', progress: (s) => [Math.min(12, clientsRemembered(s)), 12], money: 60000, gems: 20 },
  { id: 'recits8', title: 'Vis 8 histoires de pistes', progress: (s) => [Math.min(8, Object.keys(s.content.seen).filter((k) => k.startsWith('piste-')).length), 8], money: 60000, gems: 25 },
  { id: 'memoires20', title: 'Écoute les mémoires de Papi Roger', progress: (s) => [Math.min(20, toursDone(s)), 20], money: 80000, gems: 30 },
  { id: 'questions10', title: 'Renseigne bien 10 visiteurs', progress: (s) => [Math.min(10, wellTold(s)), 10], money: 40000, gems: 15 },
  { id: 'habitues1', title: 'Écoute l’histoire d’un habitué jusqu’au bout', progress: (s) => [Math.min(1, storiesDone(s)), 1], money: 30000, gems: 15 },
  { id: 'croisements6', title: 'Vois les 6 habitués se croiser', progress: (s) => [REGULARS.filter((x) => duoSeen(s, x.id)).length, 6], money: 60000, gems: 20 },
  { id: 'habitues6', title: 'Écoute les 6 histoires des habitués', progress: (s) => [storiesDone(s), 6], money: 80000, gems: 30 },
  { id: 'lettres6', title: 'Reçois une lettre à propos de chaque habitué', progress: (s) => [epiloguesRead(s).length, 6], money: 90000, gems: 30 },
  { id: 'mots12', title: 'Remets les 12 petits mots des habitués', progress: (s) => [notesSent(s), NOTES.length], money: 90000, gems: 25 },
  { id: 'mercis12', title: 'Reçois 12 remerciements pour des objets rendus', progress: (s) => [Math.min(12, thanked(s)), 12], money: 90000, gems: 25 },
  { id: 'etiquettes12', title: 'Découvre qui pose des objets au bord des pistes', progress: (s) => [tagsRead(s), TAGS.length], money: 90000, gems: 25 },
  { id: 'faune12', title: 'Raconte 12 animaux en quatre photos chacun', progress: (s) => [talesDone(s), 12], money: 90000, gems: 30 },
  { id: 'marcel20', title: 'Écoute les corrections de Marcel', progress: (s) => [marcelPages(s), 20], money: 90000, gems: 30 },
  { id: 'nuits2', title: 'Vis la suite de 10 soirées du carnet de nuit', progress: (s) => [Math.min(10, nightsAgain(s)), 10], money: 90000, gems: 25 },
  { id: 'carnet45', title: 'Remplis le carnet de l’atelier', progress: (s) => notebook(s, 'atelier'), money: 90000, gems: 25 },
  { id: 'secours30', title: 'Remplis le carnet de secours', progress: (s) => notebook(s, 'secours'), money: 90000, gems: 25 },
  { id: 'avant8', title: 'Reçois 8 visites de ceux d’avant sur leurs terrains', progress: (s) => [Math.min(8, placesVisited(s)), 8], money: 60000, gems: 20 },
  { id: 'jeu25', title: 'Donne 25 bonnes réponses au grand jeu de la gazette', progress: counter('jeu:bonnes', 25), money: 80000, gems: 25 },
  { id: 'capsule3', title: 'Déterre 3 capsules, une saison après', progress: (s) => [Math.min(3, unearthedCount(s)), 3], money: 80000, gems: 25 },
  { id: 'tablees12', title: 'Réussis la grande tablée de chacune des stars', progress: (s) => [dinnerCount(s), STARS.length], money: 120000, gems: 25 },
  { id: 'camps12', title: 'Remplis le livre de chansons du camping', progress: (s) => [campsDone(s), VERSES.length], money: 90000, gems: 25 },
  { id: 'coffres12', title: 'Ouvre les 12 coffres du Bellevue', progress: (s) => [safesOpened(s), SAFES.length], money: 110000, gems: 25 },
  { id: 'casiers12', title: 'Recueille les 12 confidences du spa', progress: (s) => [lockersDone(s), WHISPERS.length], money: 110000, gems: 25 },
  { id: 'panneaux12', title: 'Règle 12 fois les panneaux de Nestor', progress: (s) => [panelsDone(s), STORED.length], money: 100000, gems: 25 },
  { id: 'bancales12', title: 'Lis les 12 inscriptions sous la table', progress: (s) => [tablesSet(s), CARVED.length], money: 70000, gems: 20 },
  { id: 'mots36', title: 'Complète le lexique d’Eugénie', progress: (s) => [wordsKnown(s), WORDS.length], money: 80000, gems: 25 },
  { id: 'casse-tete8', title: 'Termine les 8 collections de casse-tête', progress: (s) => [puzzlesFull(s), PUZZLES.length], money: 400000, gems: 60 },
  { id: 'parfums12', title: 'Compose les 12 parfums de la carte de Luigi', progress: (s) => [menuCount(s), CRAVINGS.length], money: 90000, gems: 25 },
  { id: 'serviettes24', title: 'Accroche les 24 serviettes au mur du snack', progress: (s) => [napkinsUp(s), EATERS.length], money: 60000, gems: 20 },
  { id: 'surmesure6', title: 'Souffle une excuse parfaite à 6 personnes', progress: (s) => [Math.min(6, convincedCount(s)), 6], money: 90000, gems: 25 },
  { id: 'nuits10', title: 'Vis 10 soirées du carnet de nuit', progress: (s) => [Math.min(10, nightsSeen(s)), 10], money: 70000, gems: 25 },
  { id: 'lumiere5', title: 'Éclaire toutes les pistes', progress: (s) => [PISTES.filter((p) => s.pistes[p.id].lit).length, PISTES.length], money: 120000, gems: 30 },
  { id: 'eleves5', title: 'Mène tes 5 élèves jusqu’au diplôme', progress: (s) => [graduates(s).length, PUPILS.length], money: 150000, gems: 35 },
  { id: 'guide3', title: 'Obtiens 3 sapins au Guide des Sentiers', progress: counter('guide:record', 3), money: 60000, gems: 30 },
  { id: 'dedicaces9', title: 'Fais signer 9 coureurs après une course', progress: (s) => [Math.min(9, autographs(s).length), 9], money: 40000, gems: 20 },
  { id: 'duel1', title: 'Gagne un duel de la semaine contre Mega Ride', progress: counter('duel:gagnes', 1), money: 30000, gems: 15 },
  { id: 'renfort5', title: 'Renforce des éléments de piste 5 fois', progress: (s) => [Math.min(5, reinforced(s)), 5], money: 15000, gems: 25 },
  { id: 'projets5', title: 'Réussis 5 projets du mois', progress: counter('projets', 5), money: 30000, gems: 15 },
  { id: 'prono1', title: 'Trouve le vainqueur d’une course contre Papi Roger', progress: counter('prono:gagnes', 1), money: 40000, gems: 15 },
  { id: 'formation3', title: 'Forme un gérant jusqu’au niveau 3', progress: (s) => [Math.min(3, bestManager(s)), 3], money: 20000, gems: 30 },
  { id: 'ca100000', title: 'Encaisse 100 000 € en une journée', progress: (s) => [Math.min(1e5, dayRevenue(s)), 1e5], money: 40000, gems: 50 },
  { id: 'label1', title: 'Lance ton premier nouveau parc', progress: (s) => [Math.min(1, s.prestige.count), 1], money: 25000, gems: 100 },
  { id: 'talents5', title: 'Apprends 5 niveaux de talents', progress: (s) => [Math.min(5, talentLevels(s)), 5], money: 50000, gems: 50 },
  { id: 'chronique12', title: 'Termine la deuxième chronique de la montagne', progress: counter('chronique', 2 * CHRONICLE_LENGTH), money: 120000, gems: 100 },
  { id: 'equipe10', title: 'Gagne 10 courses avec l’équipe du parc', progress: counter('equipe-victoires', 10), money: 200000, gems: 120 },
  { id: 'riders1000', title: 'Accueille 1 000 riders en une journée', progress: (s) => [Math.min(1000, Math.max(s.today.riders, s.lastDay?.riders ?? 0)), 1000], money: 75000, gems: 60 },
  { id: 'upgrades120', title: 'Fais 120 améliorations dans un même parc', progress: (s) => [Math.min(120, upgrades(s)), 120], money: 125000, gems: 80 },
  { id: 'groupes15', title: 'Rends 15 groupes heureux', progress: (s) => [Math.min(15, s.stats.groups), 15], money: 150000, gems: 80 },
  { id: 'fideles6', title: 'Rends 6 groupes fidèles', progress: loyal(6), money: 300000, gems: 70 },
  { id: 'gazette12', title: 'Fais paraître 12 numéros de la gazette', progress: counter('gazette', 12), money: 300000, gems: 60 },
  { id: 'duel8', title: 'Gagne 8 duels contre Mega Ride', progress: counter('duel:gagnes', 8), money: 400000, gems: 60 },
  { id: 'ecurie', title: 'Gagne le championnat avec un coureur que tu parraines', progress: (s) => [s.content.championship.palmares.some((p) => p.sponsored) ? 1 : 0, 1], money: 300000, gems: 120 },
  { id: 'sat90', title: 'Termine une journée à 90 % avec 1 000 riders', progress: (s) => [(s.lastDay?.riders ?? 0) >= 1000 ? Math.min(90, s.lastDay!.satisfaction) : 0, 90], money: 200000, gems: 100 },
  { id: 'souvenirs12', title: 'Rassemble 12 souvenirs dans la vitrine', progress: (s) => [Math.min(12, souvenirCount(s)), 12], money: 400000, gems: 120 },
  { id: 'label3', title: 'Lance 3 nouveaux parcs', progress: (s) => [Math.min(3, s.prestige.count), 3], money: 500000, gems: 150 },
  { id: 'ca1000000', title: 'Encaisse 1 million d’euros en une journée', progress: (s) => [Math.min(1e6, dayRevenue(s)), 1e6], money: 1000000, gems: 200 },
  { id: 'niveau25', title: 'Atteins le niveau 25', progress: (s) => [Math.min(25, parkLevel(s)), 25], money: 1500000, gems: 200 },
  { id: 'gerantmax', title: 'Forme un gérant au maximum', progress: (s) => [Math.min(10, bestManager(s)), 10], money: 3000000, gems: 250 },
  { id: 'ambre', title: 'Vis l’histoire d’Ambre jusqu’au bout', progress: (s) => [['apprentie', 'ambre2', 'ambre3', 'ambre4'].filter((id) => s.content.seen[id] !== undefined).length, 4], money: 2000000, gems: 200 },
  { id: 'label7', title: 'Lance 7 nouveaux parcs', progress: (s) => [Math.min(7, s.prestige.count), 7], money: 5000000, gems: 300 },
  { id: 'fideles12', title: 'Rends les 12 groupes de la montagne fidèles', progress: loyal(12), money: 4000000, gems: 200 },
  { id: 'chronique18', title: 'Termine la troisième chronique de la montagne', progress: counter('chronique', 3 * CHRONICLE_LENGTH), money: 2000000, gems: 250 },
  { id: 'chronique24', title: 'Termine la quatrième chronique de la montagne', progress: counter('chronique', 4 * CHRONICLE_LENGTH), money: 5000000, gems: 400 },
  { id: 'talents60', title: 'Apprends 60 niveaux de talents', progress: (s) => [Math.min(60, talentLevels(s)), 60], money: 10000000, gems: 400 },
  { id: 'saison25', title: 'Tiens 25 saisons', progress: (s) => [Math.min(25, Math.floor((s.totalDays - 1) / SEASON_DAYS)), 25], money: 20000000, gems: 500 },
]

const ALPES_ONLY = ['foret', 'rouge', 'noire', 'pistes5']
const open = (id: string) => (s: GameState): [number, number] => [s.pistes[id]?.open ? 1 : 0, 1]
export const OBJECTIVES: Objective[] = WORLD_ID === 'alpes' ? ALL_OBJECTIVES : ALL_OBJECTIVES.flatMap((o) => {
  if (o.id === 'foret') return [{ id: 'w-t2', title: `Ouvre ${PISTES[1].name}`, progress: open('t2'), money: 1500, gems: 10 }]
  if (o.id === 'rouge') return [{ id: 'w-t3', title: `Ouvre ${PISTES[2].name}`, progress: open('t3'), money: 6000, gems: 25 }]
  return ALPES_ONLY.includes(o.id) ? [] : [o]
})

// Objectifs de gestion : ils mènent la progression. Tous les autres (histoires, collections, combos…) sont « à côté » :
// un nouvel objectif de contenu n'a rien à déclarer, et l'ignorer ne bloque jamais la suite.
export const MAIN_OBJECTIVES = new Set([
  'amenager1', 'recolte', 'amenager4', 'upgrade3', 'riders80', 'gerant', 'niveau2', 'foret',
  'w-t2', 'w-t3', 'sat80', 'ca3000', 'managers3', 'rouge', 'riders200', 'noire',
  'pistes5', 'ca15000', 'agrandir', 'saison2', 'managers6', 'ca30000', 'niveau10', 'terrains7',
  'upgrades60', 'course3', 'saison5', 'niveau16', 'groupe1', 'pub3', 'renfort5', 'formation3',
  'ca100000', 'label1', 'talents5', 'riders1000', 'upgrades120', 'groupes15', 'lumiere5', 'course15',
  'sat90', 'label3', 'ca1000000', 'niveau25', 'gerantmax', 'label7', 'talents60', 'saison25',
])
export const isBuild = (o: Objective) => builds.has(o.progress)
export const isSide = (o: Objective) => !MAIN_OBJECTIVES.has(o.id) && !isBuild(o)

/**
 * Trois objectifs affichés : ceux déjà réussis d'abord, puis la suite de la gestion avec un objectif « à côté ».
 * On regarde 4 objectifs de gestion et 3 constructions : un objectif long ou un bâtiment sans terrain (il y a plus
 * de bâtiments que de terrains, c'est un choix) ne bloque rien. Un objectif « à côté » réussi se réclame aussitôt.
 */
export function activeObjectives(s: GameState): Objective[] {
  const todo = OBJECTIVES.filter((o) => s.objectives[o.id] !== 'claimed')
  const goals = todo.filter((o) => MAIN_OBJECTIVES.has(o.id)).slice(0, 4)
  const build = todo.filter(isBuild).slice(0, 3)
  const side = todo.filter(isSide)
  const room = LOTS.some((l) => !s.lots[l.id].building)
  // l'ordre de la liste tant qu'il reste un terrain, sinon les constructions passent après
  const main = room ? todo.filter((o) => goals.includes(o) || build.includes(o)) : [...goals, ...build]
  const done = new Set([...main, ...side].filter((o) => isDone(s, o)))
  const m = main.filter((o) => !done.has(o)), x = side.filter((o) => !done.has(o))
  return [...done, ...m.slice(0, 2), ...x.slice(0, 1), ...m.slice(2), ...x.slice(1)].slice(0, 3)
}
export const isDone = (s: GameState, o: Objective) => {
  const [a, b] = o.progress(s)
  return a >= b
}
export const claimable = (s: GameState) => activeObjectives(s).filter((o) => isDone(s, o)).length

export function claim(s: GameState, id: string): boolean {
  const o = OBJECTIVES.find((x) => x.id === id)
  if (!o || s.objectives[id] === 'claimed' || !isDone(s, o)) return false
  s.objectives[id] = 'claimed'
  s.money += o.money
  s.gems += o.gems
  return true
}

/** Prend tout ce qui est prêt, y compris les objectifs déjà faits qui arrivent à la suite. */
export function claimAll(s: GameState) {
  const { money, gems } = s
  let n = 0
  for (let o; (o = activeObjectives(s).find((x) => isDone(s, x))) && claim(s, o.id);) n++
  return { n, money: s.money - money, gems: s.gems - gems }
}

export { BUILDINGS }
