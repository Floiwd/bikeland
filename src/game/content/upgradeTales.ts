// Ce que devient chaque amélioration d'un bâtiment : une phrase à mi-chemin, une autre quand il n'y a plus rien à ajouter.
import type { BuildingId } from '../data'

type Pair = [half: string, full: string]
export const UPGRADE_TALES: Record<BuildingId, Record<string, Pair>> = {
  caisse: {
    guichets: ['Les guichets ont des numéros. Le 3 est déjà le préféré.', 'Tellement de guichets que Maurice salue les derniers à la jumelle.'],
    coffre: ['Le coffre ne tient plus sous le comptoir. Il a son placard.', 'Le coffre a une porte ronde. On la ferme à deux, avec cérémonie.'],
    accueil: ['On dit bonjour avant de dire le prix. Cela change tout.', 'Des gens font la queue juste pour qu’on leur souhaite une bonne journée.'],
  },
  telesiege: {
    debit: ['Les sièges se suivent de près. On peut se parler d’un siège à l’autre.', 'Un siège part, le suivant est déjà là. On n’a plus le temps d’hésiter.'],
    vitesse: ['La montée est plus courte que l’histoire qu’on racontait.', 'On arrive en haut avant son casque. Presque.'],
  },
  teleski: {
    debit: ['Les perches arrivent en rythme. Certains comptent la mesure.', 'Une perche par battement de cœur. Tout le monde a pris le coup de main.'],
    vitesse: ['On monte assez vite pour avoir du vent dans les gants.', 'La montée décoiffe. La descente paraît sage à côté.'],
  },
  navette: {
    places: ['Une deuxième rangée de porte-vélos. Les guidons font connaissance.', 'Tout un club monte d’un coup, avec les vélos, les sacs et le chien.'],
    vitesse: ['La navette connaît tous les virages. Elle ne leur dit plus bonjour.', 'On ferme la porte en bas, on l’ouvre en haut. Entre les deux, un paysage flou.'],
  },
  cafe: {
    places: ['Les tables dépassent de la terrasse. La table du fond a une vue secrète.', 'On s’assoit toujours quelque part. Même un car entier, même un jour de finale.'],
    qualite: ['Le café a un goût de café. Les habitués en parlent à voix basse.', 'Des gens montent sans vélo, pour une tasse. Ils repartent avec le sourire.'],
    caisse: ['Le tiroir ferme sans qu’on appuie dessus avec le genou.', 'Le tiroir-caisse a la taille d’une commode. On y range aussi les cuillères.'],
  },
  location: {
    flotte: ['Chaque vélo a un numéro, et certains ont un prénom.', 'Une forêt de guidons. On y a perdu un moniteur pendant une heure.'],
    tarif: ['Les vélos ont de vrais freins neufs. Le prix aussi a mûri.', 'On loue des machines que des champions regardent du coin de l’œil.'],
    caisse: ['Les cautions ont enfin leur propre case.', 'La caisse est rangée par taille de cadre. Personne ne sait pourquoi, mais ça marche.'],
  },
  snack: {
    places: ['On mange coude à coude, puis on descend roue dans roue.', 'Des tables à perte de vue. La sauce fait le trajet à vélo.'],
    menu: ['Il y a un plat du jour, et il change vraiment tous les jours.', 'La carte a deux pages. Le croque-monsieur est resté en première ligne, par respect.'],
    caisse: ['Une case pour les billets, une case pour les billets gras.', 'Le tiroir déborde de bonne humeur, et surtout de pièces.'],
  },
  toilettes: {
    places: ['La file avance. On n’a plus le temps de lire toutes les affiches.', 'Il y a toujours une cabine libre. C’est peut-être ta plus belle réussite.'],
    proprete: ['Ça sent le citron. Un vrai citron, pas une idée de citron.', 'Quelqu’un a laissé un mot : « Plus propre que chez moi. »'],
  },
  atelier: {
    places: ['Les clés à molette ne se prêtent plus, chacun a la sienne.', 'Une roue voilée entre, une roue droite sort. On ne voit presque rien.'],
    tarif: ['On explique la panne avec les mains. Le client paie et comprend.', 'On répare ici des vélos que d’autres ateliers photographient, faute de mieux.'],
    caisse: ['Le tiroir a été graissé. Il glisse mieux que certains dérailleurs.', 'Le tiroir a des roulements. On l’ouvre d’un doigt, pour le plaisir.'],
  },
  boutique: {
    places: ['On peut essayer un short sans que tout le magasin donne son avis.', 'Un couloir entier de cabines. Le miroir du bout flatte un peu.'],
    gamme: ['Les gants ont leur étagère, et l’étagère a son éclairage.', 'La vitrine arrête les gens qui étaient sûrs de ne rien acheter.'],
    caisse: ['Une case de plus, pour les tickets « je reviens l’échanger ».', 'La caisse fait un petit son de cloche. Les vendeurs le fredonnent.'],
  },
  secours: {
    equipe: ['Deux regards sur chaque genou. Les genoux se sentent écoutés.', 'On arrive avant que tu aies fini de dire « ça va, ça va ».'],
    quad: ['Un sac rouge bien rangé. Les pansements à motifs partent en premier.', 'Tout est là, étiqueté, vérifié. On espère bien ne jamais s’en servir.'],
  },
  hebergement: {
    chambres: ['Un deuxième couloir. La nuit, il craque dans un autre ton.', 'Le tableau des clés couvre un mur. On dirait une œuvre, c’en est une.'],
    nuit: ['Les oreillers sont doubles. Le réveil est une odeur de pain chaud.', 'On dort si bien ici que la première descente commence à onze heures.'],
    caisse: ['Le tiroir ferme à clé. La clé dort dans la chambre 4.', 'La réception a son coffre. Il a sa propre couverture.'],
  },
  ecole: {
    eleves: ['Assez de moniteurs pour séparer les prudents des pressés.', 'Une file de casques colorés du matin au soir. Tous regardent loin devant.'],
    cours: ['On repart avec un vrai conseil, et un schéma au dos d’un ticket.', 'Un cours ici se raconte pendant des mois, avec les gestes.'],
    caisse: ['Une case pour les cours, une case pour les diplômes à signer.', 'Le tiroir est plein. Les élèves disent qu’il a fait de gros progrès.'],
  },
  pumptrack: {
    piste: ['Les bosses se répondent. On peut faire un tour sans pédaler.', 'Un tour parfait, puis un autre. On ne descend que pour manger.'],
    eclairage: ['Trois gradins et deux lampes. Il y a déjà un public qui commente.', 'Le soir, la piste brille et les gradins font la vague, à peu près ensemble.'],
  },
  lavage: {
    postes: ['Deux vélos de front sous le jet. C’est vite devenu une course.', 'Plus un vélo ne rentre boueux. Quelques puristes sont inconsolables.'],
    tarif: ['Le savon mousse, et il sent la pomme.', 'Lavage, séchage, chaîne huilée. Le vélo ressort plus jeune que sur la facture.'],
    caisse: ['Un tiroir étanche. Il était temps.', 'Les pièces ressortent propres. On n’a jamais su les salir à nouveau.'],
  },
  camping: {
    emplacements: ['Assez de tentes pour qu’on se trompe parfois de tente.', 'Une petite ville de toile. Elle a son bruit de fermeture éclair à elle.'],
    nuitee: ['Le sol est plat, vraiment plat. Les dos ont voté pour.', 'De l’ombre, de l’eau chaude, un coin de ciel réservé. On rallonge toujours d’une nuit.'],
    caisse: ['Le tiroir ne craint plus la rosée.', 'La caisse du camping est la seule chose ici qui ne se plie pas.'],
  },
  bureau: {
    campagnes: ['Il y a un mur d’idées, et un autre pour celles qu’on n’ose pas.', 'On parle du parc dans des villes où personne n’a de vélo. Pour l’instant.'],
    sponsors: ['Un sponsor a rappelé de lui-même. On a fait semblant d’être occupés.', 'Les sponsors prennent un ticket, comme à la boulangerie.'],
  },
  solaire: {
    panneaux: ['Le compteur tourne à l’envers. On l’emmène voir aux visiteurs.', 'Les jours de grand soleil, le parc éclaire aussi le village.'],
  },
  parking2: {
    places: ['Les allées ont des lettres. On retrouve sa voiture, en principe.', 'Un parking si grand qu’on s’y donne rendez-vous une heure plus tôt.'],
  },
  piquenique: {
    tables: ['Une table à l’ombre, une au soleil. Les familles négocient.', 'Des nappes partout. Les fourmis ont envoyé une lettre de remerciement.'],
  },
  ebike: {
    flotte: ['Les batteries chargent en rang, avec leurs petites lumières vertes.', 'Même les grands-parents attendent les autres en haut, maintenant.'],
    tarif: ['Le moteur est si discret qu’on se croit en grande forme.', 'Des modèles que les vendeurs eux-mêmes louent, le dimanche.'],
    caisse: ['La caisse est branchée elle aussi, au cas où.', 'Le tiroir s’ouvre avec une assistance. On ne revient pas en arrière.'],
  },
  parcenfants: {
    jeux: ['Un pont de corde de plus. Il faut le passer en criant, c’est la règle.', 'Un royaume entier. Les parents demandent s’il existe en plus grand.'],
    animateurs: ['On connaît tous les prénoms, et presque tous les doudous.', 'Au moment de partir, il faut trois adultes et une promesse de revenir.'],
  },
  glacier: {
    parfums: ['Il y a un parfum mystère. Les enfants ont une théorie.', 'Choisir prend plus longtemps que manger. Personne ne s’en plaint.'],
    cornet: ['Le cornet est croustillant jusqu’à la pointe. Surtout la pointe.', 'Une boule de cette glace a réconcilié deux clubs rivaux.'],
    caisse: ['La caisse a quitté le congélateur. Les pièces sont moins froides.', 'Le tiroir est plus grand que le bac à vanille. On l’a mesuré.'],
  },
  photo: {
    appareils: ['Un appareil à chaque virage intéressant. Les virages posent.', 'Aucun saut n’échappe plus à l’objectif. Aucune grimace non plus.'],
    tirage: ['Un vrai papier épais. On n’ose pas le plier.', 'Ces photos finissent dans un cadre, au-dessus de la cheminée.'],
    caisse: ['Une case pour les billets, une pour les photos ratées qu’on garde.', 'Le tiroir ferme sans flash. C’est un progrès pour tout le monde.'],
  },
  airbag: {
    taille: ['Assez grand pour rater son saut avec élégance.', 'On le voit de loin. On dirait un nuage qui aurait trouvé du travail.'],
    coach: ['On apprend à tomber avant d’apprendre à voler. Dans cet ordre.', 'Un mot du coach, et le saut qui faisait peur devient celui qu’on recommence.'],
  },
  scene: {
    affiche: ['Un vrai nom sur l’affiche, et quelqu’un dans le public l’a reconnu.', 'Des groupes demandent à jouer ici. Certains apportent leur vélo.'],
    sono: ['On entend enfin les paroles. Le chanteur les a revues.', 'Le son est si net que la montagne chante en écho, et juste.'],
  },
  musee: {
    collection: ['Un grand-bi dans l’entrée. Tout le monde demande où est le frein.', 'Des pièces uniques, et un vélo que son ancien propriétaire vient saluer.'],
    billet: ['Le billet est si joli qu’on le garde. Il est donc un peu plus cher.', 'Une visite, une histoire, un vieux timbre de vélo à faire sonner.'],
    caisse: ['Une caisse ancienne, à manivelle. Elle compte juste, elle.', 'La caisse est devenue une pièce de la collection. On s’en sert quand même.'],
  },
  resto: {
    tables: ['Une deuxième rangée face à la vue. On ne se bat plus pour la fenêtre.', 'Chaque table a la vue. On a tourné les chaises, puis la salle.'],
    carte: ['Le dessert a un nom de piste. Il descend tout seul.', 'On réserve pour la vue, on revient pour l’assiette.'],
    caisse: ['L’addition arrive pliée en deux, avec un chocolat.', 'La caisse a sa nappe blanche. Le chef y tient.'],
  },
  tyrolienne: {
    cables: ['Deux câbles côte à côte. Les couples se disputent la victoire.', 'On traverse le ciel en ligne, comme des hirondelles avec des casques.'],
    ticket: ['Le harnais est confortable. Certains gardent la position pour déjeuner.', 'Un seul passage, et on sait déjà à qui on va le raconter.'],
    caisse: ['La caisse est attachée elle aussi. Règle de la maison.', 'Le tiroir a son mousqueton. Il n’a jamais voulu s’envoler.'],
  },
  observatoire: {
    places: ['Assez de sièges pour que tout le monde renverse la tête ensemble.', 'Un silence de salle pleine, et le ciel qui fait le spectacle.'],
    seance: ['On montre Saturne. Il y a toujours quelqu’un pour demander si c’est une photo.', 'Des visiteurs repartent avec une étoile préférée. Ils savent la retrouver.'],
    caisse: ['Une petite lampe rouge au-dessus du tiroir, pour ne pas gêner les étoiles.', 'On compte la caisse dans le noir. On compte aussi les étoiles, c’est plus long.'],
  },
  spa: {
    bains: ['Un deuxième bassin. Le premier est vexé, et toujours à la bonne température.', 'De la vapeur, du calme, et vingt mollets qui disent merci.'],
    soin: ['Le massage trouve des muscles dont on ignorait l’existence.', 'On entre en boitant, on ressort en marchant sur un nuage. Tarif compris.'],
    caisse: ['Le tiroir s’ouvre sans bruit, par respect pour les siestes.', 'La caisse est si détendue qu’elle se ferme toute seule.'],
  },
  telecabine: {
    cabines: ['Les cabines se croisent en l’air. Les gens se font signe, à chaque fois.', 'Un collier de cabines au-dessus du parc. On le voit depuis la route.'],
    panorama: ['Des promeneurs montent sans vélo, avec un pique-nique et des jumelles.', 'La vue est dans tous les guides. La photo est toujours prise du siège de gauche.'],
  },
}

/** La phrase du palier qu'on vient d'atteindre : à mi-chemin et au dernier niveau, rien entre les deux. */
export function upgradeTale(id: BuildingId, up: string, lvl: number, max: number): string | undefined {
  const t = UPGRADE_TALES[id][up]
  return lvl >= max ? t?.[1] : lvl === Math.floor(max / 2) ? t?.[0] : undefined
}
