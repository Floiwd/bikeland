// Ce que le parc retient de ce que le joueur a fait : l'accueil d'une star, la séance du ciel, les tours en rythme.
import { starDef } from '../events'
import type { GameState } from '../state'
import { LEAP_REST, leapBest, leapTurns, leapWait } from './leap'
import { ENCORE_REST, encoreBest, encoreWait } from './encore'
import { TIDY_REST, tidyBest, tidyWait } from './tidy'
import { PARCEL_REST, TOP, parcelBest, parcelWait } from './parcel'
import { daresMet, rodeLately, wheelBest } from './freewheelRun'
import { lastBeaten, racesWon } from './wheelRaces'
import { wheelRider, wheelRiderName } from './wheelRiders'
import { HOST_TURNS, friends, hosting } from './hosting'
import { pumpDone } from './pump'
import { bestStreak, streak } from './pumpStreak'
import { SKY, SKY_REST, skyCount, skyWait } from './sky'

/** `{x}` : le nom de la star. */
export const HOSTED_TALK = [
  'J’ai vu comment tu as reçu {x}. Moi, on m’a donné un plan. Il était très bien, le plan.',
  '{x} a dit du bien de toi dans la file. J’ai hoché la tête, comme si on se connaissait.',
  'Tu connais {x} pour de vrai ? Tu peux lui dire que je roule en bleu ? Sans raison.',
  '{x} rit avec l’équipe. J’ai ri aussi, de loin. Je n’avais pas entendu la blague.',
  'Depuis que {x} est venu ici, mon beau-frère veut le même casque. Il ne roule pas.',
  'On m’a dit que {x} avait fini son assiette. C’est rare, chez les champions.',
  '{x} a signé mon gant. Je roule avec l’autre, maintenant.',
]
export const CLUMSY_TALK = [
  'Avec {x}, tu as fait de ton mieux. On a tous fait semblant de regarder un oiseau.',
  '{x} m’a demandé si tu étais toujours comme ça. J’ai dit oui, avec tendresse.',
  'J’aurais fait pire avec {x}. J’ai déjà serré la main d’un mannequin de vitrine.',
  'Il y a eu un blanc avec {x}, non ? Je l’ai entendu depuis la file.',
  'Tu as appelé {x} par un autre prénom ? Moi, j’appelle mes enfants par le nom du chien.',
  'Ne t’en fais pas pour {x}. J’ai renversé un café sur le maire. On se fait la bise, depuis.',
]
export const SKY_TALK = [
  'La nuit dernière, j’ai cherché la Polaire. J’ai trouvé un lampadaire. Très beau aussi.',
  'On m’a montré une constellation. Je l’ai perdue, puis retrouvée, puis j’ai eu froid.',
  'Il paraît que certaines étoiles sont doubles. Comme mon menton quand je lève la tête.',
  'J’ai fait un vœu à une étoile. C’était un avion. Il l’a peut-être transmis.',
  'J’ai compté les étoiles. À trois cents, quelqu’un m’a parlé. J’ai recommencé.',
  'Mon fils demande qui éteint les étoiles le matin. J’ai dit que c’était l’équipe du parc.',
  'J’ai reconnu la Grande Ourse. Elle ne m’a pas reconnu.',
]
/** `{n}` : la série en cours ou le record. */
export const PUMP_TALK = [
  '{n} creux de suite ? Moi, mon record, c’est deux. Et je compte celui où je suis tombé.',
  'On t’entend crier « Pousse ! ». Mon grand-père a poussé la porte du snack. Elle se tire.',
  '{n} de suite, il paraît. Capucine marche en rond et elle marmonne des chiffres.',
  'J’ai essayé de pousser dans les creux. J’ai poussé un cri, surtout.',
  '{n} de suite ! Ma chaîne n’a jamais tenu aussi longtemps.',
  'Au pumptrack, on n’a pas besoin de pédaler. J’attends encore que ça marche.',
]
/** `{n}` : le record du cri. */
export const LEAP_ECHO = [
  'J’étais au parking quand j’ai entendu le cri. J’ai refermé la voiture et je suis revenu.',
  'Ton record, c’est {n} sur 10 ? Moi, j’ai crié dans la file. Yolande a dit : « Pas ici. »',
  'J’ai sauté sur l’airbag. J’ai fait un demi-tour. L’autre moitié est restée en haut.',
  'Mon voisin de palier a entendu le cri. Il habite à quarante kilomètres.',
  'Le secret, c’est de lâcher la peur avant le guidon. Moi, j’ai lâché les deux.',
  '{n} sur 10, c’est ma moyenne en orthographe. En saut, c’est beaucoup mieux.',
]
export const ENCORE_TALK = [
  'Je t’ai vu sur scène. J’ai applaudi au mauvais moment, mais très fort.',
  'J’ai la musique d’hier dans la tête. Elle s’arrête toujours juste avant la fin.',
  'Le groupe cherche un batteur. J’ai montré comment je freine. Ils réfléchissent.',
  'Cyprien m’a laissé tenir un câble. Un câble important, il a dit.',
  'Le public criait « une autre ! ». Moi, je criais « ma place ! ». On m’a mal compris.',
  'J’ai dansé tout le concert. Ce matin, mes jambes ont demandé un avocat.',
  'Ma tante a lancé son écharpe sur scène. Elle voudrait la récupérer, il fait frais.',
]
export const TIDY_TALK = [
  'Mon fils range sa chambre en criant ton nom. Je ne sais pas si je dois te remercier.',
  'Marius fait la sieste dans le coffre à jouets. Il a dit que c’était pour l’inventaire.',
  'Il paraît que tu retrouves tout. J’ai perdu une vis en 2009, si jamais.',
  'J’ai retrouvé un doudou dans mon sac. Ce n’est pas le mien. Enfin, pas celui-là.',
  'Ici, même les jouets rentrent à la maison le soir. Chez moi, je marche dessus.',
  'Marius m’a rangé avec les grands. J’ai été très touché.',
]
export const PARCEL_TALK = [
  'Un colis est passé au-dessus de moi. J’ai fait un vœu. On m’a dit que c’était un cactus.',
  'J’ai demandé une livraison par le câble. On m’a répondu de rester immobile. J’hésite.',
  'Quelqu’un roulait sur un fil, tout là-haut. J’ai décidé d’arrêter de me plaindre du vent.',
  'Un paquet m’a doublé dans la montée. Il ne pédalait même pas.',
  'J’attends un colis depuis lundi. Tu pourrais regarder si je suis sur ta liste ?',
  'Un carton est passé au-dessus de la file. Il y avait écrit « fragile ». Moi aussi, c’est écrit.',
]
/** `{n}` : le record en mètres. */
export const WHEEL_TALK = [
  'Je t’ai vu en roue libre. Enfin, j’ai vu une ombre, puis un chapeau. C’était le mien.',
  '{n} mètres sans pédaler ? Moi, je pédale même en vacances. Même assis.',
  'Tu as attrapé un rayon de soleil, là-haut. Il paraît que ça brûle un peu, au début.',
  'J’ai planté ma photo au bord de la pente. À quatre mètres du départ. On ne se moque pas.',
  '{n} mètres ! J’ai compté sur mes doigts, puis sur ceux de ma famille.',
  'On m’a expliqué la roue libre : ne rien faire, mais au bon moment. J’ai la moitié.',
  'Une bosse, un creux, une bosse. J’ai fermé les yeux et j’étais en bateau.',
]
/** `{x}` : le dernier champion battu au coude à coude ; `{n}` : combien le sont. */
export const RACE_TALK = [
  '{x} raconte votre course à tout le monde. Dans sa version, il y avait du vent.',
  'Tu as battu {x} ? Moi, j’ai battu mon beau-frère, une fois. On n’en parle plus à table.',
  '{x} est en bas, l’air pensif. Le vélo aussi.',
  'J’étais sur la ligne d’arrivée. Enfin, juste après. Enfin, à la buvette.',
  'Victoire numéro {n}, il paraît. Tu les collectionnes ou tu les ranges ?',
  '{x} veut sa revanche. Il y a eu un échauffement devant le miroir des toilettes.',
  'Un coup d’épaule, un clin d’œil, et {x} derrière. Je l’ai raconté trois fois, déjà.',
  'Ma fille a un poster de {x}. Elle a ajouté ta photo dessus, au feutre.',
]
/** `{x}` : l'élève qui roule. */
export const PUPIL_TALK = [
  'J’ai vu {x} passer sans pédaler. J’ai arrêté de pédaler aussi. J’étais dans une montée.',
  '{x} descend de mieux en mieux. Moi, je descends de plus en plus prudemment.',
  'J’ai demandé un conseil à {x}. Réponse : « Lève le doigt. » Je l’ai levé. On m’a servi un café.',
  '{x} m’a doublé en disant « pardon ». C’est le « pardon » qui fait mal.',
  'Il paraît que {x} s’entraîne même en dormant. Son oreiller est aérodynamique.',
  'Qui a appris ça à {x} ? Toi ? Tu fais aussi les adultes ? Les cas difficiles ?',
]
/** Une phrase de chaque souvenir encore frais, ou rien. */
export function echoes(s: GameState): string[][] {
  const out: string[][] = [], host = hosting(s)
  if (host && !host.scene) out.push((host.good === HOST_TURNS ? HOSTED_TALK : CLUMSY_TALK).map((t) => t.replace('{x}', starDef(host.id).name)))
  if (skyWait(s) === SKY_REST || skyWait(s) === SKY_REST - 1) out.push(SKY_TALK)
  if (pumpDone(s) && bestStreak(s) >= 10) out.push(PUMP_TALK.map((t) => t.replace('{n}', String(Math.max(streak(s), bestStreak(s))))))
  if (leapWait(s) >= LEAP_REST - 1) out.push(LEAP_ECHO.map((t) => t.replace('{n}', String(leapBest(s)))))
  if (encoreWait(s) >= ENCORE_REST - 1) out.push(ENCORE_TALK)
  if (tidyWait(s) >= TIDY_REST - 1) out.push(TIDY_TALK)
  if (parcelWait(s) >= PARCEL_REST - 1) out.push(PARCEL_TALK)
  if (rodeLately(s)) out.push(WHEEL_TALK.map((t) => t.replace('{n}', wheelBest(s).toLocaleString('fr-FR'))))
  if (rodeLately(s)) out.push(PUPIL_TALK.map((t) => t.replace('{x}', wheelRiderName(wheelRider(s)))))
  const beaten = rodeLately(s) ? lastBeaten(s) : null
  if (beaten) out.push(RACE_TALK.map((t) => t.replace('{x}', beaten).replace('{n}', String(racesWon(s)))))
  return out
}
interface Une { id: string; img: string; weight: number; when: (s: GameState) => boolean; title: (s: GameState) => string; lead: (s: GameState) => string }
export const ECHO_NEWS: Une[] = [
  { id: 'roue-libre', img: 'histoires/virage', weight: 4, when: (s) => wheelBest(s) >= 1000, title: (s) => `${wheelBest(s).toLocaleString('fr-FR')} mètres sans un coup de pédale`, lead: () => 'Les témoins parlent d’un vélo qui passait surtout par le haut. La chaîne, interrogée, dit qu’elle s’est ennuyée. Les genoux n’ont pas souhaité répondre.' },
  { id: 'coude-a-coude', img: 'histoires/podium-duo', weight: 4, when: (s) => racesWon(s) >= 5, title: (s) => `Déjà ${racesWon(s)} champions doublés dans la pente du parc`, lead: (s) => `${lastBeaten(s)}, dernière victime en date, parle d’une « très belle vue de dos ». La fédération envisage de compter les coudes à l’arrivée.` },
  { id: 'soleil-retarde', img: 'histoires/aube', weight: 4, when: (s) => daresMet(s) >= 8, title: () => 'La nuit tombe plus tard au bike park, et on sait pourquoi', lead: (s) => `${daresMet(s)} défis de roue libre réussis, et des rayons de soleil disparus au-dessus de la pente. La météo demande qu’on les rende après usage.` },
  { id: 'ami-des-stars', img: 'histoires/dedicaces', weight: 4, when: (s) => friends(s) >= 3, title: () => 'Les champions ont leur rond de serviette au parc', lead: (s) => `${friends(s)} célébrités s’y disent « comme à la maison ». L’une d’elles aurait même débarrassé la table. Nous n’avons pas pu obtenir de photo : elle essuyait.` },
  { id: 'carnet-du-ciel', img: 'histoires/nuitclaire', weight: 4, when: (s) => skyCount(s) >= 4, title: () => 'La direction connaît le ciel et cherche encore ses clés', lead: (s) => `${skyCount(s)} constellations retrouvées à l’observatoire, sur ${SKY.length}. Les clés, elles, étaient dans la porte. Aïssatou parle d’un « classique de la profession ».` },
  { id: 'cri-du-parc', img: 'histoires/airbag', weight: 4, when: (s) => leapBest(s) >= 9 && leapTurns(s) >= 4, title: (s) => `Un cri à ${leapBest(s)} sur 10 entendu jusqu’à la mairie`, lead: () => 'Le maire a d’abord cru à une sirène, puis à une bonne nouvelle. Yolande, qui note les cris au bord du coussin, refuse tout commentaire : « J’ai les oreilles qui sifflent. »' },
  { id: 'rappel-complet', img: 'histoires/sono', weight: 4, when: (s) => encoreBest(s) >= 7, title: () => 'La direction rejoue tout de mémoire, sauf son code de carte bleue', lead: (s) => `${encoreBest(s)} notes répétées sans une erreur devant un public debout, faute de chaises. Un groupe local lui propose un contrat. Il est payé en jetons de vestiaire.` },
  { id: 'coffre-range', img: 'histoires/fillette', weight: 4, when: (s) => tidyBest(s) >= 15, title: () => 'Un coffre à jouets fermé pour la première fois de son histoire', lead: (s) => `Tout rangé, avec ${tidyBest(s)} secondes d’avance sur le goûter. Marius parle d’un « moment de silence très beau, et très court ». Il a duré le temps d’une brioche.` },
  { id: 'poste-aerienne', img: 'gerants/tyrolienne', weight: 4, when: (s) => parcelBest(s) >= 8, title: () => 'La poste du parc arrive par le toit, et à l’heure', lead: (s) => `${parcelBest(s)} points sur ${TOP} pour la dernière tournée aérienne. Un habitant demande si l’on peut aussi envoyer sa belle-mère. Zacharie a répondu : « Avec un harnais, oui. »` },
  { id: 'serie-capucine', img: 'portraits/star8', weight: 4, when: (s) => bestStreak(s) >= 18, title: (s) => `${bestStreak(s)} creux de suite : Capucine, onze ans, exige un recomptage`, lead: () => 'La championne conteste, trépigne, puis demande des conseils. « Ce n’est pas pour moi, c’est pour une amie. » L’amie n’a pas été retrouvée.' },
]
