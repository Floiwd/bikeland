import { WORLD_ID, type WorldId } from '../data'

/** Scènes communes repeintes au décor du canyon et de l'île (`<nom>-canyon`, `<nom>-ile`) : le fichier sans suffixe montre les Alpes. */
export const LOCAL_SCENES = [
  'benevoles', 'boue', 'car', 'chaises', 'concert', 'debutantes', 'duo', 'file', 'habitues', 'maries', 'parkingvide',
  'pelle', 'peur', 'pumpages', 'randonneurs', 'scolaire', 'secours', 'sprint', 'tournage', 'travaux', 'tutu', 'vacanciers',
]
const PAINTED = new Set(LOCAL_SCENES.map((x) => 'histoires/' + x))

/** L'image à montrer sur cette montagne : sa version locale si elle existe, l'image d'origine sinon. */
export const sceneHere = (k: string, world: WorldId = WORLD_ID) => (world !== 'alpes' && PAINTED.has(k) ? `${k}-${world}` : k)
