// Les retrouvailles de « Ta descente » : deux autres scènes par animal, une fois qu'on a su le croiser. Il se souvient de toi.
// Même règle que dans encounters.ts : la bonne réponse doit se déduire de l'indice. Tout nouvel animal doit avoir ses deux scènes (testé).
import type { Encounter } from './encounters'

type Scene = Pick<Encounter, 'clue' | 'lines' | 'right' | 'good' | 'bad'>
const b = (clue: string, lines: [string, string, string], right: 0 | 1 | 2, good: string, bad: string): Scene => ({ clue, lines, right, good, bad })

export const AGAIN: Record<string, [Scene, Scene]> = {
  // Alpes
  marmotte: [
    b('Elle te reconnaît et siffle deux fois. Elle fixe le ciel : une grande ombre tourne au-dessus.', ['S’arrêter pour qu’elle rentre au terrier', 'Lui faire coucou', 'Accélérer vers elle'], 0, 'Elle file sous terre. L’aigle repart bredouille et te fait la tête.', 'Elle a dû plonger dans ton sac. Il y fait chaud, elle y a pris goût.'),
    b('Elle s’est endormie en plein soleil, sur le côté gauche, le ventre en l’air. L’autre côté est libre.', ['Passer à gauche', 'La réveiller pour son bien', 'Passer à droite, sans bruit'], 2, 'Elle a remué une patte. Dans son rêve, tu étais une carotte.', 'Réveil en sursaut, sifflet général. Toute la montagne sait que c’est toi.'),
  ],
  chamois: [
    b('Il t’attend en haut d’un raidillon. Il descend trois mètres, remonte, te regarde. Il montre la ligne.', ['Couper tout droit', 'Prendre la même ligne que lui', 'Descendre à pied'], 1, 'C’était la bonne ligne. Il hoche la tête, professeur satisfait.', 'Il a recommencé la démonstration, plus lentement. C’était vexant.'),
    b('Tout un groupe traverse, un par un. Il en est passé six. Un septième arrive en courant.', ['Le laisser rejoindre les autres', 'Passer avant lui', 'Compter à voix haute'], 0, 'Le retardataire passe, très gêné. On a tous connu ça.', 'Il s’est retrouvé seul de ton côté. Il t’a regardé comme on regarde un train raté.'),
  ],
  ecureuil: [
    b('Il enterre une noisette au milieu de la ligne, et surveille à droite, à gauche. Il ne t’a pas vu.', ['Rouler sur la noisette', 'Lui dire où tu la cacherais', 'Faire un détour, l’air de rien'], 2, 'Le secret est gardé. Il l’a déjà oublié lui-même.', 'Tu connais la cachette. Il va falloir qu’il déménage tout.'),
    b('Il est sur une branche et jette des pommes de pin. Toujours au même endroit, toutes les trois secondes.', ['Passer juste après une pomme de pin', 'Passer en levant les bras', 'Attendre dessous'], 0, 'Une, deux, trois, tu passes. Il applaudit. Une pomme de pin lui échappe.', 'Toc, sur le casque. Il a marqué un point, il tient le compte.'),
  ],
  blaireau: [
    b('Il fait le ménage : de la terre vole en arrière, loin, toujours par la gauche du terrier.', ['Passer à gauche', 'Passer à droite', 'Lui proposer un balai'], 1, 'Pas un grain. Il finit son couloir et passe à la chambre.', 'Tu as reçu le salon entier. Il s’excuse, il attendait du monde.'),
    b('Il marche devant toi, au milieu, sans se presser. Vingt mètres plus loin, son sentier tourne.', ['Rouler doucement derrière lui', 'Le pousser du pneu', 'Le doubler dans l’herbe'], 0, 'Vingt mètres au pas, comme en procession. Puis il tourne et te salue.', 'Il s’est mis à marcher encore plus lentement. C’était possible.'),
  ],
  bouquetin: [
    b('Il est couché dans l’herbe, il rumine et regarde ailleurs. La piste est libre.', ['Passer calmement, sans s’arrêter', 'Baisser les yeux et attendre', 'Lui demander s’il va bien'], 0, 'Il ne reçoit pas aujourd’hui. Tu es passé comme un courant d’air bien élevé.', 'Tu as insisté. Il s’est levé. Il avait pourtant l’air bien, couché.'),
    b('Ils sont deux, face à face, et prennent leur élan. Tu es entre les deux.', ['Jouer l’arbitre', 'Reculer tout de suite', 'Avancer très lentement'], 1, 'Clac ! On l’a entendu jusqu’au snack. Tu étais bien placé : loin.', 'Tu as sauté dans le fossé au bon moment. Enfin, un peu après le bon moment.'),
  ],
  renard: [
    b('Il est assis devant un sac ouvert, l’air innocent. Il y a une étiquette : c’est le sac du snack.', ['Lui laisser le sac', 'Goûter aussi', 'Le ramasser et le rapporter'], 2, 'Le snack retrouve ses pains. Le renard en avait déjà trois d’avance.', 'Au snack, on cherche encore. Le renard, lui, digère.'),
    b('Il trottine, puis saute par-dessus une feuille morte. Une simple feuille. Il se retourne vers toi.', ['Rouler sur la feuille', 'Sauter la feuille, comme lui', 'Ramasser la feuille'], 1, 'Dessous, il y avait un trou. Il le savait. Vous formez une équipe.', 'Dessous, il y avait un trou. Il a fermé les yeux avant toi.'),
  ],
  marcassin: [
    b('Cette fois, ils sont huit, en file derrière la mère. Elle s’est arrêtée. Elle te regarde.', ['Passer entre deux petits', 'Rester loin et ne plus bouger', 'Compter les rayures de près'], 1, 'Elle a compté ses petits, puis elle t’a compté, toi. Tout le monde y est.', 'Tu as fait partie de la file un moment. Neuvième, derrière le plus lent.'),
    b('Il se roule dans une flaque, au milieu. La boue vole jusqu’aux arbres. Il va bientôt finir.', ['Traverser la flaque avec lui', 'Attendre qu’il ait fini son bain', 'Lui tendre une serviette'], 1, 'Il sort, s’ébroue de l’autre côté et s’en va, tout propre selon lui.', 'Vous êtes maintenant de la même couleur. Sa mère a hésité.'),
  ],
  hermine: [
    b('Elle passe et repasse très vite d’un tas de pierres à l’autre. Entre deux passages, trois secondes de calme.', ['Passer pendant le calme', 'Passer pendant qu’elle court', 'Démonter le tas de pierres'], 0, 'Tu passes pile au milieu. Elle reprend sa course, elle est en retard.', 'Elle t’a contourné, sauté par-dessus et doublé. Dans cet ordre.'),
    b('Elle est debout sur un caillou, à droite, toute droite. Elle fixe un trou au pied du caillou.', ['Passer à droite, pour voir', 'Regarder avec elle', 'Passer à gauche, en silence'], 2, 'Rien n’a bougé, sauf une moustache. La chasse continue.', 'Ce qui était dans le trou n’y est plus. Elle t’en parlera longtemps.'),
  ],
  // Canyon
  geocoucou: [
    b('Il file droit devant, puis freine des deux pattes au ras d’un nuage de poussière.', ['Freiner aussi', 'Profiter de l’élan', 'Fermer la bouche et foncer'], 0, 'Derrière la poussière, la piste tournait. Il est déjà reparti.', 'Derrière la poussière, il y avait un cactus. Il y est toujours, toi moins.'),
    b('Il court à côté de toi et regarde ta roue avant avec insistance. Elle fait « pschhh ».', ['Lui dire de se mêler de ses affaires', 'Accélérer avant que ça se vide', 'S’arrêter regarder ce pneu'], 2, 'Une épine. Tu la retires, tu regonfles, il repart. Service compris.', 'Tu as fini sur la jante. Il a couru à côté, sans un mot, jusqu’au bout.'),
  ],
  tatou: [
    b('Il creuse au bord gauche. Le tas de terre grandit, grandit, et déborde vers le milieu.', ['Serrer à gauche', 'Serrer à droite', 'Sauter le tas'], 1, 'Tu passes au large du chantier. Il ne porte pas de casque, il est le casque.', 'Tu as aplati son tas. Il l’a refait, exactement au même endroit.'),
    b('Il trottine dans ta direction, le nez au sol, sans rien voir. Il suit l’ornière, sagement.', ['Quitter l’ornière et la lui laisser', 'Rester dans l’ornière', 'Lui crier de lever la tête'], 0, 'Il passe sous ton nez, le sien par terre. Il n’a jamais su.', 'Vous vous êtes retrouvés nez à pneu. Il s’est roulé en boule, toi aussi.'),
  ],
  coyote: [
    b('Nouvelle pancarte : « Pont solide ». À côté, trois planches et beaucoup de ficelle.', ['Passer sur le pont, vite', 'Tester avec un pied', 'Passer à côté du pont'], 2, 'Le pont s’est écroulé tout seul, juste après. Le coyote a refait la pancarte.', 'La ficelle a tenu une seconde. Le coyote notait, avec un petit crayon.'),
    b('Il court après le géocoucou, droit vers toi, langue dehors. Le géocoucou te contourne par la gauche.', ['Ne plus bouger', 'Partir à gauche', 'Partir à droite, puis à gauche'], 0, 'L’un passe à gauche, l’autre à droite. Tu as vu passer dix ans de poursuite.', 'Tu as bougé. Le coyote aussi. Il s’est excusé, il avait la tête ailleurs.'),
  ],
  moufette: [
    b('Elle marche vers toi, queue basse, avec quatre petits en file. Elle est de très bonne humeur.', ['Se ranger et rester calme', 'Faire demi-tour en criant', 'Klaxonner pour les petits'], 0, 'Cinq queues passent, toutes basses. Le plus beau silence de ta vie.', 'Cinq queues se sont levées. On a brûlé tes gants, par prudence.'),
    b('Elle tape des pattes avant sur le sol : un, deux. Le blaireau du désert, en face, recule déjà.', ['Applaudir la danse', 'Reculer comme le blaireau', 'Passer pendant qu’elle est occupée'], 1, 'Le blaireau et toi avez échangé un regard. Entre gens informés.', 'Ce n’était pas une danse. C’était le dernier avertissement.'),
  ],
  puma: [
    b('Le rocher est vide. Sur le sable, des traces toutes fraîches vont vers la gauche.', ['Suivre les traces', 'S’asseoir sur son rocher', 'Continuer, bien à droite'], 2, 'Tu n’as rien vu, rien entendu. Lui, si. Il a trouvé ça correct.', 'Au bout des traces, il y avait le puma. C’est l’idée d’une trace.'),
    b('Il est debout sur la piste et te regarde. Tu te souviens de l’affiche : « Ne courez jamais. »', ['Pédaler à toute vitesse', 'Se faire grand et reculer lentement', 'Se cacher derrière son vélo'], 1, 'Tu parles fort, tu recules sans te retourner. Il bâille et s’en va.', 'Il a adoré la course. Il t’a laissé gagner, il reviendra pour la revanche.'),
  ],
  condor: [
    b('Il est posé à droite, les ailes grandes ouvertes, face au soleil. Trois mètres d’envergure qui sèchent.', ['Passer sous l’aile', 'Passer à gauche', 'Attendre qu’il soit sec'], 1, 'Tu passes sans froisser une plume. Il ajuste une aile, comme une serviette.', 'Tu as pris un coup d’éventail. Un très grand éventail.'),
    b('Il plane sans un battement au-dessus de la pente. Là où il est, le vent monte très fort.', ['Rester bas sur le vélo', 'Sauter le plus haut possible', 'Ouvrir sa veste pour voir'], 0, 'La rafale passe au-dessus de ton dos. Il te fait signe, du bout de l’aile.', 'Tu as volé un peu. Il a trouvé que tu manquais d’envergure.'),
  ],
  'chien-prairie': [
    b('Il fait « yip ! » et tous se cachent d’un coup. Le sol tremble un peu, là-haut.', ['Attendre à l’abri du rocher', 'Chercher où ils sont passés', 'Descendre plus vite'], 0, 'Un caillou gros comme une valise passe devant toi. « Yip », dit une voix. Fin d’alerte.', 'Le caillou était derrière, puis devant. Tu as eu le temps de voir les deux.'),
    b('Deux d’entre eux bouchent un trou au milieu avec du sable, très fiers. Le sable est encore mou.', ['Rouler dessus, ils ont bien travaillé', 'Leur apporter une pelle', 'Passer à côté du chantier'], 2, 'Ils t’ont fait un signe de la patte. Séchage : deux jours.', 'Ta roue a disparu jusqu’au moyeu. Ils ont recommencé, sans un reproche.'),
  ],
  'grandes-oreilles': [
    b('Une oreille vers toi, une oreille vers le virage. Dans le virage, un bruit de râteau.', ['Arriver vite, ils se pousseront', 'Ralentir avant le virage', 'Prendre le râteau'], 1, 'L’équipe d’entretien finissait. Elle te fait signe de passer, sur du neuf.', 'Tu as traversé le travail du matin. Le râteau t’a suivi des yeux.'),
    b('Il s’est mis à l’ombre d’un rocher, les oreilles pendantes. Il fait très, très chaud.', ['Faire comme lui, et boire un peu', 'Descendre d’une traite', 'Lui demander l’heure'], 0, 'Deux minutes à l’ombre, trois gorgées. Il t’a laissé la meilleure place.', 'Tu as vu deux lièvres, puis quatre, puis un ascenseur. Il était temps de boire.'),
  ],
  // Île
  crabe: [
    b('Il est revenu avec ses cousins. Une vingtaine, de la gauche vers la droite. Les derniers arrivent.', ['Passer au milieu du groupe', 'Attendre le dernier', 'Danser de côté avec eux'], 1, 'Vingt et un crabes, tu les as comptés. Le dernier t’a fait une pince d’honneur.', 'Vingt et un crabes, quarante-deux pinces. Tes lacets ont été recoupés à la même longueur.'),
    b('Il tient une coquille à bout de pince et bloque la partie étroite. À gauche, une planche contourne.', ['Prendre la planche', 'Négocier la coquille', 'Sauter par-dessus lui'], 0, 'La planche craque, mais tient. Le crabe garde son péage pour lui.', 'Il voulait deux coquilles. Les prix ont augmenté.'),
  ],
  tortue: [
    b('Elle creuse un trou dans le sable du bord, la nuit tombe. Elle s’applique beaucoup.', ['L’éclairer pour l’aider', 'Éteindre sa lampe et s’éloigner', 'Creuser à côté'], 1, 'Tu passes sans lumière et sans bruit. Dans deux mois, il y aura du monde.', 'La lumière l’a dérangée. Elle a tout rebouché, lentement, pour que tu comprennes.'),
    b('De toutes petites tortues traversent vers l’eau. Il y en a partout. Vraiment partout.', ['Passer entre elles, avec adresse', 'En ramasser une', 'S’arrêter jusqu’à la dernière'], 2, 'La dernière a trébuché, puis elle est repartie. Tu as applaudi tout doucement.', 'Tu n’as touché personne, mais tu as tenu dix minutes sur une roue. Ne recommence pas.'),
  ],
  ara: [
    b('Il crie « Tout droit ! Tout droit ! » avec un grand sourire. En face, il y a la mer.', ['Suivre le virage de la piste', 'Aller tout droit', 'Lui répondre en criant plus fort'], 0, 'Tu as tourné. Il prend un air très surpris, puis il attend le suivant.', 'L’eau était bonne. Il a crié « Bravo ! ». C’était sincère, cette fois.'),
    b('Il imite ta sonnette à la perfection, posé dans l’arbre de gauche. Une vraie sonnette répond, à droite.', ['Sonner à ton tour, très longtemps', 'Se méfier de l’arbre', 'Laisser passer celui qui arrive à droite'], 2, 'Un rider passe à droite et te remercie. L’ara remercie aussi, avec ta voix.', 'La sonnette de droite avait un vélo autour. Un beau vélo, d’ailleurs.'),
  ],
  paresseux: [
    b('Il traverse la piste. Il a commencé hier, d’après la pancarte. Il lui reste un pas.', ['Passer devant lui', 'Passer derrière lui', 'Attendre la fin'], 1, 'Derrière lui, il y a toute la place. Il se retournera demain.', 'Tu lui as coupé la route. Il va falloir qu’il freine, et ça va prendre du temps.'),
    b('Il te tend une feuille. Il te la tend depuis ta dernière descente, visiblement.', ['La prendre en disant merci', 'Passer très vite dessous', 'Lui en offrir une plus grande'], 0, 'Un sourire commence. Tu verras la fin la semaine prochaine.', 'Son bras est resté tendu. Toute l’île t’a jugé, lentement.'),
  ],
  iguane: [
    b('Il a changé de place : il est sur la partie rugueuse. La partie lisse est libre, mais mouillée.', ['Freiner fort sur la partie lisse', 'Traverser sur la queue de l’iguane', 'Rouler droit, sans freiner'], 2, 'Droit comme un i, freins lâchés. Il change de pierre, par respect.', 'Tu as glissé jusqu’à lui. Il t’a fait un peu de place.'),
    b('Il gonfle le cou et hoche la tête très vite. En face, un autre iguane fait pareil.', ['Hocher la tête aussi', 'Passer loin de leur discussion', 'Prendre parti pour le plus vert'], 1, 'Tu as laissé les voisins régler leur affaire. C’est une histoire de caillou.', 'Tu as hoché la tête. Tu es maintenant propriétaire d’un tiers du caillou.'),
  ],
  mangouste: [
    b('Elle tourne autour d’un long bâton, à droite. Le bâton siffle.', ['Ramasser le bâton', 'Passer à gauche, sans traîner', 'Encourager la mangouste'], 1, 'Un bâton qui siffle n’est pas un bâton. Elle s’en occupe très bien.', 'Le bâton avait des yeux. Tu as découvert que tu savais sauter sans élan.'),
    b('Elle a étalé ses trésors au bord : trois cuillères, un bouchon, et ton gant gauche.', ['Reprendre le gant, laisser le reste', 'Tout reprendre pour le snack', 'Lui donner aussi le droit'], 0, 'Elle compte ses cuillères : il y en a trois. Vous restez en bons termes.', 'Elle a crié au voleur. Tu n’as pas trouvé la bonne phrase pour répondre.'),
  ],
  bernard: [
    b('Il a choisi une canette comme maison. Elle roule un peu dans la pente, avec lui dedans.', ['La pousser pour voir', 'L’arrêter et lui montrer un coquillage', 'Rouler derrière elle'], 1, 'Il visite, il hésite, il signe. La canette part à la poubelle.', 'Il est arrivé en bas avant toi. Il demande si l’on peut refaire un tour.'),
    b('Ils sont six, rangés du plus grand au plus petit : ils échangent leurs coquilles. C’est très sérieux.', ['Changer l’ordre pour rire', 'Traverser la file', 'Attendre la fin de l’échange'], 2, 'En dix secondes, tout le monde a déménagé. Le plus petit a enfin un étage.', 'Il restait une coquille en trop et un bernard tout nu. Ils t’ont tous regardé.'),
  ],
  toucan: [
    b('Il s’est posé sur une branche basse. Son bec dépasse sur la moitié droite, à hauteur de casque.', ['Passer à gauche', 'Passer à droite', 'Toucher le bec, pour la chance'], 0, 'Tu passes, le bec aussi. Il a suivi des yeux, d’un côté, puis de l’autre.', 'Toc. Un bec de toucan, c’est creux. Un casque aussi, apparemment.'),
    b('Il lance des noyaux vers un panier, à gauche de la piste. Il en a mis deux sur dix.', ['Tenir le panier', 'Attraper un noyau au vol', 'Passer du côté sans panier'], 2, 'Le onzième est entré ! Tu l’as vu, tu pourras témoigner.', 'Huit noyaux sur dix tombaient à côté. À côté, c’était toi.'),
  ],
}
