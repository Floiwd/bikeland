// « Le diagnostic » : trois vélos par jour à l'atelier. Le client raconte le bruit, le joueur trouve la panne. Les pannes sont de vraies pannes.
import { isBuilt } from '../sim'
import type { GameState } from '../state'
import { FIXED, bikesFixed } from './bikesFixed'
import { CLOSE_CALLS } from './closeCalls'
import { worth } from './crafts'
import { AID_WORDS, WOUNDS } from './firstAid'
import { learn } from './notebooks'
import { keepNote } from './played'
import { count } from './state'
export { bikesFixed }

/** `fix[0]` est la bonne réponse ; l'ordre affiché est mélangé. `why` explique la panne pour de vrai. */
export interface Fault { id: string; say: string; fix: [string, string, string]; why: string }
export const FAULTS: Fault[] = [
  { id: 'chaine', say: 'Quand j’appuie fort, ça saute d’un coup. Mon genou connaît bien le guidon.', fix: ['Chaîne et cassette usées', 'Selle trop haute', 'Pneu sous-gonflé'], why: 'Une chaîne allongée ne tient plus dans les dents. On change les deux ensemble.' },
  { id: 'purge', say: 'Le levier de frein touche le guidon. C’est mou, on dirait une éponge.', fix: ['De l’air dans le circuit : purger', 'Disque voilé', 'Câble de vitesse détendu'], why: 'L’air se comprime, le liquide non. Une purge, et le levier redevient ferme.' },
  { id: 'disque', say: 'Ça frotte une fois par tour de roue. Toujours au même endroit. Tching. Tching.', fix: ['Disque voilé', 'Plaquettes neuves', 'Chaîne trop courte'], why: 'Un disque tordu touche la plaquette à chaque tour. On le redresse, doucement.' },
  { id: 'direction', say: 'Quand je freine de l’avant, ça tape sous le guidon. Toc. Toc.', fix: ['Jeu de direction à resserrer', 'Pédale dévissée', 'Moyeu arrière sec'], why: 'Le toc vient du jeu dans la direction. On règle le capuchon, puis on serre la potence.' },
  { id: 'plaquettes', say: 'Ça freine peu, et ça fait un bruit de métal qui se plaint.', fix: ['Plaquettes usées jusqu’au métal', 'Fourche trop dure', 'Dérailleur tordu'], why: 'Sans garniture, le métal frotte sur le métal. À changer avant d’abîmer le disque.' },
  { id: 'patte', say: 'Le vélo est tombé du bon côté. Enfin, du mauvais : depuis, les vitesses font ce qu’elles veulent.', fix: ['Patte de dérailleur tordue', 'Selle mal alignée', 'Roue avant voilée'], why: 'La patte plie pour sauver le cadre. C’est son métier. On la redresse ou on la change.' },
  { id: 'pincement', say: 'J’ai tapé un caillou, et j’ai deux petits trous côte à côte dans la chambre.', fix: ['Pincement : pneu pas assez gonflé', 'Une épine', 'Valve cassée'], why: 'Deux trous parallèles, c’est la jante qui a mordu la chambre. Un peu plus de pression.' },
  { id: 'epine', say: 'À plat chaque matin. Le soir, je regonfle. Le matin, à plat. On en est au neuvième jour.', fix: ['Une épine restée dans le pneu', 'Freins trop serrés', 'Jeu dans les pédales'], why: 'Changer la chambre ne suffit pas : il faut passer le doigt dans le pneu, avec prudence.' },
  { id: 'preventif', say: 'Pneu sans chambre, percé, et rien n’a coulé. Il est tout sec là-dedans.', fix: ['Remettre du liquide préventif', 'Resserrer la cassette', 'Graisser la potence'], why: 'Le liquide sèche en quelques mois. Sans lui, un petit trou reste un petit trou.' },
  { id: 'rayon', say: 'La roue ondule comme une danseuse, et quelque chose tinte au milieu.', fix: ['Rayon cassé : le changer, dévoiler', 'Disque gras', 'Fourche sans air'], why: 'Un rayon manque, les autres tirent de travers. On remplace, puis on retend.' },
  { id: 'fourche', say: 'La fourche s’écrase dès que je monte dessus. J’ai l’impression de descendre en permanence.', fix: ['Remettre de l’air dans la fourche', 'Purger les freins', 'Raccourcir la chaîne'], why: 'La pression se règle au poids du rider : un quart de la course doit s’enfoncer.' },
  { id: 'detente', say: 'Après chaque bosse, l’arrière me renvoie comme un trampoline.', fix: ['Ralentir la détente de l’amortisseur', 'Gonfler les pneus à fond', 'Baisser la selle'], why: 'La détente, c’est la vitesse du retour. Un ou deux clics vers la tortue, et c’est calmé.' },
  { id: 'boitier', say: 'Ça craque à chaque tour de pédale, assis comme debout. Mes amis roulent loin de moi.', fix: ['Boîtier de pédalier à refaire', 'Selle qui grince', 'Pneu arrière usé'], why: 'Assis et debout : ce n’est donc pas la selle. On démonte, on nettoie, on graisse.' },
  { id: 'selle', say: 'Ça grince quand je suis assis. Debout, plus rien. Un vrai silence.', fix: ['Tige et chariot de selle à graisser', 'Boîtier de pédalier mort', 'Dérailleur déréglé'], why: 'Si le bruit part quand on se lève, il était assis avec toi.' },
  { id: 'indexation', say: 'Je change de vitesse, il hésite, il cliquette, et il se décide au virage suivant.', fix: ['Régler la tension du câble', 'Changer les plaquettes', 'Dévoiler la roue'], why: 'Un quart de tour à la molette suffit souvent. Un câble neuf se détend un peu.' },
  { id: 'butee', say: 'La chaîne est passée entre la cassette et les rayons. On ne savait pas que c’était un endroit.', fix: ['Butée basse du dérailleur à régler', 'Pression des pneus', 'Potence desserrée'], why: 'Une petite vis empêche le dérailleur d’aller trop loin. Elle avait pris sa journée.' },
  { id: 'gras', say: 'J’ai mis de l’huile partout, même sur les freins, pour qu’ils glissent bien. Ils glissent bien.', fix: ['Nettoyer le disque, changer les plaquettes', 'Purger le circuit', 'Serrer la direction'], why: 'Une plaquette boit l’huile et ne la rend pas. L’huile va sur la chaîne, et là seulement.' },
  { id: 'chaineseche', say: 'On m’entend arriver de très loin. Une souris a voulu m’adopter.', fix: ['Nettoyer et huiler la chaîne', 'Remplacer le pédalier', 'Changer la fourche'], why: 'Une goutte par maillon, on attend, puis on essuie. Le surplus attire la poussière.' },
  { id: 'tigetele', say: 'Ma selle descend quand j’appuie sur le bouton, mais elle ne remonte plus. Moi non plus.', fix: ['Câble de tige télescopique à retendre', 'Selle trop légère', 'Cassette à l’envers'], why: 'Le câble détendu n’ouvre plus la valve en entier. Deux minutes, et tout remonte.' },
  { id: 'moyeu', say: 'Ma roue bouge de gauche à droite quand je la secoue. L’axe est pourtant bien serré.', fix: ['Roulements de moyeu à remplacer', 'Pneu mal monté', 'Frein mal centré'], why: 'Axe serré et roue qui bouge : les roulements sont fatigués. On les chasse, on en presse des neufs.' },
  { id: 'rouelibre', say: 'Je pédale, et rien ne se passe. Le vélo n’est pas au courant.', fix: ['Cliquets de roue libre collés', 'Chaîne trop propre', 'Freins qui frottent'], why: 'Les cliquets restent couchés dans la vieille graisse. On nettoie, et ça reclique.' },
  { id: 'etrier', say: 'Le frein frotte tout le temps, tout doucement, sur tout le tour.', fix: ['Recentrer l’étrier', 'Disque à redresser', 'Purge urgente'], why: 'Un frottement continu, c’est l’étrier de travers. On desserre, on freine, on resserre.' },
  { id: 'pneuusure', say: 'Dans chaque virage, l’arrière part dire bonjour au public.', fix: ['Pneu arrière lisse à changer', 'Guidon trop large', 'Chaîne trop longue'], why: 'Les crampons de côté tiennent le virage. Ici, ils sont devenus un souvenir.' },
  { id: 'surgonfle', say: 'Je rebondis sur le moindre gravier. J’ai mis quatre bars, pour être tranquille.', fix: ['Dégonfler les pneus', 'Durcir la fourche', 'Changer les rayons'], why: 'En VTT, on roule plutôt entre 1,5 et 2 bars. Le pneu doit se poser, pas sauter.' },
  { id: 'pedale', say: 'Ma pédale gauche se dévisse toute seule. Je la visse à droite, comme tout le monde !', fix: ['Elle se visse à l’envers', 'Boîtier trop serré', 'Manivelle trop longue'], why: 'Le filetage de la pédale gauche est inversé. Sinon, on la dévisserait en pédalant.' },
  { id: 'manivelle', say: 'Mon pied gauche a l’air d’avoir du jeu. Le vélo dit que c’est la manivelle, moi je dis que c’est le pied.', fix: ['Resserrer la manivelle', 'Changer le pneu', 'Régler le dérailleur'], why: 'Une manivelle desserrée abîme son axe en une descente. On serre au couple, tout de suite.' },
  { id: 'galet', say: 'Il y a un petit couinement en bas, derrière, comme un oiseau qui répète.', fix: ['Galets de dérailleur à nettoyer', 'Disque avant voilé', 'Jeu de direction'], why: 'Deux petites roues, beaucoup d’herbe dedans. On démonte, on nettoie, l’oiseau se tait.' },
  { id: 'jointfourche', say: 'Il y a un anneau d’huile sur ma fourche. C’est joli, mais ça coule sur le frein.', fix: ['Joints de fourche à changer', 'Trop d’huile sur la chaîne', 'Rayon cassé'], why: 'Les joints fatiguent avec la poussière. Attention au disque : l’huile et lui ne se parlent pas.' },
  { id: 'potence', say: 'Je tourne le guidon à gauche, la roue réfléchit, puis continue tout droit.', fix: ['Serrer la potence, bien alignée', 'Purger le frein avant', 'Regonfler l’amortisseur'], why: 'La potence tournait sur le pivot. On aligne avec la roue, puis on serre les deux vis à tour de rôle.' },
  { id: 'bielle', say: 'Quand je soulève la selle, l’arrière bouge d’abord un peu tout seul, et ça claque.', fix: ['Roulements du bras arrière à changer', 'Pneu trop gonflé', 'Chaîne sèche'], why: 'Un tout-suspendu a une dizaine de roulements. Un clac à la main, c’est l’un d’eux qui lâche.' },
  { id: 'glacage', say: 'Après la longue descente, mes freins hurlent et ne freinent plus. Les gens applaudissent quand même.', fix: ['Plaquettes glacées : poncer ou changer', 'Pneus trop gonflés', 'Chaîne à raccourcir'], why: 'Surchauffée, la surface des plaquettes devient lisse comme du verre. Mieux vaut freiner fort et court.' },
  { id: 'rodage', say: 'Plaquettes et disques neufs de ce matin. Ça freine comme une savonnette.', fix: ['Les roder : vingt bons freinages', 'Tout remplacer encore', 'Huiler les plaquettes'], why: 'Des plaquettes neuves doivent déposer un peu de matière sur le disque. Une vingtaine de freinages, et ça mord.' },
  { id: 'liquide', say: 'J’ai complété mon liquide de frein avec un autre, trouvé au garage. Le levier est devenu bizarre.', fix: ['Mauvais liquide : vidanger, voir les joints', 'Resserrer la potence', 'Changer le pneu avant'], why: 'Huile minérale ou DOT : chaque frein a le sien. Le mauvais attaque les joints. C’est écrit sur le levier.' },
  { id: 'talonne', say: 'À chaque réception, l’arrière fait « bong ». Mes dents aussi.', fix: ['Remettre de l’air dans l’amortisseur', 'Changer les plaquettes', 'Resserrer les pédales'], why: 'Il arrive au bout de sa course et tape. Un peu plus d’air, et il en garde pour la réception.' },
  { id: 'claquepneu', say: 'Mon pneu sans chambre refuse de gonfler. Je pompe depuis hier. L’air passe me voir et repart.', fix: ['Un grand coup d’air d’un seul coup', 'Une pompe plus petite', 'Plus de pression dans la fourche'], why: 'Il faut beaucoup d’air très vite pour plaquer le pneu à la jante. Clac, clac : c’est en place.' },
  { id: 'valve', say: 'Ça siffle au milieu de la jante, tout doucement. J’ai d’abord cru à un oiseau.', fix: ['Serrer l’obturateur et l’écrou de valve', 'Dévoiler la roue', 'Changer la cassette'], why: 'La valve sans chambre fuit par sa vis ou par sa base. On resserre à la main, jamais à la pince.' },
  { id: 'maillon', say: 'La chaîne saute un peu, tous les trois tours de pédale. Très régulière. On danserait dessus.', fix: ['Un maillon raide à assouplir', 'Freins à purger', 'Selle trop avancée'], why: 'Un seul maillon coincé passe dans le dérailleur et accroche. On le trouve en tournant à l’envers.' },
  { id: 'plateau', say: 'Chaîne neuve, cassette neuve, et ça accroche devant. Les dents ont une forme d’aileron.', fix: ['Plateau usé à remplacer', 'Pneu monté à l’envers', 'Câble de frein trop long'], why: 'Des dents en aileron de requin retiennent la chaîne et l’aspirent vers le haut. Le plateau a fait son temps.' },
  { id: 'batterie', say: 'Mon vélo électrique s’éteint dans les racines et se rallume tout seul. Je le soupçonne d’avoir peur.', fix: ['Verrou et contacts de batterie à vérifier', 'Pneus à dégonfler', 'Dérailleur à changer'], why: 'Une batterie mal verrouillée perd le contact à chaque choc. On nettoie, on verrouille, on écoute le clic.' },
  { id: 'aimant', say: 'Mon vélo électrique roule, le compteur dit zéro, et le moteur fait la sieste.', fix: ['Capteur de vitesse : replacer l’aimant', 'Batterie à mettre à l’eau', 'Chaîne à raccourcir'], why: 'Sans son petit aimant bien en face, le capteur croit le vélo à l’arrêt. Un millimètre change tout.' },
  { id: 'axe', say: 'La roue arrière claque quand je relance. Je l’ai remise moi-même, hier, dans le noir.', fix: ['Serrer l’axe de roue comme il faut', 'Remplacer la fourche', 'Purger le frein avant'], why: 'Un axe mal serré laisse bouger la roue. Toujours le vérifier avant de partir, et plutôt de jour.' },
  { id: 'cintre', say: 'Quand je tape une réception, mon guidon pique du nez. Les leviers regardent par terre.', fix: ['Serrer le capot de potence, en croix', 'Durcir la fourche', 'Changer les poignées'], why: 'Le cintre tourne dans la potence. Quatre vis, serrées en croix, au couple. Dangereux : on ne roule pas avec.' },
  { id: 'nezselle', say: 'Ma selle regarde le ciel. Au départ, elle regardait la piste. Elle doit être rêveuse.', fix: ['Resserrer le chariot de selle', 'Tige télescopique à purger', 'Changer de selle'], why: 'Une ou deux vis sous la selle tiennent son inclinaison. À plat, on serre, et elle redescend sur terre.' },
  { id: 'gaine', say: 'Depuis la grosse averse, il me faut deux pouces pour passer une vitesse.', fix: ['Câble et gaine encrassés à changer', 'Pédales à graisser', 'Pneus trop larges'], why: 'L’eau et la boue entrent dans la gaine, et le câble frotte. Un câble neuf, et un doigt suffit.' },
  { id: 'poignee', say: 'Ma poignée droite tourne toute seule. J’accélère, mais ce n’est pas une moto.', fix: ['Resserrer la bague de la poignée', 'Changer la fourche', 'Régler le dérailleur'], why: 'Une poignée qui tourne, c’est une main qui lâche. Petite vis, grand serrage raisonnable.' },
]
export const BIKES_A_DAY = 3
export const REPAIR_GEMS = [0, 0, 1, 3] // selon le nombre de pannes trouvées
/** Le mot d'Édouard à la fin, selon le nombre de pannes trouvées. */
export const VERDICTS: string[][] = [
  ['Zéro. Tiens, prends un café. Et ne touche à rien.', 'On va dire que tu as tenu compagnie aux vélos. Ils en avaient besoin.'],
  ['Une sur trois. Pour la direction, c’est une bonne moyenne.', 'Une bonne réponse. Les deux autres vélos ont préféré ne rien dire.'],
  ['Deux sur trois ! Je te laisse la clé de dix. Cinq minutes.', 'Deux sur trois. Le troisième, je le reprends en cachette.'],
  ['Trois sur trois. J’ai sorti un tablier à ton nom. Il attendait depuis l’ouverture.', 'Sans faute. La clé de dix te regarde autrement.', 'Trois sur trois ! Tu entends ce silence ? C’est un vélo qui va bien.'],
]
/** Un établi : la même partie en trois questions, à l'atelier ou au poste de secours. */
export type BenchId = 'atelier' | 'secours'
const BENCHES: Record<BenchId, { list: Fault[]; words: string[][]; day: string; perfect: string }> = {
  atelier: { list: FAULTS, words: VERDICTS, day: 'diagnostic-jour', perfect: 'diagnostic-parfait' },
  secours: { list: WOUNDS, words: AID_WORDS, day: 'secours-jour', perfect: 'secours-parfait' },
}
export const casesOf = (id: BenchId) => BENCHES[id].list
const today = (s: GameState) => Math.abs(Math.floor(s.totalDays))
export const repairsOpen = (s: GameState, id: BenchId = 'atelier') => isBuilt(s, id)
export const repairsDone = (s: GameState, id: BenchId = 'atelier') => s.content.counters[BENCHES[id].day] === s.totalDays
export interface Bike { fault: Fault; options: string[]; right: number }
/** Les trois cas du jour : toute la liste passe avant qu'un cas revienne, et la bonne réponse change de place. */
export function bikes(s: GameState, id: BenchId = 'atelier', hard = false): Bike[] {
  const { list } = BENCHES[id], day = today(s), from = day * BIKES_A_DAY
  return Array.from({ length: BIKES_A_DAY }, (_, i) => {
    const n = (from + i) % list.length, fault = list[n], turn = (n * 2 + Math.floor((from + i) / list.length) + day) % 3
    if (hard && CLOSE_CALLS[fault.id]) { // version corsée : deux pannes voisines, et une réponse de plus
      const options = [fault.fix[1], ...CLOSE_CALLS[fault.id].map((x) => list.find((f) => f.id === x)!.fix[0])], right = (n * 3 + Math.floor(n / 4)) % 4
      options.splice(right, 0, fault.fix[0])
      return { fault, options, right }
    }
    const options = [0, 1, 2].map((k) => fault.fix[(k + turn) % 3])
    return { fault, options, right: options.indexOf(fault.fix[0]) }
  })
}
export function finishRepairs(s: GameState, run: Bike[], picks: number[], id: BenchId = 'atelier', hard = false): { good: number; gems: number; text: string; learnt: number } | null {
  if (!repairsOpen(s, id) || repairsDone(s, id) || picks.length !== run.length || run.length !== BIKES_A_DAY) return null
  const good = run.filter((b, i) => picks[i] === b.right).length, gems = REPAIR_GEMS[good], { words, day, perfect } = BENCHES[id]
  const learnt = run.filter((b, i) => picks[i] === b.right && learn(s, b.fault.id)).length
  s.content.counters[day] = s.totalDays
  s.content.counters[FIXED[id]] = bikesFixed(s, id) + worth(good, hard)
  keepNote(s, id, good)
  if (good === BIKES_A_DAY) count(s, perfect)
  s.gems += gems
  return { good, gems, learnt, text: words[good][today(s) % words[good].length] }
}
