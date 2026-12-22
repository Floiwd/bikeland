// Sixième tome de la chronique : le parc regarde au-delà de sa montagne. Voyages du club, deuxième trésor, bonjours et grandes courses.
import type { WorldId } from '../data'
import type { GameState } from '../state'
import type { Chronicle } from './chronicles'
import { nightsSeen } from './nights'
import { cap, daySat, lit, minCond, races, riders, styleCount } from './stories'
import { surprisesFound } from './surprises'
import { secondClues } from './treasure'
import { tripsSeen } from './trips'

const trips = (max: number) => (s: GameState) => cap(tripsSeen(s), max)
const hellos = (max: number) => (s: GameState) => cap(s.content.counters.saluts ?? 0, max)
const nights = (max: number) => (s: GameState) => cap(nightsSeen(s), max)
const surprises = (max: number) => (s: GameState) => cap(surprisesFound(s), max)
const secondMap = (s: GameState) => cap(secondClues(s), 6)

export const CHRONICLES_6: Record<WorldId, Chronicle> = {
  alpes: {
    title: 'La carte de Firmin', host: 'Firmin, cartographe', img: 'histoires/carnet',
    end: 'La carte est au mur de la caisse. Elle s’arrête au bord du cadre, avec une petite flèche et ces mots : « La suite est par là. » Tous les jours, quelqu’un suit la flèche.',
    chapters: [
      { title: 'Le bord du papier', say: 'Je dessine la carte de la vallée depuis quarante ans. Elle est exacte, elle est belle, et elle s’arrête au bord du papier. Je n’ai jamais su ce qu’il y avait après. Vous avez un minibus, je crois ?', goal: 'Visiter 3 destinations avec le minibus du club', progress: trips(3), thanks: 'Alors, après le papier, il y a des gens, des tartes et de la pluie. Je m’en doutais. Je n’osais pas le dessiner sans preuve.', out: { gems: 35, sat: [6, 6] } },
      { title: 'Au centimètre', say: 'Je mesure vos pistes avec une roue et un compteur. Chaque ornière ajoute deux centimètres. À ce rythme, votre montagne sera plus grande que l’Everest. Lissez-moi ça.', goal: 'Toutes les pistes ouvertes à 95 % d’état', progress: minCond(95), thanks: 'Mesuré trois fois, trois fois pareil. Je n’avais pas connu cela depuis mon mariage.', out: { gems: 40, rep: 6 } },
      { title: 'Demander son chemin', say: 'Une carte sans les gens, c’est un mur avec des lignes. Dites bonjour à ceux qui passent, et retenez les noms qu’ils donnent aux endroits. Les vrais noms, pas ceux de la mairie.', goal: 'Saluer 60 riders en les touchant sur la carte', progress: hellos(60), thanks: '« Le virage de la honte », « la bosse à Dédé », « là où il y avait la vache ». Tout est noté. La mairie va s’étouffer.', out: { gems: 50, demand: [20, 6] } },
      { title: 'L’écriture droite', say: 'Il me manque six endroits. Une certaine Léonie les a décrits en 1923, sur une carte que personne n’a jamais lue jusqu’au bout. J’aimerais bien l’avoir eue comme collègue.', goal: 'Finir la deuxième carte au trésor', progress: secondMap, thanks: 'Elle avait mis le nord en bas, pour que le village soit en haut. En quarante ans, je n’y avais jamais pensé.', out: { gems: 65, rep: 8 } },
      { title: 'Des flèches partout', say: 'Une bonne carte montre aussi ce qui bouge. Le vent, les troupeaux, les coureurs. Les coureurs, surtout : ils tracent des lignes que je n’aurais jamais osées.', goal: 'Organiser 40 compétitions', progress: races(40), thanks: 'J’ai dessiné quarante arrivées. On dirait des feux d’artifice vus de très haut.', out: { gems: 85, demand: [25, 7] } },
      { title: 'La marge', say: 'J’ai laissé une marge, tout autour. Grande. Rapportez-moi encore un peu de monde pour la remplir. Et la prochaine fois, si vous avez une place, je viendrais bien tenir la carte.', goal: 'Visiter 8 destinations avec le minibus du club', progress: trips(8), thanks: 'Nous nous sommes perdus deux fois. J’étais le cartographe. Je n’avais jamais été aussi heureux.', out: { gems: 180, rep: 12 } },
    ],
  },
  canyon: {
    title: 'La dernière malle-poste', host: 'Wilhelmina, postière du désert', img: 'histoires/diligence',
    end: 'La malle-poste passe le jeudi. Elle porte des lettres, des vélos et, parfois, quelqu’un qui a changé d’avis et qui rentre. Wilhelmina dit que c’est son courrier préféré.',
    chapters: [
      { title: 'Le sac oublié', say: 'Bonjour ! Wilhelmina, malle-poste du désert. J’ai cent quarante ans de retard. J’ai retrouvé un sac de courrier sous le siège, et je compte bien le distribuer. Vous connaissez les gens d’ici ?', goal: 'Saluer 30 riders en les touchant sur la carte', progress: hellos(30), thanks: 'Trente personnes, trente poignées de main, onze arrière-petits-enfants de destinataires. L’un d’eux doit encore un mulet à quelqu’un.', out: { gems: 35, rep: 5 } },
      { title: 'Les relais', say: 'Une malle-poste roulait la nuit, de lanterne en lanterne. Mes chevaux ont l’habitude. Moi, un peu moins, je confonds les cactus et les clients.', goal: 'Éclairer les 3 pistes', progress: lit(3), thanks: 'Je n’ai salué qu’un seul cactus. Il a été très correct.', out: { gems: 40, sat: [6, 6] } },
      { title: 'Adresse incomplète', say: 'Certaines lettres vont loin. « À Léopold, de l’autre côté de l’océan. » Mes chevaux nagent mal. Votre minibus aussi, sans doute, mais lui prend l’avion.', goal: 'Visiter 5 destinations avec le minibus du club', progress: trips(5), thanks: 'Léopold a une petite-fille. Elle a lu la lettre debout, sans s’asseoir. Elle a demandé si vous aviez une chambre.', out: { gems: 50, demand: [20, 6] } },
      { title: 'La lettre de Walt', say: 'Celle-ci n’a pas de timbre. « Pour June, si l’on trouve la carte. » C’est l’écriture d’un sellier. Je ne la donnerai qu’à ceux qui ont fait tout le chemin.', goal: 'Finir la deuxième carte au trésor', progress: secondMap, thanks: 'Elle dit : « Les murs peuvent attendre. Viens voir le soir tomber. » C’est tout. C’est bien assez.', out: { gems: 65, rep: 8 } },
      { title: 'Le grand relais', say: 'De mon temps, enfin, du temps du sac, on faisait la course contre le télégraphe. On perdait. Mais on arrivait avec des nouvelles, et du pain. Faites courir vos gens.', goal: 'Organiser 40 compétitions', progress: races(40), thanks: 'Le télégraphe a fermé en 1951. Donc, techniquement, nous avons gagné.', out: { gems: 85, demand: [25, 7] } },
      { title: 'Poste restante', say: 'Le sac est presque vide. La dernière enveloppe dit : « À toute la ville, le jour où il y aura du monde. » Alors, faites venir du monde. Je lirai à voix haute.', goal: 'Accueillir 2 000 riders en une journée', progress: riders(2000), thanks: 'Elle disait : « Vous voyez, il fallait seulement attendre un peu. » Signé : les premiers arrivés. Deux mille personnes se sont tues en même temps.', out: { gems: 180, rep: 12 } },
    ],
  },
  ile: {
    title: 'La pirogue aux étoiles', host: 'Moana, constructrice de pirogues', img: 'histoires/pirogue',
    end: 'La pirogue est revenue au bout de neuf jours, avec du sel sur les cils et une deuxième pirogue derrière elle. L’île d’en face avait, elle aussi, quelqu’un qui apprenait les étoiles.',
    chapters: [
      { title: 'Le tronc', say: 'Ma grand-mère traversait jusqu’à l’île d’en face, sans boussole, avec les étoiles et beaucoup de caractère. J’ai le tronc, j’ai le caractère. Il me manque des mains habiles. Vos shapers savent travailler le bois ?', goal: 'Installer 10 éléments techniques', progress: styleCount('technique', 10), thanks: 'Ils ont creusé la coque comme on creuse un beau virage. Elle penche un peu à gauche. Ma grand-mère aussi.', out: { gems: 35, rep: 5 } },
      { title: 'Le ciel par cœur', say: 'Trente-deux étoiles, dans l’ordre où elles se lèvent. J’en connais dix-neuf. Les autres, je les révise la nuit. À plusieurs, on s’endort moins.', goal: 'Vivre 6 soirées du carnet de nuit', progress: nights(6), thanks: 'Trente et une ! La dernière, on ne la voit que du large. C’est elle qui dit que l’on est parti.', out: { gems: 40, sat: [6, 6] } },
      { title: 'Ce que la mer rend', say: 'Il me faut une voile, une corde et de quoi écoper. La mer rend toujours ce dont on a besoin. Pas forcément au bon endroit, ni au bon siècle.', goal: 'Ramasser 8 objets posés au bord des pistes', progress: surprises(8), thanks: 'Le parasol fera une voile, la valise fera un coffre. Pour le reste, la mer a de l’humour.', out: { gems: 50, demand: [20, 6] } },
      { title: 'Le conseil du perroquet', say: 'La capitaine Coralie connaissait un passage entre les récifs. Elle ne l’a noté nulle part. Mais son perroquet parlait, et quelqu’un écrivait sous sa dictée.', goal: 'Finir la deuxième carte au trésor', progress: secondMap, thanks: '« Derrière la grande » ! Il parlait de la cascade, mais aussi de la vague. Le passage est juste derrière. Il l’a répété à tout le monde, contre un biscuit.', out: { gems: 65, rep: 8 } },
      { title: 'Des nouvelles d’ailleurs', say: 'Avant de partir, on demande à ceux qui reviennent. Comment dit-on bonjour, là-bas ? Que mange-t-on quand on a peur ? Envoyez vos riders, et qu’ils me racontent.', goal: 'Visiter 7 destinations avec le minibus du club', progress: trips(7), thanks: 'Sept façons de dire bonjour. Une seule façon d’avoir peur. Et partout, il y a une grand-mère avec une couverture en plus.', out: { gems: 85, demand: [25, 7] } },
      { title: 'Le départ', say: 'Je pars demain, à la première étoile. Je ne veux pas de discours. Je veux regarder derrière moi, une fois, et voir une île entière qui sourit.', goal: 'Finir une journée à 92 % de satisfaction', progress: daySat(92), thanks: 'Elle s’est retournée une fois. Puis une deuxième. Puis elle a crié : « Gardez-moi du dessert ! »', out: { gems: 180, rep: 12 } },
    ],
  },
}
