import { WORLD_ID, type WorldId } from '../data'

/** Scènes communes repeintes au décor du canyon et de l'île (`<nom>-canyon`, `<nom>-ile`) : le fichier sans suffixe montre les Alpes. */
export const LOCAL_SCENES = [
  'airbag', 'artifice', 'aube', 'banquet', 'benevoles', 'boue', 'bougies', 'brocante', 'burgers', 'car',
  'chaises', 'charpentier', 'chien', 'chiots', 'concert', 'concurrent', 'cuisine', 'debutantes', 'detecteur', 'directeur', 'duo', 'electriques', 'equipe', 'essaim',
  'file', 'fillette', 'fresque', 'gantvole', 'glacier', 'guitare', 'habitues', 'handisport', 'inspecteurs', 'mamie', 'maries', 'moustache',
  'nuit', 'ornieres', 'panne', 'panneau', 'parkingvide', 'pelle', 'peur', 'photochute', 'plaque', 'premiernuit',
  'prototype', 'pumpages', 'randonneurs', 'retro', 'roger', 'scolaire', 'secours', 'seminaire', 'sprint', 'stagiaire',
  'tournage', 'travaux', 'trophee', 'tutu', 'vacanciers', 'victoire', 'vieuxbanc', 'virage',
  'baleinepeinte', 'bains', 'cabine', 'cabinepeinte', 'cadenas', 'chaudiere', 'chauves', 'critique', 'ecolenom', 'maillots', 'maires', 'rocher', 'sacha', 'train', 'treve',
  'an-anciens', 'an-brume', 'an-cinema', 'an-clubs', 'an-dolce', 'an-etoiles', 'an-familles', 'an-jeux', 'an-retro', 'an-shapers',
  'ambre1', 'ambre2', 'ambre3', 'arcenciel', 'camoufle', 'cloture', 'concourschien', 'drone', 'encheres', 'foudre', 'groupes', 'halloween', 'inspectrice', 'maquette', 'moustiques', 'oeufs', 'passeport', 'perdu', 'reseau', 'reserve', 'ruisseau', 'sansmoteur', 'sponsorvert', 'terre',
  'boulanger', 'cinema', 'documentaire', 'minibus', 'piolet', 'remorque', 'rep-anselme', 'rep-colette', 'rep-ingrid', 'rep-youssef', 'sono',
  'nouvelles-trace', 'podium-descente', 'podium-duo', 'podium-eliminatoire', 'podium-enduro', 'podium-epoque', 'podium-fourcross', 'podium-nocturne', 'podium-relais', 'podium-xc',
]
const PAINTED = new Set(LOCAL_SCENES.map((x) => 'histoires/' + x))

/** L'image à montrer sur cette montagne : sa version locale si elle existe, l'image d'origine sinon. */
export const sceneHere = (k: string, world: WorldId = WORLD_ID) => (world !== 'alpes' && PAINTED.has(k) ? `${k}-${world}` : k)
