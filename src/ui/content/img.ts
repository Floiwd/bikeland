import { sceneHere } from '../../game/content/scenesHere'

const ART = import.meta.env.BASE_URL + 'art/'
/** Image d'un contenu : 'ico-…' (icône), 'portraits/…' (portrait) ou nom de sprite, au décor de la montagne en cours. */
export const contentImg = (k: string) => `${ART}${k.startsWith('ico-') ? 'ui/' : ''}${sceneHere(k)}.png`
export const isPortrait = (k: string) => /^(portraits|habitues)\//.test(k)
