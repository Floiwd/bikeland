// Quatrième tome de la chronique : la grande histoire de la fin, quand le parc est devenu une institution.
import type { WorldId } from '../data'
import type { Chronicle } from './chronicles'
import { bestFun, daySat, fullPistes, has, kinds, lit, minCond, named, races, riders, styleCount, upgraded } from './stories'

export const CHRONICLES_4: Record<WorldId, Chronicle> = {
  alpes: {
    title: 'Le train de la crête', host: 'Aimé, dernier chef de gare', img: 'histoires/cremaillere',
    end: 'Le train part tous les matins à 8 h 04. Aimé siffle. Il n’a jamais eu une minute de retard, sauf une fois, pour une marmotte.',
    chapters: [
      { title: 'La gare sans train', say: 'Vous ne le saviez pas ? Un petit train montait ici, avec une roue dentée. Il dort dans les sapins depuis 1968. Moi, je passe l’épousseter.', goal: 'Faire 12 améliorations à l’atelier', progress: upgraded('atelier', 12), thanks: 'Zoé a posé l’oreille contre la chaudière et elle a dit : « Il dort, il n’est pas mort. »', out: { gems: 25, rep: 5 } },
      { title: 'Suivre les rails', say: 'La voie passe sous vos pistes, entre les racines. Pour la dégager, il faut des gens qui aiment le bois et la patience.', goal: 'Installer 8 éléments techniques', progress: styleCount('technique', 8), thanks: 'Deux kilomètres de rails, et une casquette dessous. La mienne. Je la cherchais.', out: { gems: 30, sat: [6, 6] } },
      { title: 'L’horaire', say: 'Un train, c’est d’abord un horaire. Il me faut un parc réglé comme une montre, avec tout le monde content à l’heure dite.', goal: 'Finir une journée à 90 % de satisfaction', progress: daySat(90), thanks: 'J’ai affiché l’horaire à la caisse. Des gens ont pris une photo, alors que rien ne roule encore.', out: { gems: 40, demand: [18, 6] } },
      { title: 'Lumières en gare', say: 'Le dernier soir, en 68, toutes les lanternes étaient allumées jusqu’au col. Je voudrais revoir cela avant de monter à bord.', goal: 'Éclairer 5 pistes', progress: lit(5), thanks: 'J’ai compté les lanternes, comme autrefois. Le compte était bon. J’ai recompté, pour le plaisir.', out: { gems: 50, sat: [7, 7] } },
      { title: 'La foule du premier jour', say: 'Si le train repart, tout le pays viendra. En 1931, à l’inauguration, on avait manqué de saucisses. Plus jamais ça.', goal: 'Accueillir 1 600 riders en une journée', progress: riders(1600), thanks: 'Tout le monde était là. Il est resté quatre saucisses. C’est ce qu’on appelle un triomphe.', out: { gems: 70, demand: [25, 7] } },
      { title: 'Huit heures quatre', say: 'La chaudière est chaude. J’ai ma casquette, mon sifflet et les mains qui tremblent. Faites-lui une montagne sans défaut.', goal: 'Aménager entièrement 5 pistes', progress: fullPistes(5), thanks: 'Il a toussé, il a fumé, il est parti. Je n’ai pas pleuré. C’était la vapeur.', out: { gems: 150, rep: 12 } },
    ],
  },
  canyon: {
    title: 'La ville qui avait un nom', host: 'Rosalie, dernière habitante', img: 'histoires/fantome',
    end: 'Poussière-Ville compte quarante-trois habitants, une école et une fanfare. Le panneau d’entrée a été repeint par Rosalie, avec une faute qu’elle refuse de corriger.',
    chapters: [
      { title: 'Population : une', say: 'Bienvenue à Poussière-Ville ! Huit cents habitants en 1889. Aujourd’hui, moi. Je suis maire, facteur et public. Vous avez une minute ?', goal: 'Toutes les pistes ouvertes à 95 % d’état', progress: minCond(95), thanks: 'Vous avez balayé jusque devant ma porte. J’ai voté à l’unanimité pour vous garder.', out: { gems: 25, sat: [5, 5] } },
      { title: 'Le saloon', say: 'Le comptoir tient debout, le piano aussi, le toit moins. Si j’avais des gens à nourrir, j’aurais une raison de le réparer.', goal: 'Faire 12 améliorations au snack', progress: upgraded('snack', 12), thanks: 'Premier service depuis 1911. Le piano est faux depuis toujours, c’est écrit dans les archives.', out: { gems: 30, demand: [16, 6] } },
      { title: 'L’attaque de la diligence', say: 'Tous les étés, on rejouait l’attaque de la diligence. Je n’ai plus de diligence. Vous avez beaucoup de vélos.', goal: 'Installer 8 sauts', progress: styleCount('saut', 8), thanks: 'Les bandits ont gagné. Ils ont rendu l’argent, parce qu’il y avait un goûter.', out: { gems: 40, sat: [7, 6] } },
      { title: 'On cherche habitants', say: 'Une famille a demandé si une maison était libre. J’ai dit : « Laquelle ? Elles le sont toutes. » Il faut maintenant qu’ils aient envie de rester.', goal: 'Avoir école VTT, parc enfants et restaurant panoramique', progress: has('ecole', 'parcenfants', 'resto'), thanks: 'Population : cinq. J’ai dû acheter un pot de peinture pour le panneau.', out: { gems: 50, rep: 7 } },
      { title: 'La grande course de la poussière', say: 'En 1889, une course traversait la ville. Le vainqueur devenait shérif pour un an. Je ne vois aucune raison d’arrêter.', goal: 'Organiser 20 compétitions', progress: races(20), thanks: 'Notre shérif a dix-neuf ans, un vélo violet et beaucoup d’autorité.', out: { gems: 70, demand: [25, 7] } },
      { title: 'Rallumer la grand-rue', say: 'Demain, on inaugure. Il me faut du monde sur tous les trottoirs. Il y a deux trottoirs, mais ils sont longs.', goal: 'Accueillir 1 600 riders en une journée', progress: riders(1600), thanks: 'Huit cents en 1889, le double aujourd’hui. J’ai fait un discours. Je n’avais plus à me répondre toute seule.', out: { gems: 150, rep: 12 } },
    ],
  },
  ile: {
    title: 'Le volcan ne dort plus', host: 'Teva, volcanologue', img: 'histoires/volcan',
    end: 'Le volcan fume un peu, le matin, comme quelqu’un qui boit son café. Teva lui dit bonjour. Il jure qu’il répond.',
    chapters: [
      { title: 'Un petit frisson', say: 'Bonjour ! Rien de grave. Le volcan a bougé d’un millimètre. J’aimerais poser quelques capteurs. Et aussi, où sont les secours ?', goal: 'Faire 12 améliorations au poste de secours', progress: upgraded('secours', 12), thanks: 'Équipe parfaite. Ils ont même un brancard pour mon matériel. Il en avait besoin.', out: { gems: 25, rep: 5 } },
      { title: 'Écouter la montagne', say: 'Mes capteurs enregistrent vos riders. Chaque saut fait une petite secousse. Variez les modules, que j’apprenne à les reconnaître.', goal: 'Installer 11 éléments différents', progress: kinds(11), thanks: 'Je reconnais un drop à l’oreille. Mes collègues ne m’invitent plus à dîner.', out: { gems: 30, sat: [6, 6] } },
      { title: 'La nuit rouge', say: 'Cette nuit, le ciel a rougi au-dessus du cratère. C’est superbe et cela m’inquiète. Éclairez tout, que chacun retrouve son chemin.', goal: 'Éclairer les 3 pistes', progress: lit(3), thanks: 'Personne ne s’est perdu. Anselme a même laissé le phare allumé jusqu’à midi.', out: { gems: 40, demand: [18, 6] } },
      { title: 'Rester ou partir', say: 'Le continent veut évacuer l’île. Moi, je dis que la lave coulera de l’autre côté. Il faut que les gens gardent confiance.', goal: 'Finir une journée à 90 % de satisfaction', progress: daySat(90), thanks: 'Ils ont voté pour rester. Mme Hortense a levé la main au nom de vingt-deux élèves et de Basile.', out: { gems: 50, rep: 7 } },
      { title: 'De l’autre côté', say: 'La lave est descendue dans la mer, là où je l’avais dit, à onze mètres près. Sept combos sur vos pistes, et je vous montre la plage toute neuve.', goal: 'Réunir 7 combos nommés sur tes pistes', progress: named(7), thanks: 'Du sable noir, encore tiède, que personne n’avait jamais foulé. Philomène est arrivée la première.', out: { gems: 70, demand: [25, 7] } },
      { title: 'La ligne du volcan', say: 'Une dernière chose. Entre le cratère et la plage neuve, il y a maintenant une pente parfaite. Il lui faut une piste à sa hauteur.', goal: 'Une piste à 95 de fun', progress: bestFun(95), thanks: 'J’ai étudié les volcans pendant quinze ans. Aujourd’hui, j’en ai descendu un.', out: { gems: 150, rep: 12 } },
    ],
  },
}
