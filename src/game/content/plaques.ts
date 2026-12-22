// Les plaques d'une piste : à la 100e, 500e, 2 000e… descente, l'équipe visse une plaque au départ. Les descentes sont celles que l'on voit rouler sur la carte.
import { PISTES } from '../data'
import type { GameState } from '../state'
import { addJournal } from './state'

export const PLAQUE_AT = [100, 500, 2000, 5000, 10000, 25000]
export const PLAQUE_GEMS = [2, 3, 4, 5, 6, 10]
/** Un texte par palier et par piste, dans l'ordre des pistes de la montagne. */
export const PLAQUES: string[][] = [
  [
    'Au centième passage, le rider a demandé s’il avait gagné quelque chose. Oui : cette plaque.',
    'Le centième est arrivé à l’envers. On a compté quand même.',
    'Le centième ne voulait pas être pris en photo. Son vélo, si.',
    'Cent descentes, et déjà une trace que tout le monde suit sans savoir pourquoi.',
    'Le centième a fermé les yeux dans la partie raide. Il jure que non. La plaque dit que si.',
  ],
  [
    'Cinq cents fois en bas. La montagne n’a toujours pas bougé. Belle patience.',
    'La cinq centième a pris un raccourci. C’était plus long.',
    'Cinq cents descentes, trois cents gourdes perdues, une seule retrouvée pleine.',
    'Le cinq centième a crié « déjà ? » en arrivant. On l’a gravé.',
    'Cinq cents personnes ont eu peur ici. Quatre cent quatre-vingt-dix-neuf sont remontées. La dernière mange.',
  ],
  [
    'Deux mille. Le caillou du milieu est devenu tout rond. Il a l’air content.',
    'Quelqu’un a descendu la deux millième en chantant. On demande encore la fin de la chanson.',
    'Deux mille passages : la terre connaît la musique mieux que nous.',
    'La deux millième a été faite par la personne qui avait fait la première. Elle ne le savait pas.',
    'Deux mille descentes. Les abonnés l’appellent par son petit nom. On ne le grave pas, il y a des enfants.',
  ],
  [
    'Cinq mille. La première plaque a dû être déplacée : on s’y appuyait trop.',
    'À la cinq millième, tout le monde a attendu en bas. C’était un écureuil. Validé.',
    'Cinq mille fois le même virage, et cinq mille avis sur la bonne trajectoire.',
    'Pour la cinq millième, le menuisier a mis ses belles vis.',
    'Cinq mille. Un monsieur a proposé au panneau de prendre sa retraite. Le panneau a grincé non.',
  ],
  [
    'Dix mille. Un petit demande qui a fait la piste. On lui répond : « Les dix mille d’avant. »',
    'Dix mille descentes. Mises bout à bout, on serait très loin, et très en bas.',
    'La dix millième est passée si vite qu’on a dû lui demander de recommencer.',
    'Dix mille. Le départ est usé par les pieds de ceux qui hésitent. C’est l’endroit le plus poli du parc.',
    'Pour la dix millième, ils sont descendus à douze, en se tenant par le rire.',
  ],
  [
    'Vingt-cinq mille. On ne visse plus rien : la piste est devenue sa propre plaque.',
    'Vingt-cinq mille. Des gens s’y sont rencontrés, fâchés, réconciliés. Elle n’a jamais pris parti.',
    'Vingt-cinq mille. Un grand-père la montre à sa petite-fille. Elle l’a déjà faite. Il fait semblant d’être surpris.',
    'Vingt-cinq mille passages. Quand il n’y a personne, on jurerait qu’elle roule encore.',
    'Vingt-cinq mille. La plaque est toute petite, et tout le monde s’arrête pour la lire.',
  ],
]
const num = (s: GameState, key: string) => {
  const v = s.content.counters[key]
  return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0
}
export const runsKey = (id: string) => 'descentes:' + id // compté dans sim.ts, à la fin de chaque descente
export const runsOn = (s: GameState, id: string) => num(s, runsKey(id))
export const plaquesOn = (s: GameState, id: string) => Math.min(PLAQUE_AT.length, num(s, 'plaque:' + id))
export const plaqueText = (id: string, tier: number) => PLAQUES[tier][Math.max(0, PISTES.findIndex((p) => p.id === id)) % PLAQUES[tier].length]
export const PLAQUE_IMG = 'histoires/plaque'

export const plaquesTotal = (s: GameState) => PISTES.reduce((n, p) => n + plaquesOn(s, p.id), 0)

/** Le soir : une plaque par piste au plus, donc jamais deux paliers d'un coup. */
export function screwPlaques(s: GameState) {
  for (const p of PISTES) {
    const tier = plaquesOn(s, p.id)
    if (tier >= PLAQUE_AT.length || runsOn(s, p.id) < PLAQUE_AT[tier]) continue
    s.content.counters['plaque:' + p.id] = tier + 1
    s.gems += PLAQUE_GEMS[tier]
    const title = `${PLAQUE_AT[tier].toLocaleString('fr-FR')} descentes : ${p.name}`, text = plaqueText(p.id, tier)
    s.news.push({ title, text: `${text} +${PLAQUE_GEMS[tier]} gemmes.`, img: PLAQUE_IMG, minor: true })
    addJournal(s, title, text, PLAQUE_IMG)
  }
}
