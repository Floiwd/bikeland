// Le livre du parc : quelqu’un écrit dans la marge, au crayon. Une phrase par page, selon la saison et la montagne.
import { WORLD_ID, type WorldId } from '../data'
import type { SEASON_TITLES } from './yearbook2'

export type SeasonKind = keyof typeof SEASON_TITLES | 'cles'
/** Par genre de saison, dans l'ordre où elles servent. `cles` : la page où le parc est transmis. */
export const MARGINS: Record<WorldId, Record<SeasonKind, string[]>> = {
  alpes: {
    debut: ['Le premier jour, j’ai compté huit vélos et une vache. La vache est encore là.'],
    equipe: ['Ils ont gagné, puis ils ont rangé les barrières. Je tenais à noter les deux.', 'Le maillot de l’équipe a séché tout l’hiver à ma fenêtre. Personne ne l’a réclamé.'],
    records: ['Un record tient en une ligne. Le sourire du deuxième en prenait trois.', 'J’ai regardé le chrono, puis la montagne. Elle n’avait pas l’air pressée.'],
    grandi: ['Il a fallu rajouter une page pour les prénoms. J’en ai oublié, qu’ils me pardonnent.', 'Avant, je connaissais tout le monde. Maintenant, tout le monde se connaît sans moi.'],
    courses: ['J’ai retrouvé douze épingles à nourrice dans l’herbe. Je les garde pour la prochaine.', 'Le plus beau, c’est la minute avant le départ, quand on entend les cloches d’en face.'],
    choix: ['On n’a pas toujours choisi comme moi. En relisant, je crois que c’était mieux.', 'Une bonne question vaut une bonne pente : on ne sait pas tout de suite où elle mène.'],
    calme: ['Il ne s’est rien passé jeudi. C’était un très bon jeudi.', 'La marmotte du virage a grossi. Voilà pour les nouvelles importantes.'],
    cles: ['Les clés étaient encore tièdes. On ne les a pas laissées refroidir.', 'Je reste. Quelqu’un doit bien savoir où l’on range le crayon.'],
  },
  canyon: {
    debut: ['Le premier jour, il y avait plus de cailloux que de clients. On a perdu quelques cailloux.'],
    equipe: ['L’équipe est rentrée couverte de poussière et de médailles. La poussière est restée plus longtemps.', 'Cinq maillots sur la corde à linge, secs en neuf minutes. J’ai chronométré ça aussi.'],
    records: ['Le vautour a fait mieux, mais il n’avait pas de dossard.', 'On a gravé le chiffre dans la roche tendre. Le vent a dix mille ans pour le contester.'],
    grandi: ['De loin, j’ai cru à une tempête de sable. C’était le parking du samedi.', 'Il a fallu une deuxième corde pour attacher les chapeaux.'],
    courses: ['Le speaker a perdu la voix au troisième départ. L’écho a fini la saison à sa place.', 'La ligne d’arrivée s’efface chaque nuit. On la refait à la craie, et on ne s’en lasse pas.'],
    choix: ['Tirer à pile ou face, ici, demande de la patience : la pièce roule longtemps.', 'J’aurais dit non deux fois. Heureusement, on ne m’a rien demandé.'],
    calme: ['Un buisson sec a traversé la cour lundi. Il est repassé mardi. On se salue.', 'Le lézard a changé de pierre. J’ai cru bon de le noter.'],
    cles: ['Le trousseau a laissé une ombre sur le mur, à force de soleil. On n’a pas repeint.', 'Je continue le livre. Il me reste un demi-crayon et beaucoup de désert.'],
  },
  ile: {
    debut: ['Le premier jour, le crabe est entré sans payer. Il est client depuis.'],
    equipe: ['L’équipe a fêté ça les pieds dans l’eau. Une médaille est partie avec la marée. Elle est revenue.', 'Ils ont chanté tout le trajet du retour. Il fait six minutes. Ils ont fait deux tours.'],
    records: ['Le record est tombé un peu avant la pluie. La pluie a applaudi.', 'J’ai montré le chrono au vieux pêcheur. Il a demandé pourquoi se presser de descendre.'],
    grandi: ['Le bateau de dix heures arrive plein. Celui de onze heures aussi. J’ai retaillé le crayon.', 'On a manqué de colliers de fleurs. Le voisin a prêté son jardin.'],
    courses: ['Un coq a donné deux faux départs. Il n’a pas été sanctionné.', 'À l’arrivée, on tend une noix de coco avant de tendre la médaille. C’est le bon ordre.'],
    choix: ['La mer change d’avis deux fois par jour. On a fait un peu moins.', 'J’ai demandé son avis au volcan. Il a fumé, comme pour tout.'],
    calme: ['Le hamac du milieu a été libre une heure, un dimanche. J’en ai profité, la page est donc courte.', 'Rien à signaler, sauf la lumière de six heures. Elle, il faudrait la signaler chaque soir.'],
    cles: ['Les clés sentaient le sel et le monoï. Celles d’après sentiront pareil.', 'Je garde le crayon. La marge est large, et l’île n’est pas grande.'],
  },
}

/** La phrase du genre que le livre a le moins servie. */
export function marginOf(kind: SeasonKind, book: { margin?: string }[]): string {
  const used = (x: string) => book.filter((p) => p.margin === x).length
  return MARGINS[WORLD_ID][kind].reduce((a, x) => (used(x) < used(a) ? x : a))
}
