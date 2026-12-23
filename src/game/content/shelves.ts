// Les rayons de l'album : rangées par ce que l'on faisait quand on les a remplies.
import type { GameState } from '../state'
import { ALBUM, albumReady, pageCount, type AlbumPage } from './album'

/** Toute nouvelle page de l'album doit être dans un rayon, et un seul (testé). */
export const SHELVES: { id: string; name: string; pages: string[] }[] = [
  { id: 'parc', name: 'Le parc', pages: ['elements', 'combos', 'batiments', 'souvenirs', 'capsule', 'visiteurs', 'partenaires', 'fetes', 'calendrier'] },
  { id: 'carte', name: 'Sur la carte', pages: ['habitues', 'animaux', 'surprises', 'objets', 'excuses', 'surmesure', 'groupes', 'duos', 'mots', 'nuits'] },
  { id: 'jouer', name: 'À jouer', pages: ['descente', 'roue', 'coudes', 'sautes', 'carnets', 'serviettes', 'parfums', 'tablees', 'chansons', 'coffres', 'confidences', 'lumiere', 'gravures', 'lexique', 'puzzle', 'eleves', 'moniteurs', 'titres', 'cliches', 'ciel', 'cris', 'loge', 'jouets', 'accuses', 'mur'] },
  { id: 'champions', name: 'Champions', pages: ['stars', 'podiums', 'dedicaces', 'voyages', 'farfelus'] },
  { id: 'recits', name: 'Récits', pages: ['histoires', 'evenements', 'enquetes', 'etiquettes', 'cartes', 'visites', 'memoires', 'derailleur', 'saga'] },
]
export const shelfPages = (id: string): AlbumPage[] => SHELVES.find((x) => x.id === id)!.pages.map((p) => ALBUM.find((a) => a.id === p)!)
export const shelfReady = (s: GameState, id: string) => shelfPages(id).filter((p) => albumReady(s, p)).length
/** Le rayon ouvert en arrivant : celui où une récompense attend, sinon le premier. */
export const firstShelf = (s: GameState) => (SHELVES.find((x) => shelfReady(s, x.id)) ?? SHELVES[0]).id
/** Toutes les découvertes de l'album, et combien il en existe. */
export const albumTotal = (s: GameState) => ({ got: ALBUM.reduce((n, p) => n + pageCount(s, p), 0), all: ALBUM.reduce((n, p) => n + p.items.length, 0) })
