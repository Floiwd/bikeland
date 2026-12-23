// Histoires des riders stars : quatre chapitres chacune, puis la star devient ambassadrice du parc.
import { COMBOS, PISTES, STYLE, type BuildingId, type Style } from '../data'
import type { GameState } from '../state'
import { isBuilt, pisteCombos, pisteFun } from '../sim'
import { applyOutcome, type Outcome } from './dilemmas'
import { addJournal, count, spoken } from './state'

export interface Chapter {
  title: string
  say: string // ce que la star demande
  goal: string // l'objectif en clair
  progress: (s: GameState) => [number, number]
  thanks: string // sa réaction quand c'est fait
  out: Outcome
}

// ---------- Objectifs mesurables, partagés avec les chroniques ----------
const open = (s: GameState) => PISTES.filter((p) => s.pistes[p.id].open)
export const placed = (s: GameState) => open(s).flatMap((p) => s.pistes[p.id].slots.filter(Boolean) as string[])
export const cap = (n: number, max: number): [number, number] => [Math.min(max, Math.floor(n)), max]
export const styleCount = (st: Style, max: number) => (s: GameState) => cap(placed(s).filter((e) => STYLE[e] === st).length, max)
export const bestFun = (max: number) => (s: GameState) => cap(Math.max(0, ...open(s).map((p) => pisteFun(s, p.id))), max)
export const kinds = (max: number) => (s: GameState) => cap(new Set(placed(s)).size, max)
export const named = (max: number) => (s: GameState) =>
  cap(open(s).flatMap((p) => pisteCombos(s, p.id)).filter((c) => COMBOS.some((x) => x.name === c.name)).length, max)
export const hasCombo = (name: string) => (s: GameState) => cap(open(s).some((p) => pisteCombos(s, p.id).some((c) => c.name === name)) ? 1 : 0, 1)
export const has = (...ids: BuildingId[]) => (s: GameState) => cap(ids.filter((b) => isBuilt(s, b)).length, ids.length)
export const upgraded = (b: BuildingId, max: number) => (s: GameState) => cap(isBuilt(s, b) ? Object.values(s.buildings[b].levels).reduce((a, n) => a + n, 0) : 0, max)
export const minCond = (max: number) => (s: GameState) => cap(Math.min(100, ...open(s).map((p) => s.pistes[p.id].cond)), max)
export const riders = (max: number) => (s: GameState) => cap(Math.max(s.today.riders, s.lastDay?.riders ?? 0), max)
export const daySat = (max: number) => (s: GameState) => cap(s.lastDay?.satisfaction ?? 0, max)
export const races = (max: number) => (s: GameState) => cap(s.content.counters.races ?? 0, max)
export const lit = (max: number) => (s: GameState) => cap(open(s).filter((p) => s.pistes[p.id].lit).length, max)
export const fullPistes = (max: number) => (s: GameState) => cap(open(s).filter((p) => s.pistes[p.id].slots.every(Boolean)).length, max)
export const openCount = (max: number) => (s: GameState) => cap(open(s).length, max)

export const STORIES: Record<string, Chapter[]> = {
  // Léa Morin, descente, 24 ans : revient de blessure
  star1: [
    { title: 'Le poignet de Léa', say: 'Je reprends après six mois de plâtre. Il me faut une piste propre, sans mauvaise surprise.', goal: 'Toutes les pistes ouvertes à 80 % d’état', progress: minCond(80), thanks: 'Pas une ornière. J’ai descendu les yeux grands ouverts, et je n’ai pas eu peur.', out: { gems: 5, sat: [3, 3] } },
    { title: 'Reprendre confiance', say: 'Mon kiné dit doucement. Moi je dis : des virages, plein de virages.', goal: 'Installer 5 éléments de flow', progress: styleCount('flow', 5), thanks: 'Mon poignet a tenu. Mon kiné a vu la vidéo, il ne me parle plus.', out: { gems: 8, demand: [10, 3] } },
    { title: 'La ligne de retour', say: 'Maintenant je veux aller vite. Vraiment vite. Tu me construis de quoi ?', goal: 'Une piste à 60 de fun', progress: bestFun(60), thanks: 'Quatre secondes de mieux qu’avant ma chute. Quatre !', out: { gems: 12, demand: [15, 4] } },
    { title: 'Dossard 24', say: 'J’ai été sélectionnée. Je veux que ma dernière course avant le départ soit ici, chez toi.', goal: 'Organiser 3 compétitions', progress: races(3), thanks: 'Deuxième en coupe du monde ! Sur le podium, je portais la casquette de ton parc.', out: { gems: 25, rep: 8, demand: [25, 5] } },
  ],
  // Gus Barbier, légende du freeride, 58 ans : transmettre
  star2: [
    { title: 'Le vieux et les planches', say: 'Dans les années 90, on clouait nos passerelles nous-mêmes. Montre-moi que l’art n’est pas mort.', goal: 'Installer 3 éléments techniques', progress: styleCount('technique', 3), thanks: 'Ça grince comme il faut. J’ai rajeuni de trente ans, mes genoux de deux.', out: { gems: 5, sat: [3, 3] } },
    { title: 'La fourche de 1996', say: 'Ma vieille fourche a rendu l’âme. Un vrai atelier, avec quelqu’un qui aime les antiquités, tu as ça ?', goal: 'Faire 2 améliorations à l’atelier', progress: upgraded('atelier', 2), thanks: 'Ressuscitée. Ta mécano a refusé que je la jette, elle a bien fait.', out: { gems: 8, rep: 4 } },
    { title: 'Des gamins à lancer', say: 'Je n’ai jamais eu de moniteur. Eux, ils devraient en avoir un. J’irai donner des cours s’il y a une école.', goal: 'Construire l’école VTT', progress: has('ecole'), thanks: 'Une petite de neuf ans m’a corrigé sur ma position. Elle avait raison.', out: { gems: 12, demand: [15, 4] } },
    { title: 'La dernière ligne', say: 'Avant de raccrocher, je veux rouler une ligne dont on parlera encore quand je ne serai plus là.', goal: 'Réussir une « Ligne de rêve »', progress: hasCombo('Ligne de rêve'), thanks: 'C’était elle. Je garde mon casque quand même, on ne sait jamais.', out: { gems: 25, rep: 8, sat: [6, 8] } },
  ],
  // Théo Rossi, slopestyle, 17 ans : convaincre ses parents
  star3: [
    { title: 'Passe ton bac d’abord', say: 'Mes parents veulent bien que je vienne, si je peux m’entraîner sans voler à six mètres. Un pumptrack ?', goal: 'Construire le pumptrack', progress: has('pumptrack'), thanks: 'Trois heures dessus. J’ai même révisé l’histoire dans la file d’attente.', out: { gems: 5, sat: [3, 3] } },
    { title: 'Prendre l’air', say: 'Bon. Trois heures de bosses, c’est bien. Des sauts, c’est mieux. Ne dis rien à ma mère.', goal: 'Installer 4 sauts', progress: styleCount('saut', 4), thanks: 'Premier backflip posé ! Ma mère l’a vu en direct. Elle a crié, mais de joie, je crois.', out: { gems: 8, demand: [12, 3] } },
    { title: 'Le poste de secours', say: 'Papa est pompier. Il dit qu’il dormira mieux si tes secouristes sont bien équipés.', goal: 'Faire 3 améliorations au poste de secours', progress: upgraded('secours', 3), thanks: 'Il a inspecté le poste pendant une heure. Il veut y travailler l’été prochain.', out: { gems: 12, rep: 5 } },
    { title: 'Résultats', say: 'J’ai mon bac ! Mention passable, saut mention très bien. On fête ça avec une vraie ligne complète ?', goal: 'Aménager entièrement 2 pistes', progress: fullPistes(2), thanks: 'Mon premier contrat pro, signé sur le parking. Mes parents pleuraient, moi aussi un peu.', out: { gems: 25, demand: [25, 6] } },
  ],
  // Claire Vidal, championne d'enduro, 44 ans : créer une étape
  star4: [
    { title: 'Reconnaissance', say: 'Je cherche une étape pour mon enduro. Il me faut au moins trois pistes différentes.', goal: 'Ouvrir 3 pistes', progress: (s) => cap(open(s).length, 3), thanks: 'Du dénivelé, du caractère, une navette à l’heure. Je note ton nom au stylo, pas au crayon.', out: { gems: 5, rep: 3 } },
    { title: 'L’intendance', say: 'Une course, c’est 5 % de vélo et 95 % de sandwichs. Tu peux nourrir et réparer tout ce monde ?', goal: 'Avoir café, snack et atelier', progress: has('cafe', 'snack', 'atelier'), thanks: 'Le café est bon et les clés de 5 sont rangées. Tu n’imagines pas comme c’est rare.', out: { gems: 8, sat: [4, 4] } },
    { title: 'Test grandeur nature', say: 'Deux cents personnes d’un coup. Si ton parc tient, je te confie l’étape.', goal: 'Accueillir 200 riders en une journée', progress: riders(200), thanks: 'Personne n’a attendu plus que de raison. J’ai pourtant cherché la petite bête.', out: { gems: 12, demand: [15, 4] } },
    { title: 'L’étape Vidal', say: 'La date est posée. Je veux que les concurrents repartent avec le sourire, même les derniers.', goal: 'Finir une journée à 90 % de satisfaction', progress: daySat(90), thanks: 'La lanterne rouge m’a serrée dans ses bras. L’étape est à toi pour les dix ans à venir.', out: { gems: 25, rep: 8, demand: [20, 8] } },
  ],
  // Malik Diallo, créateur de pistes et vidéaste, 31 ans : un film
  star5: [
    { title: 'Repérages', say: 'Je prépare un film sur les petits parcs qui montent. Pour l’image, il me faut de la variété.', goal: 'Installer 6 éléments différents', progress: kinds(6), thanks: 'Chaque virage raconte quelque chose. J’ai rempli deux cartes mémoire.', out: { gems: 5, demand: [10, 3] } },
    { title: 'Heure bleue', say: 'La nuit, tout devient cinéma. Tu m’allumes une piste ?', goal: 'Éclairer une piste', progress: lit(1), thanks: 'Les lampes, la poussière, les ombres… Je n’ai rien eu à retoucher.', out: { gems: 8, sat: [4, 4] } },
    { title: 'L’art de l’enchaînement', say: 'Un bon film, c’est comme une bonne piste : tout est dans les transitions.', goal: 'Réunir 4 combos nommés sur tes pistes', progress: named(4), thanks: 'Plan-séquence d’une minute trente, sans coupure. Mon monteur est au chômage.', out: { gems: 12, demand: [15, 4] } },
    { title: 'Avant-première', say: 'Le film est prêt. Il parle de toi, du parc et de tous ceux qui le font vivre. On le lance ensemble ?', goal: 'Construire et améliorer 2 fois le bureau marketing', progress: upgraded('bureau', 2), thanks: 'Prix du public au festival de Banff ! Les gens demandent où se trouve « le parc du film ».', out: { gems: 25, demand: [30, 8] } },
  ],
  // Yuna Sato, cross-country, 26 ans : un club
  star6: [
    { title: 'Loin de la maison', say: 'Je m’installe dans la région et je ne connais personne. Un endroit où s’asseoir après l’effort, ce serait bien.', goal: 'Faire 2 améliorations au café', progress: upgraded('cafe', 2), thanks: 'J’ai rencontré quatre personnes et un chien. Je reviens demain.', out: { gems: 5, sat: [3, 3] } },
    { title: 'Le club du mardi', say: 'Nous sommes huit maintenant. Huit vélos pleins de boue, et un seul tuyau d’arrosage chez moi.', goal: 'Construire la station de lavage', progress: has('lavage'), thanks: 'Mon propriétaire te remercie personnellement.', out: { gems: 8, rep: 4 } },
    { title: 'Tout le monde vient', say: 'Le club ouvre ses portes : enfants, grands-parents, débutants. Il faut de quoi s’installer.', goal: 'Avoir toilettes, aire de pique-nique et location', progress: has('toilettes', 'piquenique', 'location'), thanks: 'Une dame de 78 ans a fait la piste verte. Deux fois. Elle s’est inscrite.', out: { gems: 12, demand: [15, 4] } },
    { title: 'Cent vélos', say: 'Je rêve d’une sortie de club immense, avec tout le village. Tu crois que c’est possible ?', goal: 'Accueillir 300 riders en une journée', progress: riders(300), thanks: 'Au départ, je ne voyais plus la fin de la file. Je suis chez moi, maintenant.', out: { gems: 25, sat: [8, 8] } },
  ],
  // Marguerite Lenoir, 67 ans : apprendre à son âge
  star7: [
    { title: 'La première verte', say: 'J’ai passé quarante ans à dire aux autres d’essayer. Ma fille m’a répondu : « Et toi, maman ? » Il me faut une piste douce et complète.', goal: 'Aménager entièrement 1 piste', progress: fullPistes(1), thanks: 'Je suis tombée deux fois et j’ai ri trois fois. Le compte est bon.', out: { gems: 5, sat: [3, 3] } },
    { title: 'Des cours, à mon âge', say: 'Le moniteur a l’âge de mes anciens élèves. C’est d’ailleurs l’un d’eux. Donnez-lui de meilleurs moyens.', goal: 'Faire 2 améliorations à l’école VTT', progress: upgraded('ecole', 2), thanks: 'Il m’a mis un 14. Je lui avais mis 9, en 2004. Il n’a rien oublié.', out: { gems: 8, rep: 4 } },
    { title: 'Le club des grands débutants', say: 'J’ai parlé de tout cela à la bibliothèque. Nous sommes vingt-six, et il nous faudra des vélos. Et une bonne assise.', goal: 'Faire 3 améliorations à la location', progress: upgraded('location', 3), thanks: 'Vingt-six casques, trois hanches neuves, zéro abandon.', out: { gems: 12, demand: [15, 4] } },
    { title: 'La bleue de Marguerite', say: 'Aujourd’hui je descends la bleue, seule, devant tout le monde. Il faut que la journée soit belle pour chacun.', goal: 'Finir une journée à 85 % de satisfaction', progress: daySat(85), thanks: 'Ma fille filmait, elle pleurait, on ne voit rien sur la vidéo. C’est la plus belle.', out: { gems: 25, rep: 8, sat: [6, 6] } },
  ],
  // Capucine Petit, pumptrack, 11 ans : trop petite pour la course
  star8: [
    { title: 'Un mètre trente-huit', say: 'Je gagne tout au pumptrack, sauf qu’on me dit toujours que je suis trop petite pour le reste. On commence par le pumptrack ?', goal: 'Faire 2 améliorations au pumptrack', progress: upgraded('pumptrack', 2), thanks: 'J’ai fait onze tours sans pédaler ! Mon frère en a fait deux. Il a quinze ans.', out: { gems: 5, sat: [3, 3] } },
    { title: 'La récré', say: 'Toute ma classe veut venir. La maîtresse aussi, mais elle dit que c’est pour surveiller.', goal: 'Construire le parc enfants', progress: has('parcenfants'), thanks: 'La maîtresse a fait le grand toboggan quatre fois. Pour surveiller.', out: { gems: 8, demand: [12, 4] } },
    { title: 'Apprendre à voler', say: 'Maman veut bien les sauts si j’atterris sur du mou. Vous avez du mou ?', goal: 'Construire l’airbag de saut', progress: has('airbag'), thanks: 'Mon premier 360 ! J’ai perdu une dent dedans, mais elle bougeait déjà.', out: { gems: 12, sat: [5, 4] } },
    { title: 'Dossard 138', say: 'Le règlement dit douze ans. J’en ai douze samedi. On fait une course samedi ?', goal: 'Organiser 5 compétitions', progress: races(5), thanks: 'Quatrième ! Contre des grands ! La médaille en chocolat, je l’ai mangée sur le podium.', out: { gems: 25, demand: [25, 6] } },
  ],
  // Samuel Costa, descente handisport, 35 ans : un parc pour tous
  star9: [
    { title: 'Une jambe en carbone', say: 'J’ai perdu une jambe en intervention, j’étais pompier. L’autre a gardé le goût de la vitesse. Montre-moi une piste nette, je m’occupe du reste.', goal: 'Toutes les pistes ouvertes à 85 % d’état', progress: minCond(85), thanks: 'Propre, lisible, rapide. Ma prothèse a demandé une deuxième descente.', out: { gems: 5, rep: 3 } },
    { title: 'Le bon réglage', say: 'Ma prothèse se règle comme une fourche. Il me faut un atelier qui n’ait pas peur de l’inhabituel.', goal: 'Faire 4 améliorations à l’atelier', progress: upgraded('atelier', 4), thanks: 'Ta mécano a gagné deux millimètres là où trois spécialistes avaient renoncé.', out: { gems: 8, sat: [4, 4] } },
    { title: 'Monter comme tout le monde', say: 'Mes copains du club roulent en fauteuil tout-terrain. En bas, tout va bien. C’est monter qui coince.', goal: 'Construire la télécabine', progress: has('telecabine'), thanks: 'Six fauteuils au sommet, au coucher du soleil. Personne n’a eu besoin d’être porté.', out: { gems: 14, demand: [15, 5] } },
    { title: 'Le casque du pompier', say: 'Je vise le titre mondial. Mon dernier entraînement, je le fais ici, sur ta ligne la plus engagée.', goal: 'Une piste à 80 de fun', progress: bestFun(80), thanks: 'Champion du monde. Mon ancienne caserne a fait sonner la sirène. Je crois que tu l’as entendue.', out: { gems: 25, rep: 10, demand: [20, 6] } },
  ],
  // Solveig Dahl, grandes traversées, 39 ans : s'arrêter quelque part
  star10: [
    { title: 'Onze mille kilomètres', say: 'Je viens du cap Nord, à vélo. Je repars demain matin. Vous auriez un coin pour planter une tente ?', goal: 'Construire le camping', progress: has('camping'), thanks: 'J’ai dormi quatorze heures. Je repartirai plutôt après-demain.', out: { gems: 5, sat: [3, 3] } },
    { title: 'Un vrai repas', say: 'Depuis Oslo, je mange des pâtes froides dans une gourde. Surprenez-moi.', goal: 'Faire 3 améliorations au snack', progress: upgraded('snack', 3), thanks: 'J’ai pleuré devant une assiette de frites. Le cuisinier aussi. Je repars lundi.', out: { gems: 8, rep: 4 } },
    { title: 'Le carnet mouillé', say: 'Mon carnet de voyage a pris l’eau dans les Vosges. Vingt pays à recopier. Il me faudrait une table et un toit, quelques semaines.', goal: 'Faire 3 améliorations au chalet-hôtel', progress: upgraded('hebergement', 3), thanks: 'Vingt pays recopiés. Le chapitre sur ton parc est le plus long. Je repars au printemps.', out: { gems: 12, demand: [15, 5] } },
    { title: 'La dernière étape', say: 'Le livre est fini. Il manque une fin. Je crois que je cherche un endroit où toutes les routes arrivent.', goal: 'Ouvrir toutes les pistes', progress: openCount(PISTES.length), thanks: 'Dernière phrase du livre : « Puis j’ai posé mon vélo contre la caisse, et je l’y ai laissé. »', out: { gems: 25, rep: 8, demand: [20, 8] } },
  ],
  // Nour Haddad, trial, horlogère, 29 ans : lâcher les freins
  star11: [
    { title: 'Au millimètre', say: 'Je répare des montres, et le soir je saute de caillou en caillou sans poser le pied. Il me faut des obstacles, des vrais, et du silence.', goal: 'Installer 4 éléments techniques', progress: styleCount('technique', 4), thanks: 'Onze minutes sans poser le pied. J’ai entendu mon cœur. Il est réglé un peu vite.', out: { gems: 5, sat: [3, 3] } },
    { title: 'Un ressort fatigué', say: 'Mon frein arrière grince en fa. Je peux le démonter, mais pas sur un comptoir de caisse. Votre atelier a une bonne lampe ?', goal: 'Faire 3 améliorations à l’atelier', progress: upgraded('atelier', 3), thanks: 'Ta mécano et moi, nous avons parlé de vis pendant deux heures. Des vis de quatre. Ce fut une très belle soirée.', out: { gems: 8, rep: 4 } },
    { title: 'La seconde qui dépasse', say: 'Je vais vous avouer une chose. Je ne sais pas rouler vite. Dès que ça file, je freine. Il me faudrait une piste qui donne envie de ne plus compter.', goal: 'Installer 8 éléments de flow', progress: styleCount('flow', 8), thanks: 'J’ai lâché les freins dans le quatrième virage. J’ai crié. Je ne savais pas que j’avais cette voix-là.', out: { gems: 12, sat: [6, 5] } },
    { title: 'Départ à l’heure', say: 'Je me suis inscrite à une descente. Moi. Une course où il faut aller vite. J’ai réglé l’horloge du départ moi-même, au cas où.', goal: 'Organiser 7 compétitions', progress: races(7), thanks: 'Dernière. Et je n’ai jamais été aussi contente. L’horloge, elle, était parfaite.', out: { gems: 25, rep: 6, demand: [20, 5] } },
  ],
  // Iñaki Etxeberria, malvoyant, 42 ans : descendre à l'oreille, guidé par la clochette de sa sœur Maialen
  star12: [
    { title: 'La clochette de Maialen', say: 'Je ne vois plus depuis mes trente ans. Ma sœur roule devant avec une clochette, et je la suis. Une piste propre, pour moi, c’est une phrase sans faute.', goal: 'Toutes les pistes ouvertes à 90 % d’état', progress: minCond(90), thanks: 'Pas une faute. Maialen a pris un virage trop large. Je l’ai entendu, je le lui rappellerai longtemps.', out: { gems: 5, sat: [4, 3] } },
    { title: 'La piste en musique', say: 'Une bosse, puis un virage, puis une bosse : c’est un refrain. Quand les éléments vont bien ensemble, je connais la piste par cœur au deuxième passage.', goal: 'Réunir 3 combos nommés sur tes pistes', progress: named(3), thanks: 'Je l’ai chantée toute la soirée. Maialen m’a demandé d’arrêter. Le camping m’a demandé de continuer.', out: { gems: 8, demand: [12, 3] } },
    { title: 'Les yeux des autres', say: 'On me demande toujours comment je fais. Venez, je vous montre. Un bandeau, une clochette, et une école avec des moniteurs patients.', goal: 'Faire 3 améliorations à l’école VTT', progress: upgraded('ecole', 3), thanks: 'Quarante personnes avec un bandeau, sur l’herbe, au pas. Elles riaient toutes. Puis elles ont écouté.', out: { gems: 12, rep: 6 } },
    { title: 'À égalité', say: 'J’ai une idée. Une descente, le soir, lampes éteintes, chacun derrière une clochette. Pour une fois, c’est moi qui guide.', goal: 'Éclairer 3 pistes', progress: lit(3), thanks: 'On a tout éteint au signal. Vingt clochettes dans le noir. En bas, quelqu’un pleurait, et c’était de joie, je m’y connais.', out: { gems: 25, rep: 8, sat: [6, 6] } },
  ],
  // Fatou Ndiaye, coursière, 28 ans : elle livre tout le monde, et personne ne la livre
  star13: [
    { title: 'Remise en main propre', say: 'J’ai un paquet pour quelqu’un qui sera chez toi un jour de monde. On m’a seulement dit : « Un casque et un grand sourire. » Il me faut une foule.', goal: 'Accueillir 150 riders en une journée', progress: riders(150), thanks: 'J’ai demandé à quatre-vingt-dix sourires. C’était le quatre-vingt-onzième. Dans le paquet, il y avait une lettre.', out: { gems: 5, demand: [10, 3] } },
    { title: 'Dix ans de poussière', say: 'Mon vélo a trente mille kilomètres de ville sur le dos. Je voudrais le voir propre, une fois. Je ne sais plus de quelle couleur il est.', goal: 'Faire 3 améliorations à la station de lavage', progress: upgraded('lavage', 3), thanks: 'Jaune ! Il est jaune ! J’ai cru pendant dix ans que j’avais un vélo gris.', out: { gems: 8, sat: [4, 4] } },
    { title: 'Le chemin le plus long', say: 'Toute l’année, je cherche le trajet le plus court. Fais-moi une piste que je n’aurai pas envie de finir.', goal: 'Une piste à 70 de fun', progress: bestFun(70), thanks: 'Je me suis arrêtée au milieu, exprès. Dix minutes. Mon téléphone a sonné et je l’ai laissé sonner.', out: { gems: 12, demand: [14, 5] } },
    { title: 'Destinataire : Fatou', say: 'Deux cents colis par semaine, et jamais un seul à mon nom. Ce n’est pas un reproche. Je voudrais juste voir une journée où tout le monde est content.', goal: 'Finir une journée à 90 % de satisfaction', progress: daySat(90), thanks: 'Un paquet m’attendait à la caisse. À MON NOM. Une sonnette, et la signature de tout le parc. J’ai signé le bon sans rien voir, à cause des larmes.', out: { gems: 25, rep: 8, demand: [18, 7] } },
  ],
  // Wassim Belkacem, équilibriste de cirque, 33 ans : retrouver l'envie après une chute, et apprendre aux autres à tomber
  star14: [
    { title: 'La deuxième roue', say: 'J’ai grandi sur un monocycle. Un vélo, pour moi, c’est du luxe : deux roues, un guidon, des freins ! Il me faut un endroit doux pour faire connaissance.', goal: 'Faire 2 améliorations au pumptrack', progress: upgraded('pumptrack', 2), thanks: 'On s’est bien entendus. La roue avant veut toujours passer la première, je la laisse faire.', out: { gems: 5, sat: [3, 3] } },
    { title: 'Savoir tomber', say: 'L’an dernier, je suis tombé du fil. Rien de cassé, sauf l’envie. J’aimerais retrouver le bon côté de la chute. Il me faut du mou, et quelqu’un avec des pansements.', goal: 'Avoir l’airbag et le poste de secours', progress: has('airbag', 'secours'), thanks: 'Vingt-deux chutes dans la journée. À la dernière, je riais avant de toucher la toile. La voilà, l’envie.', out: { gems: 8, rep: 4 } },
    { title: 'Le fil', say: 'Je veux remonter. Pas à dix mètres, pas encore. Des planches étroites, des rochers, tout ce qui oblige à regarder loin devant.', goal: 'Installer 6 éléments techniques', progress: styleCount('technique', 6), thanks: 'J’ai regardé loin. J’ai vu le bout de la planche, puis le bout du parc, puis ma troupe, qui était venue sans me le dire.', out: { gems: 12, sat: [6, 5] } },
    { title: 'Le grand numéro', say: 'Un spectacle, ici, sur les pistes. Un numéro par élément, un artiste sur chacun, et moi au milieu, sur une seule roue. Tu as assez de décors ?', goal: 'Installer 8 éléments différents', progress: kinds(8), thanks: 'Je suis tombé au salut final, devant tout le monde. Ovation. Personne n’a su si c’était prévu. Même pas moi.', out: { gems: 25, rep: 8, demand: [18, 6] } },
  ],
}

const step = (s: GameState, id: string) => s.content.stories[id] ?? 0
export const storyStep = step
export const storyStarted = (s: GameState, id: string) => !!s.stars[id]?.visits
export const currentChapter = (s: GameState, id: string): Chapter | undefined => (storyStarted(s, id) ? STORIES[id]?.[step(s, id)] : undefined)
export const isAmbassador = (s: GameState, id: string) => step(s, id) >= (STORIES[id]?.length ?? Infinity)
export function chapterReady(s: GameState, id: string): boolean {
  const c = currentChapter(s, id)
  if (!c) return false
  const [a, b] = c.progress(s)
  return a >= b
}
export const storiesReady = (s: GameState) => Object.keys(STORIES).filter((id) => chapterReady(s, id)).length

/** Termine le chapitre en cours et donne la récompense. */
export function finishChapter(s: GameState, id: string, name: string): Chapter | null {
  const c = currentChapter(s, id)
  if (!c || !chapterReady(s, id)) return null
  applyOutcome(s, c.out, c.title)
  s.content.stories[id] = step(s, id) + 1
  count(s, 'chapters')
  addJournal(s, `${name} : ${c.title}`, spoken(c.thanks), 'portraits/' + id)
  return c
}
