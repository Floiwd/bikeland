// « L'idée du shaper » : une place libre, à côté d'un élément déjà posé, où un combo attend. L'élément se devine, la roue le confirme.
import { COMBOS, ELEMENTS, PISTES, WORLD_ID, levelOf, type WorldId } from '../data'
import type { GameState } from '../state'
import { SHAPERS } from './shapers'

/** Par élément : son nom avec l'article, et la devinette qui y mène. */
export const RIDDLES: Record<string, [the: string, riddle: string]> = {
  virage: ['le virage relevé', 'quelque chose qui penche et qui te retient par l’épaule'],
  bosses: ['les bosses', 'quelque chose qui fait hocher la tête, toujours pour dire oui'],
  passerelle: ['la passerelle', 'quelques planches, droites, avec du vide poli dessous'],
  table: ['la table de saut', 'une bosse au sommet si plat que l’on y poserait un café'],
  rockgarden: ['le jardin de rochers', 'des cailloux par centaines, et presque autant de jurons'],
  stepdown: ['le step-down', 'une marche si haute que l’on préfère la sauter'],
  northshore: ['le northshore', 'du bois étroit, long, et des regards fixés loin devant'],
  wallride: ['le wallride', 'un mur, mais pour rouler dessus'],
  drop: ['le drop', 'l’endroit où la piste s’arrête et où toi, tu continues'],
  gap: ['le gap', 'un trou, et de quoi l’ignorer avec élégance'],
  gue: ['le gué', 'un peu d’eau, pour rafraîchir les chevilles'],
  baleine: ['le dos de baleine', 'un gros animal marin, enterré jusqu’au dos'],
  racines: ['le tapis de racines', 'un tapis, mais que personne n’a jamais secoué'],
  tunnel: ['le tunnel en tronc', 'un endroit sombre où tout le monde fait « ouh ouh »'],
  bascule: ['la bascule', 'une planche qui change d’avis quand tu arrives au milieu'],
  hip: ['le hip', 'un saut qui part ici et qui retombe là-bas, de côté'],
  escalier: ['l’escalier de granit', 'de quoi descendre comme un piano'],
  spirale: ['la spirale en bois', 'du bois qui tourne jusqu’à retrouver son point de départ'],
  rampe: ['la grande rampe', 'une pente vers le ciel, réservée à ceux qui savent redescendre'],
  rondin: ['le rondin raboté', 'un arbre couché, avec une raie bien au milieu'],
  bol: ['le bol de terre', 'de quoi tourner en rond, comme une cuillère'],
  quarter: ['le quarter en bois', 'une vague en bois, qui te rend au sol dans l’autre sens'],
  dalle: ['la grande dalle', 'une seule pierre, très lisse et très sûre d’elle'],
  pont: ['le pont suspendu', 'quelque chose qui balance, avec des cordes et du courage'],
  arete: ['l’arête de terre', 'une ligne mince, avec du vide des deux côtés'],
  tremplin: ['le petit tremplin', 'de quoi décoller, mais pas plus haut qu’un trottoir'],
  toboggan: ['le toboggan de terre', 'un jeu de square, en beaucoup trop raide'],
  cascade: ['le passage sous la cascade', 'une douche froide, à prendre avec le casque'],
}
/** Le ton de chacun : place juste après, puis juste avant l'élément posé. */
export const SAYS: Record<WorldId, [after: string, before: string]> = {
  alpes: ['Après {the}, je verrais bien {it}. Cherche un peu, tu trouveras.', 'Juste avant {the}, il manque {it}. Je dis ça, je tiens déjà la pelle.'],
  canyon: ['Après {the}, silence. Et puis… {it}. Tu vois ce que c’est ?', 'Avant {the}, le vent me souffle {it}. Il ne se trompe pas souvent.'],
  ile: ['Après {the}, j’ai vu en rêve {it} ! Devine, je ne tiens plus en place.', 'Juste avant {the}, imagine {it}. J’en danse déjà.'],
}
export interface Idea { slot: number; element: string; combo: string; bonus: number; known: boolean; name: string; text: string }
/** Le meilleur combo possible en un seul geste : d'abord ceux jamais vus, puis ceux que l'on peut payer, puis le plus fort. */
export function shaperIdea(s: GameState, id: string): Idea | null {
  const def = PISTES.find((p) => p.id === id)!, st = s.pistes[id], lvl = levelOf(s.xp)
  if (!st.open) return null
  const els = ELEMENTS.filter((e) => e.levels.includes(def.level) && lvl >= (e.parkLevel ?? 1))
  const found: { slot: number; el: (typeof els)[number]; other: string; after: boolean; name: string; bonus: number; known: boolean }[] = []
  st.slots.forEach((here, slot) => {
    if (here) return
    for (const [other, after] of [[st.slots[slot - 1], true], [st.slots[slot + 1], false]] as const) {
      if (!other) continue
      for (const el of els) {
        const [a, b] = after ? [other, el.id] : [el.id, other]
        const c = COMBOS.find((x) => x.a.includes(a) && x.b.includes(b))
        if (c && a !== b) found.push({ slot, el, other, after, name: c.name, bonus: c.bonus, known: !!s.content.album['co-' + c.name] })
      }
    }
  })
  const best = found.sort((x, y) => Number(x.known) - Number(y.known) || Number(s.money < x.el.cost) - Number(s.money < y.el.cost) || y.bonus - x.bonus || x.slot - y.slot)[0]
  if (!best) return null
  const text = SAYS[WORLD_ID][best.after ? 0 : 1].replace('{the}', RIDDLES[best.other][0]).replace('{it}', RIDDLES[best.el.id][1])
  return { slot: best.slot, element: best.el.id, combo: best.name, bonus: best.bonus, known: best.known, name: SHAPERS[WORLD_ID].name, text }
}
