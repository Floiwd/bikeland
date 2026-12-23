// L'accueil des stars loin des Alpes : au canyon et sur l'île, chacune commence par deux scènes du pays, puis viennent les quatre de hosting.ts.
import type { WorldId } from '../data'
import type { Scene } from './hosting'

/** situation, la bonne idée, les deux autres, puis ce que répond la star quand on a vu juste et quand on a raté. */
type Told = [ask: string, good: string, bad: string, worse: string, yes: string, no: string]
const TOLD: Record<Exclude<WorldId, 'alpes'>, Record<string, [Told, Told]>> = {
  canyon: {
    star1: [
      ['Léa pose la main sur la roche, puis sur ses pneus, puis sur la roche.', 'Lui prêter une pompe à manomètre', 'Lui prêter des gants', 'Lui montrer la vue', 'Deux dixièmes de moins à l’avant. Tu lis dans mes pneus.', 'C’est joli. Mes pneus, eux, regardent autre chose.'],
      ['Il fait trente-huit degrés. Elle n’enlève toujours pas ses gants.', 'Lui en tendre une paire sortie du frais', 'Lui dire de les retirer', 'Lui souffler sur les mains', 'Des gants froids ! C’est l’invention du siècle.', 'Non. On ne discute pas avec un gant.'],
    ],
    star2: [
      ['Gus cherche des yeux un endroit précis de la falaise.', 'Lui demander ce qu’il y avait là', 'Lui montrer la nouvelle tyrolienne', 'Lui proposer des jumelles neuves', 'Une rampe. En bois. Assieds-toi, ça prend une heure.', 'Je ne cherche pas à voir mieux. Je cherche à voir avant.'],
      ['Son vieux vélo a de la poussière rouge jusque dans la sonnette.', 'La laisser, et faire sonner', 'Souffler dessus à l’air comprimé', 'La remplacer par une neuve', 'Écoute ça. Elle tousse en rouge. Elle a son caractère.', 'Malheureux ! C’est de la poussière d’époque.'],
    ],
    star3: [
      ['Théo filme un rocher énorme et mesure le vide avec ses bras.', 'Lui montrer le saut prévu pour ça', 'Lui dire que c’est sûrement faisable', 'Détourner le regard', 'Il y en a un FAIT POUR ? Mais il fallait le dire !', 'C’est vrai ? Attends, ma mère m’appelle. Comment elle sait ?'],
      ['Il a oublié sa gourde. Il dit qu’il n’a « presque jamais soif ».', 'Lui en remplir une et la clipser au vélo', 'Le croire', 'Lui raconter un film de naufrage', 'Trop bien ! Je n’avais pas soif, et j’ai tout bu.', 'J’ai soif. C’est arrivé d’un coup. C’est vicieux, le désert.'],
    ],
    star4: [
      ['Claire plante un crayon dans le sable et regarde son ombre.', 'Lui dire à quelle heure la piste est à l’ombre', 'Lui rendre son crayon', 'Lui offrir une casquette', 'Neuf heures dix ? Parfait. Je décale tout le monde de dix minutes.', 'Merci. Je l’avais planté exprès. Je recommence.'],
      ['Elle compte les points d’eau sur ton plan. Elle compte deux fois.', 'Lui en montrer un qui n’est pas noté', 'Lui dire que c’est largement assez', 'Compter une troisième fois avec elle', 'Un de plus. Voilà comment on gagne mon estime : un robinet.', '« Largement » n’est pas un nombre. Je note zéro.'],
    ],
    star5: [
      ['Malik attend, immobile, l’œil collé à sa caméra. Rien ne se passe.', 'Attendre avec lui, en silence', 'Passer devant en faisant coucou', 'Lui demander si elle est en panne', 'Là ! Le soleil touche la crête. Tu as vu ? Tu as VU ?', 'Coupez. C’est dans la boîte, avec ton bras.'],
      ['Du sable est entré dans son objectif. Il est tout pâle.', 'Lui prêter un pinceau très doux', 'Frotter avec la manche', 'Lui dire que ça fait un effet', 'Tout doux… Il respire. Tu viens de sauver un ami.', 'Un effet, oui. L’effet « rayure », pour toujours.'],
    ],
    star6: [
      ['Le club de Yuna arrive au soleil. Vingt visages rouges, vingt sourires.', 'Tendre une toile et sortir des citrons', 'Les féliciter pour leur bronzage', 'Les envoyer tout de suite en piste', 'De l’ombre et des citrons ! Bruno demande si tu es à marier.', 'Ils y vont ! Ils ne savent pas dire non. Moi, je devrais.'],
      ['En face, de l’autre côté du canyon, quelqu’un agite un foulard.', 'Agiter le tien en réponse', 'Faire comme si de rien n’était', 'Appeler le poste de secours', 'Ils ont répondu ! Je ne sais pas quoi, mais avec le cœur.', 'Oh, ils ont arrêté. Demain, j’apporte un drap.'],
    ],
    star7: [
      ['Marguerite compte à voix basse les couches de la falaise.', 'Lui demander laquelle est la plus vieille', 'Compter plus fort qu’elle', 'Lui dire que c’est rouge partout', 'Celle du bas. Comme dans une pile de copies. Bonne question !', 'Dix-sept, dix-huit… Voilà. Je reprends à un.'],
      ['Elle a trouvé un caillou « très bien conjugué » et n’a pas de poche.', 'Lui offrir une petite boîte', 'Le remettre par terre', 'Lui dire qu’il y en a des millions', 'Une boîte, avec du coton ! Il aura la place d’honneur.', 'Il y a aussi des millions d’élèves. On les prend un par un.'],
    ],
    star8: [
      ['Capucine a repéré un lézard. Elle s’accroupit, prête au départ.', 'Donner le départ, très sérieusement', 'Lui dire de laisser cette bête', 'Attraper le lézard', 'À VOS MARQUES ! Il est parti avant. Je porte réclamation.', 'Maintenant, il est sous une pierre. Il réfléchit. À cause de toi.'],
      ['Elle demande si un cactus, ça gagne parfois.', 'Dire qu’il est champion d’immobilité', 'Répondre que c’est une plante', 'Changer de sujet', 'Je le savais. Je l’affronte. Ne me parle plus pendant une minute.', 'Ça ne répond pas à ma question. Il sourit, regarde.'],
    ],
    star9: [
      ['Samuel touche l’assise de son fauteuil, laissée au soleil. Il retire vite la main.', 'Poser une serviette mouillée dessus', 'Lui proposer d’attendre ce soir', 'Lui dire que ça réveille', 'Simple et efficace. Tu aurais ta place à la caserne.', 'Ça réveille, c’est sûr. J’ai connu des cafés plus doux.'],
      ['Il demande où l’on capte la radio, au fond des gorges.', 'Lui montrer l’endroit sur la carte', 'Lui dire que l’on ne tombe jamais là', 'Mettre de la musique', 'Ici, donc. Je le note, et j’espère ne jamais m’en servir.', '« Jamais », c’est ce que l’on dit avant de m’appeler.'],
    ],
    star10: [
      ['Solveig pose son sac et regarde l’horizon. Elle n’a pas l’air fatiguée.', 'Lui demander jusqu’où elle voit', 'Lui dire que la caisse est derrière elle', 'Porter son sac à l’hôtel', 'Jusqu’à jeudi, à peu près. C’est rare, un endroit où l’on voit jeudi.', 'Merci. Je sais où est la caisse. Je cherchais le reste.'],
      ['Le soir tombe. Elle cherche un endroit pour dormir, « pas trop fermé ».', 'Lui indiquer le rocher plat, vers l’est', 'Lui donner la chambre sans fenêtre', 'Lui prêter une lampe très puissante', 'Vers l’est ! Le soleil me réveillera lui-même. Quel service.', 'On dirait une très jolie boîte. Je dormirai devant.'],
    ],
    star11: [
      ['Nour observe un rocher posé sur un autre. Elle ne respire presque plus.', 'Rester à côté, sans bouger', 'Le pousser un peu, pour voir', 'Lui demander si ça va durer', 'Vous avez senti ? Il a failli. Il ne le fera pas. Moi non plus.', 'Dix mille ans de patience, et vous arrivez. Bonjour.'],
      ['Le sable s’est glissé dans sa trousse d’outils.', 'Étaler un drap blanc devant elle', 'Secouer la trousse bien fort', 'Verser de l’eau dessus', 'Un drap blanc. Vous connaissez donc la vraie politesse.', 'La vis de zéro virgule six vient de choisir la liberté.'],
    ],
    star12: [
      ['Iñaki frappe dans ses mains, et le canyon répond. Il penche la tête.', 'Faire silence et le laisser recommencer', 'Frapper dans tes mains aussi', 'Lui décrire la couleur du mur', 'Trente mètres à gauche, un creux au milieu. J’y suis.', 'Applaudissez-moi après ! Là, je mesurais.'],
      ['Sa sœur a perdu sa clochette dans le sable.', 'Lui prêter la sonnette de ton vélo', 'Lui dire de crier plus fort', 'Lui en promettre une pour demain', 'Elle sonne plus haut. Maialen a rajeuni de dix ans !', 'Elle crie déjà très bien. Demande à mes oreilles.'],
    ],
    star13: [
      ['Fatou tourne son plan dans tous les sens. Il n’y a pas un seul nom de rue.', 'Lui donner des repères : roche, puits, arbre', 'Lui dire que c’est tout droit', 'Lui prêter une boussole cassée', 'Roche, puits, arbre. C’est une adresse, ça. C’est même un poème.', 'Tout droit ? Il y a un canyon, tout droit.'],
      ['Elle doit livrer du chocolat. En plein midi.', 'Lui prêter une glacière', 'Lui conseiller d’aller plus vite', 'Goûter pour vérifier', 'Une glacière ! Le client va pleurer, et pas sur la boîte.', 'C’était pour un anniversaire. Il aura du chocolat à boire.'],
    ],
    star14: [
      ['Wassim salue la falaise, très bas, et attend.', 'Applaudir pour que l’écho s’y mette', 'Lui dire qu’il n’y a personne', 'Saluer plus bas que lui', 'Une salle pleine ! Et debout, en plus. Merci, merci.', 'Personne ? Chut. Tu vas vexer le premier rang.'],
      ['Il voudrait marcher sur les mains, mais le sol est brûlant.', 'Mouiller un tapis à l’ombre', 'Lui prêter des chaussures pour les mains', 'Lui dire de faire vite', 'Un tapis frais. À Paris, on ne m’a jamais aussi bien reçu.', 'J’ai fait vite. Très vite. Tu as vu ? Non ? Voilà.'],
    ],
  },
  ile: {
    star1: [
      ['Léa regarde le ciel, puis sa montre. L’averse est pour bientôt.', 'Lui dire dans combien de minutes', 'Lui prêter un parapluie', 'Lui proposer de rester au sec', 'Quatre minutes ? J’en demande trois. Pousse-toi.', 'Au sec ? Je ne connais pas cet endroit.'],
      ['Ses gants sont trempés. Elle les essore sans les retirer.', 'Accrocher un fil et une pince à côté d’elle', 'Lui conseiller de changer de sport', 'Les tordre toi-même', 'Une pince. Une seule. Tu as compris que j’en garde toujours un.', 'Lâche ce gant. Doucement. Voilà.'],
    ],
    star2: [
      ['Gus ramasse une planche sur la plage et la tourne dans tous les sens.', 'Lui apporter une scie et deux clous', 'Lui dire de la laisser là', 'Lui montrer une passerelle en métal', 'Deux clous. Pas trois. On t’a appris les bonnes manières.', 'Du métal ! Et pourquoi pas du plastique, tant qu’on y est ?'],
      ['Quelqu’un lui passe un collier de fleurs. Il se fige, l’œil noir.', 'Ne rien dire et regarder ailleurs', 'Prendre une photo tout de suite', 'Lui dire que ça le rajeunit', 'Bien. Tu n’as rien vu. Il sent bon, d’ailleurs.', 'Si cette photo sort d’ici, je raconte tes chutes.'],
    ],
    star3: [
      ['Théo demande combien de degrés il fait dans la lave.', 'Lui trouver la réponse, plus de mille', 'Lui dire que c’est tiède', 'Lui proposer d’aller voir', 'MILLE ? Je l’écris dans mon exposé. En rouge. En énorme.', 'On peut ? Maman ! On peut ! Maman dit que non. Très vite.'],
      ['Il a mis ses chaussures à sécher et ne les retrouve plus.', 'Suivre les petites traces de crabe', 'Lui dire d’aller pieds nus', 'Accuser le perroquet', 'Il habite dedans ! Je lui laisse la gauche. Il l’a bien rangée.', 'Le perroquet a un alibi. Il l’a répété quatre fois.'],
    ],
    star4: [
      ['Le carnet de Claire gondole. Elle le presse entre deux cailloux.', 'Lui donner un sac bien étanche', 'Lui conseiller le téléphone', 'Poser ton café dessus', 'Étanche, avec une fermeture. Je t’inscris à la page des gens sérieux.', 'Rond, le café. La page vingt a maintenant une lune.'],
      ['Elle goûte l’eau d’un ruisseau du bout du pied, puis note quelque chose.', 'Lui dire où il monte après la pluie', 'Lui dire qu’elle est bonne', 'Sauter dedans', 'Jusqu’à cette pierre ? Tu viens de sauver trois cents chaussettes.', 'Je note : « le personnel se baigne pendant le service ».'],
    ],
    star5: [
      ['Malik essuie son objectif. La buée revient. Il l’essuie encore.', 'Laisser la caméra prendre l’air du dehors', 'Lui tendre un mouchoir sale', 'Souffler dessus pour l’aider', 'Dix minutes de patience, et tout est net. Même moi.', 'Merci. Maintenant, j’ai de la buée ET ton petit déjeuner.'],
      ['Des enfants tournent autour de lui et regardent la caméra.', 'Lui proposer de la leur prêter', 'Les renvoyer à la plage', 'Leur demander de ne pas bouger', 'Prends-la, vas-y. Oh. Regarde ça. Elle cadre mieux que moi.', 'Ils ne bougent plus. C’est triste. On dirait une photo de mairie.'],
    ],
    star6: [
      ['Le club de Yuna descend du bateau. Quelques visages sont un peu verts.', 'Les asseoir face à l’horizon', 'Leur servir des beignets', 'Leur parler de la houle', 'Ils reprennent des couleurs ! Bruno, c’était déjà du vert.', 'Bruno a mangé six beignets. On ne parle plus de Bruno.'],
      ['Le capitaine attend sur le quai. Il fait semblant de partir.', 'L’inviter à table avec le club', 'Lui souhaiter bonne route', 'Lui demander ses horaires', 'Il a dit « cinq minutes ». C’était il y a trois heures !', 'Il est parti. Il regardait la table. Je m’en veux un peu.'],
    ],
    star7: [
      ['Marguerite entend de la musique. Son pied droit bouge tout seul.', 'Lui tendre la main', 'Baisser le son pour qu’elle lise', 'Lui demander si c’est une crampe', 'Avec plaisir. Je mène, j’ai quarante ans d’expérience.', 'Ce n’est pas une crampe, jeune personne. C’est un élan.'],
      ['Une pancarte annonce des « noix de cocos ». Elle a sorti son stylo rouge.', 'Lui tenir l’échelle', 'Cacher la pancarte', 'Lui dire que tout le monde comprend', 'Un « s » en moins, et la noix respire. Merci pour l’échelle.', 'Tout le monde comprend, oui. C’est bien ce qui m’inquiète.'],
    ],
    star8: [
      ['Capucine a un crabe dans son casque. Elle dit que c’est son copilote.', 'Demander au copilote s’il est prêt', 'Prévenir ses parents', 'Lui dire que ça pince', 'Il a levé la pince ! Ça veut dire oui. Ou « lâche-moi ».', 'Il pince SEULEMENT les gens qui disent ça.'],
      ['Elle court après les vagues et leur crie des scores.', 'Tenir le compte sur le sable', 'Lui dire que la mer gagne toujours', 'L’appeler pour le goûter', 'Douze à quatre ! Attends, elle efface le tableau ! TRICHEUSE !', 'La mer gagne toujours ? On va voir ça. On n’a pas fini.'],
    ],
    star9: [
      ['Samuel s’arrête où le chemin devient du sable. Il ne dit rien.', 'Dérouler des planches jusqu’à l’eau', 'Lui raconter comme l’eau est bonne', 'Lui proposer de le porter', 'Des planches. Tout simplement. Viens, on va se mouiller les roues.', 'C’est gentil. Mais j’aime bien arriver tout seul.'],
      ['Il lit le panneau d’évacuation du volcan. Il le relit.', 'Faire le chemin avec lui', 'Lui dire que le volcan dort', 'Retirer le panneau, il fait peur', 'Onze minutes, sans courir. Bon chemin. Et belle vue, en prime.', 'Moi aussi, je dors. Et je me lève très vite.'],
    ],
    star10: [
      ['Solveig a fait le tour de l’île et revient par l’autre côté.', 'L’accueillir comme si elle arrivait de loin', 'Lui dire que tu l’as déjà vue', 'Lui indiquer la sortie', 'Quel accueil ! Je viens de loin, tu sais. De juste derrière.', 'C’est vrai. Mais d’ici, je n’avais pas encore dit bonjour.'],
      ['On lui offre un poisson. Elle n’a ni poêle, ni feu, ni table.', 'Lui montrer le barbecue de l’équipe', 'Lui dire de le relâcher', 'Lui vendre un sandwich', 'On était deux, on est onze. C’est cela, un poisson.', 'Il a l’air au courant que c’est trop tard.'],
    ],
    star11: [
      ['On a dit à Nour « tout à l’heure ». Elle regarde sa montre depuis midi.', 'Lui expliquer : quand tout le monde sera là', 'Lui dire « bientôt »', 'Lui répondre « 14 h 07 »', 'Une heure mesurée en gens. C’est rigoureux. J’accepte.', 'J’étais là à 14 h 07. Avec un crabe. Il attendait aussi.'],
      ['Elle voudrait traverser sur les pieux du ponton, sans se mouiller.', 'Écarter les barques du passage', 'L’éclabousser pour rire', 'Lui dire de prendre la passerelle', 'Neuf pieux, un silence. Vous avez même fait taire la mer.', 'La passerelle, c’est pour les gens qui arrivent. Moi, je traverse.'],
    ],
    star12: [
      ['Iñaki s’arrête. Il dit qu’il y a « quelqu’un de très grand » qui ronfle.', 'Lui dire que c’est le volcan', 'Lui dire que c’est le réfrigérateur', 'Aller réveiller la personne', 'Je le savais ! Maialen, tu me dois une glace !', 'Un réfrigérateur de trois mille mètres, alors.'],
      ['La cascade couvre la voix de sa sœur. Il tourne la tête, un peu perdu.', 'Convenir d’un signal dans la main', 'Parler tous en même temps', 'Lui demander d’attendre qu’elle s’arrête', 'Une pression : gauche. Deux : droite. C’est notre plus belle piste.', 'Attendre la fin d’une cascade ? J’ai du temps, mais tout de même.'],
    ],
    star13: [
      ['Fatou tient une bouteille avec un message. L’encre a coulé.', 'Chercher une loupe avec elle', 'La jeter, c’est illisible', 'La remettre à l’eau', '« Bonjour » ! Il y a écrit « bonjour ». Alors on doit répondre.', 'Retour à l’envoyeur ? Il va attendre encore vingt ans !'],
      ['On la paie avec six mangues. Son sac est déjà plein.', 'Lui tresser un panier pour le guidon', 'Les garder à sa place', 'Lui demander la monnaie', 'Un panier ! J’ai l’air d’un marché. J’adore, je le garde.', 'La monnaie d’une mangue ? C’est le noyau. Tiens.'],
    ],
    star14: [
      ['Wassim marche sur une liane basse. Des enfants retiennent leur souffle.', 'Retenir le tien aussi', 'Secouer la liane pour rire', 'Lui dire de descendre', 'Quel silence. On aurait entendu une banane mûrir.', 'Je suis descendu. Par le chemin le plus court.'],
      ['Il cherche l’anneau où son grand-père attachait son fil.', 'Demander au plus vieux pêcheur du quai', 'Lui en acheter un neuf', 'Lui dire que ça a dû rouiller', 'Il y avait accroché sa barque. Il l’a détachée pour moi.', 'Bien sûr qu’il a rouillé. C’est à cela que je le reconnaîtrai.'],
    ],
  },
}
const scene = ([ask, good, bad, worse, yes, no]: Told): Scene => ({ ask, picks: [good, bad, worse], yes, no })
/** Les deux scènes du pays pour cette star ; aucune dans les Alpes. */
export const scenesHere = (world: WorldId, id: string): Scene[] => (world === 'alpes' ? [] : (TOLD[world][id] ?? []).map(scene))
