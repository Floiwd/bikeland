// « Les casse-tête du parc » : les jeux qui se tiennent sur la fiche d'un bâtiment, réunis pour savoir où aller. Tout nouveau jeu de ce genre vient ici.
// Lu par les objectifs : ne rien importer de la simulation.
import type { BuildingId } from '../data'
import type { GameState } from '../state'
import { CRAVINGS, flavorOpen, flavorWait, menuCount } from './flavors'
import { WORDS, fileWait, officeHere, wordsKnown } from './lexicon'
import { WHISPERS, lockerWait, lockersDone, lockersHere } from './lockers'
import { STORED, panelWait, panelsDone, panelsHere } from './panels'
import { VERSES, campOpen, campWait, campsDone } from './pitchCamp'
import { SAFES, safeWait, safesHere, safesOpened } from './safes'
import { DINNERS, dinnerCount, tableOpen, tableWait } from './seating'
import { CARVED, picnicHere, tablesSet, tiltWait } from './tilt'

type Read = (s: GameState) => number
interface Puzzle { at: BuildingId; name: string; text: string; go: string; here: (s: GameState) => boolean; wait: Read; done: Read; total: number }
export const PUZZLES: Puzzle[] = [
  { at: 'glacier', name: 'Le parfum du mois', text: 'Trois couches, et une envie très précise.', go: 'Composer', here: flavorOpen, wait: flavorWait, done: menuCount, total: CRAVINGS.length },
  { at: 'resto', name: 'Le plan de table', text: 'Cinq stars, cinq vœux, une seule nappe.', go: 'Placer', here: tableOpen, wait: tableWait, done: dinnerCount, total: Object.keys(DINNERS).length },
  { at: 'camping', name: 'Monter le camp', text: 'Une tente à côté de chaque lanterne.', go: 'Planter', here: campOpen, wait: campWait, done: campsDone, total: VERSES.length },
  { at: 'hebergement', name: 'Les coffres du Bellevue', text: 'Quatre dessins à deviner, sans perceuse.', go: 'Ouvrir', here: safesHere, wait: safeWait, done: safesOpened, total: SAFES.length },
  { at: 'spa', name: 'Les casiers d’Ondine', text: 'Six paires à retrouver de mémoire.', go: 'Ranger', here: lockersHere, wait: lockerWait, done: lockersDone, total: WHISPERS.length },
  { at: 'solaire', name: 'Les panneaux de Nestor', text: 'Neuf panneaux à remettre au soleil.', go: 'Régler', here: panelsHere, wait: panelWait, done: panelsDone, total: STORED.length },
  { at: 'piquenique', name: 'La table bancale', text: 'Le même poids des deux côtés.', go: 'Équilibrer', here: picnicHere, wait: tiltWait, done: tablesSet, total: CARVED.length },
  { at: 'bureau', name: 'Les dossiers mélangés', text: 'Trois mots, et les lettres en vrac.', go: 'Classer', here: officeHere, wait: fileWait, done: wordsKnown, total: WORDS.length },
]
export const puzzlesHere = (s: GameState) => PUZZLES.filter((p) => p.here(s))
/** Les collections terminées, parmi les huit. */
export const puzzlesFull = (s: GameState) => PUZZLES.filter((p) => p.done(s) >= p.total).length
