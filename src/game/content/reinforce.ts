// Renforcer un élément de piste : huit travaux dans l'ordre, selon la matière (terre, bois ou pierre).
import { elementById } from '../data'
import { ELEMENT_BONUS } from '../progress'

export type Matter = 'terre' | 'bois' | 'pierre'
export const MATTER: Record<string, Matter> = {
  virage: 'terre', bosses: 'terre', table: 'terre', stepdown: 'terre', gap: 'terre', baleine: 'terre', hip: 'terre', bol: 'terre', arete: 'terre', toboggan: 'terre', racines: 'terre',
  passerelle: 'bois', northshore: 'bois', wallride: 'bois', tunnel: 'bois', bascule: 'bois', spirale: 'bois', rampe: 'bois', rondin: 'bois', quarter: 'bois', pont: 'bois', tremplin: 'bois',
  rockgarden: 'pierre', drop: 'pierre', gue: 'pierre', escalier: 'pierre', dalle: 'pierre', cascade: 'pierre',
}
/** Pour chaque niveau : le nom du travail, puis ce qu'on en dit une fois fini. */
export const WORKS: Record<Matter, [string, string][]> = {
  terre: [
    ['Terre tamisée', 'Plus un caillou. Ils sont tous dans le seau, sauf un, dans une chaussure.'],
    ['Tassage à la main', 'Trois personnes, une dame en bois, une chanson à trois temps.'],
    ['Rigole d’écoulement', 'L’eau a désormais son propre itinéraire. Il est balisé.'],
    ['Entrée adoucie', 'On arrive dessus sans s’en rendre compte. On s’en rend compte après.'],
    ['Argile en surface', 'Lisse comme une joue. Un doigt y a laissé une trace, on cherche le coupable.'],
    ['Réception allongée', 'Un mètre de plus pour ceux qui voient grand et regardent tard.'],
    ['Profil redessiné', 'Le shaper a plissé les yeux pendant une heure, puis enlevé une pelletée. C’était ça.'],
    ['Finition au balai', 'Personne n’ose rouler dessus le premier. On a tiré à la courte paille.'],
  ],
  bois: [
    ['Planches resserrées', 'On ne voit plus le jour entre les lattes. La pièce tombée hier y restera.'],
    ['Vis à la place des clous', 'Cent quarante-quatre vis. Il en restait une. On a tout recompté.'],
    ['Lattes rainurées', 'Le bois mouillé a perdu son sens de l’humour. Tant mieux.'],
    ['Pieds doublés', 'Toute l’équipe est montée dessus. Rien n’a bougé, sauf le chef, qui saluait.'],
    ['Bords poncés', 'Garanti sans écharde par quelqu’un qui a vérifié avec la main entière.'],
    ['Poutres neuves', 'Elles sentent bon. Des riders s’arrêtent pour ça, et bouchent le passage.'],
    ['Courbe reprise', 'La planche ne voulait pas plier. On lui a laissé une nuit pour réfléchir.'],
    ['Huile et signatures', 'Chacun a signé dessous, là où personne ne regarde. Maintenant tu sais.'],
  ],
  pierre: [
    ['Pierres calées', 'Celle qui faisait « cloc » ne fait plus « cloc ». Elle manque un peu.'],
    ['Mousse grattée', 'La mousse a été replacée plus loin, à l’ombre, avec des excuses.'],
    ['Ligne facile marquée', 'Un point blanc par bonne pierre. Les autres pierres n’ont rien dit.'],
    ['Joints refaits', 'Rien ne bouge. Quelqu’un a poussé très fort pour en être sûr, et s’est fait mal.'],
    ['Arêtes arrondies', 'Les pneus disent merci. En silence, et c’est justement le progrès.'],
    ['Ligne d’expert ouverte', 'Elle passe à gauche. Ceux qui savent sourient, les autres suivent.'],
    ['Gros bloc déplacé', 'Six personnes, deux leviers, quatre avis. Il est là où il voulait être.'],
    ['Surface brossée', 'Tu peux suivre le grain de la roche du doigt. Tout le monde le fait.'],
  ],
}
const work = (el: string, lvl: number) => WORKS[MATTER[el] ?? 'terre'][lvl - 1]
/** Travail qui mène au niveau `lvl` (1 à 8). */
export const workName = (el: string, lvl: number) => work(el, lvl)?.[0] ?? ''
export const workDone = (el: string, lvl: number) => { const w = work(el, lvl); return w ? `${elementById(el).name} · ${w[0]}. ${w[1]}` : 'Élément renforcé' }
export const extraFun = (lvl: number) => Math.round(lvl * ELEMENT_BONUS * 100)
