// Couleur du sol de chaque montagne : teinte les aménagements et la poussière pour qu'ils se fondent dans le décor.
import { WORLD_ID } from '../data'

export const SOIL = {
  alpes: { element: 0xffffff, dust: 0xffffff },
  canyon: { element: 0xffd3ac, dust: 0xffd2a6 },
  ile: { element: 0xdcaa98, dust: 0xe2b09c },
}[WORLD_ID]

/** Effets faits de terre (les autres gardent leur couleur). */
export const isEarth = (name: string) => name.startsWith('poussiere') || name === 'terre' || name === 'boue'
