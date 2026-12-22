// Qui roule en « Roue libre » : les cinq élèves de l'école, chacun avec sa façon de rouler (KNACKS dans freewheel.ts),
// son record, et son carnet de descentes dans l'album.

import type { GameState } from '../state'
import { KNACKS } from './freewheel'
import { PUMPERS } from './pump'

export type WheelRider = keyof typeof KNACKS
const num = (s: GameState, k: string) => { const v = s.content.counters[k]; return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0 }
/** Sa façon de rouler, en une phrase qui dit au joueur ce qui change. */
export const RIDER_WAY: Record<WheelRider, string> = {
  suzon: 'Légère : en l’air, doigt levé, elle plane plus loin que les autres.',
  bastien: 'Lourd : il fonce plus fort quand tu appuies, mais ses sauts se posent au millimètre.',
  fanny: 'Danseuse : ses réceptions sont plus facilement parfaites.',
  aldebert: 'Imperturbable : se poser à peu près ne casse pas sa série de sauts parfaits.',
  honorine: 'Patiente : la nuit l’attend trois secondes de plus, et les soleils viennent à elle. Idéale pour débuter.',
}
/** Le dernier élève choisi ; Honorine, la plus facile, pour qui n'a jamais choisi. */
export const wheelRider = (s: GameState): WheelRider => (PUMPERS[num(s, 'roue-qui') - 1]?.id ?? 'honorine') as WheelRider
export const wheelRiderName = (id: WheelRider) => PUMPERS.find((p) => p.id === id)!.name
export const pickRider = (s: GameState, id: WheelRider) => { s.content.counters['roue-qui'] = PUMPERS.findIndex((p) => p.id === id) + 1 }
export const riderBest = (s: GameState, id: string) => num(s, 'roue-eleve:' + id)

export const PAGES_AT = [700, 1100, 1500]
const POSE = ['debut', 'roule', 'diplome']
const PAGES: Record<WheelRider, [title: string, text: string][]> = {
  suzon: [
    ['Suzon descend toute seule', 'Sept cents mètres sans pédaler. J’ai dit à mon frère que c’était le vélo qui était fatigué, pas moi.'],
    ['Suzon plane', 'Onze cents mètres ! À un moment, je n’entendais plus les roues. J’ai fait coucou, au cas où.'],
    ['Suzon et la nuit', 'Quinze cents mètres. J’ai le droit de me coucher tard, maintenant : c’est moi qui décide quand il fait nuit.'],
  ],
  bastien: [
    ['Bastien prend de l’élan', 'Sept cents mètres. J’ai noté la pente dans mon agenda, entre deux réunions. Elle a pris toute la page.'],
    ['Bastien sans les freins', 'Onze cents mètres. La cravate est restée à l’horizontale du début à la fin. Un collègue l’aurait mise au compte rendu.'],
    ['Bastien démissionne presque', 'Quinze cents mètres. J’ai rédigé la lettre dans ma tête, en l’air. À la réception, je l’avais oubliée. Tant mieux, ou tant pis.'],
  ],
  fanny: [
    ['Fanny compte les temps', 'Sept cents mètres. En danse, on compte jusqu’à huit. Ici, on compte jusqu’à la bosse.'],
    ['Fanny se pose sans bruit', 'Onze cents mètres. Une bonne réception, c’est pareil partout : personne ne doit l’entendre.'],
    ['Fanny salue', 'Quinze cents mètres. J’ai salué à l’arrivée, par habitude. Un écureuil m’a regardée comme si j’en faisais trop.'],
  ],
  aldebert: [
    ['Aldebert constate', 'Sept cents mètres, constatés par moi-même. Je me suis délivré une copie conforme.'],
    ['Aldebert persiste et signe', 'Onze cents mètres. Trois réceptions discutables, aucune contestée. Le dossier tient.'],
    ['Aldebert laisse un héritage', 'Quinze cents mètres. J’ai légué ce record à la postérité, sous réserve qu’elle porte un casque.'],
  ],
  honorine: [
    ['Honorine prend son temps', 'Sept cents mètres. Au jardin, on apprend à ne pas tirer sur les plantes. La pente, c’est pareil : elle vient toute seule.'],
    ['Honorine cueille le soleil', 'Onze cents mètres. J’en ai pris deux au passage. Mes tomates ne m’en ont jamais demandé autant.'],
    ['Honorine rentre à la nuit', 'Quinze cents mètres. Le club m’attendait avec une lampe. J’ai dit que je voulais juste voir ce qu’il y avait après la bosse.'],
  ],
}
export const WHEEL_BOOK = PUMPERS.flatMap((p) => PAGES[p.id as WheelRider].map(([title, text], i) => ({ id: p.id, name: p.name, at: PAGES_AT[i], title, text, img: `eleves/${p.id}-${POSE[i]}` })))
/** Garde la descente de cet élève ; rend la page de son carnet qu'elle vient d'ouvrir, s'il y en a une. */
export function keepRide(s: GameState, id: WheelRider, distance: number) {
  const d = Number.isFinite(distance) ? Math.floor(distance) : 0, before = riderBest(s, id)
  if (d <= before) return null
  s.content.counters['roue-eleve:' + id] = d
  return WHEEL_BOOK.filter((x) => x.id === id && x.at > before && x.at <= d).pop() ?? null
}
