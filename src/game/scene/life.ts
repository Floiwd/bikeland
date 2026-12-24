// Vie des bâtiments : riders au pumptrack, sauts dans l'airbag, concert, cours de l'école, vapeur du spa.
import { Container, Graphics, Sprite, type Texture } from 'pixi.js'
import { LOTS, WORLD_ID, type BuildingId, type WorldId } from '../data'
import { isLocalHouse } from '../houseArt'
import type { GameState } from '../state'
import type { Frames } from './atlas'
import type { Particles } from './particles'
import { FALLS, LAKE } from './wildlife'
import type { ViewRect } from './sky'

/** Positions en unités du monde, depuis le point au sol du bâtiment. */
type Actor =
  | { kind: 'loop'; char: string; x: number; y: number; rx: number; ry: number; period: number; at: number; bump?: number }
  | { kind: 'jump'; char: string; from: [number, number]; lip: [number, number]; to: [number, number]; every: number; at: number }
  | { kind: 'stand'; frame: string; x: number; y: number; dir?: number; dance?: boolean; evening?: boolean }
  | { kind: 'zip'; frame: string; from: [number, number]; to: [number, number]; every: number }
  | { kind: 'rotor'; x: number; y: number; size: number }
  | { kind: 'flame'; x: number; y: number; evening?: boolean }
  | { kind: 'fx'; fx: string; x: number; y: number; every: number; size: number; evening?: boolean }

const LIFE: Partial<Record<BuildingId, Actor[]>> = {
  pumptrack: [
    { kind: 'loop', char: 'rider4', x: 0, y: -20, rx: 66, ry: 30, period: 9, at: 0, bump: 4 },
    { kind: 'loop', char: 'rider3', x: 0, y: -20, rx: 66, ry: 30, period: 9, at: 0.4, bump: 4 },
    { kind: 'loop', char: 'rider6', x: 0, y: -20, rx: 66, ry: 30, period: 9, at: 0.72, bump: 4 },
  ],
  parcenfants: [
    { kind: 'loop', char: 'rider5', x: 9, y: -34, rx: 50, ry: 25, period: 15, at: 0, bump: 2 },
    { kind: 'loop', char: 'rider5', x: 9, y: -34, rx: 50, ry: 25, period: 15, at: 0.45, bump: 2 },
    { kind: 'stand', frame: 'public1', x: -30, y: 8 },
  ],
  airbag: [
    { kind: 'jump', char: 'rider4', from: [66, 42], lip: [18, -4], to: [-14, -14], every: 7, at: 0 },
    { kind: 'jump', char: 'rider1', from: [66, 42], lip: [18, -4], to: [-10, -20], every: 7, at: 0.5 },
    { kind: 'stand', frame: 'public2', x: 78, y: 18 },
  ],
  scene: [
    { kind: 'stand', frame: 'batteur', x: 8, y: -22 },
    { kind: 'stand', frame: 'guitariste', x: -20, y: -5, dance: true },
    { kind: 'stand', frame: 'bassiste', x: 32, y: -13, dance: true },
    { kind: 'stand', frame: 'chanteuse', x: 6, y: 0, dance: true },
    { kind: 'stand', frame: 'public1', x: -14, y: 46, dance: true },
    { kind: 'stand', frame: 'public3', x: 8, y: 52, dir: -1, dance: true },
    { kind: 'stand', frame: 'public4', x: 30, y: 45, dir: -1, dance: true },
    { kind: 'stand', frame: 'public2', x: 48, y: 34, dir: -1, dance: true },
    { kind: 'stand', frame: 'photographe', x: 72, y: 32, dir: 1 },
    { kind: 'fx', fx: 'note1', x: -24, y: -34, every: 1.1, size: 1 },
    { kind: 'fx', fx: 'note2', x: 34, y: -40, every: 1.4, size: 1 },
  ],
  ecole: [
    { kind: 'loop', char: 'rider5', x: 16, y: 6, rx: 34, ry: 11, period: 10, at: 0 },
    { kind: 'loop', char: 'rider5', x: 16, y: 6, rx: 34, ry: 11, period: 10, at: 0.35 },
    { kind: 'stand', frame: 'rider3-debout', x: -28, y: 14, dir: -1 },
  ],
  photo: [{ kind: 'stand', frame: 'photographe', x: 46, y: 24 }],
  glacier: [
    { kind: 'stand', frame: 'public4', x: -6, y: 16, dir: -1 },
    { kind: 'stand', frame: 'assis4', x: 40, y: 0 },
  ],
  musee: [
    { kind: 'stand', frame: 'public1', x: 4, y: 40 },
    { kind: 'stand', frame: 'photographe', x: 24, y: 42, dir: 1 },
  ],
  resto: [
    { kind: 'stand', frame: 'assis1', x: -51, y: -14 },
    { kind: 'stand', frame: 'assis2', x: -28, y: -14, dir: -1 },
    { kind: 'stand', frame: 'assis3', x: 3, y: -1, dir: -1 },
    { kind: 'stand', frame: 'assis2', x: 27, y: 0 },
    { kind: 'stand', frame: 'assis1', x: 50, y: 0, dir: -1 },
    { kind: 'stand', frame: 'assis4', x: 78, y: -14, dir: -1 },
  ],
  piquenique: [
    { kind: 'stand', frame: 'assis3', x: -38, y: -17 },
    { kind: 'stand', frame: 'assis4', x: 1, y: -3 },
    { kind: 'stand', frame: 'assis2', x: 24, y: -3, dir: -1 },
    { kind: 'fx', fx: 'fumee1', x: 10, y: -46, every: 0.9, size: 0.45 },
  ],
  atelier: [
    { kind: 'stand', frame: 'rider3-debout', x: 30, y: 2 },
    { kind: 'fx', fx: 'eclat', x: 16, y: -20, every: 1.6, size: 0.45 },
  ],
  location: [{ kind: 'stand', frame: 'rider6-debout', x: -4, y: 16, dir: -1 }],
  boutique: [
    { kind: 'stand', frame: 'rider5-debout', x: -2, y: 16 },
    { kind: 'stand', frame: 'public1', x: 44, y: 22, dir: -1 },
  ],
  secours: [{ kind: 'stand', frame: 'secouriste', x: 34, y: 10 }],
  hebergement: [
    { kind: 'stand', frame: 'assis3', x: 50, y: 0 },
    { kind: 'stand', frame: 'assis1', x: 70, y: -10, dir: -1 },
  ],
  bureau: [
    { kind: 'stand', frame: 'rider2-debout', x: 28, y: -4, dir: -1 },
    { kind: 'stand', frame: 'public1', x: 72, y: 2, dir: -1 },
  ],
  solaire: [{ kind: 'rotor', x: 33, y: -90.5, size: 0.56 }, { kind: 'fx', fx: 'eclat', x: -14, y: -26, every: 1.8, size: 0.6 }],
  ebike: [
    { kind: 'stand', frame: 'rider2-debout', x: -14, y: 6, dir: -1 },
    { kind: 'fx', fx: 'eclat', x: 34, y: -8, every: 2.2, size: 0.35 },
  ],
  tyrolienne: [
    { kind: 'zip', frame: 'public2', from: [-6, -96], to: [82, 6], every: 6 },
    { kind: 'stand', frame: 'public1', x: 40, y: 26, dir: -1 },
  ],
  telecabine: [
    { kind: 'stand', frame: 'rider5-debout', x: -56, y: 4, dir: -1 },
    { kind: 'stand', frame: 'rider4-debout', x: -40, y: 10, dir: -1 },
  ],
  toilettes: [
    { kind: 'stand', frame: 'rider5-debout', x: -16, y: 18 },
    { kind: 'stand', frame: 'rider1-debout', x: -30, y: 12, dir: -1 },
  ],
  lavage: [
    { kind: 'stand', frame: 'rider2-roule1', x: 4, y: -4 },
    { kind: 'fx', fx: 'eau', x: 8, y: -8, every: 0.3, size: 1 },
  ],
  camping: [
    { kind: 'flame', x: -16, y: -18, evening: true },
    { kind: 'stand', frame: 'campeur1', x: 8, y: -20, evening: true },
    { kind: 'stand', frame: 'campeur2', x: -40, y: -22, dir: -1, evening: true },
    { kind: 'fx', fx: 'fumee2', x: -16, y: -34, every: 1.2, size: 0.4, evening: true },
  ],
  observatoire: [
    { kind: 'stand', frame: 'public2', x: 30, y: 24, dir: 1, evening: true },
    { kind: 'stand', frame: 'public4', x: -8, y: 34, dir: -1, evening: true },
    { kind: 'stand', frame: 'public1', x: 46, y: 16, dir: 1, evening: true },
    { kind: 'fx', fx: 'eclat', x: 38, y: -84, every: 1.6, size: 0.5, evening: true },
  ],
  spa: [
    { kind: 'fx', fx: 'fumee1', x: -36, y: -4, every: 1.1, size: 0.55 },
    { kind: 'fx', fx: 'fumee1', x: 13, y: 6, every: 1.3, size: 0.55 },
  ],
}

/** Là où le bâtiment a sa propre image, les tables et les bancs ne sont pas aux mêmes places. */
const LIFE_HERE: Partial<Record<WorldId, typeof LIFE>> = {
  ile: {
    resto: [
      { kind: 'stand', frame: 'assis1', x: -48, y: -6 },
      { kind: 'stand', frame: 'assis2', x: -18, y: -5, dir: -1 },
      { kind: 'stand', frame: 'assis3', x: 5, y: -1 },
      { kind: 'stand', frame: 'assis2', x: 34, y: -1, dir: -1 },
      { kind: 'stand', frame: 'assis1', x: 46, y: -19 },
      { kind: 'stand', frame: 'assis4', x: 69, y: -23, dir: -1 },
    ],
    hebergement: [
      { kind: 'stand', frame: 'assis3', x: 45, y: -1 },
      { kind: 'stand', frame: 'assis1', x: 65, y: -9, dir: -1 },
    ],
    spa: [
      { kind: 'fx', fx: 'fumee1', x: -47, y: -18, every: 1.1, size: 0.55 },
      { kind: 'fx', fx: 'fumee1', x: 7, y: -12, every: 1.3, size: 0.55 },
    ],
    pumptrack: [
      { kind: 'loop', char: 'rider4', x: 0, y: -18, rx: 70, ry: 37, period: 9, at: 0, bump: 4 },
      { kind: 'loop', char: 'rider3', x: 0, y: -18, rx: 70, ry: 37, period: 9, at: 0.4, bump: 4 },
      { kind: 'loop', char: 'rider6', x: 0, y: -18, rx: 70, ry: 37, period: 9, at: 0.72, bump: 4 },
    ],
    parcenfants: [
      { kind: 'loop', char: 'rider5', x: 0, y: -20, rx: 60, ry: 34, period: 15, at: 0, bump: 2 },
      { kind: 'loop', char: 'rider5', x: 0, y: -20, rx: 60, ry: 34, period: 15, at: 0.45, bump: 2 },
      { kind: 'stand', frame: 'public1', x: -28, y: 38 },
    ],
    airbag: [
      { kind: 'jump', char: 'rider4', from: [82, 36], lip: [38, -14], to: [-6, -16], every: 7, at: 0 },
      { kind: 'jump', char: 'rider1', from: [82, 36], lip: [38, -14], to: [0, -26], every: 7, at: 0.5 },
      { kind: 'stand', frame: 'public2', x: 24, y: 42 },
    ],
    scene: [
      { kind: 'stand', frame: 'batteur', x: 2, y: -32 },
      { kind: 'stand', frame: 'guitariste', x: -32, y: -26, dance: true },
      { kind: 'stand', frame: 'bassiste', x: 14, y: -14, dance: true },
      { kind: 'stand', frame: 'chanteuse', x: -10, y: -16, dance: true },
      { kind: 'stand', frame: 'public1', x: -52, y: 8, dance: true },
      { kind: 'stand', frame: 'public3', x: -34, y: 16, dir: -1, dance: true },
      { kind: 'stand', frame: 'public4', x: -20, y: 28, dir: -1, dance: true },
      { kind: 'stand', frame: 'public2', x: 4, y: 34, dir: -1, dance: true },
      { kind: 'stand', frame: 'photographe', x: -68, y: 4 },
      { kind: 'fx', fx: 'note1', x: -32, y: -58, every: 1.1, size: 1 },
      { kind: 'fx', fx: 'note2', x: 16, y: -48, every: 1.4, size: 1 },
    ],
    photo: [
      { kind: 'stand', frame: 'photographe', x: 8, y: 28 },
    ],
    glacier: [
      { kind: 'stand', frame: 'public4', x: -2, y: 22, dir: -1 },
      { kind: 'stand', frame: 'assis4', x: 32, y: -2 },
    ],
    musee: [
      { kind: 'stand', frame: 'public1', x: -28, y: 26 },
      { kind: 'stand', frame: 'photographe', x: 30, y: 28 },
    ],
    piquenique: [
      { kind: 'stand', frame: 'assis3', x: -30, y: -2 },
      { kind: 'stand', frame: 'assis4', x: 2, y: 12 },
      { kind: 'stand', frame: 'assis2', x: 28, y: 24, dir: -1 },
      { kind: 'fx', fx: 'fumee1', x: 8, y: -44, every: 0.9, size: 0.45 },
    ],
    bureau: [
      { kind: 'stand', frame: 'rider2-debout', x: 4, y: 18, dir: -1 },
      { kind: 'stand', frame: 'public1', x: 42, y: 12, dir: -1 },
    ],
    solaire: [
      { kind: 'rotor', x: 24.5, y: -90.5, size: 0.59 },
      { kind: 'fx', fx: 'eclat', x: -30, y: -22, every: 1.8, size: 0.6 },
    ],
    ebike: [
      { kind: 'stand', frame: 'rider2-debout', x: 26, y: 24, dir: -1 },
      { kind: 'fx', fx: 'eclat', x: 2, y: -28, every: 2.2, size: 0.35 },
    ],
    tyrolienne: [
      { kind: 'zip', frame: 'public2', from: [54, -128], to: [122, -4], every: 6 },
      { kind: 'stand', frame: 'public1', x: 20, y: 22, dir: -1 },
    ],
    telecabine: [
      { kind: 'stand', frame: 'rider5-debout', x: -46, y: 14, dir: -1 },
      { kind: 'stand', frame: 'rider4-debout', x: -30, y: 22, dir: -1 },
    ],
    lavage: [
      { kind: 'stand', frame: 'rider2-roule1', x: -8, y: 6 },
      { kind: 'fx', fx: 'eau', x: -4, y: 2, every: 0.3, size: 1 },
    ],
    camping: [
      { kind: 'flame', x: -8, y: -14, evening: true },
      { kind: 'stand', frame: 'campeur1', x: 16, y: -12, evening: true },
      { kind: 'stand', frame: 'campeur2', x: -30, y: -14, dir: -1, evening: true },
      { kind: 'fx', fx: 'fumee2', x: -8, y: -30, every: 1.2, size: 0.4, evening: true },
    ],
    observatoire: [
      { kind: 'stand', frame: 'public2', x: 38, y: 4, evening: true },
      { kind: 'stand', frame: 'public4', x: 14, y: -2, dir: -1, evening: true },
      { kind: 'stand', frame: 'public1', x: -20, y: 26, evening: true },
      { kind: 'fx', fx: 'eclat', x: 38, y: -122, every: 1.6, size: 0.5, evening: true },
    ],
  },
  canyon: {
    resto: [
      { kind: 'stand', frame: 'assis1', x: -70, y: -8 },
      { kind: 'stand', frame: 'assis2', x: -45, y: -5, dir: -1 },
      { kind: 'stand', frame: 'assis3', x: -17, y: 6, dir: -1 },
      { kind: 'stand', frame: 'assis2', x: -14, y: 18 },
      { kind: 'stand', frame: 'assis1', x: 14, y: 19, dir: -1 },
      { kind: 'stand', frame: 'assis4', x: 53, y: 18, dir: -1 },
    ],
    hebergement: [
      { kind: 'stand', frame: 'assis3', x: 13, y: 28 },
      { kind: 'stand', frame: 'assis1', x: 44, y: 24, dir: -1 },
    ],
    spa: [
      { kind: 'fx', fx: 'fumee1', x: -42, y: -12, every: 1.1, size: 0.55 },
      { kind: 'fx', fx: 'fumee1', x: 14, y: 4, every: 1.3, size: 0.55 },
    ],
    atelier: [
      { kind: 'stand', frame: 'rider3-debout', x: 24, y: 14 },
      { kind: 'fx', fx: 'eclat', x: 0, y: -10, every: 1.6, size: 0.45 },
    ],
    location: [
      { kind: 'stand', frame: 'rider6-debout', x: -28, y: 18 },
    ],
    secours: [
      { kind: 'stand', frame: 'secouriste', x: 14, y: 22 },
    ],
    ecole: [
      { kind: 'loop', char: 'rider5', x: 8, y: 12, rx: 46, ry: 14, period: 10, at: 0 },
      { kind: 'loop', char: 'rider5', x: 8, y: 12, rx: 46, ry: 14, period: 10, at: 0.35 },
      { kind: 'stand', frame: 'rider3-debout', x: -36, y: 18, dir: -1 },
    ],
    pumptrack: [
      { kind: 'loop', char: 'rider4', x: -1, y: -12, rx: 63, ry: 37, period: 9, at: 0, bump: 4 },
      { kind: 'loop', char: 'rider3', x: -1, y: -12, rx: 63, ry: 37, period: 9, at: 0.4, bump: 4 },
      { kind: 'loop', char: 'rider6', x: -1, y: -12, rx: 63, ry: 37, period: 9, at: 0.72, bump: 4 },
    ],
    parcenfants: [
      { kind: 'loop', char: 'rider5', x: 0, y: -12, rx: 56, ry: 28, period: 15, at: 0, bump: 2 },
      { kind: 'loop', char: 'rider5', x: 0, y: -12, rx: 56, ry: 28, period: 15, at: 0.45, bump: 2 },
      { kind: 'stand', frame: 'public1', x: -46, y: 33 },
    ],
    airbag: [
      { kind: 'jump', char: 'rider4', from: [78, 40], lip: [38, -12], to: [-6, -26], every: 7, at: 0 },
      { kind: 'jump', char: 'rider1', from: [78, 40], lip: [38, -12], to: [0, -36], every: 7, at: 0.5 },
      { kind: 'stand', frame: 'public2', x: 28, y: 40 },
    ],
    scene: [
      { kind: 'stand', frame: 'batteur', x: 2, y: -28 },
      { kind: 'stand', frame: 'guitariste', x: -28, y: -22, dance: true },
      { kind: 'stand', frame: 'bassiste', x: 15, y: -8, dance: true },
      { kind: 'stand', frame: 'chanteuse', x: -10, y: -10, dance: true },
      { kind: 'stand', frame: 'public1', x: -46, y: 14, dance: true },
      { kind: 'stand', frame: 'public3', x: -28, y: 24, dir: -1, dance: true },
      { kind: 'stand', frame: 'public4', x: -8, y: 32, dir: -1, dance: true },
      { kind: 'stand', frame: 'public2', x: 10, y: 42, dir: -1, dance: true },
      { kind: 'stand', frame: 'photographe', x: -64, y: 8 },
      { kind: 'fx', fx: 'note1', x: -28, y: -52, every: 1.1, size: 1 },
      { kind: 'fx', fx: 'note2', x: 16, y: -42, every: 1.4, size: 1 },
    ],
    photo: [
      { kind: 'stand', frame: 'photographe', x: -8, y: 32 },
    ],
    glacier: [
      { kind: 'stand', frame: 'public4', x: -4, y: 26, dir: -1 },
      { kind: 'stand', frame: 'assis4', x: 25, y: 14 },
    ],
    musee: [
      { kind: 'stand', frame: 'public1', x: -34, y: 28 },
      { kind: 'stand', frame: 'photographe', x: 42, y: 24 },
    ],
    piquenique: [
      { kind: 'stand', frame: 'assis3', x: -32, y: 6 },
      { kind: 'stand', frame: 'assis4', x: -14, y: 28, dir: -1 },
      { kind: 'stand', frame: 'assis2', x: 14, y: 12, dir: -1 },
      { kind: 'fx', fx: 'fumee1', x: 6, y: -44, every: 0.9, size: 0.45 },
    ],
    bureau: [
      { kind: 'stand', frame: 'rider2-debout', x: 40, y: 20, dir: -1 },
      { kind: 'stand', frame: 'public1', x: 62, y: 10, dir: -1 },
    ],
    solaire: [
      { kind: 'rotor', x: 29, y: -86.5, size: 0.59 },
      { kind: 'fx', fx: 'eclat', x: -30, y: -18, every: 1.8, size: 0.6 },
    ],
    ebike: [
      { kind: 'stand', frame: 'rider2-debout', x: -42, y: 18 },
      { kind: 'fx', fx: 'eclat', x: -3, y: -24, every: 2.2, size: 0.35 },
    ],
    tyrolienne: [
      { kind: 'zip', frame: 'public2', from: [52, -114], to: [122, -4], every: 6 },
      { kind: 'stand', frame: 'public1', x: 20, y: 26, dir: -1 },
    ],
    telecabine: [
      { kind: 'stand', frame: 'rider5-debout', x: -4, y: 2, dir: -1 },
      { kind: 'stand', frame: 'rider4-debout', x: 12, y: -8, dir: -1 },
    ],
    toilettes: [
      { kind: 'stand', frame: 'rider5-debout', x: -18, y: 16 },
      { kind: 'stand', frame: 'rider1-debout', x: -34, y: 9, dir: -1 },
    ],
    lavage: [
      { kind: 'stand', frame: 'rider2-roule1', x: 4, y: 8 },
      { kind: 'fx', fx: 'eau', x: 8, y: 4, every: 0.3, size: 1 },
    ],
    camping: [
      { kind: 'flame', x: 2, y: -6, evening: true },
      { kind: 'stand', frame: 'campeur1', x: 28, y: -4, evening: true },
      { kind: 'stand', frame: 'campeur2', x: -24, y: -10, dir: -1, evening: true },
      { kind: 'fx', fx: 'fumee2', x: 2, y: -22, every: 1.2, size: 0.4, evening: true },
    ],
    observatoire: [
      { kind: 'stand', frame: 'public2', x: 42, y: 14, evening: true },
      { kind: 'stand', frame: 'public4', x: 10, y: 10, dir: -1, evening: true },
      { kind: 'stand', frame: 'public1', x: -16, y: 34, evening: true },
      { kind: 'fx', fx: 'eclat', x: 32, y: -112, every: 1.6, size: 0.5, evening: true },
    ],
  },
}
const lifeOf = (b: BuildingId) => (isLocalHouse(b) ? LIFE_HERE[WORLD_ID]?.[b] : undefined) ?? LIFE[b] ?? []

/** Lumières de nuit : [x, y, largeur, hauteur, couleur]. Les autres bâtiments ont des fenêtres éclairées. */
export type Glow = [number, number, number, number, number?]
const WINDOWS: Glow[] = [[-28, -22, 62, 50], [26, -16, 62, 50], [0, 8, 130, 54]]
const GLOWS: Partial<Record<string, Glow[]>> = {
  parking: [], airbag: [], pumptrack: [], parcenfants: [], piquenique: [],
  camping: [[-16, -20, 150, 100, 0xffa040], [-16, -24, 60, 50, 0xffd080]],
  scene: [[-22, -18, 80, 80, 0xff5fa0], [32, -22, 80, 80, 0x50c8ff], [6, -10, 90, 70, 0xffc860], [20, 44, 150, 60, 0xb070ff]],
  observatoire: [[4, -52, 90, 80, 0xffb050], [-36, -8, 60, 46], [-8, -8, 50, 40], [16, 8, 110, 54, 0xff7050]],
  spa: [[-34, -4, 66, 44, 0x50e0e0], [11, 7, 66, 44, 0x50e0e0], [-6, -30, 90, 50]],
}
const GLOWS_HERE: Partial<Record<WorldId, typeof GLOWS>> = {
  ile: {
    parking2: [],
    camping: [[-8, -16, 150, 100, 0xffa040], [-8, -20, 60, 50, 0xffd080]],
    scene: [[-30, -30, 80, 80, 0xff5fa0], [14, -22, 80, 80, 0x50c8ff], [-10, -20, 90, 70, 0xffc860], [-26, 20, 150, 60, 0xb070ff]],
    observatoire: [[14, -88, 80, 70, 0xffb050], [0, -36, 46, 46], [32, -48, 46, 46], [48, -8, 110, 54, 0xff7050]],
    spa: [[-47, -14, 66, 44, 0x50e0e0], [7, -8, 66, 44, 0x50e0e0], [-2, -34, 90, 50]],
  },
  canyon: {
    parking2: [],
    camping: [[2, -8, 150, 100, 0xffa040], [2, -12, 60, 50, 0xffd080]],
    scene: [[-28, -26, 80, 80, 0xff5fa0], [16, -16, 80, 80, 0x50c8ff], [-10, -14, 90, 70, 0xffc860], [-22, 26, 150, 60, 0xb070ff]],
    observatoire: [[12, -74, 80, 70, 0xffb050], [-38, -18, 46, 46], [18, -28, 46, 46], [48, 4, 110, 54, 0xff7050]],
    spa: [[-42, -6, 66, 44, 0x50e0e0], [14, 10, 66, 44, 0x50e0e0], [-4, -26, 90, 50]],
  },
}
export const glowsOf = (b: string): Glow[] => (isLocalHouse(b) ? GLOWS_HERE[WORLD_ID]?.[b] : undefined) ?? GLOWS[b] ?? WINDOWS

export type Place = 'concert' | 'repas' | 'feu' | 'eau' | 'eolienne' | 'route' | null
const SOUNDS: Partial<Record<BuildingId, Place>> = { scene: 'concert', cafe: 'repas', snack: 'repas', resto: 'repas', piquenique: 'repas', camping: 'feu', solaire: 'eolienne' }
/** Ce qu'on entend à l'endroit regardé (centre de l'écran), et à quel point (0..1). */
export function placeAt(s: GameState, view: ViewRect, open: boolean, night: number, car: { x: number; y: number } | null = null): { place: Place; close: number } {
  const x = view.x + view.w / 2, y = view.y + view.h / 2
  const best: { place: Place; close: number } = { place: null, close: 0 }
  const hear = (place: Place, px: number, py: number, reach: number) => {
    const close = 1 - Math.hypot(px - x, (py - y) * 1.4) / reach
    if (close > best.close) { best.close = close; best.place = place }
  }
  for (const lot of LOTS) {
    const st = s.lots[lot.id]
    const place = st.building && st.buildLeft <= 0 ? SOUNDS[st.building as BuildingId] : null
    if (place && (place === 'eolienne' || (place === 'feu' ? night > 0.15 : open))) hear(place, lot.x, lot.y, place === 'concert' ? 260 : 150)
  }
  if (LAKE) hear('eau', LAKE.x, LAKE.y, 140)
  if (car) hear('route', car.x, car.y, 130)
  for (const f of FALLS) hear('eau', f.x, f.y, 240)
  return best
}

interface Live { a: Actor; body: Sprite | null; c: Container | null; x: number; y: number; t: number }

export class BuildingLife {
  private live: Live[] = []
  private clock = 0
  /** force du vent : 1 par beau temps, plus fort sous l'orage */
  wind = 1
  constructor(private depth: Container, private frames: Frames, private shadowTex: Texture, private fx: Particles) {}

  rebuild(s: GameState) {
    for (const l of this.live.splice(0)) l.c?.destroy({ children: true, context: true })
    for (const lot of LOTS) {
      const st = s.lots[lot.id]
      if (!st.building || st.buildLeft > 0) continue
      for (const a of lifeOf(st.building as BuildingId)) {
        let c: Container | null = null, body: Sprite | null = null
        if (a.kind !== 'fx') {
          c = new Container()
          c.eventMode = 'none'
          const shadow = new Sprite(this.shadowTex)
          shadow.anchor.set(0.5)
          shadow.scale.set(a.kind === 'stand' ? 0.18 : 0.28)
          body = new Sprite()
          c.addChild(shadow, body)
          this.depth.addChild(c)
          if (a.kind === 'rotor') { c.position.set(lot.x + a.x, lot.y + a.y); c.zIndex = lot.y + 0.5; shadow.visible = false }
          if (a.kind === 'zip') {
            // câble de la tyrolienne
            c.addChildAt(new Graphics().moveTo(...a.from).lineTo(...a.to).stroke({ color: 0x3a3f42, width: 1.2, alpha: 0.85 }), 0)
            c.position.set(lot.x, lot.y)
            c.zIndex = lot.y + 61
            shadow.visible = false
          }
          this.show(body, a.kind === 'stand' || a.kind === 'zip' ? a.frame : a.kind === 'rotor' ? 'rotor' : a.kind === 'flame' ? 'flamme1' : `${a.char}-roule1`, a.kind === 'stand' ? a.dir ?? 1 : 1)
          if (a.kind === 'flame') shadow.visible = false
          if (a.kind === 'stand' || a.kind === 'flame') { c.position.set(lot.x + a.x, lot.y + a.y); c.zIndex = lot.y + 1 + Math.max(0, a.y) }
        }
        this.live.push({ a, body, c, x: lot.x, y: lot.y, t: Math.random() })
      }
    }
  }

  private show(sp: Sprite, name: string, dir: number) {
    const f = this.frames[name]
    if (sp.texture !== f) { sp.texture = f; sp.anchor.copyFrom(f.defaultAnchor!) }
    sp.scale.set(0.22 * dir, 0.22)
  }

  /** open : le parc est ouvert ; dehors, il n'y a plus personne. */
  update(dt: number, open: boolean, view: ViewRect, night: number) {
    const now = (this.clock += dt)
    const seen = (x: number, y: number) => x > view.x - 100 && x < view.x + view.w + 100 && y > view.y - 80 && y < view.y + view.h + 120
    for (const l of this.live) {
      const a = l.a
      const on = 'evening' in a && a.evening ? night > 0.15 : open || a.kind === 'rotor'
      if (l.c) l.c.visible = on
      if (!on || !seen(l.x, l.y)) continue
      if (a.kind === 'fx') {
        l.t -= dt
        if (l.t <= 0) {
          l.t = a.every * (0.7 + Math.random() * 0.6)
          this.fx.emit(a.fx, l.x + a.x + (Math.random() - 0.5) * 12, l.y + a.y, { vx: 2, vy: -5, size: a.size })
        }
      } else if (a.kind === 'stand') {
        if (a.dance) l.body!.y = -Math.max(0, Math.sin(now * 7 + a.x)) * 3
      } else if (a.kind === 'flame') {
        this.show(l.body!, `flamme${1 + (Math.floor(now * 9) % 4)}`, 1)
        l.body!.scale.y *= 0.9 + Math.sin(now * 13) * 0.12
      } else if (a.kind === 'rotor') {
        l.body!.scale.set(a.size)
        l.body!.rotation += dt * (1.6 + Math.sin(now * 0.3) * 0.6) * this.wind
      } else if (a.kind === 'zip') {
        const u = ((now / a.every) % 1) * 1.6 // une descente, puis un temps d'attente
        const k = Math.min(1, u) ** 1.4
        l.body!.position.set(a.from[0] + (a.to[0] - a.from[0]) * k, a.from[1] + (a.to[1] - a.from[1]) * k + 24)
        l.body!.rotation = Math.sin(now * 5) * 0.12
        l.body!.alpha = Math.min(1, u * 10, Math.max(0, (1.12 - u) * 9))
      } else if (a.kind === 'loop') {
        const q = (now / a.period + a.at) * Math.PI * 2
        const vx = -Math.sin(q) * a.rx, vy = Math.cos(q) * a.ry
        l.c!.position.set(l.x + a.x + Math.cos(q) * a.rx, l.y + a.y + Math.sin(q) * a.ry)
        l.c!.zIndex = l.y + 1 + a.y + Math.sin(q) * a.ry + a.ry
        const flat = Math.abs(vx) < a.rx * 0.35
        this.show(l.body!, `${a.char}-${flat ? (vy < 0 ? 'dos' : 'face') : a.bump && Math.sin(q * 6) < -0.3 ? 'bas' : Math.floor(now * 4) % 2 ? 'roule1' : 'roule2'}`, vx > 0 ? -1 : 1)
        l.body!.y = a.bump ? -Math.max(0, Math.sin(q * 6)) * a.bump : 0
      } else this.jump(l, a, now)
    }
  }

  /** Élan sur la rampe, figure en l'air, atterrissage dans le coussin, puis on s'efface. */
  private jump(l: Live, a: Extract<Actor, { kind: 'jump' }>, now: number) {
    const u = (now / a.every + a.at) % 1
    const run = 0.22, air = 0.42, rest = 0.6
    const lerp = (p: [number, number], q: [number, number], k: number) => { l.c!.position.set(l.x + p[0] + (q[0] - p[0]) * k, l.y + p[1] + (q[1] - p[1]) * k) }
    const c = l.c!, body = l.body!
    c.visible = u < rest
    c.alpha = Math.min(1, u * 25, (rest - u) * 12)
    c.zIndex = l.y + 60
    body.rotation = 0
    body.y = 0
    if (u < run) { lerp(a.from, a.lip, (u / run) ** 1.5); this.show(body, `${a.char}-roule1`, 1) } else if (u < air) {
      const k = (u - run) / (air - run)
      lerp(a.lip, a.to, k)
      body.y = -4 * k * (1 - k) * 34
      body.rotation = -0.3 + k * 0.5
      this.show(body, `${a.char}-${k > 0.25 && k < 0.75 ? (a.at ? 'superman' : 'sansmains') : 'saut'}`, 1)
    } else {
      lerp(a.to, a.to, 0)
      if (l.t !== -1) { l.t = -1; this.fx.dustRing(l.x + a.to[0], l.y + a.to[1], 6, 4) }
      this.show(body, `${a.char}-chute`, 1)
    }
    if (u < run) l.t = 0
  }
}
