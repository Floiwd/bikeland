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
    myrtilles: ['Le premier lampadaire a bourdonné, le deuxième a répondu. Au dixième, le désert s’est tu pour écouter.', 'Un lézard dort sur la quatrième lampe. Elle est tiède.'],
    lac: ['L’eau est devenue cuivre, puis or, puis toute noire autour. Personne n’avait prévu que ce serait beau.', 'Les chevaux viennent boire à la lumière. Ils laissent passer les vélos.'],
    foret: ['Les ombres ont grimpé sur la falaise, immenses. Un rider a salué la sienne. Elle a répondu.', 'Les enfants font des lapins géants sur la roche. Le plus réussi avait trois oreilles.'],
    rouge: ['La roche rouge a paru s’allumer de l’intérieur. Un coyote s’est assis pour regarder, comme au cinéma.', 'Le coyote a sa place attitrée, sous la deuxième lampe.'],
    noire: ['La dernière lampe éclaire le vide. On a voté pour la garder, à une voix près.', 'Le vautour ne dort plus très bien. Il a le regard encore plus sévère.'],
  },
  ile: {
    myrtilles: ['Les lampes se sont allumées, puis des centaines de lucioles, vexées, ont fait mieux.', 'Les lucioles et les lampes se partagent la piste. Il n’y a eu aucun incident.'],
    lac: ['Une pirogue s’est arrêtée au milieu de l’eau. Le pêcheur a retiré son chapeau, puis il a remis sa ligne.', 'Le pêcheur vient exprès les soirs d’ouverture. Il dit que les poissons aiment le spectacle.'],
    foret: ['Un perroquet a crié « bonjour ! ». Il était dix-neuf heures. On ne lui a pas expliqué.', 'Le perroquet dit maintenant bonsoir. Il a mis trois jours.'],
    rouge: ['Vue de la mer, l’île porte un collier. Un bateau a donné un coup de corne.', 'Les bateaux ralentissent en passant. L’un d’eux a demandé les horaires.'],
    noire: ['Le volcan rougeoyait déjà. Les lampes ont fait ce qu’elles ont pu.', 'Le soir, on suit la ligne de lampes, et surtout pas l’autre lueur.'],
  },
}
export const RELIGHT = [
  'Les mêmes lampes, un autre soir. Tout le monde a quand même levé la tête.',
  'L’électricien a compté trois, deux, un, puis il a cherché l’interrupteur.',
  'Il a fallu changer une ampoule, une seule. Dix personnes tenaient l’échelle.',
]
export const ALL_LIT = 'Toute la montagne brille : cinq pistes, cinq rubans de lumière. Quelqu’un a prévenu les étoiles qu’il faudrait partager.'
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
