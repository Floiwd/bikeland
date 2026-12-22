// Troisième tome de la chronique : pour les grands parcs, avec des buts qui se jouent sur plusieurs saisons.
import type { WorldId } from '../data'
import type { Chronicle } from './chronicles'
import { bestFun, daySat, fullPistes, has, kinds, lit, minCond, named, races, riders, styleCount, upgraded } from './stories'

export const CHRONICLES_3: Record<WorldId, Chronicle> = {
  alpes: {
    title: 'La grande boucle de Roger', host: 'Roger, 71 ans, doyen des riders', img: 'histoires/roger',
    end: 'Le maillot de 1974 est encadré à la caisse. Roger passe chaque matin vérifier qu’il est bien droit.',
    chapters: [
      { title: 'Une affaire en suspens', say: 'En 1974, j’ai abandonné à deux virages de l’arrivée. Cela fait un moment que j’y pense. Prépare-moi la montagne, je remonte en selle.', goal: 'Toutes les pistes ouvertes à 95 % d’état', progress: minCond(95), thanks: 'Lisse comme un parquet. À mon époque, il y avait des poules sur la piste.', out: { gems: 20, sat: [4, 5] } },
      { title: 'L’entraînement', say: 'Mon médecin dit : doucement. Mon coach a neuf ans et dit : plus vite. Il nous faut une école qui sache trancher.', goal: 'Faire 8 améliorations à l’école VTT', progress: upgraded('ecole', 8), thanks: 'J’ai eu une gommette verte. Je l’ai collée sur le casque.', out: { gems: 25, demand: [14, 5] } },
      { title: 'Les anciens de 74', say: 'Nous étions quarante au départ. Il en reste onze, et ils arrivent tous samedi. Avec des vélos de musée.', goal: 'Avoir chalet-hôtel, spa et restaurant panoramique', progress: has('hebergement', 'spa', 'resto'), thanks: 'Onze maillots trop petits autour d’une table. On a refait la course trois fois, sans se lever.', out: { gems: 30, rep: 6 } },
      { title: 'Le public d’alors', say: 'Il y avait du monde jusque dans les arbres, ce jour-là. J’aimerais entendre ce bruit encore une fois.', goal: 'Accueillir 1 200 riders en une journée', progress: riders(1200), thanks: 'J’ai fermé les yeux. C’était le même bruit. Exactement le même.', out: { gems: 35, sat: [6, 6] } },
      { title: 'Le parcours complet', say: 'La course passait partout : la forêt, le lac, la crête. Il me faut toutes les pistes, d’un bout à l’autre.', goal: 'Aménager entièrement 4 pistes', progress: fullPistes(4), thanks: 'J’ai tout reconnu, sauf mes genoux.', out: { gems: 45, demand: [25, 6] } },
      { title: 'Les deux derniers virages', say: 'C’est aujourd’hui. Ne chronométrez pas, s’il vous plaît. Applaudissez, c’est tout.', goal: 'Organiser 15 compétitions', progress: races(15), thanks: 'Terminé. Cinquante ans, trois mois et deux virages. Record de la lenteur, homologué par le petit.', out: { gems: 100, rep: 10 } },
    ],
  },
  canyon: {
    title: 'La radio du désert', host: 'June, animatrice de nuit', img: 'histoires/radio',
    end: 'Chaque soir à vingt-deux heures, June ouvre l’antenne par ces mots : « Ici le canyon, tout va bien. »',
    chapters: [
      { title: 'Une voix dans la nuit', say: 'Ici June, sur la 98.6. J’ai trois auditeurs, dont ma mère. Il paraît qu’on roule de nuit, chez toi ? Je veux raconter ça.', goal: 'Éclairer 3 pistes', progress: lit(3), thanks: 'Sept auditeurs ! Ma mère a appelé pour dire qu’elle était émue.', out: { gems: 20, sat: [4, 5] } },
      { title: 'Le studio ambulant', say: 'Mon camion tousse. Si je posais l’antenne chez toi, le temps d’une saison ? J’ai besoin d’une scène et d’une prise.', goal: 'Construire la scène de concert et la centrale solaire', progress: has('scene', 'solaire'), thanks: 'La première radio du comté alimentée par le soleil. Je n’émets que la nuit, mais l’idée est belle.', out: { gems: 25, demand: [14, 5] } },
      { title: 'Les dédicaces', say: 'Les gens appellent pour dédicacer des descentes. « Pour Bob, un drop. » Il me faut du choix, beaucoup de choix.', goal: 'Installer 10 éléments différents', progress: kinds(10), thanks: 'Bob a rappelé. Il pleurait. On ne sait toujours pas qui est Bob.', out: { gems: 30, sat: [6, 6] } },
      { title: 'En direct de la course', say: 'Je n’ai jamais commenté de sport. Je décris ce que je vois et je crie quand ça tombe. On essaie ?', goal: 'Organiser 12 compétitions', progress: races(12), thanks: 'J’ai commenté un lézard pendant deux minutes. Meilleure audience de l’année.', out: { gems: 35, demand: [22, 6] } },
      { title: 'L’appel de la grande ville', say: 'Une radio nationale veut m’embaucher. Un vrai studio, avec une moquette. Fais-moi une journée dont je puisse leur parler.', goal: 'Finir une journée à 88 % de satisfaction', progress: daySat(88), thanks: 'Je leur ai parlé pendant une heure. À la fin, c’est eux qui voulaient venir ici.', out: { gems: 45, rep: 6 } },
      { title: 'Antenne ouverte', say: 'Dernière émission de la saison, micro ouvert à tout le parc. Que tout le monde soit là, même Bob.', goal: 'Accueillir 1 200 riders en une journée', progress: riders(1200), thanks: 'Mille deux cents voix qui disent bonsoir en même temps. Bob était au troisième rang.', out: { gems: 100, rep: 10 } },
    ],
  },
  ile: {
    title: 'L’île aux mille vélos', host: 'La classe de Mme Hortense', img: 'histoires/benevoles',
    end: 'Le mille et unième vélo est arrivé hier, par bateau. Les enfants ont décidé de recompter depuis le début.',
    chapters: [
      { title: 'Le problème de maths', say: 'Bonjour. Nous sommes vingt-deux élèves et nous avons quatre vélos. Mme Hortense dit que c’est un problème. Nous aussi.', goal: 'Faire 8 améliorations à la location', progress: upgraded('location', 8), thanks: 'Merci pour les vélos ! Maintenant il y a un problème de casques, mais il est plus petit.', out: { gems: 20, rep: 5 } },
      { title: 'L’appel au continent', say: 'Nous avons écrit une lettre au continent. « Envoyez vos vieux vélos. » Il faudrait quelqu’un pour les réparer, il manque souvent une roue.', goal: 'Faire 8 améliorations à l’atelier', progress: upgraded('atelier', 8), thanks: 'Soixante-trois vélos réparés, et un vélo avec trois roues. Personne ne sait comment.', out: { gems: 25, sat: [5, 5] } },
      { title: 'Apprendre à tomber', say: 'Basile est tombé onze fois, il dit que c’est exprès. Il nous faut un endroit à notre taille.', goal: 'Avoir parc enfants et école VTT', progress: has('parcenfants', 'ecole'), thanks: 'Basile ne tombe plus. Il est un peu déçu.', out: { gems: 30, demand: [16, 5] } },
      { title: 'La piste dessinée', say: 'Nous avons dessiné la piste idéale. Il y a des virages, des bosses, et un volcan qui crache des glaces. Le volcan, on l’a déjà.', goal: 'Installer 7 éléments de flow', progress: styleCount('flow', 7), thanks: 'C’est comme sur le dessin, sauf les glaces. Mais nous avons confiance.', out: { gems: 35, sat: [6, 6] } },
      { title: 'Le bateau du dimanche', say: 'Un bateau entier de vélos ! Le capitaine demande où les mettre. Nous avons répondu : partout.', goal: 'Réunir 6 combos nommés sur tes pistes', progress: named(6), thanks: 'Neuf cent quatre-vingt-dix-neuf. Il en manque un. Nous avons compté quatre fois, même Basile.', out: { gems: 45, demand: [25, 6] } },
      { title: 'Le millième', say: 'Il était dans le phare, sous un drap. Celui de Rose, avec sa sonnette. Anselme nous l’a prêté pour la grande descente. Il faut qu’elle soit très belle.', goal: 'Une piste à 90 de fun', progress: bestFun(90), thanks: 'Mille vélos, du volcan à la mer. Anselme roulait devant. Il a sonné tout le long.', out: { gems: 100, rep: 10 } },
    ],
  },
}
