import { polish } from '../../game/content/polish'

/** Relecture, puis espaces insécables du français : pas de « ? », « : » ou guillemet seul en début ou en fin de ligne. */
export const fr = (t: string) => polish(t).replace(/ ([?!:;»%€])/g, '\u00a0$1').replace(/« /g, '«\u00a0')
