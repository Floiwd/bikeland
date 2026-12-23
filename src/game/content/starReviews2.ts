/** Seconde série d'avis par star : pistes usées, très bonnes, bonnes, encore simples. {p} est le nom de la piste. Toute nouvelle star doit y être (testé). */
export interface MoreVoice { worn: [string, string]; great: [string, string]; good: [string, string]; meh: string }
export const MORE_VOICES: Record<string, MoreVoice> = {
  star1: {
    worn: ['J’ai levé le pied trois fois sur {p}. Je ne lève jamais le pied.', '{p}, au chrono : deux secondes perdues dans les trous, et un bidon.'],
    great: ['Mon chrono dit que j’ai été vite. Mes joues disent que j’ai souri. {p}, c’est les deux.', 'J’ai demandé à refaire {p} une dernière fois. Quatre fois de suite.'],
    good: ['{p}, c’est net et rapide. J’ai une liste de trois virages à durcir, elle est courte.', 'Sur {p}, je peux rouler à fond sans réfléchir. J’aimerais devoir réfléchir un peu.'],
    meh: 'Sur {p}, mon échauffement a duré plus longtemps que la descente.',
  },
  star2: {
    worn: ['J’ai laissé un boulon sur {p}. En creusant un peu, vous trouverez aussi mon amortisseur.', '{p}, ça secoue comme mon premier vélo. Il n’avait pas de selle.'],
    great: ['J’ai voulu râler sur {p}. J’ai cherché. Rien. Ma journée est fichue.', 'Sur {p}, mes genoux n’ont rien dit. D’habitude, ils commentent tout.'],
    good: ['{p}, ça a de l’allure. Il manque un coin où l’on se dit « je suis trop vieux ». J’aime bien ce coin.', 'Sur {p}, un gamin m’a doublé. Je l’ai rattrapé. Ne lui demandez pas sa version.'],
    meh: 'J’ai fini {p} avant d’avoir trouvé une raison de grogner. Même ça, ça manque.',
  },
  star3: {
    worn: ['Sur {p}, mon téléphone est tombé dans un trou. Un AUTRE téléphone était déjà dedans.', 'J’ai dit « waouh » sur {p}, mais c’était mon coude.'],
    great: ['Quand je serai grand, je veux habiter sur {p}, tout en bas. J’ai déjà choisi le caillou.', '{p} !!! Je l’ai racontée à mon chien. Il a remué la queue au bon moment.'],
    good: ['{p}, ça envoie ! J’ai promis à ma mère de rentrer à six heures. Il est sept heures.', 'Encore deux ou trois sauts sur {p}, et j’arrête l’école. Je plaisante, maman.'],
    meh: 'J’ai fait {p} sans les mains. Puis en chantant. Il faut des trucs en plus, vite !',
  },
  star4: {
    worn: ['{p} : quatorze points à reprendre, dont neuf urgents. Je laisse la liste à l’accueil.', 'L’eau s’est installée sur {p}. Quand l’eau choisit la trajectoire, il est temps de drainer.'],
    great: ['J’ai donné {p} en exemple à trois autres parcs. Ils m’ont demandé d’arrêter.', 'Sur {p}, chaque mètre a une raison d’être là. J’ai vérifié mètre par mètre.'],
    good: ['{p}, le rythme est bon, les appuis aussi. Il reste une transition à soigner, vous la connaissez.', 'Mes élèves ont progressé en deux descentes sur {p}. Une troisième idée, et ils me dépassent.'],
    meh: '{p}, c’est une introduction bien écrite. J’attends le premier chapitre.',
  },
  star5: {
    worn: ['Sur {p}, l’image tremble. On m’a demandé quel filtre j’utilisais. Ce sont les ornières.', 'J’ai filmé {p}. Le montage s’appelle « Aïe », il dure quarante secondes.'],
    great: ['Sur {p}, j’ai oublié d’appuyer sur le bouton. Le plus beau film de l’année, dans ma tête.', '{p}, la lumière tombe juste au bon virage. Je soupçonne la montagne d’avoir répété.'],
    good: ['{p}, j’ai la musique, j’ai le titre. Il me manque le plan où tout le monde retient son souffle.', 'Trois prises sur {p}, toutes gardées. La quatrième sera la bonne, avec un module de plus.'],
    meh: 'J’ai filmé {p} en accéléré, puis au ralenti. C’est surtout le ralenti qui m’inquiète.',
  },
  star6: {
    worn: ['Sur {p}, on a roulé en se tenant presque par la main. Pas par tendresse : par prudence.', 'Le goûter du club est tombé dans une ornière, sur {p}. Il y a eu une minute de silence.'],
    great: ['Après {p}, Bruno a proposé de faire un câlin collectif. Bruno !', 'Nous avons fait {p} avec la plus petite devant. Elle ne voulait plus rendre la place.'],
    good: ['Sur {p}, on peut parler et rouler en même temps. Encore un passage qui coupe la parole ?', '{p}, le club donne quatre étoiles. La cinquième attend un petit frisson, dit la plus jeune.'],
    meh: 'Sur {p}, nous avons eu le temps de régler toutes les affaires du club. Il en faudrait un peu moins.',
  },
  star7: {
    worn: ['{p} : travail bâclé. Vous me copierez cent fois « je ratisse le lundi ».', 'Sur {p}, j’ai perdu une boucle d’oreille et ma patience. J’ai retrouvé la boucle.'],
    great: ['{p} : tableau d’honneur. J’ai applaudi en bas, seule, et sans aucune gêne.', 'Mon médecin me conseille des émotions douces. Je lui ai décrit {p}. Il s’est assis.'],
    good: ['{p} : élève doué, encore un peu timide au fond de la classe.', 'Sur {p}, je n’ai corrigé que deux fautes. De trajectoire, et c’étaient les miennes.'],
    meh: '{p} : dictée sans piège. J’aime bien les pièges, ils tiennent éveillé.',
  },
  star8: {
    worn: ['Sur {p}, j’ai compté cinquante-trois trous. J’en ai sauté cinquante. Les trois autres, non.', '{p}, on dirait ma chambre. Et ma mère dit que ma chambre, c’est grave.'],
    great: ['{p}, j’ai fait un exposé dessus. J’ai eu 19. Le point en moins, c’est parce que j’ai crié.', 'J’ai gagné sur {p} ! Contre qui ? Contre tout le monde. Ils ne savaient pas, c’est tout.'],
    good: ['{p}, je la fais en imitant une fusée. Il manque juste l’endroit où la fusée décolle.', 'J’ai un record secret sur {p}. C’est deux minutes douze. Oups.'],
    meh: 'Sur {p}, j’ai dit « déjà ? » en bas. Papa a dit « ouf ». On n’est pas d’accord.',
  },
  star9: {
    worn: ['J’ai aidé quelqu’un à se relever sur {p}. Rien de cassé, mais je préfère les aider à s’amuser.', 'Un trou se rebouche en dix minutes. J’en ai signalé six sur {p}. Cela fait une heure, et on dort mieux.'],
    great: ['Sur {p}, j’ai vu un inconnu en encourager un autre. Une piste qui fait ça, on la garde.', 'J’ai connu des descentes plus rapides, avec une sirène. {p}, c’est la plus belle de toutes.'],
    good: ['Sur {p}, tout est lisible, on respire. Un passage qui serre un peu la gorge, et ce sera complet.', 'Mon ancien chef a essayé {p}. Il a dit « bien ». En trente ans, je l’ai entendu deux fois.'],
    meh: '{p}, c’est rassurant du début à la fin. On peut aussi rassurer les gens après leur avoir fait un peu peur.',
  },
  star10: {
    worn: ['Sur {p}, ma sonnette a sonné toute seule jusqu’en bas. Au Népal, cela porte bonheur. Ici, j’ai un doute.', 'J’ai recousu ma sacoche après {p}. Elle avait pourtant survécu à deux déserts.'],
    great: ['J’avais un bateau à prendre. {p}, je l’ai refaite, et le bateau est parti. Bon voyage à lui.', 'J’ai dessiné {p} sur une carte postale, et je me la suis envoyée. Pour être sûre de revenir.'],
    good: ['{p}, j’y ai trouvé un petit air de Portugal. Il manque un virage qui donne le mal du pays.', 'J’ai posé le sac le temps de faire {p}. Je l’ai repris le lendemain. C’est bon signe.'],
    meh: 'Sur {p}, j’ai pensé à la prochaine étape. Une belle piste ne m’en laisse pas le temps.',
  },
  star11: {
    worn: ['{p}, il y a du jeu dans tout le mécanisme. J’ai resserré ce que j’ai pu, avec les dents.', 'J’ai posé mon niveau sur {p}. Il a demandé à être rangé.'],
    great: ['J’ai cherché un réglage à proposer sur {p}. J’ai refermé ma trousse.', '{p}, à la seconde près. Je l’ai refaite pour vérifier. À la seconde près.'],
    good: ['Sur {p}, neuf pièces sur dix sont à leur place. La dixième est peut-être encore dans votre atelier.', '{p}, bonne précision. J’ajouterais un cran, un seul, là où l’on commence à se détendre.'],
    meh: '{p}, c’est un cadran sans aiguilles. Élégant, mais on attend l’heure.',
  },
  star12: {
    worn: ['Sur {p}, chaque trou a une note différente. Mis ensemble, c’est une très mauvaise chanson.', 'Ma sœur a dit « attention » vingt-deux fois sur {p}. D’habitude, elle raconte des blagues.'],
    great: ['Sur {p}, ma sœur s’est tue. Quand elle se tait, c’est que c’est magnifique.', '{p}, je l’ai enregistrée. Je l’écoute le soir, avec du thé.'],
    good: ['{p}, le tempo est juste. Il me faudrait un silence, un vrai, celui où les roues quittent le sol.', 'J’ai reconnu {p} à l’odeur et au premier virage. Donnez-lui un refrain, je la chanterai.'],
    meh: 'Sur {p}, j’ai entendu mon ventre avant d’entendre la piste. Il était pourtant discret.',
  },
  star13: {
    worn: ['J’ai roulé sur des pavés pendant dix ans. Depuis {p}, je leur dois des excuses.', '{p}, adresse introuvable : la piste est quelque part sous les trous.'],
    great: ['{p} : livraison la plus rapide de ma vie. Il n’y avait rien à livrer, et alors ?', 'J’ai donné {p} comme adresse au dépôt. C’est là qu’on me trouve, maintenant.'],
    good: ['{p}, trajet propre, bon rythme. Ajoutez un détour. Moi qui ne demande jamais de détour !', 'Sur {p}, mon sac n’a pas bougé. J’aimerais qu’il ait un peu peur, la prochaine fois.'],
    meh: '{p}, c’est un trajet. Je cherche une aventure, avec accusé de réception.',
  },
  star14: {
    worn: ['Sur {p}, je suis tombé avant d’être prêt. C’est contraire à tous les usages du cirque.', 'J’enseigne la chute. Sur {p}, j’ai pris un cours.'],
    great: ['En bas, sur {p}, des inconnus m’ont pris dans leurs bras. Personne n’avait vu le même spectacle.', '{p}, on dirait qu’elle a été répétée cent fois. Chaque virage arrive à l’instant où on l’espère.'],
    good: ['{p}, ça tient en équilibre. Un peu de vide sous les roues, et je vends les billets moi-même.', 'Bonne piste, {p}. J’ai lâché une main, puis l’autre. Il me reste à trouver quoi lâcher ensuite.'],
    meh: 'Sur {p}, j’ai fait une pause au milieu, pour créer du suspense.',
  },
}
