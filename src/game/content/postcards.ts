// Les cartes postales : la personne qui taille les pistes des deux autres montagnes écrit de temps en temps.
// Seulement les textes et la lecture : l'album charge ce fichier, qui ne doit donc rien importer de la simulation (postbox.ts envoie).
// Les deux premières cartes sont des invitations ; les suivantes attendent que le joueur ait ouvert un parc là-bas.
import { WORLDS, WORLD_ID, type WorldId } from '../data'
import type { GameState } from '../state'
import { BROCHURES } from './brochure'

export const CARD_LEVEL = 6, CARD_FROM = 8, CARD_EVERY = 4 // niveau du parc, premier jour, jours entre deux cartes
export const CARD_GEMS = 1
export const FIRST_CARDS = 2 // cartes envoyées avant même la première visite
export interface Postcard { img: string; title: string; text: string }
/** Dans l'ordre d'arrivée. Une histoire court de l'une à l'autre : Greta, Silas et Tavita ne se sont encore jamais vus. */
export const POSTCARDS: Record<WorldId, Postcard[]> = {
  alpes: [
    { img: 'marmottes', title: 'Bonjour d’en haut', text: 'Les marmottes sont réveillées. Elles ont fait le tour des pistes et elles ont des remarques. Viens les entendre, moi je n’en peux plus.' },
    { img: 'vache', title: 'La voisine du virage', text: 'Voici Clochette. Elle regarde chaque rider passer, puis elle me regarde, moi. Je crois qu’elle attend quelqu’un de mieux. Toi, peut-être.' },
    { img: 'chamois', title: 'Trois chamois et un râteau', text: 'J’ai entendu dire que Silas ratisse ses pistes au lever du soleil. Moi aussi. On doit faire le même bruit au même moment, à mille lieues.' },
    { img: 'melezes', title: 'L’automne en avance', text: 'La forêt est toute jaune. J’ai glissé une aiguille de mélèze dans l’enveloppe de Tavita. Il a répondu : « Votre arbre perd ses poils ? »' },
    { img: 'neige', title: 'Dix centimètres', text: 'Il a neigé sur le départ. J’ai mis de la neige dans un bocal pour Silas, qui n’en a jamais touché. Le bocal est arrivé. La neige, moins.' },
    { img: 'refuge', title: 'La soupe est prête', text: 'Tavita demande ce qu’on met dans notre soupe pour ne pas avoir froid. J’ai recopié la recette. À la fin, j’ai écrit : « Et des amis. »' },
    { img: 'aube', title: 'Au-dessus des nuages', text: 'Ce matin, les nuages étaient en bas et nous en haut. En plissant les yeux, on aurait dit la mer de Tavita. J’ai plissé longtemps.' },
    { img: 'banquet', title: 'Deux couverts de plus', text: 'C’est décidé : ils viennent tous les deux à la fin de la saison. J’ai balayé, lavé, puis rebalayé. C’est toi qui nous as fait connaître. Tu auras la chaise du milieu.' },
  ],
  canyon: [
    { img: 'mustang', title: 'Un mot du désert', text: 'Il fait beau. Il fait toujours beau. Le cheval sur la photo n’est à personne. Il a demandé quand tu venais. Enfin, il a soufflé.' },
    { img: 'motel', title: 'Chambres libres', text: 'La chouette du motel garde une clé pour toi depuis lundi. Elle ne dort pas la nuit, de toute façon.' },
    { img: 'montgolfieres', title: 'Trente ballons', text: 'Ils passent sans bruit. J’ai fait signe à chacun, au cas où Greta serait dedans. Elle m’a écrit que non.' },
    { img: 'buissonpot', title: 'Un tremplin qui roule', text: 'J’ai bâti un saut, et le vent l’a emballé. J’ai envoyé un virevoltant à Tavita, par colis. Il l’a planté dans un pot. Il l’arrose.' },
    { img: 'orpailleur', title: 'Une paillette', text: 'Le vieux de la rivière a trouvé de l’or. Un grain. Il l’a rejeté à l’eau, pour avoir encore quelque chose à chercher. J’y pense souvent.' },
    { img: 'cactuspluie', title: 'Il a plu', text: 'Une heure de pluie, et tout a fleuri. J’ai enlevé mes bottes pour traverser. J’ai séché une fleur pour chacun de vous trois.' },
    { img: 'buse', title: 'Trois petits', text: 'La buse a eu trois petits : je les ai appelés Greta, Tavita, et ton nom. Le tien crie le plus fort.' },
    { img: 'diligence', title: 'Je fais ma valise', text: 'Je n’ai jamais quitté le canyon. J’ai mis une chemise, un râteau, et la fleur. Greta dit que le râteau est inutile. Je le prends quand même.' },
  ],
  ile: [
    { img: 'volcan', title: 'Salut du volcan', text: 'Il a fait une petite fumée ce matin. Chez nous, ça veut dire bonjour. Il en fait une plus grosse quand il y a un invité. J’aimerais bien voir ça.' },
    { img: 'tortue', title: 'Elle est en route', text: 'La tortue est partie te chercher mardi. Elle a fait onze mètres. Si tu viens de ton côté, vous vous croiserez plus vite.' },
    { img: 'crabes', title: 'Embouteillage', text: 'Deux mille crabes sur la piste. J’ai mis un panneau « Priorité à droite ». Ils sont tous allés à gauche. Silas dit que chez lui, ce sont les cailloux qui font ça.' },
    { img: 'cascade', title: 'La douche des riders', text: 'On se lave tout habillés, vélo compris. Greta demande si l’eau est froide. J’ai répondu : « Froide comment ? » Elle a ri pendant deux cartes.' },
    { img: 'chapeaux', title: 'Trois chapeaux', text: 'Ma tante a tressé un chapeau pour Silas, un pour Greta, un pour toi. Elle a deviné les têtes d’après les écritures. Elle ne se trompe jamais.' },
    { img: 'cacao', title: 'Une fève par lettre', text: 'Je glisse du cacao dans mes enveloppes. Le facteur est devenu mon meilleur ami. Celle de Silas est arrivée fondue : il l’a mangée avec le timbre.' },
    { img: 'baleines', title: 'Elles repartent', text: 'Les baleines font un très long voyage, puis elles reviennent. Je me suis dit : si elles y arrivent avec leur taille, moi, avec un sac à dos…' },
    { img: 'bouteille2', title: 'Je prends le bateau', text: 'Voilà, je pars ! J’ai le mal de mer, un chapeau pour chacun et le virevoltant de Silas, qui a deux feuilles. Garde-moi une place à côté de toi.' },
  ],
}
/** Le texte entre guillemets : ceux de l'intérieur deviennent des guillemets anglais. */
export const cardSays = (x: Postcard) => `« ${x.text.replace(/« /g, '“').replace(/ »/g, '”')} »`
export const num = (s: GameState, k: string) => { const v = s.content.counters[k]; return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0 }
export const cardsFrom = (s: GameState, w: WorldId) => Math.min(POSTCARDS[w].length, num(s, 'carte-postale:' + w))
export const penName = (w: WorldId) => BROCHURES[w].host
export const PENPALS = WORLDS.map((w) => w.id as WorldId).filter((w) => w !== WORLD_ID)
