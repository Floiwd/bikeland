// Les métiers du joueur : à force de réparer, servir, soigner, photographier et frotter, l'équipe lui donne un titre.
import type { GameState } from '../state'
import { bikesFixed } from './bikesFixed'
import { mudWashed } from './mudWashed'
import { ordersServed } from './ordersServed'
import { datesPlaced } from './datesPlaced'
import { photosTaken } from './photosTaken'
import { pumpLaps } from './pumpLaps'
import type { PlayId } from './played'

/** Bonnes réponses en tout pour chaque titre : trois par jour au mieux, le dernier demande une cinquantaine de jours. */
export const CRAFT_AT = [5, 15, 40, 80, 150]
export const CRAFT_TOTAL: Record<PlayId, (s: GameState) => number> = {
  atelier: (s) => bikesFixed(s), secours: (s) => bikesFixed(s, 'secours'), snack: ordersServed, photo: photosTaken, lavage: mudWashed, musee: datesPlaced, pumptrack: pumpLaps,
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
  pumptrack: [
    ['Compte jusqu’à deux', 'Bosse, creux, bosse, creux. Lino hoche la tête en mesure.'],
    ['Pousse au bon moment', 'Un élève a fait un tour entier les pieds immobiles. Il cherche encore le moteur.'],
    ['Entend les creux', 'Tu donnes le rythme sans regarder. Les gradins tapent dans leurs mains.'],
    ['Fait rouler les chaises', 'Une chaise de bureau a bouclé le circuit. Personne ne s’en vante, tout le monde l’a vue.'],
    ['Bat la mesure du monde', 'Le parc entier marche au pas quand tu tapes du pied. Même la navette.'],
  ],
}
/** Ce que les riders en disent une fois le deuxième titre gagné, puis la une de la gazette au troisième. */
export const CRAFT_TALK: Record<PlayId, [string, string, string]> = {
  atelier: ['Tu peux écouter mon vélo ? On m’a dit que tu avais l’oreille.', 'Mon vélo a fait « clic » devant toi et tu as levé un sourcil. J’ai eu peur.', 'Il paraît que tu parles aux pédaliers. Le mien demande de tes nouvelles.'],
  snack: ['C’est toi qui sers sans carnet ? Mon frère a voulu te piéger. Il a bien mangé.', 'Tu te souviens de ma commande d’hier ? Non, ne dis rien. Tu t’en souviens.', 'J’ai repris une gaufre juste pour te voir la deviner.'],
  secours: ['Tu m’as soigné le genou, l’autre jour. Il te passe le bonjour.', 'Avec toi au poste, ma mère me laisse prendre la rouge.', 'J’ai une écharde. Toute petite. J’attends que ce soit toi.'],
  photo: ['Tu me prends en photo ? Mon meilleur profil est à l’arrière.', 'J’ai vu ta photo dans la vitrine. J’ai reconnu mon coude.', 'Quand tu lèves l’appareil, on roule tous un peu mieux.'],
  lavage: ['On m’a dit que tu devines la piste à la couleur de la boue. Et moi, je viens d’où ?', 'J’ai gardé la boue de ce matin pour toi. C’est un bon cru.', 'Tu as retrouvé mon porte-bonheur sous trois centimètres de terre. Merci !'],
  musee: ['Tu sais en quelle année on a inventé la selle confortable ? Moi, je l’attends encore.', 'Mon vélo a dix ans. Il entre au musée quand ?', 'Tu m’as expliqué le grand-bi hier. J’en ai rêvé. Je suis tombé.'],
  pumptrack: ['Tu cries « Pousse ! » et mes jambes obéissent. Elles ne m’ont jamais écouté, moi.', 'J’ai fait un tour sans pédaler. J’ai regardé derrière moi : personne ne poussait.', 'On t’entend du parking. Ma voiture a pris les dos-d’âne en rythme.'],
}
export const CRAFT_NEWS: Record<PlayId, { title: string; lead: string }> = {
  atelier: { title: 'Au parc, la direction écoute les vélos', lead: 'Trois propriétaires jurent que leur vélo va mieux depuis qu’on l’a compris. Le quatrième a repris rendez-vous, pour parler.' },
  snack: { title: 'La direction sert de tête, et ne se trompe plus', lead: 'Notre journaliste a commandé onze choses très vite. Tout est arrivé, plus une serviette. Il n’avait pas demandé la serviette. Il en avait besoin.' },
  secours: { title: 'Une main sûre au poste de secours', lead: 'On y entre en grimaçant, on en sort avec un pansement et une plaisanterie. Certains demandent seulement la plaisanterie.' },
  photo: { title: 'La direction expose', lead: 'La vitrine du studio attire du monde. Une dame est restée longtemps devant une image. C’était un miroir, mais elle a beaucoup aimé.' },
  lavage: { title: 'La boue n’a plus de secrets', lead: 'Un nain, un gâteau, un dentier : tout ce que la terre avait pris, la direction l’a rendu propre. La terre n’a pas souhaité s’exprimer.' },
  pumptrack: { title: 'Ils roulent sans pédaler, et c’est légal', lead: 'Au pumptrack, une voix crie « Pousse ! » et les vélos avancent tout seuls. Notre journaliste a essayé avec sa voiture. Elle est au garage.' },
  musee: { title: 'Une mémoire d’éléphant au musée', lead: 'La direction connaît la date de tout ce qui roule. Pour l’anniversaire de mariage, nos sources sont plus réservées.' },
}
export const PLAYS = Object.keys(CRAFTS) as PlayId[]
export const craftRank = (s: GameState, id: PlayId) => { const n = CRAFT_TOTAL[id](s); return CRAFT_AT.filter((at) => n >= at).length }
export const craftTitle = (s: GameState, id: PlayId): string | null => CRAFTS[id][craftRank(s, id) - 1]?.[0] ?? null
/** Le titre gagné à l'instant, si les `good` dernières réussites ont passé un cap. */
export function craftWon(s: GameState, id: PlayId, good: number): { title: string; line: string } | null {
  const rank = craftRank(s, id), at = CRAFT_AT[rank - 1]
  return rank && CRAFT_TOTAL[id](s) - good < at ? { title: CRAFTS[id][rank - 1][0], line: CRAFTS[id][rank - 1][1] } : null
}
/** La version corsée, une fois le deuxième titre gagné : plus difficile, mêmes gemmes, mais chaque réussite compte double pour le titre suivant. */
export const HARD: Partial<Record<PlayId, string>> = {
  atelier: 'quatre réponses, dont deux pannes qui se ressemblent',
  snack: 'une chose de plus par commande, et deux clients sur trois se ravisent',
  photo: 'le sujet doit être presque au centre du viseur',
  lavage: 'à peine plus d’un demi-seau par paquet',
  musee: 'des dates très proches les unes des autres',
  pumptrack: 'un élève bien plus pressé, et moins de marge dans les creux',
}
export const HARD_FROM = 2
export const hardOpen = (s: GameState, id: PlayId) => !!HARD[id] && craftRank(s, id) >= HARD_FROM
export const worth = (good: number, hard: boolean) => good * (hard ? 2 : 1)
/** Où l'on en est, en une ligne. */
export function craftGoal(s: GameState, id: PlayId): string {
  const next = CRAFT_AT[craftRank(s, id)], title = craftTitle(s, id), left = next - CRAFT_TOTAL[id](s)
  if (!next) return `« ${title} ». On ne peut pas monter plus haut, il faudrait une échelle.`
  return `${title ? `« ${title} ». ` : ''}Encore ${left} réussite${left > 1 ? 's' : ''} avant ${title ? 'le prochain titre' : 'ton premier titre'}.`
}
