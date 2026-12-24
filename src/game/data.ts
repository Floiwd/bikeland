// Données fixes du jeu : géométrie de la montagne, pistes, bâtiments, catalogue.
// Monde en coordonnées logiques 750 × 1334 (portrait iPhone), fond peint en ×2.

export type Pt = { x: number; y: number }
export const WORLD_W = 750
export const WORLD_H = 1334

const P = (x: number, y: number): Pt => ({ x, y })

import { DAY_EVENTS } from './content/dayEvents'
import { eventsHere } from './content/eventWordsHere'
import { housesHere } from './content/housesHere'
import art from './art.json'
import carte from './carte.json'

const BG = art.background
const OFF = BG.large.offset
const NT = BG.newTrails
/** Coordonnées de la grande carte (3000×4000) vers le monde du parc. */
export const L = (pts: number[][]): Pt[] => pts.map(([x, y]) => ({ x: (x - OFF[0]) / 2, y: (y - OFF[1]) / 2 }))

/** Lissage de Chaikin : arrondit les angles d'une polyligne (extrémités conservées). */
export function smooth(pts: Pt[], iterations = 2): Pt[] {
  let out = pts
  for (let k = 0; k < iterations; k++) {
    const next: Pt[] = [out[0]]
    for (let i = 0; i < out.length - 1; i++) {
      const a = out[i], b = out[i + 1]
      next.push({ x: a.x * 0.75 + b.x * 0.25, y: a.y * 0.75 + b.y * 0.25 })
      next.push({ x: a.x * 0.25 + b.x * 0.75, y: a.y * 0.25 + b.y * 0.75 })
    }
    next.push(out[out.length - 1])
    out = next
  }
  return out
}

// ---------- Montagnes ----------
export type WorldId = 'alpes' | 'canyon' | 'ile'
const storedWorld = typeof localStorage !== 'undefined' ? localStorage.getItem('bikeland-world') : null
export const WORLD_ID: WorldId = storedWorld === 'canyon' || storedWorld === 'ile' ? storedWorld : 'alpes'
export const WORLDS: { id: WorldId; name: string; desc: string; demand: number; unlock: string }[] = [
  { id: 'alpes', name: 'Les Alpes', desc: 'La montagne de départ : forêts, lac et sommets enneigés.', demand: 1, unlock: '' },
  { id: 'canyon', name: 'Canyon Rouge', desc: 'Roche rouge et désert : beaucoup de soleil, des riders venus de loin.', demand: 1.15, unlock: 'Niveau 10 dans les Alpes' },
  { id: 'ile', name: 'Île Volcanique', desc: 'Jungle, cascade et coulée de lave : le paradis du VTT, mais gare aux orages.', demand: 1.3, unlock: 'Niveau 8 au Canyon Rouge, ou niveau 14 dans les Alpes' },
]
export const WORLD = WORLDS.find((w) => w.id === WORLD_ID)!
type WorldArt = { summit: number[]; trailsMeet: number[]; trails: Record<string, { name: string; color: Level; dense: number[][] }> }
const WART = WORLD_ID === 'alpes' ? null : (art as unknown as { worlds: Record<string, WorldArt> }).worlds[WORLD_ID]
// Fonds recomposés par scripts/carte : tracés recentrés sur les chemins peints, route de la navette, terrains
interface Carte { file: string; trails: Record<string, number[][]>; road: number[][]; lots: Record<string, number[]>; friches: Record<string, { file: string; offset: number[]; w: number; h: number }> }
const CARTE = (carte as unknown as Record<WorldId, Carte>)[WORLD_ID]
/** Fond de la grande carte de la montagne en cours. */
export const BG_FILE = CARTE.file
/** Calques posés sur les pistes encore fermées : végétation qui a repoussé et barrière au départ. */
export const FRICHES: Record<string, { file: string; x: number; y: number; w: number; h: number }> = Object.fromEntries(
  Object.entries(CARTE.friches).map(([id, f]) => [id, { file: f.file, ...L([f.offset])[0], w: f.w / 2, h: f.h / 2 }]),
)

// ---------- Lieux du village ----------
export const SPOTS = {
  parking: P(262, 1200), // pied du sprite parking
  plaza: P(395, 1062),
  caisse: P(150, 984),
  caisseFront: P(196, 1004),
  navetteBase: P(604, 1004),
  navetteBoard: P(568, 1030),
  navetteTop: P(BG.summit[0] / 2, BG.summit[1] / 2 + 6),
  pisteArrival: P(BG.trailsMeet[0] / 2, BG.trailsMeet[1] / 2),
}

// Route de la navette (de la gare du bas jusqu'au sommet)
export const ROAD: Pt[] = smooth([P(646, 990), ...L([...CARTE.road].reverse())])

// ---------- Pistes ----------
export type Level = 'verte' | 'bleue' | 'rouge' | 'noire'
export interface PisteDef {
  id: string
  name: string
  level: Level
  path: Pt[]
  slots: number[] // positions des pastilles, en fraction de la longueur
  baseFun: number
  speed: number // px/s de descente
  unlockCost: number // 0 = ouverte au départ
  parkLevel: number // niveau du parc requis pour l'ouvrir
  lift?: 'telesiege' | 'teleski' // remontée qui dessert la piste (sinon la navette)
  overlay?: { file: string; x: number; y: number; w: number; h: number } // calque peint de la piste
}

/** Tracé peint d'une piste (vide pour une piste d'une autre montagne). */
const trail = (id: string): Pt[] => (CARTE.trails[id] ? smooth(L(CARTE.trails[id])) : [])

export const PISTES: PisteDef[] = [
  {
    id: 'myrtilles',
    name: 'Les Myrtilles',
    level: 'verte',
    path: trail('myrtilles'),
    slots: [0.2, 0.45, 0.7, 0.88],
    baseFun: 5,
    speed: 62,
    unlockCost: 0,
    parkLevel: 1,
  },
  {
    id: 'lac',
    name: 'Le Sentier du Lac',
    level: 'bleue',
    path: trail('lac'),
    slots: [0.22, 0.45, 0.68, 0.86],
    baseFun: 7,
    speed: 78,
    unlockCost: 0,
    parkLevel: 1,
  },
  {
    id: 'foret',
    name: 'La Forestière',
    level: 'bleue',
    path: trail('foret'),
    slots: [0.2, 0.42, 0.62, 0.82],
    baseFun: 9,
    speed: 80,
    unlockCost: 3000,
    parkLevel: 2,
  },
  {
    id: 'rouge',
    name: NT.rouge.name,
    level: 'rouge',
    path: smooth([...L(NT.rouge.points)]),
    slots: [0.18, 0.36, 0.54, 0.72, 0.88],
    baseFun: 13,
    speed: 88,
    unlockCost: 12000,
    parkLevel: 4,
    lift: 'telesiege',
    overlay: { file: NT.rouge.file, x: (NT.rouge.offset[0] - OFF[0]) / 2, y: (NT.rouge.offset[1] - OFF[1]) / 2, w: NT.rouge.w / 2, h: NT.rouge.h / 2 },
  },
  {
    id: 'noire',
    name: NT.noire.name,
    level: 'noire',
    path: smooth([...L(NT.noire.points)]),
    slots: [0.16, 0.33, 0.5, 0.67, 0.84],
    baseFun: 18,
    speed: 96,
    unlockCost: 25000,
    parkLevel: 6,
    lift: 'teleski',
    overlay: { file: NT.noire.file, x: (NT.noire.offset[0] - OFF[0]) / 2, y: (NT.noire.offset[1] - OFF[1]) / 2, w: NT.noire.w / 2, h: NT.noire.h / 2 },
  },
]

// ---------- Éléments d'aménagement (roue en deux taps) ----------
export interface ElementDef {
  id: string
  name: string
  cost: number
  fun: number
  levels: Level[]
  parkLevel?: number // niveau du parc requis (1 par défaut)
}
export const ELEMENTS: ElementDef[] = [
  { id: 'virage', name: 'Virage relevé', cost: 250, fun: 2, levels: ['verte', 'bleue'] },
  { id: 'bosses', name: 'Bosses', cost: 400, fun: 3, levels: ['verte', 'bleue'] },
  { id: 'passerelle', name: 'Passerelle', cost: 700, fun: 4, levels: ['bleue'] },
  { id: 'table', name: 'Table de saut', cost: 900, fun: 5, levels: ['bleue', 'rouge'] },
  { id: 'rockgarden', name: 'Jardin de rochers', cost: 1100, fun: 5, levels: ['bleue', 'rouge', 'noire'] },
  { id: 'stepdown', name: 'Step-down', cost: 1300, fun: 6, levels: ['bleue', 'rouge', 'noire'] },
  { id: 'northshore', name: 'Northshore', cost: 1800, fun: 7, levels: ['bleue', 'rouge', 'noire'] },
  { id: 'wallride', name: 'Wallride', cost: 2200, fun: 8, levels: ['rouge', 'noire'] },
  { id: 'drop', name: 'Drop', cost: 2600, fun: 9, levels: ['rouge', 'noire'] },
  { id: 'gap', name: 'Gap', cost: 3200, fun: 11, levels: ['noire'] },
  { id: 'gue', name: 'Gué', cost: 500, fun: 3, levels: ['verte', 'bleue'] },
  { id: 'baleine', name: 'Dos de baleine', cost: 650, fun: 4, levels: ['verte', 'bleue', 'rouge'], parkLevel: 2 },
  { id: 'racines', name: 'Tapis de racines', cost: 800, fun: 4, levels: ['bleue', 'rouge', 'noire'], parkLevel: 2 },
  { id: 'tunnel', name: 'Tunnel en tronc', cost: 1000, fun: 5, levels: ['verte', 'bleue', 'rouge'], parkLevel: 3 },
  { id: 'bascule', name: 'Bascule', cost: 1500, fun: 6, levels: ['bleue', 'rouge'], parkLevel: 3 },
  { id: 'hip', name: 'Hip', cost: 1900, fun: 7, levels: ['bleue', 'rouge', 'noire'], parkLevel: 4 },
  { id: 'escalier', name: 'Escalier de granit', cost: 2400, fun: 8, levels: ['rouge', 'noire'], parkLevel: 5 },
  { id: 'spirale', name: 'Spirale en bois', cost: 3000, fun: 10, levels: ['rouge', 'noire'], parkLevel: 6 },
  { id: 'rampe', name: 'Grande rampe', cost: 3800, fun: 12, levels: ['noire'], parkLevel: 7 },
  { id: 'rondin', name: 'Rondin raboté', cost: 1200, fun: 5, levels: ['verte', 'bleue', 'rouge'], parkLevel: 4 },
  { id: 'bol', name: 'Bol de terre', cost: 2000, fun: 6, levels: ['verte', 'bleue', 'rouge'], parkLevel: 6 },
  { id: 'quarter', name: 'Quarter en bois', cost: 3200, fun: 8, levels: ['bleue', 'rouge'], parkLevel: 8 },
  { id: 'dalle', name: 'Grande dalle', cost: 3600, fun: 10, levels: ['rouge', 'noire'], parkLevel: 9 },
  { id: 'pont', name: 'Pont suspendu', cost: 4200, fun: 9, levels: ['bleue', 'rouge', 'noire'], parkLevel: 10 },
  { id: 'arete', name: 'Arête de terre', cost: 5000, fun: 13, levels: ['rouge', 'noire'], parkLevel: 12 },
  { id: 'tremplin', name: 'Petit tremplin', cost: 600, fun: 4, levels: ['verte', 'bleue'], parkLevel: 2 },
  { id: 'toboggan', name: 'Toboggan de terre', cost: 3400, fun: 10, levels: ['rouge', 'noire'], parkLevel: 8 },
  { id: 'cascade', name: 'Passage sous la cascade', cost: 5600, fun: 12, levels: ['bleue', 'rouge', 'noire'], parkLevel: 13 },
]
export const elementById = (id: string) => ELEMENTS.find((e) => e.id === id)!

// ---------- Combos : les bons enchaînements rapportent beaucoup plus ----------
export type Style = 'flow' | 'saut' | 'technique'
export const STYLE: Record<string, Style> = {
  virage: 'flow', bosses: 'flow', wallride: 'flow', baleine: 'flow', tunnel: 'flow', spirale: 'flow', bol: 'flow', toboggan: 'flow', cascade: 'flow',
  table: 'saut', stepdown: 'saut', drop: 'saut', gap: 'saut', hip: 'saut', rampe: 'saut', quarter: 'saut', arete: 'saut', tremplin: 'saut',
  passerelle: 'technique', rockgarden: 'technique', northshore: 'technique', gue: 'technique', racines: 'technique', bascule: 'technique', escalier: 'technique', rondin: 'technique', dalle: 'technique', pont: 'technique',
}
export const STYLE_NAME: Record<Style, string> = { flow: 'Flow', saut: 'Sauts', technique: 'Technique' }
/** Enchaînements nommés (élément puis élément suivant sur la piste). */
export const COMBOS: { a: string[]; b: string[]; name: string; bonus: number }[] = [
  { a: ['virage'], b: ['bosses'], name: 'Flow parfait', bonus: 4 },
  { a: ['bosses'], b: ['table', 'stepdown'], name: 'Pump & jump', bonus: 6 },
  { a: ['table', 'stepdown', 'drop'], b: ['virage', 'wallride'], name: 'Réception relevée', bonus: 5 },
  { a: ['passerelle', 'northshore'], b: ['northshore', 'rockgarden', 'passerelle'], name: 'Ligne technique', bonus: 7 },
  { a: ['rockgarden'], b: ['drop', 'stepdown'], name: 'Ligne engagée', bonus: 8 },
  { a: ['wallride'], b: ['drop', 'gap'], name: 'Wall & drop', bonus: 10 },
  { a: ['stepdown', 'table'], b: ['drop', 'gap'], name: 'Big line', bonus: 10 },
  { a: ['drop'], b: ['gap'], name: 'Ligne pro', bonus: 14 },
  { a: ['gue'], b: ['baleine', 'tunnel'], name: 'Balade fraîcheur', bonus: 4 },
  { a: ['racines'], b: ['gue', 'escalier'], name: 'Sentier sauvage', bonus: 6 },
  { a: ['baleine'], b: ['table', 'hip'], name: 'Dos rond, grand saut', bonus: 7 },
  { a: ['tunnel'], b: ['virage', 'wallride'], name: 'Sortie de tunnel', bonus: 6 },
  { a: ['bascule'], b: ['passerelle', 'northshore'], name: 'Équilibriste', bonus: 8 },
  { a: ['hip'], b: ['wallride', 'spirale'], name: 'Tout en appui', bonus: 9 },
  { a: ['escalier'], b: ['drop', 'gap'], name: 'Marches du géant', bonus: 11 },
  { a: ['spirale'], b: ['drop', 'stepdown'], name: 'Tire-bouchon', bonus: 12 },
  { a: ['rampe'], b: ['gap', 'hip'], name: 'Lancement', bonus: 15 },
  { a: ['virage'], b: ['gue', 'tunnel'], name: 'Départ en douceur', bonus: 4 },
  { a: ['gue'], b: ['rockgarden', 'racines'], name: 'Lit de rivière', bonus: 6 },
  { a: ['bosses'], b: ['baleine', 'bascule'], name: 'Montagnes russes', bonus: 6 },
  { a: ['passerelle', 'northshore'], b: ['spirale', 'stepdown'], name: 'Charpentier volant', bonus: 9 },
  { a: ['hip'], b: ['rockgarden', 'escalier'], name: 'Atterrissage forcé', bonus: 9 },
  { a: ['wallride'], b: ['rampe', 'hip'], name: 'Du mur au ciel', bonus: 12 },
  { a: ['spirale'], b: ['rampe', 'gap'], name: 'Grand vertige', bonus: 14 },
  { a: ['rondin'], b: ['bol', 'racines'], name: 'Clairière', bonus: 6 },
  { a: ['bol'], b: ['quarter', 'wallride'], name: 'Machine à laver', bonus: 10 },
  { a: ['quarter'], b: ['table', 'arete'], name: 'Ligne de skatepark', bonus: 12 },
  { a: ['pont'], b: ['rondin', 'dalle'], name: 'Traversée du ravin', bonus: 12 },
  { a: ['dalle'], b: ['drop', 'gap'], name: 'Pierre qui roule', bonus: 13 },
  { a: ['arete'], b: ['spirale', 'bol'], name: 'Fil du rasoir', bonus: 15 },
  { a: ['tremplin'], b: ['virage', 'baleine'], name: 'Premier envol', bonus: 5 },
  { a: ['rondin', 'bosses'], b: ['tremplin'], name: 'Prendre son élan', bonus: 5 },
  { a: ['toboggan'], b: ['gap', 'hip'], name: 'Coup de canon', bonus: 14 },
  { a: ['dalle', 'arete'], b: ['toboggan'], name: 'Avalanche', bonus: 14 },
  { a: ['pont', 'gue'], b: ['cascade'], name: 'Remonter à la source', bonus: 12 },
  { a: ['cascade'], b: ['toboggan', 'tunnel'], name: 'Grandes eaux', bonus: 13 },
]

// ---------- Bâtiments et améliorations (3 axes max) ----------
export type BuildingId = 'caisse' | 'navette' | 'cafe' | 'location' | 'snack' | 'toilettes' | 'atelier' | 'boutique' | 'secours' | 'hebergement' | 'telesiege' | 'teleski'
  | 'ecole' | 'pumptrack' | 'lavage' | 'camping' | 'bureau' | 'solaire' | 'parking2' | 'piquenique' | 'ebike' | 'parcenfants'
  | 'glacier' | 'photo' | 'airbag' | 'scene' | 'musee' | 'resto' | 'tyrolienne' | 'spa' | 'telecabine' | 'observatoire'
export type Need = 'pause' | 'faim' | 'toilettes' | 'reparation' | 'shopping'
export interface UpgradeDef {
  id: string
  name: string
  values: number[] // valeur par niveau (niveau 0 = départ)
  costs: number[] // coût pour passer au niveau suivant
  unit: string
}
export interface ServiceDef {
  need: Need
  duration: number // secondes passées sur place
  gain: number // satisfaction gagnée
  missing: number // satisfaction perdue si le bâtiment n'existe pas
  price?: string // amélioration qui fixe le prix (absent = gratuit)
  bonus?: string // amélioration qui ajoute de la satisfaction
}
export interface BuildingDef {
  id: BuildingId
  name: string
  desc: string
  upgrades: UpgradeDef[]
  managerCost?: number
  managerName?: string
  service?: ServiceDef
  build?: { cost: number; time: number; level: number } // constructible sur un emplacement
  perk?: PerkDef
}
/** Effets passifs des bâtiments de la v0.4 (valeur = id d'amélioration ou nombre fixe). */
export interface PerkDef {
  demand?: string | number // % d'affluence en plus
  sat?: string | number // points de satisfaction à l'arrivée
  sale?: { chance: string; price: string; weather?: Partial<Record<Weather, number>> } // % des riders qui achètent, prix, effet de la météo
  nightly?: { count: string; price: string } // % des riders qui restent le soir, prix
  daily?: string // € gagnés chaque soir
}
const TIROIR = (v: number[]): UpgradeDef => ({ id: 'caisse', name: 'Tiroir-caisse', values: v.map((x) => x * 2), costs: v.slice(1).map((x) => Math.round((x * 0.3) / 50) * 50), unit: ' €' })
export const BUILDINGS: Record<BuildingId, BuildingDef> = housesHere<BuildingId, BuildingDef>({
  caisse: {
    id: 'caisse',
    name: 'Caisse',
    desc: 'Vend les forfaits. La recette s’accumule dans le coffre.',
    upgrades: [
      { id: 'guichets', name: 'Guichets', values: [1, 2, 3, 4], costs: [400, 1200, 3000], unit: '' },
      { id: 'coffre', name: 'Coffre', values: [1200, 3000, 7000, 16000], costs: [500, 1500, 4000], unit: ' €' },
      { id: 'accueil', name: 'Accueil', values: [0, 4, 8, 12], costs: [600, 1800, 4500], unit: ' pts' },
    ],
    managerCost: 2000,
    managerName: 'Gérant de caisse',
  },
  telesiege: {
    id: 'telesiege',
    name: 'Télésiège des Crêtes',
    desc: 'Monte les riders et leurs vélos jusqu’au départ de la piste rouge. Sièges de 4 places.',
    upgrades: [
      { id: 'debit', name: 'Débit', values: [6, 4.5, 3.5, 2.5], costs: [3000, 8000, 18000], unit: ' s entre deux sièges' },
      { id: 'vitesse', name: 'Vitesse', values: [45, 55, 65, 80], costs: [2500, 7000, 15000], unit: ' m/s' },
    ],
  },
  teleski: {
    id: 'teleski',
    name: 'Téléski du Ravin',
    desc: 'Tire les riders un par un jusqu’au départ de la piste noire.',
    upgrades: [
      { id: 'debit', name: 'Débit', values: [2.6, 2, 1.5, 1.1], costs: [4000, 10000, 22000], unit: ' s entre deux perches' },
      { id: 'vitesse', name: 'Vitesse', values: [40, 50, 60, 72], costs: [3000, 8000, 18000], unit: ' m/s' },
    ],
  },
  navette: {
    id: 'navette',
    name: 'Navette',
    desc: 'Monte les riders au sommet. Le trajet est compris dans le forfait.',
    upgrades: [
      { id: 'places', name: 'Places', values: [10, 15, 20, 30], costs: [600, 1800, 5000], unit: ' places' },
      { id: 'vitesse', name: 'Vitesse', values: [1, 1.25, 1.5, 1.8], costs: [500, 1500, 4000], unit: '×' },
    ],
  },
  cafe: {
    id: 'cafe',
    name: 'Café',
    desc: 'Une pause entre deux descentes. Les riders reviennent contents.',
    upgrades: [
      { id: 'places', name: 'Places assises', values: [4, 8, 12, 20], costs: [400, 1200, 3500], unit: ' places' },
      { id: 'qualite', name: 'Qualité', values: [12, 15, 18, 22], costs: [500, 1500, 4000], unit: ' € par client' },
      TIROIR([500, 1200, 3000, 8000]),
    ],
    managerCost: 1500,
    managerName: 'Gérant du café',
    service: { need: 'pause', duration: 9, gain: 5, missing: 2, price: 'qualite' },
    build: { cost: 900, time: 20, level: 1 },
  },
  location: {
    id: 'location',
    name: 'Location de vélos',
    desc: 'Loue des VTT aux riders qui n’ont pas le leur. Attire plus de débutants.',
    upgrades: [
      { id: 'flotte', name: 'Flotte de VTT', values: [20, 40, 70, 110], costs: [600, 1800, 4500], unit: ' vélos par jour' },
      { id: 'tarif', name: 'Tarif location', values: [20, 26, 32, 39], costs: [500, 1500, 4000], unit: ' € par location' },
      TIROIR([500, 1200, 3000, 8000]),
    ],
    managerCost: 1800,
    managerName: 'Gérant de la location',
    build: { cost: 1500, time: 30, level: 1 },
  },
  snack: {
    id: 'snack',
    name: 'Snack',
    desc: 'Burgers et frites : les riders affamés y déjeunent.',
    upgrades: [
      { id: 'places', name: 'Tables', values: [6, 10, 16, 24], costs: [500, 1500, 4000], unit: ' places' },
      { id: 'menu', name: 'Menu', values: [22, 27, 32, 38], costs: [600, 1800, 4500], unit: ' € par repas' },
      TIROIR([800, 2000, 5000, 12000]),
    ],
    managerCost: 2200,
    managerName: 'Gérant du snack',
    service: { need: 'faim', duration: 12, gain: 6, missing: 5, price: 'menu' },
    build: { cost: 1400, time: 30, level: 2 },
  },
  toilettes: {
    id: 'toilettes',
    name: 'Toilettes',
    desc: 'Indispensables : sans elles, les riders repartent mécontents.',
    upgrades: [
      { id: 'places', name: 'Cabines', values: [2, 4, 6, 10], costs: [300, 900, 2500], unit: ' cabines' },
      { id: 'proprete', name: 'Propreté', values: [0, 2, 4, 6], costs: [400, 1200, 3000], unit: ' pts' },
    ],
    service: { need: 'toilettes', duration: 4, gain: 1, missing: 6, bonus: 'proprete' },
    build: { cost: 500, time: 15, level: 1 },
  },
  atelier: {
    id: 'atelier',
    name: 'Atelier',
    desc: 'Répare les crevaisons et les dérailleurs tordus. Sans atelier, un rider en panne rentre chez lui.',
    upgrades: [
      { id: 'places', name: 'Mécaniciens', values: [1, 2, 3, 5], costs: [700, 2000, 5000], unit: '' },
      { id: 'tarif', name: 'Tarif', values: [28, 36, 44, 52], costs: [500, 1500, 4000], unit: ' € par réparation' },
      TIROIR([600, 1500, 4000, 10000]),
    ],
    managerCost: 2500,
    managerName: 'Chef d’atelier',
    service: { need: 'reparation', duration: 10, gain: 4, missing: 10, price: 'tarif' },
    build: { cost: 1800, time: 40, level: 2 },
  },
  boutique: {
    id: 'boutique',
    name: 'Boutique',
    desc: 'Maillots, gants, pièces : un souvenir avant de partir.',
    upgrades: [
      { id: 'places', name: 'Cabines d’essayage', values: [3, 6, 10, 15], costs: [600, 1800, 4500], unit: ' clients' },
      { id: 'gamme', name: 'Gamme', values: [35, 45, 56, 68], costs: [800, 2400, 6000], unit: ' € par achat' },
      TIROIR([1000, 2500, 6000, 15000]),
    ],
    managerCost: 3000,
    managerName: 'Responsable boutique',
    service: { need: 'shopping', duration: 6, gain: 2, missing: 0, price: 'gamme' },
    build: { cost: 2500, time: 45, level: 3 },
  },
  secours: {
    id: 'secours',
    name: 'Poste de secours',
    desc: 'Les chutes sont vite prises en charge : moins de riders mécontents, et les familles ont confiance.',
    upgrades: [
      { id: 'equipe', name: 'Secouristes', values: [1, 2, 3, 4], costs: [800, 2400, 6000], unit: '' },
      { id: 'quad', name: 'Matériel', values: [0, 1, 2, 3], costs: [700, 2000, 5000], unit: ' pts' },
    ],
    build: { cost: 2000, time: 35, level: 3 },
  },
  hebergement: {
    id: 'hebergement',
    name: 'Chalet-hôtel',
    desc: 'Des riders restent dormir : la recette des nuits tombe chaque soir, et le parc attire de plus loin.',
    upgrades: [
      { id: 'chambres', name: 'Chambres', values: [8, 12, 16, 22], costs: [2000, 6000, 15000], unit: ' % des riders' },
      { id: 'nuit', name: 'Prix de la nuit', values: [75, 92, 110, 130], costs: [1500, 4500, 11000], unit: ' €' },
      TIROIR([2000, 5000, 12000, 30000]),
    ],
    managerCost: 4000,
    managerName: 'Directeur de l’hôtel',
    build: { cost: 6000, time: 60, level: 4 },
  },

  ecole: {
    id: 'ecole',
    name: 'École VTT',
    desc: 'Des moniteurs donnent des cours aux débutants. Plus de monde, et des cours payants.',
    upgrades: [
      { id: 'eleves', name: 'Moniteurs', values: [8, 12, 16, 22], costs: [2500, 7000, 16000], unit: ' % des riders' },
      { id: 'cours', name: 'Prix du cours', values: [45, 56, 68, 82], costs: [2000, 6000, 14000], unit: ' €' },
      TIROIR([1500, 4000, 10000, 25000]),
    ],
    managerCost: 5000,
    managerName: 'Chef moniteur',
    build: { cost: 3500, time: 45, level: 3 },
    perk: { demand: 6, sale: { chance: 'eleves', price: 'cours' } },
  },
  pumptrack: {
    id: 'pumptrack',
    name: 'Pumptrack',
    desc: 'Une boucle de bosses pour s’amuser en attendant la navette. Les riders arrivent de meilleure humeur.',
    upgrades: [
      { id: 'piste', name: 'Tracé', values: [4, 6, 8, 11], costs: [1500, 4500, 11000], unit: ' pts de satisfaction' },
      { id: 'eclairage', name: 'Éclairage et gradins', values: [4, 6, 9, 12], costs: [2000, 6000, 14000], unit: ' % d’affluence' },
    ],
    build: { cost: 1800, time: 30, level: 2 },
    perk: { sat: 'piste', demand: 'eclairage' },
  },
  lavage: {
    id: 'lavage',
    name: 'Station de lavage',
    desc: 'Les riders nettoient leur vélo avant de repartir. Petit prix, beaucoup de clients.',
    upgrades: [
      { id: 'postes', name: 'Postes de lavage', values: [20, 30, 40, 55], costs: [800, 2500, 6000], unit: ' % des riders' },
      { id: 'tarif', name: 'Tarif', values: [6, 8, 10, 12], costs: [700, 2000, 5000], unit: ' €' },
      TIROIR([300, 800, 2000, 5000]),
    ],
    managerCost: 1800,
    managerName: 'Responsable lavage',
    build: { cost: 1200, time: 20, level: 2 },
    perk: { sale: { chance: 'postes', price: 'tarif' } },
  },
  camping: {
    id: 'camping',
    name: 'Camping',
    desc: 'Des tentes et des vans au pied des pistes. Des nuitées chaque soir, et des riders qui viennent de loin.',
    upgrades: [
      { id: 'emplacements', name: 'Emplacements', values: [8, 12, 16, 21], costs: [3000, 8000, 18000], unit: ' % des riders' },
      { id: 'nuitee', name: 'Prix de la nuitée', values: [28, 34, 41, 49], costs: [2500, 7000, 15000], unit: ' €' },
      TIROIR([1500, 4000, 9000, 20000]),
    ],
    managerCost: 5000,
    managerName: 'Gardien du camping',
    build: { cost: 5000, time: 50, level: 5 },
    perk: { demand: 8, nightly: { count: 'emplacements', price: 'nuitee' } },
  },
  bureau: {
    id: 'bureau',
    name: 'Bureau marketing',
    desc: 'Pub, réseaux sociaux et partenaires : le parc se fait connaître et les sponsors paient chaque soir.',
    upgrades: [
      { id: 'campagnes', name: 'Campagnes', values: [8, 14, 20, 28], costs: [4000, 10000, 24000], unit: ' % d’affluence' },
      { id: 'sponsors', name: 'Sponsors', values: [400, 1000, 2200, 4500], costs: [5000, 12000, 28000], unit: ' € par jour' },
    ],
    build: { cost: 4000, time: 40, level: 4 },
    perk: { demand: 'campagnes', daily: 'sponsors' },
  },
  solaire: {
    id: 'solaire',
    name: 'Centrale solaire',
    desc: 'Des panneaux sur la colline : l’électricité revendue rapporte chaque soir, surtout quand il fait beau.',
    upgrades: [
      { id: 'panneaux', name: 'Panneaux', values: [800, 1600, 3000, 5000], costs: [6000, 15000, 32000], unit: ' € par jour' },
    ],
    build: { cost: 7000, time: 45, level: 6 },
    perk: { daily: 'panneaux' },
  },
  parking2: {
    id: 'parking2',
    name: 'Grand parking',
    desc: 'Plus de places pour les voitures et les vans : plus de riders peuvent venir.',
    upgrades: [
      { id: 'places', name: 'Places', values: [10, 15, 20, 28], costs: [2500, 7000, 16000], unit: ' % d’affluence' },
    ],
    build: { cost: 2500, time: 25, level: 3 },
    perk: { demand: 'places' },
  },
  piquenique: {
    id: 'piquenique',
    name: 'Aire de pique-nique',
    desc: 'Des tables à l’ombre pour souffler. Gratuit et apprécié.',
    upgrades: [
      { id: 'tables', name: 'Tables', values: [3, 4, 6, 8], costs: [500, 1500, 4000], unit: ' pts de satisfaction' },
    ],
    build: { cost: 600, time: 12, level: 2 },
    perk: { sat: 'tables' },
  },
  ebike: {
    id: 'ebike',
    name: 'Location e-bike',
    desc: 'Des VTT électriques haut de gamme. Cher, mais les riders adorent.',
    upgrades: [
      { id: 'flotte', name: 'Flotte', values: [10, 15, 20, 28], costs: [6000, 15000, 32000], unit: ' % des riders' },
      { id: 'tarif', name: 'Tarif', values: [60, 72, 85, 100], costs: [5000, 12000, 26000], unit: ' €' },
      TIROIR([3000, 8000, 18000, 40000]),
    ],
    managerCost: 8000,
    managerName: 'Chef d’atelier e-bike',
    build: { cost: 9000, time: 55, level: 7 },
    perk: { demand: 6, sale: { chance: 'flotte', price: 'tarif' } },
  },
  parcenfants: {
    id: 'parcenfants',
    name: 'Parc enfants',
    desc: 'Draisiennes et mini-pistes pour les enfants : les familles viennent en nombre.',
    upgrades: [
      { id: 'jeux', name: 'Modules', values: [6, 10, 14, 20], costs: [4000, 10000, 22000], unit: ' % d’affluence' },
      { id: 'animateurs', name: 'Animateurs', values: [3, 5, 7, 10], costs: [3500, 9000, 20000], unit: ' pts de satisfaction' },
    ],
    build: { cost: 6000, time: 40, level: 8 },
    perk: { demand: 'jeux', sat: 'animateurs' },
  },
  // ---------- Loisirs et détente ----------
  glacier: {
    id: 'glacier',
    name: 'Camion à glaces',
    desc: 'Myrtille, génépi ou piment. Les ventes s’envolent au soleil et fondent sous la pluie.',
    upgrades: [
      { id: 'parfums', name: 'Parfums', values: [22, 30, 38, 48], costs: [600, 1800, 4500], unit: ' % des riders' },
      { id: 'cornet', name: 'Prix du cornet', values: [6, 8, 10, 12], costs: [500, 1500, 4000], unit: ' €' },
      TIROIR([300, 800, 2000, 5000]),
    ],
    managerCost: 1500,
    managerName: 'Glacier',
    build: { cost: 900, time: 15, level: 2 },
    perk: { sale: { chance: 'parfums', price: 'cornet', weather: { soleil: 1.5, pluie: 0.35, orage: 0.2 } } },
  },
  photo: {
    id: 'photo',
    name: 'Studio photo',
    desc: 'Un photographe attend les riders au meilleur saut. Peu résistent à leur propre exploit.',
    upgrades: [
      { id: 'appareils', name: 'Appareils', values: [16, 24, 32, 42], costs: [1500, 4500, 11000], unit: ' % des riders' },
      { id: 'tirage', name: 'Prix du tirage', values: [15, 19, 23, 28], costs: [1200, 3600, 9000], unit: ' €' },
      TIROIR([600, 1500, 4000, 10000]),
    ],
    managerCost: 3500,
    managerName: 'Photographe',
    build: { cost: 3000, time: 30, level: 3 },
    perk: { sale: { chance: 'appareils', price: 'tirage' } },
  },
  airbag: {
    id: 'airbag',
    name: 'Airbag',
    desc: 'Un énorme coussin d’air pour apprendre les figures sans se faire mal. Les jeunes en raffolent.',
    upgrades: [
      { id: 'taille', name: 'Taille', values: [8, 12, 16, 22], costs: [3000, 8000, 18000], unit: ' % d’affluence' },
      { id: 'coach', name: 'Coachs', values: [2, 4, 6, 8], costs: [2500, 7000, 15000], unit: ' pts de satisfaction' },
    ],
    build: { cost: 5500, time: 35, level: 4 },
    perk: { demand: 'taille', sat: 'coach' },
  },
  scene: {
    id: 'scene',
    name: 'Scène de concert',
    desc: 'Des groupes du coin jouent en fin de journée. On vient pour rouler, on reste pour danser.',
    upgrades: [
      { id: 'affiche', name: 'Programmation', values: [7, 11, 16, 22], costs: [4000, 11000, 24000], unit: ' % d’affluence' },
      { id: 'sono', name: 'Sonorisation', values: [3, 5, 7, 10], costs: [3000, 8000, 18000], unit: ' pts de satisfaction' },
    ],
    build: { cost: 8000, time: 45, level: 5 },
    perk: { demand: 'affiche', sat: 'sono' },
  },
  musee: {
    id: 'musee',
    name: 'Musée du vélo',
    desc: 'Grands-bis, prototypes et la fourche de 1996 de Gus. Idéal les jours de pluie.',
    upgrades: [
      { id: 'collection', name: 'Collection', values: [18, 26, 34, 44], costs: [4500, 12000, 26000], unit: ' % des riders' },
      { id: 'billet', name: 'Prix du billet', values: [14, 17, 21, 25], costs: [3500, 9000, 20000], unit: ' €' },
      TIROIR([1000, 2500, 6000, 15000]),
    ],
    managerCost: 6000,
    managerName: 'Conservateur',
    build: { cost: 9000, time: 50, level: 6 },
    perk: { demand: 4, sale: { chance: 'collection', price: 'billet', weather: { pluie: 1.8, orage: 2 } } },
  },
  resto: {
    id: 'resto',
    name: 'Restaurant panoramique',
    desc: 'Une grande terrasse face aux sommets. La réservation est vivement conseillée.',
    upgrades: [
      { id: 'tables', name: 'Tables', values: [12, 17, 22, 30], costs: [7000, 18000, 38000], unit: ' % des riders' },
      { id: 'carte', name: 'Prix du menu', values: [48, 58, 69, 82], costs: [6000, 15000, 32000], unit: ' €' },
      TIROIR([2500, 6500, 15000, 36000]),
    ],
    managerCost: 9000,
    managerName: 'Chef de salle',
    build: { cost: 12000, time: 55, level: 7 },
    perk: { sat: 3, sale: { chance: 'tables', price: 'carte' } },
  },
  tyrolienne: {
    id: 'tyrolienne',
    name: 'Tour et tyrolienne',
    desc: 'Vingt-cinq mètres de haut, quatre cents mètres de câble et beaucoup de cris.',
    upgrades: [
      { id: 'cables', name: 'Câbles', values: [14, 20, 27, 36], costs: [8000, 20000, 42000], unit: ' % des riders' },
      { id: 'ticket', name: 'Prix du passage', values: [32, 39, 47, 56], costs: [7000, 18000, 38000], unit: ' €' },
      TIROIR([2500, 6500, 15000, 36000]),
    ],
    managerCost: 10000,
    managerName: 'Chef de tour',
    build: { cost: 15000, time: 60, level: 8 },
    perk: { demand: 7, sale: { chance: 'cables', price: 'ticket' } },
  },
  observatoire: {
    id: 'observatoire',
    name: 'Observatoire',
    desc: 'Le soir, on range les vélos et on lève la tête. Des séances payantes chaque soir, et bien plus d’histoires pendant les nocturnes.',
    upgrades: [
      { id: 'places', name: 'Places', values: [12, 17, 22, 28], costs: [9000, 22000, 46000], unit: ' % des riders' },
      { id: 'seance', name: 'Prix de la séance', values: [25, 31, 38, 46], costs: [8000, 20000, 42000], unit: ' €' },
      TIROIR([3000, 8000, 19000, 44000]),
    ],
    managerCost: 12000,
    managerName: 'Astronome',
    build: { cost: 17000, time: 60, level: 9 },
    perk: { demand: 5, nightly: { count: 'places', price: 'seance' } },
  },
  spa: {
    id: 'spa',
    name: 'Spa des Cimes',
    desc: 'Bains chauds et sauna pour les muscles fatigués. Personne n’a jamais voulu en sortir.',
    upgrades: [
      { id: 'bains', name: 'Bains', values: [10, 14, 19, 26], costs: [11000, 27000, 56000], unit: ' % des riders' },
      { id: 'soin', name: 'Prix du soin', values: [75, 92, 110, 130], costs: [10000, 24000, 50000], unit: ' €' },
      TIROIR([4000, 10000, 24000, 55000]),
    ],
    managerCost: 14000,
    managerName: 'Responsable du spa',
    build: { cost: 20000, time: 65, level: 10 },
    perk: { sat: 5, sale: { chance: 'bains', price: 'soin' } },
  },
  telecabine: {
    id: 'telecabine',
    name: 'Télécabine panoramique',
    desc: 'Les promeneurs montent admirer la vue, même sans vélo. Un nouveau public pour le parc.',
    upgrades: [
      { id: 'cabines', name: 'Cabines', values: [14, 20, 27, 36], costs: [18000, 42000, 85000], unit: ' % d’affluence' },
      { id: 'panorama', name: 'Billet promeneur', values: [2500, 5000, 9000, 15000], costs: [16000, 38000, 78000], unit: ' € par jour' },
    ],
    build: { cost: 34000, time: 80, level: 12 },
    perk: { demand: 'cabines', daily: 'panorama' },
  },
}, WORLD_ID)
// ---------- Améliorations longues ----------
// Chaque amélioration est décrite avec ses premiers niveaux ; la suite est calculée ici, jusqu'à UPGRADE_STEPS.
export const UPGRADE_STEPS = 10
const COST_GROWTH = 3
const nice = (n: number) => { const p = 10 ** Math.max(1, Math.floor(Math.log10(n)) - 1); return Math.round(n / p) * p }
function extendUpgrade(u: UpgradeDef) {
  const v = u.values
  const step = v[v.length - 1] - v[v.length - 2]
  const percent = u.unit.includes('%')
  const points = u.unit.includes('pts')
  while (u.costs.length < UPGRADE_STEPS) {
    const last = v[v.length - 1]
    let n: number
    if (step < 0) n = Math.round(last * 0.88 * 100) / 100 // délais : toujours plus courts
    else if (u.id === 'caisse' || u.id === 'coffre') n = nice(last * 2)
    else if (u.unit.includes('par jour') && u.unit.includes('€')) n = nice(last * 1.5) // les contrats suivent la taille du parc
    else if (percent) n = Math.min(95, last + Math.max(1, Math.round(step * 0.5)))
    else if (points) n = last + Math.max(1, Math.round(step * 0.4))
    else if (u.id === 'flotte') n = nice(last * 1.5) // les vélos suivent l'affluence
    else n = Math.round((last + step) * 100) / 100
    v.push(n)
    u.costs.push(nice(u.costs[u.costs.length - 1] * COST_GROWTH))
  }
}
for (const b of Object.values(BUILDINGS)) b.upgrades.forEach(extendUpgrade)

export const REVENUE_BUILDINGS: BuildingId[] = ['caisse', 'cafe', 'location', 'snack', 'atelier', 'boutique', 'hebergement', 'ecole', 'lavage', 'camping', 'ebike', 'glacier', 'photo', 'musee', 'resto', 'tyrolienne', 'spa', 'observatoire']
export const SERVICE_BY_NEED: Record<Need, BuildingId> = {
  pause: 'cafe', faim: 'snack', toilettes: 'toilettes', reparation: 'atelier', shopping: 'boutique',
}
export const CONSTRUCTIBLES = (Object.values(BUILDINGS).filter((b) => b.build) as (BuildingDef & { build: NonNullable<BuildingDef['build']> })[])
export type Constructible = BuildingId

// ---------- Emplacements de bâtiments ----------
export interface LotDef {
  id: string
  x: number
  y: number
  price: number
  level: number // niveau du parc requis pour l'acheter
  initial?: BuildingId | 'parking' // bâtiment déjà construit au départ
}
const LP = (x: number, y: number) => ({ x: Math.round((x - OFF[0]) / 2), y: Math.round((y - OFF[1]) / 2) })
export const LOTS: LotDef[] = [
  { id: 'l-caisse', x: 150, y: 984, price: 0, level: 1, initial: 'caisse' },
  { id: 'l-parking', x: 262, y: 1200, price: 0, level: 1, initial: 'parking' },
  { id: 'l-navette', x: 604, y: 1004, price: 0, level: 1, initial: 'navette' },
  { id: 'l-sud-est', x: 585, y: 1174, price: 300, level: 1 },
  { id: 'l-centre', x: 410, y: 1118, price: 700, level: 1 },
  { id: 'l-ouest', x: 70, y: 1110, price: 1500, level: 2 },
  { id: 'l-est', x: 684, y: 1112, price: 2200, level: 3 },
  { id: 'l-sud', x: 470, y: 1265, price: 3000, level: 4 },
  { id: 'l-sud-ouest', x: 110, y: 1270, price: 4000, level: 5 },
  // agrandissement v0.4 : terrains autour du parc (grande carte)
  { id: 'l-x1', ...LP(1426, 3641), price: 3500, level: 3 },
  { id: 'l-x2', ...LP(721, 3126), price: 5000, level: 4 },
  { id: 'l-x3', ...LP(1686, 3821), price: 7000, level: 5 },
  { id: 'l-x4', ...LP(1975, 3703), price: 9000, level: 6 },
  { id: 'l-x5', ...LP(302, 3404), price: 12000, level: 7 },
  { id: 'l-x6', ...LP(312, 3792), price: 16000, level: 8 },
  { id: 'l-x7', ...LP(394, 2685), price: 22000, level: 9 },
  // les hauteurs
  { id: 'l-x8', ...LP(790, 1690), price: 30000, level: 10 },
  { id: 'l-x9', ...LP(2385, 2262), price: 38000, level: 11 },
  { id: 'l-x10', ...LP(1175, 1960), price: 48000, level: 12 },
  { id: 'l-x11', ...LP(700, 2130), price: 60000, level: 13 },
  { id: 'l-x12', ...LP(2320, 1370), price: 75000, level: 14 },
]
// chaque montagne a son relief : mêmes terrains (identifiants des sauvegardes), autres positions
for (const l of LOTS) Object.assign(l, LP(CARTE.lots[l.id][0], CARTE.lots[l.id][1]))

// ---------- Progression : niveaux du parc ----------
export const LEVEL_XP = [0, 250, 800, 1800, 3500, 6000, 9500, 14000, 20000, 28000, 40000, 55000, 75000, 100000, 130000, 170000, 220000]
// au-delà du niveau 17, chaque niveau demande 22 % d'XP de plus que le précédent, jusqu'au niveau 60
for (let gap = 60000; LEVEL_XP.length < 60; gap *= 1.22) LEVEL_XP.push(Math.round((LEVEL_XP[LEVEL_XP.length - 1] + gap) / 1000) * 1000)
export const levelOf = (xp: number) => {
  let l = 1
  while (l < LEVEL_XP.length && xp >= LEVEL_XP[l]) l++
  return l
}

// ---------- Saison et météo ----------
export const SEASON_DAYS = 28 // une journée de jeu ≈ une semaine, d'avril à octobre
export const MONTHS = ['Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre']
export const MONTH_DEMAND = [0.65, 0.85, 1.0, 1.3, 1.35, 0.9, 0.65]
export type Weather = 'soleil' | 'nuageux' | 'pluie' | 'orage'
export const WEATHER: Record<Weather, { name: string; demand: number; sat: number }> = {
  soleil: { name: 'Soleil', demand: 1.15, sat: 1 },
  nuageux: { name: 'Nuageux', demand: 1, sat: 0 },
  pluie: { name: 'Pluie', demand: 0.6, sat: -2 },
  orage: { name: 'Orage', demand: 0.35, sat: -3 },
}

// ---------- Événements du jour ----------
export type { EventDef } from './content/dayEvents'
export const EVENTS = eventsHere(DAY_EVENTS, WORLD_ID)

// ---------- Temps ----------
export const DAY_REAL_SECONDS = 240 // une journée = 4 min réelles
export const OPEN_MIN = 9 * 60
export const CLOSE_MIN = 18 * 60
export const LAST_ARRIVAL_MIN = 16 * 60
// nocturnes : avec au moins une piste éclairée, le parc rouvre de 18 h à 21 h
export const NIGHT_START = 18 * 60
export const NIGHT_CLOSE = 21 * 60
export const NIGHT_LAST_ARRIVAL = 19 * 60 + 30
export const LIGHT_LEVEL = 5
export const LIGHT_COST: Record<Level, number> = { verte: 4000, bleue: 6000, rouge: 10000, noire: 15000 }
export const GAME_MIN_PER_SEC = (CLOSE_MIN - OPEN_MIN) / DAY_REAL_SECONDS
export const OFFLINE_MAX_SECONDS = 8 * 3600
export const OFFLINE_EFFICIENCY = 0.05 // part d'une journée gagnée par tranche de 4 min hors ligne

// ---------- Outils géométriques ----------
// Longueurs cumulées de chaque tracé, calculées une seule fois : la simulation interroge
// ces tracés plusieurs fois par rider et par image.
const cumCache = new WeakMap<Pt[], Float64Array>()
function cumOf(path: Pt[]): Float64Array {
  let c = cumCache.get(path)
  if (c && c.length === path.length) return c
  c = new Float64Array(path.length)
  for (let i = 1; i < path.length; i++) c[i] = c[i - 1] + Math.hypot(path[i].x - path[i - 1].x, path[i].y - path[i - 1].y)
  cumCache.set(path, c)
  return c
}
/** Premier point i ≥ 1 dont la distance cumulée atteint dist (recherche dichotomique). */
function segAt(c: Float64Array, dist: number): number {
  let lo = 1, hi = c.length - 1
  while (lo < hi) {
    const m = (lo + hi) >> 1
    if (c[m] >= dist) hi = m
    else lo = m + 1
  }
  return lo
}
export const pathLength = (path: Pt[]): number => (path.length ? cumOf(path)[path.length - 1] : 0)
export function pointAt(path: Pt[], dist: number): Pt {
  const p = pointDirAt(path, dist)
  return { x: p.x, y: p.y }
}
// autres montagnes : on remplace les pistes et le sommet
if (WART) {
  const LW = (pts: number[][]): Pt[] => pts.map(([x, y]) => ({ x: (x - OFF[0]) / 2, y: (y - OFF[1]) / 2 }))
  SPOTS.navetteTop = LW([WART.summit])[0]
  SPOTS.navetteTop.y += 6
  SPOTS.pisteArrival = LW([WART.trailsMeet])[0]
  const lv: Record<string, Partial<PisteDef>> = {
    t1: { slots: [0.18, 0.38, 0.58, 0.78], baseFun: 6, speed: 64, unlockCost: 0, parkLevel: 1 },
    t2: { slots: [0.16, 0.33, 0.5, 0.67, 0.84], baseFun: 9, speed: 74, unlockCost: 4000, parkLevel: 2 },
    t3: { slots: [0.15, 0.3, 0.45, 0.6, 0.75, 0.9], baseFun: 14, speed: 86, unlockCost: 15000, parkLevel: 4 },
  }
  PISTES.length = 0
  for (const [id, t] of Object.entries(WART.trails)) {
    PISTES.push({ id, name: t.name, level: t.color, path: trail(id), ...(lv[id] as Omit<PisteDef, 'id' | 'name' | 'level' | 'path'>) })
  }
}
export const ROAD_LEN = pathLength(ROAD)
/** Rythme de la navette : la route repeinte est plus sinueuse, la durée d'un trajet reste celle d'avant. */
export const ROAD_PACE = ROAD_LEN / { alpes: 1533, canyon: 1378, ile: 1175 }[WORLD_ID]

/** Point et direction unitaire à une distance donnée le long du tracé. */
export function pointDirAt(path: Pt[], dist: number): { x: number; y: number; dx: number; dy: number } {
  if (path.length < 2) return { x: path[0].x, y: path[0].y, dx: 0, dy: 1 }
  const cum = cumOf(path)
  const d = Math.max(0, dist)
  const i = segAt(cum, d)
  const a = path[i - 1], b = path[i]
  const seg = cum[i] - cum[i - 1]
  const k = seg === 0 ? 0 : Math.min(1, (d - cum[i - 1]) / seg)
  return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, dx: seg ? (b.x - a.x) / seg : 0, dy: seg ? (b.y - a.y) / seg : 1 }
}

// ---------- Carte (limites de la caméra) ----------
// Grande carte 3000×4000 autour du parc ; le parc (750×1334 en monde) est placé à l'offset ÷2.
const LARGE = art.background.large
export const MAP = { x: -LARGE.offset[0] / 2, y: -LARGE.offset[1] / 2, w: LARGE.w / 2, h: LARGE.h / 2 }

// ---------- Remontées mécaniques ----------
export const LIFTS = {
  telesiege: { seat: 4, bottom: L([NT.rouge.lift.bas])[0], top: L([NT.rouge.lift.haut])[0], sprBas: 'telesiege-bas', sprHaut: 'telesiege-haut' },
  teleski: { seat: 1, bottom: L([NT.noire.lift.bas])[0], top: L([NT.noire.lift.haut])[0], sprBas: 'teleski-bas', sprHaut: 'teleski-haut' },
} as const
export type LiftId = keyof typeof LIFTS
export const ACCESS_ROAD = L(BG.large.accessRoad.points)
