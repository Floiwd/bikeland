// Annonces du parc : une ligne discrète par défaut, en grand quand elles apprennent quelque chose au joueur.
const KEY = 'bikeland-annonces'
export interface Told { title: string; text: string; id: number; img?: string; hint?: boolean; big?: boolean }

export const bigNews = () => localStorage.getItem(KEY) === 'grandes'
export const setBigNews = (on: boolean) => localStorage.setItem(KEY, on ? 'grandes' : 'courtes')

/** En grand : un geste à découvrir, une annonce qui dit où aller, ou celle que le joueur vient de redemander. */
export const showsBig = (n: Pick<Told, 'text' | 'hint' | 'big'>) => bigNews() || !!n.hint || !!n.big || /\btouche |Gestion, onglet/i.test(n.text)

const MAX = 20
let list: Told[] = []
/** Gardées pendant la séance, la plus récente d'abord, pour relire celle qu'on a laissée passer. */
export const lastTold = () => list
export function remember(n: Told) {
  if (!n.big) list = [n, ...list.filter((x) => x.title !== n.title || x.text !== n.text)].slice(0, MAX)
}
