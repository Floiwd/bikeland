// Cinquième tome de la chronique : le parc connaît maintenant toute la montagne, et l'histoire passe par ses carnets, ses nuits et ses records.
import type { WorldId } from '../data'
import type { GameState } from '../state'
import { species } from './animals'
import type { Chronicle } from './chronicles'
import { excusesHeard } from './excuses'
import { featsDone } from './feats'
import { nightsSeen } from './nights'
import { bestFun, cap, daySat, has, lit, minCond, named, races, riders, styleCount, upgraded } from './stories'
import { surprisesFound } from './surprises'

const animals = (max: number) => (s: GameState) => cap(species(s).length, max)
const feats = (max: number) => (s: GameState) => cap(featsDone(s), max)
const nights = (max: number) => (s: GameState) => cap(nightsSeen(s), max)
const excuses = (max: number) => (s: GameState) => cap(excusesHeard(s), max)
const surprises = (max: number) => (s: GameState) => cap(surprisesFound(s), max)

export const CHRONICLES_5: Record<WorldId, Chronicle> = {
  alpes: {
    title: 'Le ruisseau d’Hector', host: 'Hector, garde-rivière', img: 'histoires/ruisseau',
    end: 'Le ruisseau coule. Hector n’a plus rien à arroser, alors il s’assoit au bord et il l’écoute. Il dit que c’est toujours la même histoire, et qu’elle est très bonne.',
    chapters: [
      { title: 'Un arrosoir par jour', say: 'Il y avait un ruisseau, ici. Un matin, plus rien. Depuis onze ans, je verse un arrosoir par jour, pour qu’il n’oublie pas le chemin. Vous me gardez les pistes propres, que je puisse passer ?', goal: 'Toutes les pistes ouvertes à 95 % d’état', progress: minCond(95), thanks: 'Un sentier comme une moquette. Je n’ai pas renversé une goutte. D’habitude, j’en perds la moitié sur mes chaussures.', out: { gems: 30, rep: 5 } },
      { title: 'Ceux qui savent', say: 'L’eau est partie quelque part, et les bêtes savent où. Regardez-les vivre. Moi, elles me connaissent trop, elles font semblant de rien.', goal: 'Photographier 6 espèces du carnet nature', progress: animals(6), thanks: 'La salamandre, sur votre photo : elle est mouillée. Mouillée ! On brûle, si j’ose dire.', out: { gems: 35, sat: [6, 6] } },
      { title: 'La nuit, on entend mieux', say: 'Le jour, il y a les cris, les freins et l’accordéon. La nuit, je colle l’oreille par terre. Il me faudrait de la compagnie, je m’endors sur les racines.', goal: 'Vivre 4 soirées du carnet de nuit', progress: nights(4), thanks: 'On l’a entendu, sous la piste bleue. Un tout petit glouglou. Le club du thermos est témoin.', out: { gems: 45, demand: [20, 6] } },
      { title: 'Le bouchon', say: 'L’eau est coincée sous la montagne, derrière un vieil éboulis. Pour l’ouvrir sans tout casser, il faut une équipe qui manie la pelle comme une petite cuillère.', goal: 'Installer 10 éléments techniques', progress: styleCount('technique', 10), thanks: 'Votre équipe a déplacé quarante tonnes de cailloux et un seul nid. Le nid est très bien, là où il est.', out: { gems: 60, rep: 7 } },
      { title: 'La chaîne des arrosoirs', say: 'Il faut amorcer la source. Un arrosoir ne suffit plus. J’en veux deux mille, de main en main, de la caisse jusqu’en haut. C’est un record, je crois.', goal: 'Accueillir 2 000 riders en une journée', progress: riders(2000), thanks: 'Deux mille personnes, deux mille arrosoirs, et un monsieur avec une théière. Tout a compté.', out: { gems: 80, demand: [25, 7] } },
      { title: 'Il revient', say: 'Ce matin, la mousse était verte. Je n’ai rien dit, pour ne pas lui faire peur. Restez près de moi. Et que tout le monde soit content, il est timide.', goal: 'Finir une journée à 92 % de satisfaction', progress: daySat(92), thanks: 'Il est arrivé à onze heures vingt, par la gauche, comme avant. Il a contourné mes chaussures. Il se souvenait.', out: { gems: 170, rep: 12 } },
    ],
  },
  canyon: {
    title: 'Le ballon de Balthazar', host: 'Balthazar, pilote de montgolfière', img: 'histoires/montgolfieres',
    end: 'Le ballon passe chaque matin au-dessus du parc. Balthazar jette un petit mot dans un sac de sable. Celui d’aujourd’hui disait : « D’en haut, on dirait que quelqu’un s’amuse. »',
    chapters: [
      { title: 'Atterrissage forcé', say: 'Bonjour ! Ne regardez pas le ballon, il est vexé. Un trou grand comme une vache. Je répare, je repars, je ne dérange pas. Vous auriez une boutique, du fil et un café ?', goal: 'Faire 12 améliorations à la boutique', progress: upgraded('boutique', 12), thanks: 'Josiane a recousu le trou avec du tissu à fleurs. Le ballon se tient plus droit. Je crois qu’il se trouve beau.', out: { gems: 30, sat: [5, 5] } },
      { title: 'Lire le vent', say: 'Le vent du canyon ne s’écrit nulle part. Il se lit dans ce qui traîne : une valise, un cerf-volant, un parasol. Ramassez ce qu’il a posé, et je vous dirai d’où il vient.', goal: 'Ramasser 5 objets posés au bord des pistes', progress: surprises(5), thanks: 'Tout est tombé du même côté. Le vent tourne à dix heures. Sauf pour le piano. Le piano, je ne m’explique pas.', out: { gems: 35, demand: [18, 6] } },
      { title: 'Une piste vue du ciel', say: 'Pour me poser au bon endroit, il me faut un repère que l’on reconnaisse de très haut. Une ligne si belle que même un pilote la verrait.', goal: 'Une piste à 95 de fun', progress: bestFun(95), thanks: 'Je l’ai vue depuis l’autre bout du désert. J’ai cru que quelqu’un avait signé la montagne.', out: { gems: 45, sat: [7, 6] } },
      { title: 'Les phares du désert', say: 'Je veux décoller avant l’aube. Il fait noir comme dans une chaussure. Si vos pistes brillent, je saurai où est le sol. C’est une information que j’apprécie.', goal: 'Éclairer les 3 pistes', progress: lit(3), thanks: 'Cinq rubans de lumière. J’ai fait trois fois le tour pour rien, seulement pour les regarder.', out: { gems: 60, rep: 7 } },
      { title: 'Le pari des trois fuseaux', say: 'Mon rival dit que ce parc n’est pas sérieux. Prouvez-lui le contraire : battez des records qui ne servent à rien, avec un notaire. Il n’y a rien de plus sérieux.', goal: 'Faire homologuer 4 records farfelus', progress: feats(4), thanks: 'Je lui ai envoyé les actes signés. Il a répondu : « Je m’incline. » Et aussi : « Reste-t-il des tutus ? »', out: { gems: 80, demand: [25, 7] } },
      { title: 'Trente ballons', say: 'J’ai écrit à tous les pilotes que je connais. Trente ballons, un seul matin. En dessous, il me faut une course. Une grande. Qu’ils aient quelque chose à regarder.', goal: 'Organiser 30 compétitions', progress: races(30), thanks: 'Les coureurs regardaient les ballons, les ballons regardaient les coureurs. Personne n’a vu l’arrivée. C’était parfait.', out: { gems: 170, rep: 12 } },
    ],
  },
  ile: {
    title: 'Le chant sous l’eau', host: 'Ilona, preneuse de son', img: 'histoires/baleines',
    end: 'L’enregistrement dure quarante minutes. On y entend les baleines, la pluie et, tout au fond, quelqu’un qui crie « youhou » dans une descente. Ilona a refusé de le couper.',
    chapters: [
      { title: 'Silence, on écoute', say: 'Chut. Pardon. Je mets un micro dans l’eau, et j’enregistre des baleines. Pour l’instant, j’ai surtout enregistré vos freins. On pourrait commencer par l’atelier ?', goal: 'Faire 12 améliorations à l’atelier', progress: upgraded('atelier', 12), thanks: 'Plus un seul couinement. J’ai pu entendre une crevette. Elle avait l’air pressée.', out: { gems: 30, rep: 5 } },
      { title: 'Le bon rythme', say: 'Une baleine m’a répondu ! Pas à moi : à vos riders. Quand ils passent les bosses, elle chante. Mettez-moi du flow, beaucoup, qu’elle suive la mesure.', goal: 'Installer 9 éléments de flow', progress: styleCount('flow', 9), thanks: 'Elle a tenu le rythme pendant vingt minutes. Elle est meilleure que mon ancien groupe.', out: { gems: 35, sat: [6, 6] } },
      { title: 'Les témoins', say: 'Les pêcheurs racontent qu’elle vient plus près chaque année. Mais les gens d’ici exagèrent. Exercez-moi votre oreille : écoutez des histoires douteuses, et apprenez à les reconnaître.', goal: 'Écouter 8 excuses de riders tombés', progress: excuses(8), thanks: 'Huit excuses, dont une avec un crabe. Maintenant, je sais : les pêcheurs disent vrai. Ils ne regardent pas leurs chaussures.', out: { gems: 45, demand: [20, 6] } },
      { title: 'La nuit du grand calme', say: 'Elle chante surtout la nuit, quand la mer est plate. Venez avec moi. On apporte une lampe, une couverture, et on ne dit rien. Même vous.', goal: 'Vivre 5 soirées du carnet de nuit', progress: nights(5), thanks: 'Personne n’a parlé pendant une heure. Puis Teva a éternué. Elle a répondu à Teva.', out: { gems: 60, rep: 7 } },
      { title: 'Une partition', say: 'Je veux lui jouer quelque chose. Vos pistes, vues d’ici, ressemblent à une portée. Enchaînez bien les notes, et je branche les haut-parleurs.', goal: 'Réunir 8 combos nommés sur tes pistes', progress: named(8), thanks: 'On a joué toute la montagne, du sommet à la plage. Elle a repris le refrain, un peu plus bas.', out: { gems: 80, demand: [25, 7] } },
      { title: 'Le concert', say: 'Elle revient samedi, avec son petit. Ouvrez la scène, le camping et la terrasse. Et que tout le monde sache se taire au même moment. C’est le plus difficile.', goal: 'Avoir scène, camping et restaurant panoramique', progress: has('scene', 'camping', 'resto'), thanks: 'Deux souffles sur l’eau, un grand, un petit. Personne n’a applaudi. On avait tous oublié qu’on avait des mains.', out: { gems: 170, rep: 12 } },
    ],
  },
}
