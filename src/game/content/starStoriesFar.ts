// Les histoires des stars au canyon et sur l'île : quatre chapitres propres au pays, avec les mêmes récompenses que dans les Alpes.
import type { BuildingId, WorldId } from '../data'
import type { GameState } from '../state'
import { bestFun, daySat, fullPistes, has, kinds, lit, minCond, named, races, riders, styleCount, upgraded } from './storyGoals'

interface Goal { goal: string; progress: (s: GameState) => [number, number] }
/** Un chapitre d'ici : titre, demande, but, remerciement. La récompense est celle du chapitre de même rang dans STORIES. */
export type FarChapter = [title: string, say: string, aim: Goal, thanks: string]

const g = (goal: string, progress: Goal['progress']): Goal => ({ goal, progress })
const clean = (n: number) => g(`Toutes les pistes ouvertes à ${n} % d’état`, minCond(n))
const flow = (n: number) => g(`Installer ${n} éléments de flow`, styleCount('flow', n))
const jumps = (n: number) => g(`Installer ${n} sauts`, styleCount('saut', n))
const tech = (n: number) => g(`Installer ${n} éléments techniques`, styleCount('technique', n))
const fun = (n: number) => g(`Une piste à ${n} de fun`, bestFun(n))
const run = (n: number) => g(`Organiser ${n} compétitions`, races(n))
const mix = (n: number) => g(`Installer ${n} éléments différents`, kinds(n))
const light = (n: number) => g(n > 1 ? `Éclairer ${n} pistes` : 'Éclairer une piste', lit(n))
const combos = (n: number) => g(`Réunir ${n} combos nommés sur tes pistes`, named(n))
const crowd = (n: number) => g(`Accueillir ${n} riders en une journée`, riders(n))
const happy = (n: number) => g(`Finir une journée à ${n} % de satisfaction`, daySat(n))
const full = (n: number) => g(`Aménager entièrement ${n} piste${n > 1 ? 's' : ''}`, fullPistes(n))
const build = (what: string, ...ids: BuildingId[]) => g(what, has(...ids))
const better = (n: number, where: string, id: BuildingId) => g(`Faire ${n} améliorations ${where}`, upgraded(id, n))

export const STORIES_FAR: Partial<Record<WorldId, Record<string, FarChapter[]>>> = {
  canyon: {
    star1: [ // Léa et le chrono de sa grand-tante
      ['Le chrono de Tante Augusta', 'Ma grand-tante a couru dans ce canyon en 1961. J’ai son chronomètre et un temps écrit au dos. Il me faut une piste nette pour essayer.', clean(80), 'Je suis à onze secondes de son temps. Elle roulait en jupe. Je n’ai pas d’excuse.'],
      ['Ses virages', 'Dans sa lettre, elle dit : « Je ne freine pas, je tourne. » Donne-moi de quoi tourner.', flow(5), 'J’ai compris au quatrième passage. On ne tourne pas le guidon, on tourne les yeux. Plus que cinq secondes.'],
      ['Midi pile', 'Elle roulait à midi, en plein soleil, pour que personne ne la voie s’entraîner. Je veux une ligne qui mérite un coup de chaud.', fun(60), 'Un dixième. UN DIXIÈME. J’ai crié sur un cactus. Il a été très digne.'],
      ['Le temps d’Augusta', 'Je veux battre son temps devant tout le monde, avec un vrai départ et son nom sur une banderole.', run(3), 'Égalité. Au centième. J’aurais pu refaire un essai. J’ai rangé le chrono, et je l’ai laissé sur son temps.'],
    ],
    star2: [ // Gus et la rampe d'autrefois
      ['La rampe disparue', 'En 1988, on a construit une rampe ici, à six, en une nuit. Elle a disparu. Refais-moi un peu de bois, que je me souvienne.', tech(3), 'Voilà. Le bruit est le même. Il manque cinq copains, je les appelle ce soir.'],
      ['Six téléphones', 'J’en ai retrouvé trois. Leurs vélos dorment depuis trente ans. Ton atelier sait parler aux momies ?', better(2, 'à l’atelier', 'atelier'), 'Trois vélos réveillés. L’un d’eux a toussé un nid. L’oiseau était parti depuis longtemps, rassure-toi.'],
      ['Ceux qui n’osent plus', 'Ils sont venus. Ils regardent la pente et ils parlent du temps. Il leur faudrait quelqu’un de patient. Pas moi.', build('Construire l’école VTT', 'ecole'), 'Le moniteur leur a dit « bravo ». On ne leur avait pas dit bravo depuis 1991. Ils veulent un diplôme.'],
      ['La nuit de 88', 'On l’avait clouée à la lampe de poche. On voudrait redescendre à la même heure. Tous les six.', light(2), 'Cinq lampes, et une sixième posée sur un rocher, allumée, pour celui qui n’a pas pu venir. Il aurait râlé. Il aurait adoré.'],
    ],
    star3: [ // Théo tourne une cascade
      ['Doublure', 'On tourne un film dans le coin et ils cherchent une doublure pour un saut à vélo ! J’ai dit que j’avais de l’expérience. Il faut que j’en aie avant jeudi.', jumps(3), 'Ils m’ont pris ! Je double un shérif. Il a cinquante ans et une moustache. J’ai une fausse moustache !'],
      ['La moustache', 'Elle se décolle à chaque réception. Il me faut atterrir plus doucement. Beaucoup plus doucement.', build('Construire l’airbag de saut', 'airbag'), 'Quatorze sauts, quatorze moustaches intactes. La maquilleuse a pleuré de joie.'],
      ['L’assurance', 'La production veut un vrai poste de secours à côté. Et ma mère veut la même chose que la production, en plus fort.', better(3, 'au poste de secours', 'secours'), 'Ma mère a visité, elle a tout ouvert. Elle a dit « bien ». C’est la meilleure critique du film !'],
      ['Moteur !', 'C’est la grande scène. Je saute, le soleil se couche, et le cheval regarde. Il faut un décor complet derrière.', full(2), 'Une seule prise ! Dans le film, on me voit deux secondes, de dos. J’ai invité toute ma classe, et on a applaudi mon dos.'],
    ],
    star4: [ // Claire et la course sans eau
      ['Le puits de la page neuf', 'Je cherche où passer pour une étape en plein désert. Première question, toujours la même : où boit-on ?', build('Avoir café et snack', 'cafe', 'snack'), 'Deux points d’eau, de l’ombre et des œufs au plat. J’ai coché trois cases avant midi.'],
      ['Partir avant le soleil', 'Ici, on ne court pas à quatorze heures. On part de nuit et on arrive au petit déjeuner. Il me faut des lampes.', light(2), 'Départ à cinq heures. J’ai vu le canyon passer du noir au rouge. J’ai oublié de prendre des notes. C’est la première fois.'],
      ['La répétition', 'Cent cinquante volontaires, avec leurs gourdes et leurs questions. Je veux voir où ça coince.', crowd(150), 'Cela coince aux toilettes, comme toujours. Le reste passe tout seul. J’ai déplacé une flèche.'],
      ['L’étape Vidal, côté désert', 'C’est le grand jour. Je ne veux ni héros ni coup de chaud. Je veux des gens contents à l’ombre.', happy(90), 'Le dernier est arrivé avec trois gourdes pleines : il les gardait « pour les autres ». C’est lui que j’ai fait monter sur le podium.'],
    ],
    star5: [ // Malik filme un western sans cheval
      ['Un western sans cheval', 'J’ai toujours rêvé de tourner un western. Pas de cheval, pas de duel, juste des vélos. Il me faut un décor qui change à chaque virage.', mix(6), 'Six décors, une seule descente. Le vent a fait rouler une boule d’herbe au bon moment. Je ne l’ai pas payée.'],
      ['La nuit américaine', 'Autrefois, on tournait la nuit en plein jour, avec un filtre. Moi, je veux la vraie. Tu m’éclaires une piste ?', light(1), 'Les phares, la roche, la poussière dedans. Un coyote a chanté en fond sonore. Il est au générique.'],
      ['Le duel', 'Finalement, il y aura un duel. Deux riders, deux lignes, une seule arrivée. Je veux que ça s’enchaîne sans respirer.', combos(4), 'Ils sont arrivés ensemble. Ils se sont regardés. Ils ont éclaté de rire. Tant pis pour le scénario, je garde le rire.'],
      ['Le drive-in', 'On le projette ici, en plein air, sur la falaise. Il me faut quelqu’un qui sache le faire savoir.', better(2, 'au bureau marketing', 'bureau'), 'Quatre cents personnes assises sur leur vélo. À la fin, toute la falaise était pleine de noms. Le tien était en grand.'],
    ],
    star6: [ // Yuna et le club d'en face
      ['Le club d’en face', 'De l’autre côté du canyon, il y a un autre club. On se fait signe depuis un mois. Je voudrais les inviter à boire quelque chose.', better(2, 'au café', 'cafe'), 'Ils ont mis quatre heures pour venir. Ils sont restés six heures. On a découvert qu’on se faisait signe pour dire « à table ».'],
      ['Même poussière', 'Leurs vélos sont rouges, les nôtres aussi. On ne sait plus lesquels sont à qui.', build('Construire la station de lavage', 'lavage'), 'Après le lavage, on avait trois vélos de trop. Ils en avaient trois de moins. Tout est rentré dans l’ordre, sauf Bruno.'],
      ['La table longue', 'On voudrait manger ensemble une fois par mois. Une seule table, tout le monde du même côté, pour voir le canyon.', build('Avoir toilettes, aire de pique-nique et location', 'toilettes', 'piquenique', 'location'), 'Quarante mètres de table. Pour demander le sel, il fallait écrire. On a reçu de très belles lettres.'],
      ['Un seul club', 'On y pense tous et personne n’ose le dire. Un seul club, deux rives. On fait une grande sortie pour l’annoncer ?', crowd(250), 'On a voté à main levée, des deux côtés, avec des miroirs. Le canyon s’est mis à briller. C’était oui.'],
    ],
    star7: [ // Marguerite et la classe des pierres
      ['La leçon de choses', 'J’ai montré ce canyon en photo à mille deux cents élèves. Il est temps que j’y pose les roues. Une piste entière et douce, je vous prie.', full(1), 'J’ai descendu soixante millions d’années en neuf minutes. À l’école, cela me prenait un trimestre.'],
      ['Un élève au fond', 'J’ai reconnu l’un de vos moniteurs. Il dormait au dernier rang, en 1998. Aidez-le à bien faire, il a du mérite.', better(2, 'à l’école VTT', 'ecole'), 'Il m’a dit : « Je ne dormais pas, madame, je rêvais de vélo. » Je lui ai remonté sa note, avec effet immédiat.'],
      ['Le car de dix heures', 'J’ai écrit à mes anciens élèves. Ils ont des enfants, certains des petits-enfants. Il leur faudra des vélos de toutes les tailles.', better(3, 'à la location', 'location'), 'Trente-huit élèves, trois générations. J’ai fait l’appel. Tous ont répondu « présent », même les cheveux blancs.'],
      ['La photo de classe', 'Nous n’en avions jamais fait, cette année-là. Il pleuvait. Ici, il ne pleut pas. Je voudrais que tout le monde sourie.', happy(85), 'Personne n’a fermé les yeux, sauf un. C’était le moniteur. Il dormait. Je ne corrige rien, elle est parfaite.'],
    ],
    star8: [ // Capucine et le lézard
      ['Flash', 'J’ai un rival. Il est vert, il fait douze centimètres, il s’appelle Flash. Il me faut un pumptrack au top pour le battre.', better(2, 'au pumptrack', 'pumptrack'), 'Il a gagné. Il est passé DESSOUS. J’ai demandé au règlement, le règlement ne dit rien sur dessous.'],
      ['Le terrain d’entraînement', 'Il s’entraîne tout le temps, il a même des petits. Moi aussi, j’ai besoin d’un endroit pour les enfants.', build('Construire le parc enfants', 'parcenfants'), 'Ses petits sont venus sur le toboggan ! Ils sont cinq. J’ai donné un nom à tous, sauf un, il allait trop vite.'],
      ['Plus haut que lui', 'Un lézard, ça ne saute pas. Voilà. C’est là que je vais gagner. J’ai besoin de sauts.', jumps(5), 'J’ai sauté par-dessus lui ! Très haut ! Il a regardé en l’air, je l’ai vu. Il a eu l’air de dire « ouah » en lézard.'],
      ['La revanche', 'On fait une grande course. Avec des dossards. Le sien est tout petit, je l’ai découpé moi-même.', run(4), 'Il s’est endormi au soleil sur la ligne d’arrivée. Du coup, on a compté premiers tous les deux. Il a gardé son dossard, il dort dessus.'],
    ],
    star9: [ // Samuel et la relève
      ['La caserne du désert', 'La caserne d’ici compte quatre pompiers pour un territoire immense. Je leur ai proposé de les entraîner à vélo. Il leur faut des pistes saines.', clean(85), 'Ils sont arrivés avec leurs bottes. Je n’ai rien dit. Au troisième virage, ils les ont rangées.'],
      ['Le brancard à roue', 'Dans les gorges, aucun camion ne passe. On a dessiné un brancard à une roue. Il nous manque un atelier pour le construire.', better(4, 'à l’atelier', 'atelier'), 'Il pèse onze kilos et tourne comme une danseuse. Le premier blessé s’est plaint : il voulait refaire un tour.'],
      ['Jusqu’en haut', 'Quand on appelle depuis le sommet, il faut quarante minutes. C’est trente de trop. Tu vois où je veux en venir ?', build('Construire la télécabine', 'telecabine'), 'Six minutes, avec le brancard et le café. La semaine dernière, cela a compté pour quelqu’un. Il va bien.'],
      ['Le grand exercice', 'Les quatre casernes de la région viennent s’entraîner. Je veux leur montrer ta ligne la plus engagée. Celle où l’on apprend vraiment.', fun(80), 'À la fin, ils m’ont donné un casque, avec mon nom et une place au vestiaire. J’avais rendu le mien il y a six ans.'],
    ],
    star10: [ // Solveig et la page blanche
      ['La page du désert', 'Mon livre a un trou : trois semaines de désert où je n’ai rien écrit. J’avais trop chaud pour les mots. Je suis venue les chercher. Avec un repas.', better(3, 'au snack', 'snack'), 'J’ai retrouvé un mot entre deux bouchées : « lenteur ». Le cuisinier m’a donné du pain pour l’accompagner.'],
      ['Une chambre au nord', 'J’écris mieux quand j’ai un mur frais dans le dos. Le désert, je le connais de dehors. Je voudrais le regarder par une fenêtre.', better(3, 'au chalet-hôtel', 'hebergement'), 'Onze pages. J’ai compris : il ne s’était rien passé, et c’était justement cela qu’il fallait raconter.'],
      ['Lire à voix haute', 'Un texte, cela s’essaie comme une piste. Il faut des oreilles. Une petite foule, pas trop, qui sente un peu la poussière.', crowd(180), 'À la fin de la page sur la soif, tout le monde a bu. En même temps. Je n’ai jamais eu de plus belle critique.'],
      ['Le point final', 'Il me manque la dernière phrase. Je crois que je la trouverai en roulant, sur une piste où tout s’enchaîne.', combos(4), 'Trouvée au dernier virage : « Puis j’ai posé mon vélo contre la caisse, et j’ai gardé la clé du cadenas. » Le vélo est là. Tu veux la clé ?'],
    ],
    star11: [ // Nour et le cadran solaire
      ['Une ombre qui ment', 'Il y a un cadran solaire gravé dans le rocher. Il a dix-sept minutes d’avance. Une ombre ne ment pas. Je veux grimper voir. Entraînons-nous d’abord.', tech(4), 'J’y suis restée une heure, sur un pied. Le cadran est juste. C’est le rocher qui a bougé. Quelle ponctualité, pour un rocher.'],
      ['Les outils du rocher', 'Pour le redresser, il me faut des cales au dixième de millimètre. Votre atelier est-il d’humeur délicate ?', better(3, 'à l’atelier', 'atelier'), 'Ta mécano a taillé la dernière cale à l’oreille. Je lui ai offert une loupe. Elle m’a offert un marteau. Nous nous comprenons.'],
      ['Midi moins peur', 'Pour être en haut à midi juste, il faudrait descendre vite et remonter. Vite… Vous savez ce que j’en pense. Mais midi n’attend pas.', flow(7), 'Je n’ai pas freiné. J’avais rendez-vous avec le soleil. Il était à l’heure, moi aussi, et j’ai crié « midi ! » à tout le canyon.'],
      ['Départ au soleil', 'Je propose une course sans horloge. Le départ est donné quand l’ombre touche la marque. Il faudra que les coureurs sachent attendre.', run(5), 'Quatre-vingts personnes ont regardé une ombre avancer, sans un mot. J’ai fini avant-dernière. L’ombre, elle, a été parfaite.'],
    ],
    star12: [ // Iñaki et l'écho
      ['Le mur qui répond', 'Ma sœur sonne sa clochette, et le canyon la répète trois fois. J’ai donc quatre sœurs. Sur une piste sans trou, je saurai laquelle suivre.', clean(90), 'La vraie est celle qui rit. Les trois autres rient aussi, mais en retard.'],
      ['L’accord', 'Chaque élément sonne autrement contre la roche. J’aimerais composer un accord : trois sons, une seule descente.', combos(3), 'Do, mi, sol, et un « aïe » de Maialen. L’écho a gardé le « aïe ». Il le rejoue très bien.'],
      ['La carte des sons', 'Nous dessinons une carte pour ceux qui ne voient pas : ici, ça résonne, là, ça se tait. Des moniteurs pourraient l’apprendre à d’autres.', better(3, 'à l’école VTT', 'ecole'), 'Un garçon de dix ans a descendu la piste avec notre carte dans la tête. En bas, il a dit : « C’est grand, ici. » Il l’avait entendu.'],
      ['Le concert', 'Un soir sans lune, vingt clochettes, une par virage. Le public ferme les yeux. Pour les distraits, il faudra quand même un peu de lumière.', light(3), 'La dernière note est restée dans le canyon très longtemps. Personne n’a voulu applaudir avant qu’elle ait fini.'],
    ],
    star13: [ // Fatou et la lettre de trente ans
      ['Trente ans de retard', 'J’ai une lettre postée ici il y a trente ans et jamais livrée. Le nom est presque effacé. Il me faut du monde à interroger.', crowd(150), 'Un vieux monsieur a dit : « Cette écriture, je la connais. » Il a mis ses lunettes, puis il les a retirées.'],
      ['Les deux adresses', 'La destinataire a déménagé deux fois, toujours par des chemins de poussière. Mon vélo aura besoin d’un bon jet d’eau entre les deux.', better(3, 'à la station de lavage', 'lavage'), 'À la première adresse, il y a un puits. À la deuxième, il y a une nièce. Et du thé. J’ai bu trois thés.'],
      ['Le dernier kilomètre', 'Je sais où elle habite. En bas de ta piste, à vol de corbeau. Je veux y arriver par la plus belle descente. Trente ans, ça se soigne.', fun(70), 'Elle a ouvert la porte. J’ai dit : « Une lettre pour vous, pardon pour le retard. » Elle a répondu : « Je ne bougeais pas. »'],
      ['Réponse payée', 'Le vieux monsieur, c’était lui qui l’avait écrite. Elle a répondu. Je dois livrer la réponse ce soir, et je voudrais que la journée soit belle.', happy(90), 'Ils ont dîné à ta table du fond. La lettre disait seulement : « Samedi, si tu veux. » On était samedi.'],
    ],
    star14: [ // Wassim et le rocher en équilibre
      ['Monsieur Rocher', 'Il y a ici un rocher qui tient sur une pointe. Je suis venu prendre des leçons. En attendant qu’il me réponde, je m’échauffe.', better(2, 'au pumptrack', 'pumptrack'), 'Trois heures assis en face de lui. Première leçon : il ne fait aucun effort. Moi, j’en faisais beaucoup.'],
      ['La chute du maître', 'Un guide m’a dit qu’un jour, il tombera. J’ai eu de la peine toute la nuit. Il me faudrait du mou et des pansements, pour y penser autrement.', build('Avoir l’airbag et le poste de secours', 'airbag', 'secours'), 'J’ai trouvé : il ne tient pas malgré la chute. Il tient en attendant la chute. Je suis tombé vingt fois, très détendu.'],
      ['Leçon de lenteur', 'Je veux traverser une planche étroite en un quart d’heure. Le plus lentement du monde. Il me faut beaucoup de planches.', tech(6), 'Seize minutes. Un papillon s’est posé sur moi, il m’a pris pour le décor. C’est le plus beau rôle de ma vie.'],
      ['Le salut du rocher', 'Je lui dédie un spectacle. Lui au fond, immobile. Nous devant, dans tous les sens. Il me faut des décors très différents.', mix(8), 'Au salut, tout le monde s’est tourné vers lui et on a applaudi. Il n’a pas bougé. Quel métier.'],
    ],
  },
  ile: {
    star1: [ // Léa contre l'averse
      ['L’averse de seize heures', 'Ici, il pleut chaque jour à seize heures. Je veux descendre plus vite que la pluie. Pour cela, la terre doit être parfaite.', clean(80), 'Trempée. Elle m’a rattrapée au dernier virage. Elle connaît la piste mieux que moi.'],
      ['Couper les virages, non', 'J’ai regardé tomber la pluie : elle va tout droit. Moi, je tourne. Alors je dois tourner sans rien perdre.', flow(5), 'Mouillée jusqu’aux genoux seulement. Je progresse de bas en haut.'],
      ['Partir avec elle', 'J’ai changé de plan. Je pars quand la première goutte touche mon casque. Il me faut une ligne très, très rapide.', fun(60), 'J’ai vu le bord de l’averse. Un rideau, juste derrière mon épaule. Je n’ai pas freiné pour regarder. Enfin, un peu.'],
      ['Sèche', 'Je veux une vraie course, départ à seize heures. Le premier arrivé sec a gagné. Les autres auront une serviette.', run(3), 'Sèche ! Entièrement ! Puis je suis retournée dessous, bras écartés. Elle avait bien mérité un tour d’honneur.'],
    ],
    star2: [ // Gus et la planche à voile sans voile
      ['Le bois flotté', 'La mer rapporte du bois, chaque matin. Personne n’en veut. Du bois gratuit ! J’en ai les larmes aux yeux. Montre-moi où le clouer.', tech(3), 'Il ne grince pas, il murmure. C’est du bois qui a voyagé. Je lui ai parlé de mes vis, il a été poli.'],
      ['Le charpentier de marine', 'Un vieux du port construit des barques. Il dit que mes clous sont une insulte. Prête-nous ton atelier, on va régler cela entre artisans.', better(2, 'à l’atelier', 'atelier'), 'Il m’a appris la cheville en bois. Je lui ai appris la passerelle. On s’est insultés tout l’après-midi. Quel homme charmant.'],
      ['Les apprentis', 'On a quatre-vingts ans de métier à nous deux et personne à qui les donner. Il faudrait des jeunes, assis, avec un crayon.', build('Construire l’école VTT', 'ecole'), 'Douze gamins, douze maquettes. L’une flotte et roule. On ne sait pas pourquoi. On a demandé les plans.'],
      ['Lancer la passerelle', 'Un bateau, ça se baptise. Une passerelle aussi, il paraît. Trouve-moi une descente digne d’une bouteille de limonade.', full(2), 'La bouteille n’a pas cassé, elle a rebondi trois fois. Le vieux a dit que c’était bon signe. Il a mis sa casquette du dimanche. Moi aussi.'],
    ],
    star3: [ // Théo et l'exposé sur le volcan
      ['L’exposé', 'Je peux rester si je rends un exposé sur le volcan. Vingt pages ! Je réfléchis mieux en roulant. Tu as un pumptrack ?', build('Construire le pumptrack', 'pumptrack'), 'Première page finie ! « Le volcan est une montagne qui n’a pas fini sa phrase. » Je suis assez fier.'],
      ['Partie deux : les éruptions', 'Un volcan, ça monte, ça monte, et hop. Je comprendrais mieux si je pouvais faire hop aussi.', jumps(4), 'Page neuf ! Avec un schéma. La flèche, c’est moi. La lave, c’est aussi moi.'],
      ['La source sérieuse', 'Le prof veut une source sérieuse. Papa connaît les gens qui surveillent le volcan. Ils veulent bien parler, si le poste de secours est à la hauteur.', better(3, 'au poste de secours', 'secours'), 'La dame du volcan m’a montré ses courbes. Quand il dort, il fait des petites vagues. Comme moi, d’après ma mère.'],
      ['Soutenance', 'Je le présente ici, en vrai, sur la piste, devant tout le monde. Chaque élément sera un chapitre.', mix(7), 'Dix-huit sur vingt ! J’ai perdu deux points parce que j’ai fini l’exposé la tête en bas. Ma mère a demandé une copie. Encadrée.'],
    ],
    star4: [ // Claire et l'étape des douze rivières
      ['Compter les gués', 'La carte annonce quatre ruisseaux. J’en ai compté douze, et il a plu depuis. Il me faut des pistes que l’eau ne décourage pas.', clean(80), 'Quatorze, ce matin. Je les ai numérotés à la craie. La craie est partie. Je recommence au crayon gras.'],
      ['Chaussettes sèches', 'Une étape mouillée se gagne aux chaussettes. Des boissons chaudes, un repas, un atelier : je m’occupe des chaussettes.', build('Avoir café, snack et atelier', 'cafe', 'snack', 'atelier'), 'Trois cents paires, pendues entre deux arbres. On aurait dit une fête. C’en est devenu une.'],
      ['Le test de la grand-mère', 'Une dame du village dit que personne ne finira. Elle a raison depuis soixante ans, paraît-il. Je veux deux cents volontaires pour vérifier.', crowd(200), 'Tous arrivés. La dame a compté elle-même. Elle a dit « bon », puis elle a apporté des gâteaux. Je crois que j’ai une collègue.'],
      ['L’étape Vidal, côté mer', 'On arrive sur la plage. Les pieds dans l’eau, tout le monde, premiers et derniers. Je veux que ce soit un beau souvenir.', happy(90), 'Je n’ai pas donné de médailles. J’ai donné des chaussettes sèches. On m’a remerciée comme pour de l’or.'],
    ],
    star5: [ // Malik et la caméra perdue
      ['La caméra est tombée', 'Ma caméra a glissé quelque part dans la jungle. Allumée. Il lui reste une carte entière. Je tourne en attendant, avec les yeux. Montre-moi du varié.', mix(6), 'Rien. Mais j’ai regardé, vraiment regardé, pendant une journée. J’avais oublié que l’on pouvait.'],
      ['Chercher la petite lumière', 'Elle clignote en rouge, la nuit. Si on éclaire la piste, je verrai où elle n’est pas.', light(1), 'Trouvée ! Dans les mains de trois enfants. Ils avaient tout filmé. Tout. Pendant neuf heures.'],
      ['Leur film', 'Des genoux, un chien, un rire, une fourmi, encore le chien. C’est mille fois mieux que mes plans. Je veux les aider à finir. On cherche de l’enchaînement.', combos(4), 'La plus petite dirige. Elle dit « encore », puis « pas comme ça ». Je n’ai jamais autant appris.'],
      ['Le grand drap', 'On le projette au village, sur un drap, entre deux pirogues. Il faut que l’île entière le sache.', better(2, 'au bureau marketing', 'bureau'), 'Au générique, trois prénoms d’enfants, puis le chien, puis moi : « aide ». Je n’ai jamais été aussi fier d’un métier.'],
    ],
    star6: [ // Yuna et le bateau du mardi
      ['Le quai du mardi', 'Le bateau du mardi arrive à sept heures et repart à dix-huit. Entre les deux, le club cherche une table et une bonne raison de rester.', better(2, 'au café', 'cafe'), 'Le capitaine a bu un café avec nous. Puis deux. Le bateau est reparti à dix-neuf heures. Personne ne s’est plaint.'],
      ['Sel, boue et sable', 'Nos vélos ont les trois. Le capitaine refuse de les embarquer comme ça. Je le comprends, il a repeint.', build('Construire la station de lavage', 'lavage'), 'Le capitaine a passé un doigt sur chaque cadre. Il a dit « mieux que mon pont ». Il est inscrit au club.'],
      ['Les gens du quai', 'Chaque mardi, des gens nous regardent descendre du bateau. Ils ne demandent rien. Je crois qu’ils demandent.', build('Avoir toilettes, aire de pique-nique et location', 'toilettes', 'piquenique', 'location'), 'Un pêcheur de soixante-dix ans a essayé. Il a dit que la piste avait une bonne houle. Il revient mardi.'],
      ['La marée haute', 'Le club veut remplir le bateau. Entièrement. Même le toit, a dit Bruno. Pas le toit, a dit le capitaine.', crowd(300), 'Trois voyages ! Au dernier, tout le quai chantait. Bruno était sur le toit. Le capitaine aussi.'],
    ],
    star7: [ // Marguerite apprend à danser
      ['Le bassin souple', 'La boulangère m’a invitée à danser samedi. Je danse comme une armoire. Il paraît que le vélo assouplit. Une piste entière, je vous prie.', full(1), 'J’ai remué le bassin dans le virage. Un seul virage. Il s’est passé quelque chose, je ne saurais le conjuguer.'],
      ['Professeur particulier', 'Le moniteur donne aussi des cours de danse, le soir. C’est la même leçon : on plie les genoux et on regarde où l’on va. Encouragez-le.', better(2, 'à l’école VTT', 'ecole'), 'Il a compté « et un, et deux ». J’ai corrigé : « Et trois. » Nous avons fini la leçon à égalité.'],
      ['Vingt-six cavaliers', 'Mon club des grands débutants débarque. Ils veulent apprendre aussi. Pour l’équilibre, commençons par de bons vélos.', better(3, 'à la location', 'location'), 'Vingt-six vélos en ligne, et tout le monde a balancé à gauche en même temps. Puis à droite. Une seule victime : une haie.'],
      ['Samedi', 'C’est ce soir. J’ai mis une fleur, du bon côté, on m’a expliqué. Je voudrais que la journée soit douce pour chacun.', happy(85), 'J’ai dansé jusqu’à une heure. La boulangère a demandé grâce. J’ai écrit à ma fille : « Ne m’attends pas pour l’été. »'],
    ],
    star8: [ // Capucine, reine des crabes
      ['Le vice-champion', 'Le crabe le plus rapide de l’île s’appelle Turbo. C’est moi qui l’ai dit. Je dois m’entraîner, il court sur le côté et moi pas.', better(2, 'au pumptrack', 'pumptrack'), 'J’ai essayé de rouler sur le côté. Ça ne marche pas. J’ai un bleu en forme de crabe !'],
      ['La cabane', 'Il pleut sur Turbo. Il s’en fiche, mais pas moi. On pourrait faire un endroit pour jouer, avec un toit. Pour lui. Et un peu pour moi.', build('Construire le parc enfants', 'parcenfants'), 'Quinze enfants et un crabe dans la cabane. Le crabe est chef. On a voté. Enfin, il a levé la pince.'],
      ['Le grand saut du chef', 'Il a sauté d’un caillou. DEUX CENTIMÈTRES. Tout le monde a applaudi. Moi aussi, je veux sauter, mais sur du mou.', build('Construire l’airbag de saut', 'airbag'), 'Trois mètres ! J’ai fait la pince avec les mains, en l’air. C’est notre signe secret. Maintenant, tu le connais.'],
      ['La grande marée', 'Turbo doit repartir dans la mer, c’est la saison. On fait une dernière course, tous, jusqu’au rivage. Il partira devant.', run(5), 'Il a gagné. Je l’ai laissé gagner. C’est la première fois que je fais ça. Ne le dis à personne. Il m’a fait la pince.'],
    ],
    star9: [ // Samuel et le fauteuil de mer
      ['Le sable gagne', 'Les copains du club sont venus avec leurs fauteuils. La piste, oui. La plage, non : on s’enfonce. Commençons par ce qui marche. Une piste nette.', clean(85), 'Six descentes chacun. Puis on a regardé la mer, de loin, tous en ligne. Personne n’a rien dit. J’ai compris.'],
      ['Des roues comme des bouées', 'J’ai un dessin : trois ballons, un cadre léger, des freins à main. Il me faut un atelier et quelqu’un qui aime avoir tort plusieurs fois.', better(4, 'à l’atelier', 'atelier'), 'Le premier a coulé. Le deuxième a tourné en rond. Le troisième flotte, et ta mécano a crié plus fort que nous.'],
      ['De la mer au sommet', 'Maintenant, ils veulent tout dans la même journée : l’eau le matin, le sommet à midi. Il manque un morceau au milieu.', build('Construire la télécabine', 'telecabine'), 'À midi, on a posé une algue en haut, sous une pierre. C’est notre drapeau. Il sent très fort.'],
      ['Le relais de l’île', 'De la barrière de corail au cratère, puis en bas, par ta plus belle ligne. Pompiers, copains, voisins, tout le monde mélangé.', fun(80), 'La dernière à passer la ligne était une petite fille, sur les genoux de son père, sur trois ballons. La sirène du port a sonné. Je n’avais rien demandé.'],
    ],
    star10: [ // Solveig et la route qui tourne en rond
      ['Le quarantième tour', 'J’ai fait quarante fois le tour de l’île. Toujours tout droit, et toujours au même endroit. J’ai une question à résoudre et très faim.', better(3, 'au snack', 'snack'), 'Le cuisinier me salue à chaque tour. Il a compté : quarante et un. Il a mis mon assiette de côté.'],
      ['Une fenêtre sur la route', 'J’aimerais voir la route sans être dessus. Une chambre haute, si possible. Je veux regarder si je passe.', better(3, 'au chalet-hôtel', 'hebergement'), 'Je ne suis pas passée. Une chèvre, oui. J’ai dormi onze heures. Cela ne m’était pas arrivé depuis Oslo.'],
      ['Ceux qui restent', 'Je connais mille personnes qui partent. Je voudrais rencontrer ceux qui restent. Fais-les venir, un jour, tous ensemble.', crowd(180), 'On m’a demandé d’où je venais. Puis on m’a demandé quand je rentrais. J’ai répondu : « Tout à l’heure. » Et j’ai montré le parc.'],
      ['Le bout du rond', 'J’ai compris la route. Un rond n’a pas de fin, alors on choisit. Je veux choisir après la plus belle descente de l’île.', combos(4), 'J’ai posé mon vélo contre la caisse. Dernière phrase du livre : « Le tour du monde faisait donc quarante mètres de plus que je ne croyais. »'],
    ],
    star11: [ // Nour et l'horloge des marées
      ['La montre à coquillages', 'Au port, une vieille horloge donne l’heure des marées. Elle s’est arrêtée. Pour l’atteindre, il faut marcher sur douze pieux. Entraînons-nous.', tech(4), 'Douze pieux, zéro bain. J’ai ouvert le boîtier. Un crabe y vivait. Il avait remplacé un ressort, et plutôt bien.'],
      ['Du laiton et du sel', 'Tout est rongé. Je dois retailler sept roues dentées. J’en ai une seule comme modèle, et elle est de mauvaise humeur.', better(3, 'à l’atelier', 'atelier'), 'Sept roues, soixante-dix-sept dents. Ta mécano et moi n’avons pas parlé pendant six heures. Ce fut très intime.'],
      ['L’eau n’attend pas', 'La marée ne freine jamais. Moi, toujours. Pour régler cette horloge, je dois sentir ce que c’est, une chose qui coule. Pas de cailloux, cette fois.', flow(8), 'J’ai coulé. Du haut en bas, sans un coup de frein. J’ai compris la marée. Elle ne se presse pas, elle ne s’arrête pas, c’est tout.'],
      ['Pleine mer', 'Elle marche. Je voudrais la mettre en route avec un départ de course, à la minute exacte de la pleine mer.', run(5), 'La mer était à l’heure. L’horloge aussi. Moi, je suis partie avec quatre secondes de retard : je regardais. Je ne les rattraperai pas. Je les garde.'],
    ],
    star12: [ // Iñaki et la chanson du volcan
      ['Une note très basse', 'Le volcan chante. Très bas. Ma sœur dit que j’invente. Pour l’écouter, il me faut une piste sans une seule fausse note.', clean(90), 'Je l’ai eu, au troisième virage : un « hmm » très long. Comme quelqu’un qui va dire oui.'],
      ['La cascade fait la voix', 'Il a la basse, la cascade a la voix. Il manque le rythme. Je propose qu’on le fasse avec les roues.', combos(3), 'Une bosse, un virage, un saut, et le volcan dessous. Maialen a dit : « Ah. Oui. Là, je l’entends. » J’attendais cela depuis mardi.'],
      ['Le chœur', 'Les enfants d’ici connaissent un vieux chant sur le volcan. Ils veulent bien nous l’apprendre, si on leur apprend à rouler.', better(3, 'à l’école VTT', 'ecole'), 'Le chant a neuf couplets. Le huitième parle de quelqu’un qui descend sans voir et qui n’a pas peur. Il a deux cents ans, ce couplet.'],
      ['Chanter au volcan', 'Ce soir, on le lui chante. Lui dessous, la cascade à gauche, les roues au milieu. Quelques lampes pour ceux qui ont besoin de voir.', light(3), 'À la fin, il y a eu un silence, et le sol a fait « hmm ». Tout le monde l’a entendu. TOUT LE MONDE. Maialen m’a demandé pardon.'],
    ],
    star13: [ // Fatou et la bouteille à la mer
      ['Sans timbre', 'J’ai trouvé une bouteille sur la plage. Dedans, un mot : « À qui la trouvera : dites-moi si le monde est grand. » Pas d’adresse. On va demander aux gens.', crowd(150), 'Cent cinquante réponses ! « Oui », « Ça dépend du vélo », « Demandez à ma belle-mère ». Il faut les porter à quelqu’un. Mais à qui ?'],
      ['Laver l’indice', 'Il y avait du sable bleu au fond de la bouteille. Et sur mes roues, ce matin, le même sable. J’ai besoin d’eau claire pour comparer.', better(3, 'à la station de lavage', 'lavage'), 'Le même ! Il vient d’une petite anse, de l’autre côté. La bouteille n’a jamais quitté l’île. Elle a fait le tour. Cela m’arrive aussi.'],
      ['L’autre côté', 'Quelqu’un, à trois kilomètres d’ici, croit écrire au bout du monde. Je veux arriver là-bas avec un grand sourire. Tu as une piste pour ça ?', fun(70), 'Une fille de neuf ans. Elle a regardé le paquet de réponses, puis elle a dit : « Alors il est grand, et il est à côté. »'],
      ['Tournée générale', 'Elle veut devenir coursière. Sa première livraison, c’est aujourd’hui : une invitation pour chaque visiteur. Il faut que la journée soit belle.', happy(90), 'La dernière invitation était pour moi. Dessus : « Merci d’avoir fait le tour. » Je l’ai rangée dans la poche où il n’y a jamais rien.'],
    ],
    star14: [ // Wassim et le fil du grand-père
      ['Le pied marin', 'Mon grand-père a tendu un fil entre deux bateaux, un jour, pour faire rire un port. Je cherche ce port. En attendant, je m’assouplis.', better(2, 'au pumptrack', 'pumptrack'), 'C’est ici ! Un pêcheur m’a montré l’anneau, sur le quai. Il était petit, il a ri. Il rit encore.'],
      ['Tomber à l’eau', 'Je veux refaire la traversée. Je vais donc tomber, beaucoup. L’eau est froide et les poissons sont moqueurs. Commençons au sec.', build('Avoir l’airbag et le poste de secours', 'airbag', 'secours'), 'Trente chutes. La trentième était si jolie que l’on m’a demandé de la refaire. J’ai refusé : elle était improvisée.'],
      ['Des planches, puis un fil', 'Le fil, c’est une planche qui a tout perdu, sauf l’essentiel. Allons-y par étapes : large, étroit, très étroit.', tech(6), 'J’ai traversé la dernière en fermant un œil. Puis l’autre. J’ai vu mon grand-père. Il me disait de rentrer le ventre.'],
      ['Entre deux bateaux', 'C’est demain. Tout le port sera là. Je voudrais que ta piste arrive avec moi, déguisée, dans toutes ses formes.', mix(8), 'J’ai traversé. Au milieu, j’ai fait semblant de tomber, comme lui. Un enfant a ri plus fort que les autres. Dans soixante ans, il montrera l’anneau.'],
    ],
  },
}
