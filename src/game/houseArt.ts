// L'image des bâtiments selon la montagne : le canyon et l'île ont les leurs quand elles sont peintes (scripts/batiments.py), sinon celles des Alpes.
import art from './art.json'
import local from './batiments.json'
import { WORLD_ID } from './data'

export interface HouseArt { file: string; w: number; h: number; anchor: number[]; footCenter?: number[] }
type Local = Partial<Record<string, Record<string, { w: number; h: number; footCenter: number[] }>>>
export const LOCAL_HOUSES = (local as Local)[WORLD_ID] ?? {}
/** Ce bâtiment a-t-il son image à lui sur cette montagne ? */
export const isLocalHouse = (id: string) => id in LOCAL_HOUSES
export const houseFile = (id: string) => (isLocalHouse(id) ? `batiments/${id}-${WORLD_ID}.png` : `${id}.png`)
export const spriteArt = (id: string): HouseArt => {
  const def = (art.sprites as Record<string, HouseArt>)[id]
  return isLocalHouse(id) ? { ...def, ...LOCAL_HOUSES[id], file: houseFile(id) } : def
}
/** L'image d'un aménagement de piste : au canyon, ses bords sont secs (scripts/amenagements.py). */
export const elementFile = (id: string) => (WORLD_ID === 'canyon' ? `amenagements/${id}-canyon.png` : `${id}.png`)
