// Les métiers du joueur : à force de réparer, servir, soigner, photographier et frotter, l'équipe lui donne un titre.
import type { GameState } from '../state'
import { bikesFixed } from './bikesFixed'
import { mudWashed } from './mudWashed'
import { ordersServed } from './ordersServed'
import { datesPlaced } from './datesPlaced'
import { photosTaken } from './photosTaken'
import type { PlayId } from './played'

/** Bonnes réponses en tout pour chaque titre : trois par jour au mieux, le dernier demande une cinquantaine de jours. */
export const CRAFT_AT = [5, 15, 40, 80, 150]
export const CRAFT_TOTAL: Record<PlayId, (s: GameState) => number> = {
  atelier: (s) => bikesFixed(s), secours: (s) => bikesFixed(s, 'secours'), snack: ordersServed, photo: photosTaken, lavage: mudWashed, musee: datesPlaced,
}
/** Un titre et ce qui change au parc ce jour-là. Les titres ne disent rien de qui les porte. */
export const CRAFTS: Record<PlayId, [title: string, line: string][]> = {
  atelier: [
    ['Prête une oreille', 'On te laisse toucher aux outils. Les moins chers, pour commencer.'],
    ['Reconnaît un cliquetis', 'Une clé de six porte désormais ton nom, au marqueur, un peu de travers.'],
    ['Parle couramment pédalier', 'Des riders demandent « la personne qui écoute les vélos ». C’est toi.'],
    ['Diagnostique au téléphone', 'Un inconnu a appelé pour te faire entendre sa roue. Tu as trouvé.'],
    ['Entend rouiller à distance', 'L’atelier s’arrête quand tu fermes les yeux. Même la radio.'],
  ],
  snack: [
    ['Tient le plateau droit', 'Ton torchon a son crochet, entre celui du chef et celui du chien.'],
    ['Retient les sauces', 'Les habitués ne commandent plus. Ils te regardent, et tu hoches la tête.'],
    ['Sert sans regarder', 'Une table t’a applaudi. Tu as salué sans renverser la limonade.'],
    ['Devine les desserts', 'Tu apportes la gaufre avant la question. Cela inquiète un peu.'],
    ['Figure au menu', 'Une assiette porte ton nom. Elle est copieuse et légèrement décoiffée.'],
  ],
  secours: [
    ['Sait où est la trousse', 'Tu l’as trouvée du premier coup. On ne t’en demandait pas tant.'],
    ['Garde la main légère', 'Les enfants tendent le genou d’eux-mêmes. Certains n’ont même pas mal.'],
    ['Rassure d’une phrase', 'On t’a demandé laquelle. Tu as dit : « Je suis là. » Voilà, c’est celle-là.'],
    ['Reste calme pour deux', 'Quand tu arrives, les gens respirent mieux. C’est noté dans le registre.'],
    ['Veille sur la montagne', 'Un badge t’attendait dans le tiroir. Il était prêt depuis longtemps.'],
  ],
  photo: [
    ['Enlève le capuchon', 'Tes photos ne sont plus noires. Le studio respire.'],
    ['Attend la lumière', 'Tu as fait patienter tout un groupe pour un nuage. Le groupe a dit merci.'],
    ['Cadre sans trembler', 'Une de tes photos est au mur, à côté de la sortie. Une bonne place.'],
    ['Voit avant les autres', 'On te suit quand tu t’arrêtes. En général, il se passe quelque chose.'],
    ['Expose en ville', 'Dix tirages, dix clous, un buffet. Tu as photographié le buffet.'],
  ],
  lavage: [
    ['Tient l’éponge à l’endroit', 'Il y avait un sens. Personne ne te l’avait dit, pour voir.'],
    ['Lit dans la boue', 'Tu annonces le virage rien qu’à la couleur. Mardi, tu as eu raison.'],
    ['Économise l’eau', 'Un seau te dure deux jours. L’autre moitié va aux fleurs du parking.'],
    ['Tutoie la gadoue', 'Elle se décolle quand tu approches. Par respect, ou par habitude.'],
    ['Fait briller la montagne', 'L’escargot Turbo a gravé une médaille. Il y travaillait depuis le printemps.'],
  ],
  musee: [
    ['Lit les étiquettes', 'Même les petites, en bas. Le musée n’en revient pas.'],
    ['Connaît le grand-bi', 'Tu as le droit de le saluer. De loin, et sans monter dessus.'],
    ['Remonte le temps', 'Tu dates une sonnette à l’oreille. On t’apporte celles du grenier.'],
    ['Corrige les livres', 'Une encyclopédie a répondu à ta lettre. Elle s’excuse, page 212.'],
    ['Entre dans l’histoire', 'Une vitrine t’attend. Vide, pour l’instant : rien ne presse.'],
  ],
}
export const craftRank = (s: GameState, id: PlayId) => { const n = CRAFT_TOTAL[id](s); return CRAFT_AT.filter((at) => n >= at).length }
export const craftTitle = (s: GameState, id: PlayId): string | null => CRAFTS[id][craftRank(s, id) - 1]?.[0] ?? null
/** Le titre gagné à l'instant, si les `good` dernières réussites ont passé un cap. */
export function craftWon(s: GameState, id: PlayId, good: number): { title: string; line: string } | null {
  const rank = craftRank(s, id), at = CRAFT_AT[rank - 1]
  return rank && CRAFT_TOTAL[id](s) - good < at ? { title: CRAFTS[id][rank - 1][0], line: CRAFTS[id][rank - 1][1] } : null
}
/** Où l'on en est, en une ligne. */
export function craftGoal(s: GameState, id: PlayId): string {
  const next = CRAFT_AT[craftRank(s, id)], title = craftTitle(s, id), left = next - CRAFT_TOTAL[id](s)
  if (!next) return `« ${title} ». On ne peut pas monter plus haut, il faudrait une échelle.`
  return `${title ? `« ${title} ». ` : ''}Encore ${left} réussite${left > 1 ? 's' : ''} avant ${title ? 'le prochain titre' : 'ton premier titre'}.`
}
