// L'éclairage d'une piste : un soir à part, raconté piste par piste et montagne par montagne.
import { PISTES, WORLD_ID, type WorldId } from '../data'
import type { GameState } from '../state'

export const LIGHT_IMG: Record<WorldId, string> = { alpes: 'histoires/bougies', canyon: 'histoires/radiopirate', ile: 'histoires/lanternes' }
/** Pour chaque piste : le soir où l'on allume, puis ce qu'on y voit depuis, la nuit. */
export const LIGHTS: Record<WorldId, Record<string, [string, string]>> = {
  alpes: {
    myrtilles: ['Quelqu’un a dit « trois, deux, un », et les myrtilles sont devenues bleues pour de vrai. Un enfant a applaudi le lampadaire.', 'Les papillons ont pris un abonnement.'],
    lac: ['Les lampes se sont allumées deux fois : une fois sur la berge, une fois dans l’eau. Tout le monde a regardé l’eau.', 'Une truite saute vers vingt heures. Elle vise la troisième lampe.'],
    foret: ['La forêt a cligné des yeux. Une chouette a changé de branche, très lentement, pour qu’on comprenne bien.', 'La chouette a fini par s’y faire. Elle lit le règlement.'],
    rouge: ['Vue du village, la piste dessine un grand trait doré. La boulangère a dit que cela manquait depuis toujours.', 'Au village, on éteint la télévision pour regarder descendre les petites lumières.'],
    noire: ['On a allumé, et on a mieux vu la pente. Deux personnes ont demandé si l’on pouvait éteindre.', 'La marmotte descend toujours la première. Elle a maintenant son ombre avec elle.'],
  },
  canyon: {
    t1: ['Le premier lampadaire a bourdonné, le deuxième a répondu. Au dixième, le désert s’est tu pour écouter.', 'Un lézard dort sur la quatrième lampe. Elle est tiède.'],
    t2: ['Les ombres ont grimpé sur la falaise, immenses. Un rider a salué la sienne. Elle a répondu.', 'Les enfants font des lapins géants sur la roche. Le plus réussi avait trois oreilles.'],
    t3: ['La dernière lampe éclaire le vide. On a voté pour la garder, à une voix près.', 'Le coyote a sa place attitrée, sous la deuxième lampe. Il vient voir comme on va au cinéma.'],
  },
  ile: {
    t1: ['Les lampes se sont allumées, puis des centaines de lucioles, vexées, ont fait mieux.', 'Un perroquet dit bonsoir à chaque lampe. Il a mis trois jours à apprendre.'],
    t2: ['La lumière est passée dans la cascade, et la cascade est devenue un rideau. Quelqu’un a applaudi, tout le monde a suivi.', 'Le soir, on voit l’eau tomber jusqu’en bas. Des riders remontent rien que pour elle.'],
    t3: ['Le volcan rougeoyait déjà. Les lampes ont fait ce qu’elles ont pu.', 'On suit la ligne de lampes, et surtout pas l’autre lueur.'],
  },
}
export const RELIGHT = [
  'Les mêmes lampes, un autre soir. Tout le monde a quand même levé la tête.',
  'L’électricien a compté trois, deux, un, puis il a cherché l’interrupteur.',
  'Il a fallu changer une ampoule, une seule. Dix personnes tenaient l’échelle.',
]
export const ALL_LIT = 'Toute la montagne brille : autant de rubans de lumière que de pistes. Quelqu’un a prévenu les étoiles qu’il faudrait partager.'
/** Une piste vient d'être éclairée. */
export function lightUp(s: GameState, id: string) {
  const texts = LIGHTS[WORLD_ID][id]
  if (!texts) return false
  const k = 'eclairee:' + id
  const n = Number.isFinite(s.content.counters[k]) ? s.content.counters[k] : 0
  s.content.counters[k] = n + 1
  s.news.push({ title: `${PISTES.find((p) => p.id === id)!.name} s’illumine`, text: n ? RELIGHT[(n + id.length) % RELIGHT.length] : texts[0], img: LIGHT_IMG[WORLD_ID] })
  if (PISTES.every((p) => s.pistes[p.id].lit)) s.news.push({ title: 'La montagne de lumière', text: ALL_LIT, img: LIGHT_IMG[WORLD_ID] })
  return true
}
export const nightView = (id: string) => LIGHTS[WORLD_ID][id]?.[1] ?? ''
