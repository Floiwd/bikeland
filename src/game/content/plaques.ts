// Les plaques d'une piste : à la 100e, 500e, 2 000e… descente, l'équipe visse une plaque au départ. Les descentes sont celles que l'on voit rouler sur la carte.
import { PISTES, WORLD_ID, type WorldId } from '../data'
import type { GameState } from '../state'
import { addJournal } from './state'

export const PLAQUE_AT = [100, 500, 2000, 5000, 10000, 25000]
export const PLAQUE_GEMS = [2, 3, 4, 5, 6, 10]
const ALPES: string[][] = [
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
/** Un texte par palier et par piste, dans l'ordre des pistes de la montagne. */
export const PLAQUES_OF: Record<WorldId, string[][]> = {
  alpes: ALPES,
  canyon: [
    [
      'Cent descentes. La poussière de la première n’est pas encore retombée.',
      'Le centième a salué un coyote en bas. Le coyote comptait aussi. Il en avait cent un.',
      'Le centième n’a pas regardé le vide. Le vide, lui, l’a regardé passer.',
    ],
    [
      'Cinq cents fois en bas, et du sable dans mille chaussettes.',
      'La cinq centième a perdu son chapeau en route. Le chapeau est arrivé premier.',
      'Cinq cents descentes. L’écho connaît maintenant tous les prénoms.',
    ],
    [
      'Deux mille. Le vent efface la trace chaque nuit. Chaque matin, elle revient.',
      'Un buisson roulant a voulu faire la deux millième. Refusé : pas de casque.',
      'La deux millième a été faite par une géologue. Elle s’est arrêtée à chaque couche.',
    ],
    [
      'Cinq mille. Le lézard du départ ne se lève plus. Il hoche la tête.',
      'Pour la cinq millième, on a sonné la cloche du vieux ranch. Un cheval est venu voir.',
      'Cinq mille. En plein midi, la plaque chauffe tant qu’on y a fait cuire un œuf.',
    ],
    [
      'Dix mille. Il a fallu une éternité pour creuser le canyon, et quelques saisons pour le peigner.',
      'Dix mille cris de joie. Le canyon les a tous rendus, un par un.',
      'Dix mille. Le départ est poli comme une vieille selle.',
    ],
    [
      'Vingt-cinq mille. Un jour, quelqu’un trouvera cette trace et cherchera quel animal l’a faite.',
      'Vingt-cinq mille. Les anciens disent qu’elle a toujours été là. On n’a pas corrigé.',
      'Vingt-cinq mille. Le soleil se couche juste au bout. Tout le monde freine, même les pressés.',
    ],
  ],
  ile: [
    [
      'Cent descentes. En bas, un crabe tient les comptes dans le sable. Il recommence à chaque vague.',
      'Le centième avait gardé son masque de plongée. Il dit que l’on voit mieux les racines.',
      'Le centième est arrivé avec une fleur dans le casque. Il n’a jamais su laquelle il avait saluée.',
    ],
    [
      'Cinq cents fois en bas, et cinq cents fois les pieds dans l’eau juste après.',
      'La cinq centième a été suivie jusqu’en bas par une poule. La poule attend sa plaque.',
      'Cinq cents descentes. La fougère du virage s’écarte toute seule, maintenant.',
    ],
    [
      'Deux mille. La pluie lave la piste chaque nuit. Le matin, elle sent le neuf.',
      'Quelqu’un a sifflé pendant toute la deux millième. Un oiseau la siffle encore, un ton plus haut.',
      'Deux mille passages. Les pêcheurs règlent leur montre sur le premier cri du matin.',
    ],
    [
      'Cinq mille. La mousse a déjà recouvert la plaque. Tout le monde la trouve plus jolie.',
      'À la cinq millième, une pirogue a soufflé dans sa conque. Trois autres ont répondu.',
      'Cinq mille. Un cocotier a lâché une noix pour applaudir. On a reculé la plaque.',
    ],
    [
      'Dix mille descentes. Mises bout à bout, elles font le tour de l’île, et personne n’a ramé.',
      'La dix millième, ce sont deux cousins qui ne s’étaient jamais vus. L’île est petite, la piste aussi.',
      'Dix mille. La terre est devenue si douce que certains la remontent pieds nus.',
    ],
    [
      'Vingt-cinq mille. Vue du large, la piste sert de repère aux bateaux.',
      'Vingt-cinq mille. Les vieux la racontent comme une légende. Ils y étaient mardi.',
      'Vingt-cinq mille. Le soir, quand tout se tait, on entend la mer qui compte avec nous.',
    ],
  ],
}
export const PLAQUES = PLAQUES_OF[WORLD_ID]
const num = (s: GameState, key: string) => {
  const v = s.content.counters[key]
  return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0
}
export const runsKey = (id: string) => 'descentes:' + id // compté dans sim.ts, à la fin de chaque descente
export const runsOn = (s: GameState, id: string) => num(s, runsKey(id))
export const plaquesOn = (s: GameState, id: string) => Math.min(PLAQUE_AT.length, num(s, 'plaque:' + id))
export const plaqueText = (id: string, tier: number) => PLAQUES[tier][Math.max(0, PISTES.findIndex((p) => p.id === id)) % PLAQUES[tier].length]
export const PLAQUE_IMG = 'histoires/plaque'
/** Une scène par palier. */
export const PLAQUE_IMGS = ['histoires/plaque-vis', 'histoires/plaque-encoches', 'histoires/plaque-confettis', PLAQUE_IMG, 'histoires/plaque-rangee', 'histoires/plaque-confettis']

export const plaquesTotal = (s: GameState) => PISTES.reduce((n, p) => n + plaquesOn(s, p.id), 0)

/** Le soir : une plaque par piste au plus, donc jamais deux paliers d'un coup. */
export function screwPlaques(s: GameState) {
  for (const p of PISTES) {
    const tier = plaquesOn(s, p.id)
    if (tier >= PLAQUE_AT.length || runsOn(s, p.id) < PLAQUE_AT[tier]) continue
    s.content.counters['plaque:' + p.id] = tier + 1
    s.gems += PLAQUE_GEMS[tier]
    const title = `${PLAQUE_AT[tier].toLocaleString('fr-FR')} descentes : ${p.name}`, text = plaqueText(p.id, tier)
    s.news.push({ title, text: `${text} +${PLAQUE_GEMS[tier]} gemmes.`, img: PLAQUE_IMGS[tier], minor: true })
    addJournal(s, title, text, PLAQUE_IMGS[tier])
  }
}
