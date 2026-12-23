// Ce que les riders disent de la journée qu'ils vivent : l'événement, la star présente, le monde, l'heure du repas, le mois.
import { WORLD_ID, type WorldId } from '../data'
import { starDef } from '../events'
import { eventDef, expectedRiders, monthIndex } from '../sim'
import type { GameState, Rider } from '../state'
import { from, shuffled } from './crowdLines'
import { CRAFT_TALK, PLAYS, craftRank } from './crafts'
import { lastDescent } from './descent'
import { caseTalk } from './detective'
import { echoes } from './echoes'
import { echoes2 } from './echoes2'
import { eventLines } from './eventLinesHere'
import { raceToday } from './raceTalk'
import { MORE_MONTH_TALK, STAR_SIGHTED } from './riderDay2'
import { sagaTalk } from './sagaEchoes'

/** `{x}` : le nom de l'événement, toujours entre guillemets. */
export const EVENT_TALK = [
  'J’ai vu l’affiche « {x} » ce matin. J’ai posé ma journée avant de la finir.',
  '« {x} », j’y étais ! Enfin, j’y suis. C’est maintenant, en fait.',
  'On m’a parlé de « {x} ». J’ai fait semblant de savoir ce que c’était.',
  '« {x} », ça se raconte bien au bureau. Je prends des notes.',
  'Je suis là pour « {x} ». Et pour les descentes. Surtout pour les descentes.',
  '« {x} », et moi qui venais seulement pour rouler ! J’ai annulé ma sieste.',
  'Ma sœur a raté « {x} » l’an dernier. Je l’appelle toutes les dix minutes.',
  'Pour « {x} », j’ai mis mes chaussettes propres. C’est dire.',
]
export const STAR_SEEN = [
  '{x} est là ! J’ai dit bonjour. Puis je l’ai redit. Puis je suis parti très vite.',
  'J’ai pris la même ligne que {x}. Trois minutes plus tard, et en deux morceaux.',
  'Quelqu’un a vu {x} ? Je demande pour un ami. L’ami, c’est moi.',
  'J’ai roulé dans la trace de {x}. Je ne laverai plus jamais mes pneus.',
  '{x} m’a tenu la porte. Je suis repassé trois fois.',
  'Ma mère ne connaît pas {x}. Je lui explique au téléphone depuis une heure.',
  '{x} a dit « bonjour » à toute la file. On a tous répondu en même temps, comme à l’école.',
]
/** Après « Ta descente » : sans faute, presque, à revoir. `{x}` : le nom de la piste. */
export const BOSS_TALK: [string[], string[], string[]] = [
  ['C’est toi qui viens de passer sur « {x} » ? J’ai cru à un coup de vent.', 'La direction roule mieux que moi. J’ai demandé un remboursement, pour la forme.', 'J’ai essayé ta ligne sur « {x} ». Elle est très bien. Moi, moins.', 'On t’a chronométré sur « {x} ». Le chronomètre a demandé une pause.', 'Tu montres la ligne, on montre les bleus. C’est équitable.', 'Je t’ai vu descendre. Depuis, je me tiens plus droit sur le vélo.'],
  ['Pas mal, ta descente ! J’ai applaudi, mais j’avais mes gros gants.', 'Sur « {x} », tu as hésité au même endroit que moi. Je me sens moins seul.', 'Belle descente, patron. On a tous vu la petite frayeur. On ne dira rien.', 'Tu as presque battu le temps. Presque, c’est mon mot préféré.', 'Je t’ai suivi sur « {x} ». Enfin, du regard.', 'Jolie ligne ! La prochaine fois, respire. Nous aussi, on respirera.'],
  ['C’était toi, le bruit sur « {x} » ? On a cru à une livraison.', 'Tu as laissé un gant sur « {x} ». Et un peu de fierté, juste à côté.', 'Une direction qui tombe, ça met tout le monde à l’aise. Merci.', 'J’ai vu ta descente. Je me suis inscrit pour la suivante, au premier rang.', 'Tu as de la terre, là. Et là. En fait, je te dirai où tu n’en as pas.', 'Sur « {x} », on t’a rebaptisé. C’est affectueux. C’est long, aussi.'],
]
export const BUSY = [
  'Il y a tellement de monde que j’ai retrouvé un ancien voisin.',
  'J’ai salué quarante personnes. J’en connaissais deux.',
  'Le parc est plein. On se croise, on se tasse, on se fait des amis.',
  'J’ai laissé passer quelqu’un. Il en a laissé passer un autre. On est restés là un bon moment.',
  'Il y a du monde ! J’ai dit « pardon » à un poteau, par habitude.',
  'Dans la file, on s’est présentés. En haut, on se tutoyait. En bas, on avait un projet.',
  'Je cherche mon groupe. J’en ai trouvé un autre, très sympathique.',
  'Autant de casques d’un coup, on dirait un champ de champignons pressés.',
  'On m’a pris pour le bout de la file. J’ai donc été le bout de la file.',
  'J’ai perdu mon frère à dix heures. Je l’ai retrouvé à midi, avec une autre famille.',
  'Il y a tant de monde que mon casque a deux propriétaires. On se le prête.',
  'Quelqu’un m’a demandé son chemin. J’ai suivi quelqu’un d’autre. On est quatre, maintenant.',
  'J’ai fait la queue avec un dentiste, un boulanger et un juge. On ouvre un club.',
  'Que de monde ! J’ai levé la main pour saluer, quatre personnes ont tapé dedans.',
]
export const QUIET = [
  'Presque personne. J’ai la piste pour moi, et je lui parle.',
  'C’est si calme que j’entends mes pneus réfléchir.',
  'Pas un chat aujourd’hui. J’ai donc gagné toutes les courses.',
  'Personne devant, personne derrière. J’ai mis mon clignotant quand même.',
  'J’ai crié « piste ! ». L’écho m’a répondu « vas-y ».',
  'Un jour comme ça, on peut choisir son virage et s’y asseoir.',
  'Le parc est à moi. Je le rends ce soir, promis, et propre.',
  'Le parc est vide. J’ai fait la queue quand même, pour l’ambiance.',
  'J’ai doublé quelqu’un ! C’était un poteau. Très lent.',
  'On n’entend que ma roue libre. Elle a une jolie voix.',
]
export const NOON = [
  'Mon ventre a pris la parole avant moi. Il propose des frites.',
  'On mange après celle-ci. On a déjà dit ça trois fois.',
  'J’ai un sandwich dans le sac. Il a fait toutes les descentes avec moi, ça se voit.',
  'À midi, tout le monde mange. C’est le meilleur moment pour rouler. Ne le répète pas.',
  'La sieste ou la piste ? J’ai choisi la sieste au bord de la piste.',
  'Midi pile. Mon estomac est plus précis que ma montre.',
  'J’ai mangé trop vite. Je descends avec prudence, et avec les pommes de terre.',
  'On partage le pique-nique. J’ai apporté les couverts. Tout le monde a apporté les couverts.',
  'Je roule en digérant. Ou l’inverse. Les deux avancent lentement.',
  'Quelqu’un a oublié son dessert sur une table. Je monte la garde, à une petite cuillère de distance.',
]
/** Une phrase par mois et par montagne, les jours sans pluie. */
export const MONTH_TALK: Record<WorldId, string[]> = {
  alpes: [
    'Il reste de la neige à l’ombre. J’en ai mis dans la gourde de quelqu’un.',
    'Tout est vert, même mon genou droit.',
    'Il fait jour jusqu’à dix heures du soir. Mes jambes, elles, ferment à six.',
    'Les vacances ! J’ai quinze jours et un seul short.',
    'Il fait chaud. Même l’ombre cherche de l’ombre.',
    'C’est la rentrée. J’ai dit que j’étais chez le dentiste.',
    'La piste est couverte d’aiguilles dorées. On dirait que quelqu’un a déroulé un tapis.',
  ],
  canyon: [
    'La terre est encore souple. Dans un mois, elle aura ses opinions.',
    'Un cactus en fleur ! Je me suis approché. J’aurais dû admirer de loin.',
    'Je bois un litre par descente. Et une descente par litre.',
    'Il fait si chaud que mon ombre est restée à la voiture.',
    'J’ai fait cuire un œuf sur mon casque. Je plaisante. Il était presque cuit.',
    'Le soir, il fait enfin bon. On a sorti les pulls, par nostalgie.',
    'La lumière est orange partout. J’ai l’air bronzé sur toutes les photos.',
  ],
  ile: [
    'Le vent me pousse dans la montée. Je lui ai promis un café.',
    'J’ai vu une baleine depuis la piste. Et un buisson, juste après, de très près.',
    'Il a plu sept minutes, puis il a fait beau. C’est la troisième fois ce matin.',
    'Je devais rester trois jours. C’était il y a trois semaines.',
    'J’ai laissé passer un crabe. Il ne m’a même pas remercié.',
    'Ça sent le chocolat dans la descente. Je n’ai plus du tout envie de freiner.',
    'Les lanternes s’allument tôt. On dirait que l’île ouvre un œil, puis l’autre.',
  ],
}

/** La phrase du mois : trois versions seulement, elle ne vient donc jamais en premier. */
export const monthTalk = (s: GameState, r: Pick<Rider, 'id'> = { id: 0 }) => {
  const m = monthIndex(s)
  return s.weather === 'soleil' || s.weather === 'nuageux' ? [from([MONTH_TALK[WORLD_ID][m], ...MORE_MONTH_TALK[WORLD_ID][m]], r)[0]] : []
}
/** Les phrases du jour pour ce rider, dans un ordre qui lui est propre. */
export function dayTalk(s: GameState, rider: Pick<Rider, 'id'>): string[] {
  const r = shuffled(rider) // un rider sur trois commence par ces phrases : son numéro brut redonnerait toujours la même
  const out: string[] = []
  const ev = eventDef(s), came = s.today.riders, usual = expectedRiders(s)
  if (ev) out.push(from([...eventLines(ev.id, WORLD_ID), from(EVENT_TALK, r)[0].replace('{x}', ev.name)], r)[0])
  const race = raceToday(s)
  if (race) out.push(from(race.talk, r)[0])
  if (s.starToday) out.push(from([...(STAR_SIGHTED[s.starToday] ?? []), from(STAR_SEEN, r)[0].replace('{x}', starDef(s.starToday).name)], r)[0])
  const boss = lastDescent(s)
  if (boss) out.push(from(BOSS_TALK[boss.medal], r)[0].replace('{x}', boss.piste))
  const gossip = caseTalk(s)
  if (gossip.length) out.push(from(gossip, r)[0])
  for (const list of [...echoes(s), ...echoes2(s)]) out.push(from(list, r)[0])
  const saga = sagaTalk(s)
  if (saga.length) out.push(from(saga, r)[0])
  const known = PLAYS.filter((id) => craftRank(s, id) >= 2)
  if (known.length) out.push(from(CRAFT_TALK[known[Math.abs(s.totalDays) % known.length]], r)[0]) // un métier par jour
  if (s.time >= 12 * 60 && s.time < 14 * 60) out.push(from(NOON, r)[0])
  if (s.riders.length >= 40) out.push(from(BUSY, r)[0])
  else if (s.time >= 13 * 60 && usual >= 10 && came < usual * 0.4) out.push(from(QUIET, r)[0])
  return from(out, shuffled(r)) // brassé une seconde fois : l’ordre ne dépend pas du choix
}
