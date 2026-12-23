// Ceux d'avant : une fois un terrain construit, quelqu'un de son passé vient voir ce qu'il est devenu. Un texte par lieu, dans l'ordre de PLACES (testé).
import { LOTS, WORLD_ID, type WorldId } from '../data'
import type { GameState } from '../state'
import { placeOf } from './places'
import { addJournal } from './state'

export const PLACES_AGAIN: Record<WorldId, string[]> = {
  alpes: [
    'Ginette est venue avec sa corde. Elle l’a tendue entre deux poteaux, y a mis un torchon, et elle a dit : « Voilà. Maintenant, c’est fini, les travaux. »',
    'Un couple a demandé si l’on pouvait baisser la musique, puis s’il y en avait. Ils ont dansé quand même. Ils connaissaient l’endroit exact du parquet.',
    'Au matin, une petite trace de pas traverse le ciment frais, très droite, très vexée. Le propriétaire est passé. Il a laissé une aiguille.',
    'Une lettre de 1961 est arrivée, adressée « au virage ». Elle demande des nouvelles. On a répondu que le virage allait bien.',
    'Un vieux cultivateur a tapé du pied, trois fois. « Il est toujours aussi têtu. » Il avait l’air fier. Il a emporté un caillou.',
    'Le petit-fils de la grange est venu avec un niveau à bulle. Il l’a posé sur ton mur. La bulle penche. Il a souri : « On est bien ici. »',
    'Trois dames sont entrées sans rien acheter. Elles ont parlé deux heures. En partant, elles savaient tout sur l’équipe, et l’équipe ne savait rien d’elles.',
    'Les deux frères sont venus voir. L’un trouve que c’est trop à gauche, l’autre trop à droite. Ils sont repartis fâchés, bras dessus, bras dessous.',
    'Un ancien de la scierie a passé la main sur ta porte. « Épicéa. Trente ans. Il a poussé au nord. » Il a dit bonjour à la porte, puis à toi.',
    'Le nouveau curé a retrouvé un poireau derrière le mur. Il l’a emporté sous son manteau, avec beaucoup de solennité. Le secret, il l’a laissé.',
    'Une institutrice à la retraite a fait l’appel, de mémoire. Au dixième nom, une voix a répondu « présent » depuis la file d’attente. Il a soixante ans.',
    'Une dame a demandé s’il restait des fleurs. Il en restait trois, contre le mur : un A, un N, et la moitié d’autre chose. « C’est moi », a dit Annie.',
    'Au réveil, il y avait du givre sur la poignée, et nulle part ailleurs. L’équipe a dit bonjour au glacier, à tout hasard.',
    'Une vache s’est arrêtée devant l’entrée. Elle a regardé longtemps, puis elle a fait demi-tour pour prévenir les treize autres.',
    'Le berger s’est assis contre le mur, juste pour essayer. On l’a réveillé à dix-neuf heures. Sa femme l’attendait, avec un carnet.',
    'L’équipe a crié « Il y a quelqu’un ? » pour vérifier l’écho. Après une seconde de réflexion, l’écho a répondu : « Une table pour deux. »',
    'Un randonneur tenait une vieille carte. « Enfin, le chalet ! » On n’a pas osé. Il a pris une photo, il a pleuré un peu, et il a commandé une soupe.',
    'L’ancien propriétaire est revenu pour la vue. Il l’a trouvée à sa place, en bon état. Il a signé le registre : « Rien à signaler. C’est magnifique. »',
  ],
  canyon: [
    'Les lézards sont revenus à midi pile. Ils ont fait le tour, ils ont choisi le seuil, et on a installé un second paillasson pour les clients.',
    'Un vieux cheval s’est présenté à la barrière, tout seul, avec son ombre. La barrière est toujours ouverte. Il a hoché la tête et il est reparti.',
    'Celui qui essuyait l’enseigne est entré. Il s’appelle Walt. Il a sorti son chiffon et il a fait la vitre. « Il ne faut pas perdre la main. »',
    'On a refermé le puits avec soin, une grille et un cadenas. Le matin, un mot dépassait : « Et moi, on ne me demande rien ? » On a laissé une fente.',
    'Les sept associés sont venus dîner. Il y avait huit chaises. Ils en ont mis une dehors, « pour ne pas se sentir perdus ».',
    'Le voyageur du quai a pris sa valise, il est entré, et il a demandé l’heure du prochain. On lui a donné un forfait. Il a dit que c’était mieux que le train.',
    'La garagiste a retrouvé un boulon sous le seuil. Elle l’a tourné dans la lumière. « Celui-là, c’est l’aile gauche. » On n’a pas demandé la suite.',
    'Onze anciens propriétaires, un mardi, avec un jeu de cartes. Tu as gardé les mains dans les poches. Le terrain est toujours à toi.',
    'Un chercheur d’or a tamisé le gravier de l’entrée. Il a trouvé une pièce de deux euros. Il est parti en courant l’annoncer en ville.',
    'Le cactus a bougé. Personne ne l’a vu, mais il est maintenant couché du côté de l’entrée. On a mis une petite pancarte : « Il se repose. »',
    'Une dame est venue avec une porte sous le bras. La numéro sept. Elle l’avait depuis trente ans. « Vous en aviez besoin d’une, non ? » Elle s’adapte parfaitement.',
    'Le cuistot a cassé un œuf sur le rebord de la fenêtre. Quatre minutes, au plat, parfait. Il a offert l’œuf et il a emporté la recette du mur.',
    'Une plume est tombée devant la porte. Grande, noire, bien centrée. Le nouveau voisin accepte les travaux, dans l’ensemble.',
    'Ce matin, il y avait une deuxième marche. Quatre mètres de haut, derrière le bâtiment. L’équipe jure que c’était un rocher. On a mis une rampe.',
    'Un chef de chœur a écouté le vent dans l’Arche, puis la porte qui grince. « Une tierce », a-t-il dit, très ému. On ne graissera plus cette porte.',
    'Une galerie a appelé. Le peintre avait laissé une toile ici, roulée dans un tuyau. C’est le bon rouge. Il y a mis la date et une flèche : « Par là. »',
    'Vingt et un chapeaux ont passé la porte ce matin, sans personne dessous. On les a rangés par taille. Leurs propriétaires arrivent au compte-gouttes.',
    'Un géographe est venu corriger la carte. Il a rayé « Bord du Monde ». Il a regardé en bas. Il a réécrit « Bord du Monde ».',
  ],
  ile: [
    'Cinq tantes sont venues avec cinq pots de bleu. Elles ont commencé chacune par un coin. Au milieu, il y a désormais une couleur qui n’a pas de nom.',
    'Le tambour a sonné trois coups. Un mariage ? Un bateau ? L’équipe a couru. C’étaient les tartes. Elle a couru plus vite.',
    'À dix-huit heures, les crabes sont entrés par la porte de devant et sortis par celle de derrière. Le dernier a refermé. On a laissé les deux ouvertes depuis.',
    'La poule a visité les nouveaux locaux. Elle a pris le bureau près de la fenêtre. Elle arrive à six heures. C’est la plus ponctuelle de l’équipe.',
    'Une noix est tombée à dix centimètres d’un client. Il a levé les yeux et il a dit merci. Maintenant, tout le monde salue l’arbre en entrant.',
    'L’ancien facteur est sorti de l’eau, à quatre-vingt-un ans, une enveloppe entre les dents. « Recommandé. » C’était une facture. On l’a applaudi quand même.',
    'On a balayé le sable devant l’entrée, et le balai a joué les trois premières notes d’une berceuse. Une dame a chanté la suite. Elle est née à côté.',
    'La propriétaire de la pension a apporté la clé. La seule. Elle n’ouvre rien ici, mais elle a dit que toute maison devait en avoir une à prêter.',
    'Le ballon est tombé de l’arbre ce matin, après vingt-deux ans. Il est encore un peu gonflé. L’équipe a joué jusqu’à la nuit. Il est remonté dans l’arbre.',
    'Un client a fermé les yeux dans la file et il a dit : « Ma grand-mère. » Trois autres ont dit pareil. L’odeur est toujours là. On n’a plus osé repeindre.',
    'On a construit autour du rocher. À quatorze heures, quelqu’un s’y allonge. Ce n’est jamais la même personne, et personne n’a jamais demandé.',
    'La première facture du volcan est arrivée : une pierre tiède, posée devant la porte. L’équipe l’a mise sous le chat. Le compte est réglé.',
    'La fleur devant la lave a fait une petite sœur. La vieille dame qui l’arrose dit qu’il ne faut pas s’inquiéter : « La lave est très bien élevée. »',
    'Un gardien de la vigie est monté sur ton toit avec sa longue-vue. « Un bateau, au nord. Un orage, demain. Et ma belle-mère, dans dix minutes. » Tout était juste.',
    'Le manche de ton balai a trois feuilles. On l’avait laissé contre le mur, une seule nuit. L’équipe l’arrose, et balaie avec beaucoup de respect.',
    'Les anciens sont venus saluer la fumerolle. Elle sort maintenant juste à côté de ta porte. Ils t’ont salué aussi, au cas où ce serait lié.',
    'Le perroquet a ajouté un son : ta porte. Les clients poussent des portes qui n’existent pas. Il a l’air de très bien s’amuser.',
    'Quelqu’un a apporté la chaise qui tourne. Elle a fait le tour en une journée, du lever au coucher. La file pour l’essayer aussi.',
  ],
}
export const VISIT_AFTER = 6 // jours après avoir vu le bâtiment ouvert
export const VISIT_REST = 4 // jours entre deux visites
export const VISIT_GEMS = 1
/** Sans murs ni porte : personne ne viendrait y toucher la poignée. */
const OPEN_AIR = ['parking', 'parking2', 'telesiege', 'teleski', 'telecabine', 'solaire', 'piquenique', 'pumptrack', 'airbag', 'tyrolienne', 'parcenfants', 'scene', 'camping']
const lots = LOTS.filter((l) => !l.initial)
const K = 'avant:', SEEN = 'avant-vu:', DAY = 'avant-jour'
const on = (s: GameState, k: string) => Number.isFinite(s.content.counters[k])
export const placeAgain = (lotId: string, world: WorldId = WORLD_ID): string | null => PLACES_AGAIN[world][lots.findIndex((l) => l.id === lotId)] ?? null
export const placeVisited = (s: GameState, lotId: string) => on(s, K + lotId)
export const placesVisited = (s: GameState) => lots.filter((l) => placeVisited(s, l.id)).length
/** Le matin : on note les terrains ouverts, puis quelqu'un d'avant vient voir le plus ancien. */
export function visitPlace(s: GameState) {
  const c = s.content.counters
  const open = lots.filter((l) => { const x = s.lots[l.id]; return x?.owned && x.building && !OPEN_AIR.includes(x.building) && x.buildLeft <= 0 && !placeVisited(s, l.id) })
  for (const l of open) if (!on(s, SEEN + l.id)) c[SEEN + l.id] = s.totalDays
  if (on(s, DAY) && s.totalDays - c[DAY] < VISIT_REST) return
  const lot = open.filter((l) => s.totalDays - c[SEEN + l.id] >= VISIT_AFTER).sort((a, b) => c[SEEN + a.id] - c[SEEN + b.id])[0]
  const place = lot && placeOf(lot.id), text = lot && placeAgain(lot.id)
  if (!lot || !place || !text) return
  c[DAY] = s.totalDays
  c[K + lot.id] = s.totalDays
  s.gems += VISIT_GEMS
  const img = s.lots[lot.id].building!, title = `Ceux d’avant : ${place.name}`
  s.news.push({ title, text: `${text} +${VISIT_GEMS} gemme.`, img, minor: true })
  addJournal(s, title, text, img)
}
/** Sur la fiche d'un bâtiment : le terrain où il est posé, son passé, et la visite quand elle a eu lieu. */
export function groundOf(s: GameState, building: string): { name: string; story: string; visit: string | null } | null {
  const lot = lots.find((l) => s.lots[l.id]?.building === building), place = lot && placeOf(lot.id)
  return lot && place ? { ...place, visit: placeVisited(s, lot.id) ? placeAgain(lot.id) : null } : null
}
/** Le passé du terrain et la visite de ses anciens se relisent un jour sur deux. */
export const groundWord = (g: { story: string; visit: string | null }, day: number) => (g.visit && day % 2 === 0 ? g.visit : g.story)
