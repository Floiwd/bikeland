// Le surnom de chaque bâtiment : il change quand on l'améliore, à un cinquième, à la moitié et au bout du chemin.
import { BUILDINGS, WORLD_ID, type BuildingId } from '../data'
import type { GameState } from '../state'
import { namesHere } from './houseNamesHere'

type Names = [string, string, string, string]
export const HOUSE_NAMES: Record<BuildingId, Names> = namesHere<BuildingId>({
  caisse: ['Une planche et un tampon', 'Le guichet qui sourit', 'La porte du domaine', 'La grande entrée'],
  telesiege: ['Quatre places et un grincement', 'Le siège qui ronronne', 'Le banc le plus haut du pays', 'Le salon volant'],
  teleski: ['La perche capricieuse', 'La perche apprivoisée', 'Le raccourci des costauds', 'L’ascenseur à mollets'],
  navette: ['Un minibus et une prière', 'La navette à l’heure', 'L’express des sommets', 'La reine de la route'],
  cafe: ['Une cafetière, deux chaises', 'Le comptoir des lève-tôt', 'Le rendez-vous de la vallée', 'L’institution'],
  location: ['Dix vélos et demi', 'L’écurie bien rangée', 'Le garage aux merveilles', 'Le haras à deux roues'],
  snack: ['La friteuse solitaire', 'La cabane qui sent bon', 'La file de midi', 'Le temple de la frite'],
  toilettes: ['La cabane au fond', 'Le soulagement', 'Le petit coin qui brille', 'Le palais des urgences'],
  atelier: ['Une clé et du scotch', 'L’établi en ordre', 'La clinique des vélos', 'L’horlogerie du VTT'],
  boutique: ['Trois tee-shirts et un miroir', 'La vitrine qui fait ralentir', 'L’adresse des bien équipés', 'Le grand magasin des cimes'],
  secours: ['Une trousse et du courage', 'Les pansements rapides', 'L’équipe qui rassure', 'Les anges gardiens'],
  hebergement: ['Le dortoir qui ronfle', 'Le gîte aux bons lits', 'L’auberge des histoires', 'Le grand refuge'],
  ecole: ['Le plot orange', 'La classe en plein air', 'L’académie des virages', 'L’université de la pente'],
  pumptrack: ['Trois bosses et un tuyau', 'La boucle qui rend accro', 'Le ruban sans pédales', 'La vague éternelle'],
  lavage: ['Un seau et une éponge', 'Le jet qui réveille', 'Le bain des bolides', 'La fontaine de jouvence'],
  camping: ['Douze sardines tordues', 'Le pré aux lampions', 'Le village de toile', 'La capitale des duvets'],
  bureau: ['Une table et un téléphone', 'Le bureau qui rappelle', 'La machine à bonnes idées', 'Le quartier général'],
  solaire: ['Un panneau et de l’espoir', 'Le toit qui travaille', 'Le champ de lumière', 'La centrale du beau temps'],
  parking2: ['Le pré à voitures', 'Le parking bien tracé', 'La plaine des coffres ouverts', 'Le parking où l’on trouve'],
  piquenique: ['La table bancale', 'Les tables à l’ombre', 'La clairière du dimanche', 'Le banquet permanent'],
  ebike: ['Une prise, dix batteries', 'Le coup de pouce', 'La brigade sans effort', 'La foudre tranquille'],
  parcenfants: ['Le bac à sable officiel', 'La colline aux cris', 'Le royaume des petits', 'La république des enfants'],
  glacier: ['Deux parfums, dont vanille', 'Le chariot qui tinte', 'La file en plein hiver', 'L’opéra des sorbets'],
  photo: ['L’appareil jetable', 'Le portrait au virage', 'Le studio des exploits', 'La galerie des légendes'],
  airbag: ['Le gros matelas', 'Le coussin de confiance', 'L’école du grand saut', 'Le nuage'],
  scene: ['Une palette et un micro', 'Le concert du vendredi', 'Le festival permanent', 'La scène mythique'],
  musee: ['Une vitrine et un vieux vélo', 'Le grenier bien étiqueté', 'La mémoire du guidon', 'Le panthéon du VTT'],
  resto: ['La nappe à carreaux', 'La table qui se réserve', 'L’adresse que l’on se souffle', 'La grande table des cimes'],
  tyrolienne: ['Un câble et un cri', 'Le frisson de l’après-midi', 'La ligne des téméraires', 'L’oiseau de fer'],
  observatoire: ['Une lunette et une couverture', 'La coupole aux questions', 'La fenêtre sur les anneaux', 'Le phare des étoiles'],
  spa: ['Une bassine tiède', 'Le bain des courbatures', 'La brume qui répare', 'Le sanctuaire des mollets'],
  telecabine: ['Six cabines et du vent', 'Le balcon qui avance', 'La promenade en l’air', 'Le grand panorama'],
}, WORLD_ID)
const progress = (s: GameState, id: BuildingId) => {
  const done = Object.values(s.buildings[id].levels).reduce((a, v) => a + v, 0)
  return { done, total: BUILDINGS[id].upgrades.reduce((a, u) => a + u.costs.length, 0) }
}
export const houseStage = (s: GameState, id: BuildingId) => {
  const { done, total } = progress(s, id)
  return done >= total ? 3 : done >= total / 2 ? 2 : done >= total / 5 ? 1 : 0
}
export const houseName = (s: GameState, id: BuildingId) => HOUSE_NAMES[id][houseStage(s, id)]
const WORDS = [
  '',
  'Les habitués lui ont trouvé un surnom, et il est resté.',
  'On ne dit plus « le bâtiment », on dit ce nom-là. Même sur les cartes postales.',
  'Il n’y a plus rien à améliorer. On peut seulement en être fier.',
]
/** Après une amélioration : annonce le nouveau surnom, s'il vient de changer. */
export function noteHouse(s: GameState, id: BuildingId, before: number) {
  const stage = houseStage(s, id)
  if (stage <= before) return
  s.news.push({ title: `« ${HOUSE_NAMES[id][stage]} »`, text: `${BUILDINGS[id].name} : ${WORDS[stage].charAt(0).toLowerCase()}${WORDS[stage].slice(1)}`, img: 'b:' + id, minor: stage < 3 })
}
