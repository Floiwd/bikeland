// Une une qui revient ne redit pas la même chose : deux versions de plus par sujet, servies à tour de rôle.
// {piste} : la piste dont parle la une ; {n} : les visiteurs de la semaine ; {sat} : la satisfaction ; {top} : la plus grosse journée ; {affaire} : l'enquête ; {rival} : le champion battu.
export const MORE_UNES: Record<string, [string, string][]> = {
  boom: [
    ['On refuse du monde, et le monde insiste', '{n} visiteurs en sept jours. Le facteur livre le courrier à vélo, faute de place pour la camionnette. Il dit qu’il ne reviendra pas en arrière.'],
    ['Record d’affluence chez les gens pressés', '{n} personnes en une semaine. L’auberge loue désormais son couloir. Le couloir est complet jusqu’à dimanche.'],
  ],
  hausse: [
    ['Encore du monde, et toujours pas de place à l’ombre', '{n} visiteurs cette semaine. Notre envoyé spécial a retrouvé sa voiture. Il y avait un pique-nique dessus.'],
    ['La courbe monte, les riders aussi', '{n} entrées en sept jours. La mairie a dessiné un graphique. Il dépasse du mur, on a poussé l’armoire.'],
  ],
  baisse: [
    ['Moins de monde, plus de sandwichs par personne', '{n} visiteurs cette semaine. Ceux qui étaient là ont demandé de ne pas trop le dire.'],
    ['Le parc souffle un peu, et nous aussi', '{n} visiteurs seulement. Un rider a eu une piste pour lui tout seul. Il s’est laissé passer, par politesse.'],
  ],
  adore: [
    ['Le bureau des plaintes cherche une occupation', '{sat} % de satisfaction. L’employée des réclamations a appris le tricot. Elle en est à sa troisième écharpe.'],
    ['Ils disent merci, puis ils reviennent le dire', '{sat} % de gens contents. Un visiteur a tenté de laisser un pourboire à un virage.'],
  ],
  grogne: [
    ['On a compté les soupirs, puis on a manqué de papier', '{sat} % de satisfaction, pas davantage. Le banc du bas affiche complet, et personne n’y sourit.'],
    ['Courrier des lecteurs : le sac était lourd', '{sat} % de satisfaction cette semaine. Nous publions les lettres les plus polies. Il y en a deux.'],
  ],
  usee: [
    ['{piste} : prenez un coussin', 'Notre reporter y a dicté son article en roulant. Le texte est illisible, même à l’oral.'],
    ['Un râteau pour {piste}, et vite', 'Les trous ont été recensés, puis baptisés. Le plus grand s’appelle Bernard. Il a déjà avalé deux gourdes.'],
  ],
  nickel: [
    ['Pas un caillou qui dépasse', 'Un rider en a cherché un pour son fils, qui en fait collection. Il a dû l’apporter de chez lui.'],
    ['Le râteau du parc reçoit une lettre d’amour', 'Elle n’est pas signée. L’écriture est celle d’un pneu, selon notre expert, qui était fatigué.'],
  ],
  cher: [
    ['Le billet d’entrée fait lever un sourcil, parfois deux', 'Au comptoir, on refait les comptes sur une nappe. La nappe est maintenant plus chère que le billet.'],
    ['Combien vaut un bon virage ?', 'Un économiste a voulu répondre. Il est descendu une fois pour voir. Nous attendons ses conclusions, et son retour.'],
  ],
  donne: [
    ['Le parc rend la monnaie, et le sourire', 'À ce tarif-là, certains visiteurs demandent où est le piège. Il est dans le troisième virage, et il est très bien balisé.'],
    ['Une journée au parc, pour le prix d’un café bavard', 'Le patron du café a refait son addition. Il a trouvé cela vexant, puis il a pris un forfait.'],
  ],
  coqueluche: [
    ['On fait la queue pour {piste}, et on est contents', 'La file a son ambiance, ses habitués et bientôt son journal. Nous surveillons cette concurrence de près.'],
    ['{piste} : trois mariages y sont déjà prévus', 'Le maire a demandé si l’on pouvait dire « oui » à l’arrêt. Les fiancés ont répondu que non.'],
  ],
  'grande-journee': [
    ['Le jour où tout le monde est venu', '{top} visiteurs d’un coup. Le lendemain, on a trouvé onze gants, deux dentiers et un monsieur ravi.'],
    ['{top} personnes, une seule machine à café', 'Elle a tenu. Elle a même été applaudie, vers seize heures, par des gens qui n’y croyaient plus.'],
  ],
  chantier: [
    ['Le chantier avance, les commentaires aussi', 'Les retraités de la barrière sont passés de six à neuf. Ils ont maintenant un thermos, un plan et une opposition.'],
    ['Un clou, deux clous, une inauguration', 'Le maire a déjà coupé trois rubans, par précaution. Le bâtiment, lui, n’a pas encore de porte.'],
  ],
  noire: [
    ['La noire, deuxième tentative', 'Notre journaliste sportif est retourné en haut. Il admire la vue depuis mardi. Il dit que rien ne presse.'],
    ['Ils ont descendu la noire et veulent en parler', 'Nous avons ouvert une permanence. La première séance a duré six heures, dont quatre avec les mains.'],
  ],
  fete: [
    ['La fête du parc : on cherche encore la fin', 'Un accordéon jouait toujours lundi. Personne n’a osé lui dire. Finalement, on a remis les tables.'],
    ['Fête du parc : le village demande un dimanche de plus', 'La pharmacie a vendu tout son stock de pansements pour danseurs. Le maire a perdu une chaussure, et le discours.'],
  ],
  'fete-calme': [
    ['Fête du parc : une chaise a été très applaudie', 'Elle s’est pliée toute seule, vers vingt et une heures. Ce fut le moment fort de la soirée.'],
    ['Il restait du gâteau, beaucoup de gâteau', 'La fête était tranquille. Nos lecteurs trouveront une part à l’accueil, jusqu’à jeudi, peut-être vendredi.'],
  ],
  'guide-haut': [
    ['Trois sapins : le facteur a livré en criant', 'La note maximale du Guide des Sentiers. On a encadré la page. Puis on a encadré le facteur, qui méritait bien une photo.'],
    ['Au sommet du Guide, on manque un peu de place', 'Trois sapins pour le parc. L’inspecteur a demandé à garder sa fausse moustache, en souvenir.'],
  ],
  'guide-bas': [
    ['Le Guide est passé, il n’a rien laissé', 'Pas un sapin. L’équipe a relu l’article à voix haute, avec l’accent, pour se remonter le moral.'],
    ['Zéro sapin : un voisin propose le sien', 'Il est en plastique, il a servi trois fêtes, et il part d’un bon sentiment. Le Guide a refusé.'],
  ],
  megaride: [
    ['Mega Ride demande que l’on recompte', 'Nous avons recompté. Le directeur a demandé que l’on recompte plus lentement. C’est toujours perdu.'],
    ['Mega Ride présente son nouveau trophée : deuxième', 'Il est très grand, très doré, et il y a une faute dans « deuxième ». Le stagiaire est introuvable.'],
  ],
  comptoir: [
    ['Le tabouret du fond a donné son avis', 'Il soutient le même client depuis onze ans. Il demande une assise rembourrée, et un peu de reconnaissance.'],
    ['Qui a fini le sucre ? Grande enquête', 'Quatre semaines de travail, trente témoins, un seul coupable. Notre rédacteur en chef a présenté ses excuses.'],
  ],
  direct: [
    ['Le micro de Roger a été mis au repos', 'La finale a été commentée jusque dans la commune voisine, qui n’avait rien demandé. Elle a pourtant applaudi.'],
    ['Au micro, Roger a oublié la course', 'Il racontait une anecdote. Elle était excellente. On ne connaît la fin ni de l’une ni de l’autre.'],
  ],
  excuses: [
    ['Un papillon porte plainte pour diffamation', 'Accusé de onze chutes, il affirme qu’il dormait. Son témoin est une fleur, et elle ne dit pas tout.'],
    ['Le soleil, la pente, la chaussette : la liste s’allonge', 'Notre rubrique des excuses passe à deux pages. La meilleure recevra un pansement signé.'],
  ],
  riposte: [
    ['Mega Ride : le plan était dans la mauvaise enveloppe', 'Il est arrivé au parc, avec les croquis et la liste des courses. On a rendu la liste des courses.'],
    ['Encore un coup d’avance, dans le mauvais sens', 'Le directeur de Mega Ride a convoqué la presse, puis l’a renvoyée, puis l’a rappelée pour l’addition.'],
  ],
  surprises: [
    ['Une chose de plus, et toujours aucun coupable', 'Nous avons monté la garde toute la nuit. Au matin, un canard était posé sur notre thermos.'],
    ['Et si c’était le vent ?', 'C’est l’avis de la mairie. Le vent aurait donc du goût, de l’humour, et un petit nœud pour les paquets.'],
  ],
  voyages: [
    ['Le minibus est rentré, il sent le fromage', 'Personne ne veut dire lequel. La glacière est sous scellés. Le chauffeur sourit et change de sujet.'],
    ['Carte postale collective : illisible, mais joyeuse', 'Ils étaient neuf à écrire en même temps. On distingue « virage », « soupe » et, trois fois, « encore ».'],
  ],
  manuel: [
    ['La dictée de la semaine : « guidon »', 'Deux élèves ont écrit « guidoune ». La maîtresse a accepté. Elle trouve même que cela roule mieux.'],
    ['Récréation : la marelle a maintenant un virage relevé', 'Le directeur de l’école a mesuré la pente. Puis il a essayé. Il porte un pansement, avec un dinosaure.'],
  ],
  meteo: [
    ['Météo : il fera un temps', 'Notre spécialiste préfère rester prudent, depuis l’affaire du samedi. Il recommande une veste, et un short.'],
    ['Le baromètre a pris sa retraite', 'Il indiquait « variable » depuis neuf ans. On l’a remplacé par un genou, prêté par un lecteur.'],
  ],
  statue: [
    ['La statue de la pause avance lentement, comme prévu', 'Le sculpteur a terminé le banc. Il s’est assis dessus pour juger l’ensemble. C’était il y a trois semaines.'],
    ['Inauguration reportée : tout le monde était assis', 'Le ruban était tendu, les ciseaux étaient prêts. Personne n’a voulu se lever le premier.'],
  ],
  'chronique-genou': [
    ['La chronique du coude', 'Le genou étant en vacances, le coude le remplace. Il a beaucoup à dire, surtout depuis le quatrième virage.'],
    ['La chronique du genou : le droit répond au gauche', 'Il conteste la pluie de mardi. Nous publions les deux versions, et une photo où ils posent dos à dos.'],
  ],
  formats: [
    ['Le numéro spécial des perdants paraît enfin', 'Trois volumes, comme promis. Le premier est consacré au lacet gauche. Il se lit d’une traite.'],
    ['{courses} courses : le chronomètre veut des vacances', 'Il l’a fait savoir en s’arrêtant à douze heures douze. On lui a offert un étui. Il est reparti.'],
  ],
  telescope: [
    ['Une étoile a cligné, tout le monde a répondu', 'L’observatoire parle d’un avion. Les enfants présents ont voté, et c’était une étoile, à vingt voix contre une.'],
    ['Saturne a des anneaux, les riders sont jaloux', 'On a vu un shapeur prendre des mesures à travers l’oculaire. Il hésite sur la quantité de terre.'],
  ],
  mystere: [
    ['Le gant gauche : une piste, puis plus rien', 'La piste était bleue et descendait bien. Nos enquêteurs l’ont refaite quatre fois, pour être sûrs.'],
    ['Du nouveau : on a perdu un gant droit', 'La théorie s’effondre. Le bureau des objets trouvés a demandé une minute, puis une chaise.'],
  ],
  dictionnaire: [
    ['Parlez-vous le rider ? Leçon deux', '« Après toi » signifie « je veux voir si ça passe ». « Je gère » signifie « appelez quelqu’un ».'],
    ['Parlez-vous le rider ? Niveau avancé', '« C’est le vélo » signifie « c’est moi ». « Dernière descente » n’a, à ce jour, aucune signification connue.'],
  ],
  sondage: [
    ['Sondage : deux riders sur trois n’ont pas entendu la question', 'Le vent, disent-ils. Le troisième a répondu « oui ». La question était « comment vous appelez-vous ? ».'],
    ['Sondage : le virage à gauche creuse l’écart', 'Il l’emporte avec 51 %. Le virage à droite parle d’une campagne injuste, et d’un vent de côté.'],
  ],
  chien: [
    ['Dérailleur refuse une interview, accepte un biscuit', 'L’entretien a duré quatre secondes. Nous en publions l’intégralité : le bruit du biscuit.'],
    ['Le chien du parc a enterré notre stylo', 'Cet article est donc écrit au crayon. Nous demandons au coupable un geste. Il a donné la patte.'],
  ],
  'enquete-ok': [
    ['« {affaire} » : le coupable a été très poli', 'La direction du parc a tout deviné. Hippolyte affirme qu’il allait le dire. Sa loupe, elle, regardait ailleurs.'],
    ['Encore une affaire bouclée avant le goûter', '« {affaire} » n’a plus de secret. La gendarmerie envoie ses félicitations, et demande si le poste est à pourvoir.'],
  ],
  'enquete-non': [
    ['Hippolyte avait raison, il l’a dit deux fois', '« {affaire} » est éclaircie. Le détective a offert une tournée de tisane. Il a gardé son écharpe.'],
    ['Le suspect idéal était innocent, et un peu vexé', '« {affaire} » s’explique enfin. L’accusé a reçu une lettre d’excuses, et une part de tarte.'],
  ],
  'patron-champion': [
    ['{rival} demande sa revanche, et un café', 'La direction du parc a gagné au chrono. Les deux ont comparé leurs traces dans la terre, puis leurs excuses.'],
    ['Au chrono, la direction ne se laisse pas doubler', '{rival} l’a appris en bas de la piste. « On m’avait dit que c’était surtout un travail de bureau. »'],
  ],
  'patron-roule': [
    ['Réunion annulée : la direction est en descente', 'Le rendez-vous de dix heures a eu lieu sur la piste. Le compte rendu tient en un mot : « Youhou. »'],
    ['Au parc, le bureau a des traces de pneus', 'On signe les papiers le casque sur la tête. Le banquier s’y est fait. Il a même demandé une taille M.'],
  ],
}
/** Deux petites annonces à suivre de plus, à la suite des quatre premières. */
export const MORE_SAGA = [
  // cinquième histoire : le tuba
  'TROUVÉ tuba au départ de la navette. Il ne rentre pas dans la boîte des objets trouvés. C’est l’inverse. La navette.',
  'LE TUBA est à moi. Je ne peux pas venir : il me servait de porte-bagages. Anselme.',
  'À ANSELME. Vous alliez au parc avec un tuba ? La navette.',
  'À LA NAVETTE. J’allais à la fanfare. Elle répète en haut. Personne ne m’avait dit que l’on redescendait à vélo. Anselme.',
  'CHERCHONS joueur de tuba. Le nôtre a pris goût aux virages. La fanfare.',
  'À LA FANFARE. Je peux faire les deux. Il suffit de souffler dans les lignes droites. Anselme.',
  'QUI joue du tuba sur la bleue, à dix-sept heures ? C’est très beau, et l’on freine moins. Une riveraine.',
  'À LA RIVERAINE. C’est moi. Je ne vous vois jamais, mais je vous joue la fin plus lentement. Anselme.',
  'À ANSELME. J’ouvre la fenêtre à dix-sept heures. J’ai une vieille clarinette. Est-ce que cela descend bien ? Une riveraine.',
  'LA FANFARE du parc donne son premier concert en roulant. Casques fournis. On ne garantit pas le refrain.',
  // sixième histoire : le jardinier et la courge
  'À LA PERSONNE qui a semé une courge au bord de la verte : elle pousse. L’équipe des pistes.',
  'CE N’EST PAS MOI, mais je peux donner des conseils. Un jardinier.',
  'LA COURGE a pris le premier virage. Merci de la laisser passer. L’équipe des pistes.',
  'AU JARDINIER. Elle fait maintenant un mètre dix. Est-ce que c’est normal ? L’équipe des pistes.',
  'À L’ÉQUIPE. Non. Parlez-lui. Un jardinier.',
  'NOUS LUI PARLONS. Elle s’appelle Mauricette. Les riders la saluent avant de s’élancer. L’équipe des pistes.',
  'PERDU un enfant de cinq ans, retrouvé assis sur Mauricette. Il voulait voir plus loin. Tout va bien. Une maman.',
  'MAURICETTE pèse quatre-vingt-quatre kilos. Elle a gagné le concours, sans se déplacer : c’est le jury qui est venu. Le maire.',
  'SOUPE pour cent douze personnes, dimanche, en bas de la verte. Apportez votre bol, et un mot gentil. L’équipe des pistes.',
  'À DONNER graines de Mauricette, une par famille. Prévoir de la place. Un jardinier, qui avoue enfin.',
]
