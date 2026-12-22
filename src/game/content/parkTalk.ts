import type { BuildingId } from '../data'

/** Ce que les riders disent de la situation du parc. Chacun commence par une phrase différente (crowdLines.ts, `from`). `{x}` : une valeur de la partie. Rien ici ne parle d'un paysage précis. */
export const PARK_TALK = {
  live: ['Chut, c’est la finale ! Enfin non, criez ! ALLEZ !', 'Le monsieur au micro n’a pas respiré depuis le départ. On s’inquiète un peu.', 'J’encourage tout le monde. Statistiquement, j’ai déjà gagné.', 'Je ne regarde pas, c’est trop de suspense. Dis-moi quand je peux ouvrir.', 'Mon voisin connaît tous les coureurs. Il en a inventé deux.'],
  cher: ['{x} ! À ce prix-là, je garde le bracelet jusqu’à Noël.', '{x}. J’ai demandé si la montagne était comprise. Elle l’est.', 'À {x}, je ne redescends pas avant la fermeture. Je rentabilise.', '{x} ? J’ai vérifié qu’il n’y avait pas une virgule quelque part.'],
  toilettes: ['Où sont les toilettes ? Pardon ? Comment ça, « ça dépend » ?', 'J’ai cherché les toilettes sur le plan. Il y a un point d’interrogation.', 'On m’a indiqué un rocher. Un rocher très demandé, apparemment.', 'Je ne bois plus depuis dix heures. Ce n’est pas un régime, c’est une stratégie.', 'Superbe parc. Il manque une seule petite pièce, avec un verrou.'],
  chien: ['J’ai caressé le chien. J’ai donc réussi ma journée.', 'Le chien m’a doublé. Il n’a même pas de vélo.', 'J’ai partagé mon sandwich avec le chien. Il a une autre idée du mot « partager ».', 'Le chien a dormi sur mon sac. J’attends. Je n’ose pas le réveiller.'],
  fete: ['Il paraît qu’il y a une fête au parc. J’ai mis mon maillot propre. Enfin, le moins sale.', 'Une fête se prépare. J’ai apporté mon accordéon. On m’a remercié, puis on l’a caché.', 'On cherche des bras pour les lampions. J’ai montré les miens, ils tremblent encore.', 'Je répète mon pas de danse dans les virages. C’est toujours le même : je tombe.'],
  club: ['Le club est parti rouler ailleurs. Destination : {x}. Moi, j’ai la même chose en plus près.', 'Il manque le minibus du club. Ils sont partis : {x}. J’ai toute la piste, tant pis pour eux.', 'Le club m’a demandé si je venais. {x}, c’était tentant. J’avais piscine. J’ai menti.', 'Destination du club : {x}. Ils ont pris ma pompe. Je leur souhaite un beau voyage quand même.'],
  objet: ['Il y a quelque chose au bord de la piste. J’ai dit bonjour, dans le doute.', 'J’ai vu un objet bizarre dans le bas-côté. Je n’étais pas bien placé pour juger, j’y étais aussi.', 'Quelqu’un a perdu quelque chose là-haut. Ou alors c’est une œuvre d’art.', 'J’ai fait un détour pour ne pas rouler dessus. Je ne sais toujours pas sur quoi.'],
  notaire: ['On m’a dit de sourire au notaire. Lequel est le notaire ? Dans le doute, je souris à tout le monde.', 'Un record, aujourd’hui ? Je veux bien aider. Je sais très bien compter jusqu’à moi.', 'Le notaire a noté ma chute. Avec l’heure. Elle est donc officielle.', 'On m’a compté deux fois. J’ai proposé de repasser une troisième.'],
  lendemain: ['J’ai encore la musique de la fête dans la tête. Je pédale en rythme.', 'J’ai dansé hier soir. Mes jambes demandent à voir le règlement.', 'Il y a un lampion accroché à mon casque. Personne ne me l’a dit de la matinée.', 'La fête était si belle que j’ai oublié de rentrer. Bonjour.'],
  tresor: ['Il y a un trésor quelque part. Je regarde sous chaque caillou, surtout quand je tombe dessus.', 'J’ai creusé un trou. On m’a demandé de le reboucher. J’étais tout près, je le sens.', 'J’ai la carte du trésor à l’envers. Cela explique le parking.', 'Je ne cherche pas le trésor. Je me promène avec une pelle, c’est tout.'],
  usee: ['{x}, c’est un marteau-piqueur avec une jolie vue.', 'Sur {x}, j’ai perdu une gourde, un plombage et la fin de ma phrase.', '{x} : chaque trou a une personnalité. J’ai fait la connaissance de tous.', 'J’ai massé mes mains après {x}. Elles tapent encore toutes seules.'],
  nue: ['{x}, c’est joli, mais un peu sage. Il faudrait une bosse ou deux.', '{x} : j’ai eu le temps de compter les cailloux. Il y en a assez pour faire un saut.', 'Sur {x}, j’ai bâillé dans un virage. Le virage s’est vexé.', 'Belle ligne, {x}. Il ne lui manque qu’une surprise. Même une petite.'],
}
export const say = (key: keyof typeof PARK_TALK, x = '') => PARK_TALK[key].map((t) => t.replace('{x}', x))

/** Deux souvenirs de plus par service (le premier est dans riderLines.ts). */
export const MORE_SEEN: Partial<Record<BuildingId, [string, string]>> = {
  ecole: ['À l’école, j’ai appris à freiner. J’aurais aimé le savoir ce matin.', 'Le moniteur a dit « presque ». C’est le plus beau mot de ma journée.'],
  pumptrack: ['Au pumptrack, un enfant m’a attendu. Puis il a fini par m’expliquer.', 'J’ai tourné en rond pendant une heure. Je n’ai jamais été aussi loin.'],
  lavage: ['La boue est partie. En dessous, il y avait une rayure que j’aimais moins.', 'J’ai lavé mon vélo, puis mes chaussures, puis un monsieur qui passait. Pardon encore.'],
  hebergement: ['J’ai pris la chambre du haut. J’entends déjà la piste qui m’appelle.', 'Mon vélo dort au local. Je lui ai dit bonne nuit, on m’a regardé.'],
  camping: ['J’ai monté ma tente en onze minutes. Je l’ai démontée en une, sans le vouloir.', 'Mon voisin de tente ronfle en montée et se tait en descente.'],
  piquenique: ['On a échangé nos sandwichs avec la table d’à côté. On a perdu au change, mais gagné des amis.', 'J’ai posé ma chips une seconde. Un oiseau attendait cette seconde depuis midi.'],
  ebike: ['La batterie a duré plus longtemps que moi. On s’est quittés bons amis.', 'J’ai mis le mode turbo. J’ai vu ma belle-mère passer dans l’autre sens.'],
  parcenfants: ['Mon fils m’a donné rendez-vous à dix-huit heures. Il a six ans et un planning.', 'J’ai essayé le petit toboggan. On est venu m’aider. Poliment.'],
  glacier: ['J’ai mangé ma glace en roulant. J’en ai sur la visière, le guidon et un arbitre.', 'J’ai pris citron pour être raisonnable. Et chocolat, pour fêter cela.'],
  photo: ['Sur la photo, j’ai les yeux fermés. On voit que je fais confiance.', 'J’ai acheté la photo d’un inconnu. Il saute mieux que moi, et de loin on dirait moi.'],
  airbag: ['Le coussin géant a fait « pouf ». Moi aussi.', 'J’ai raté mon saut, réussi mon atterrissage, et perdu une chaussure dedans.'],
  scene: ['On m’a fait monter sur scène. J’ai joué du triangle. Le public a été très digne.', 'J’ai chanté le refrain avec mon casque. L’écho était pour moi tout seul.'],
  musee: ['Au musée, une selle de 1880. J’ai eu mal en la regardant.', 'Le guide du musée a pleuré devant un pédalier. J’ai pleuré aussi, par politesse.'],
  resto: ['Au restaurant, on m’a servi une assiette avec un virage relevé en purée. J’ai pris l’intérieur.', 'J’ai gardé mon casque à table. Le serveur m’a proposé de le mettre au vestiaire, avec honneur.'],
  tyrolienne: ['Sur la tyrolienne, j’ai voulu saluer. J’ai tourné comme un jambon.', 'J’ai fermé les yeux sur la tyrolienne. J’y retourne pour voir la vue.'],
  observatoire: ['J’ai vu un point rouge dans le télescope. C’était Mars, ou le parking.', 'On m’a montré une étoile qui n’existe peut-être plus. J’ai rappelé ma mère.'],
  spa: ['Au spa, on m’a demandé où j’avais mal. J’ai demandé s’ils avaient la soirée.', 'Je sors du bain. Je suis fripé, heureux et légèrement mou.'],
  telecabine: ['Dans la télécabine, huit inconnus et mon guidon. On est maintenant neuf amis.', 'La télécabine balance un peu. J’ai chanté, pour les autres. Ils ont préféré le vent.'],
}
/** Deux phrases de plus par année à thème. */
export const MORE_THEME: Record<string, [string, string]> = {
  familles: ['On a perdu mamie dans la file. Elle est revenue avec quatre amis et un classement.', 'Mon petit frère a pleuré pour partir, puis pour rester. On reste.'],
  shapers: ['Une élève shaper a mesuré ma chute. Il paraît que la pente était parfaite.', 'J’ai demandé à quoi servait la petite bosse. On m’a offert un café et un cours.'],
  dolce: ['J’ai mis deux heures à descendre. J’ai pris un dessert au milieu.', 'On m’a dit « prenez votre temps ». Je l’ai pris. Je le garde.'],
  jeux: ['Je me commente à voix haute dans les virages. Le public est debout. Enfin, j’imagine.', 'J’ai salué la caméra. C’était une cabane à oiseaux.'],
  retro: ['Mon vélo grince depuis 1994. C’est sa chanson.', 'J’ai ressorti la banane, le bandeau et la confiance de mes vingt ans.'],
  brume: ['J’ai suivi une silhouette pendant dix minutes. C’était un panneau.', 'La vue est superbe, paraît-il. On me l’a décrite.'],
  clubs: ['Trois clubs se sont salués ce matin. Cela a pris jusqu’à midi.', 'J’ai été recruté sur le parking. Je ne sais pas par qui, mais j’ai déjà le maillot.'],
  etoiles: ['J’ai dit merci à un monsieur avec un carnet. Il faisait ses courses.', 'Tout le monde est si aimable que j’ai vérifié ma braguette.'],
  cinema: ['J’ai fait mon entrée au ralenti, comme dans le film. En vrai, c’est juste lent.', 'Ma compagne fait la bande-son. Elle a coupé la musique pendant ma chute.'],
  anciens: ['On s’est reconnus à nos cicatrices. Puis à nos vélos. Puis à nos blagues.', 'J’ai montré à mon fils où j’étais tombé. Il y est tombé aussi. C’est la tradition.'],
}
