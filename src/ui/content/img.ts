const ART = import.meta.env.BASE_URL + 'art/'
/** Image d'un contenu : 'ico-…' (icône), 'portraits/…' (portrait) ou nom de sprite. */
export const contentImg = (k: string) => `${ART}${k.startsWith('ico-') ? 'ui/' : ''}${k}.png`
export const isPortrait = (k: string) => /^(portraits|habitues)\//.test(k)
