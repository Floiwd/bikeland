import { type BuildingId, type Level, type Weather } from '../game/data'
import { houseFile } from '../game/houseArt'
import * as sim from '../game/sim'
import { engine } from './context'

export const ART = import.meta.env.BASE_URL + 'art/'
/** icône de l'appli, celle déclarée dans index.html */
export const APP_ICON = document.querySelector<HTMLLinkElement>('link[rel=icon]')?.href ?? ''
export const icon = (k: string) => `${ART}ui/ico-${k}.png`
export const SPRITE_OF: Partial<Record<BuildingId, string>> = { telesiege: 'telesiege-bas', teleski: 'teleski-bas' }
export const sprite = (b: BuildingId) => `${ART}${houseFile(SPRITE_OF[b] ?? b)}`
export { eur } from './money'
export const clock = (min: number) => {
  const m = Math.min(min, sim.closeMin(engine.state))
  return `${Math.floor(m / 60)}h${String(Math.floor(m % 60)).padStart(2, '0')}`
}
export const LEVEL_NAME: Record<Level, string> = { verte: 'Verte', bleue: 'Bleue', rouge: 'Rouge', noire: 'Noire' }
export const WEATHER_ICON: Record<Weather, string> = { soleil: 'soleil', nuageux: 'nuage', pluie: 'pluie', orage: 'orage' }
export const satIcon = (r: number) => icon(r >= 70 ? 'sat-bon' : r >= 45 ? 'sat-moyen' : 'sat-mauvais')
