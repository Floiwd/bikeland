// Les phrases des riders liées à ce qu'ils ont vraiment sous les roues, sous les yeux ou derrière eux.
import type { BuildingId } from '../data'

/** Juste avant l'aménagement : une phrase de prudent, une phrase d'habitué. Tout élément de piste doit être là (testé). */
export const AHEAD: Record<string, [string, string]> = {
  virage: ['Le virage penche. Donc je penche. Donc tout va bien.', 'Relevé comme il faut. Je m’y couche comme dans un hamac.'],
  bosses: ['Une bosse, deux bosses… Mon petit-déjeuner compte avec moi.', 'Je pompe, je pousse, je ne pédale plus. C’est de la magie avec des mollets.'],
  passerelle: ['Elle est large, la passerelle. Je me le répète. Elle est large.', 'Le bois chante sous les roues. Il chante faux, mais il chante.'],
  table: ['On peut aussi rouler dessus, non ? Dites-moi qu’on peut rouler dessus.', 'Départ, plateau, réception. Et entre les deux, un silence magnifique.'],
  rockgarden: ['Ce n’est pas un jardin, c’est un déménagement de cailloux.', 'Je choisis mes pierres. Elles, elles ne me choisissent pas toujours.'],
  stepdown: ['La piste est partie. Elle est plus bas. Il faut la rejoindre.', 'Le sol descend plus vite que moi. Je le rattrape toujours.'],
  northshore: ['Des planches dans les arbres. Un écureuil me regarde et il a peur pour moi.', 'Regarder le bout des planches. Pas le bord. Surtout pas l’écureuil.'],
  wallride: ['Rouler sur un mur. Un mur ! On m’a appris à m’arrêter devant.', 'Trois mètres à l’horizontale. Ma mère croit que je fais du vélo de route.'],
  drop: ['Il y a une marche. Il n’y a pas d’escalier. J’ai une question.', 'On ne saute pas, on laisse partir la roue. Et un peu de soi-même.'],
  gap: ['Il manque un morceau de piste ! Quelqu’un l’a signalé ?', 'Ne pas regarder le trou. Le trou, lui, me regarde depuis ce matin.'],
  gue: ['Mes chaussettes étaient sèches. Je tenais à le dire.', 'De l’eau jusqu’aux moyeux, un arc-en-ciel derrière. Encore.'],
  baleine: ['On m’a dit : c’est une baleine. Je lui ai dit bonjour, au cas où.', 'Je monte sur son dos, je redescends par la queue. Merci, madame.'],
  racines: ['L’arbre n’a pas rangé ses affaires.', 'Léger sur le guidon. Les racines n’aiment pas qu’on insiste.'],
  tunnel: ['Il fait noir ! Ah non, j’ai fermé les yeux.', 'Le bruit des roues là-dedans… Je crie toujours un peu. Ça résonne bien.'],
  bascule: ['Ça monte… ça bouge… POURQUOI ÇA BOUGE ?', 'Attendre le toc. Toujours attendre le toc. Puis filer.'],
  hip: ['On décolle par là et on atterrit par ici. Et moi, je vais où ?', 'Un petit coup de hanche, et la photo est réussie.'],
  escalier: ['Des marches. En granit. Je vais descendre à pied et raconter autre chose.', 'Tac, tac, tac, tac. Mes dents connaissent la chanson.'],
  spirale: ['Je tourne. Je tourne encore. Je crois que je me suis vu.', 'Deux tours de bois et je ressors dans l’autre sens. Mieux qu’un manège.'],
  rampe: ['D’ici, on voit ma maison. Je voudrais y être.', 'Le vent se tait juste avant le décollage. C’est pour ça que je reviens.'],
  rondin: ['C’est un arbre couché. Il a eu raison, je vais faire pareil.', 'Tout droit, les genoux souples. L’arbre fait le reste.'],
  bol: ['Je suis une petite cuillère dans un grand bol.', 'Un tour de plus que nécessaire. Comme toujours.'],
  quarter: ['Je monte, et après ? Personne ne m’a parlé de l’après.', 'Monter, s’arrêter une seconde dans le ciel, redescendre. La seconde est longue.'],
  dalle: ['Elle est lisse, elle est raide, elle a l’air de très bonne humeur. Pas moi.', 'La gomme accroche. Il faut y croire un peu plus que la pente.'],
  pont: ['Il bouge. Il ne bouge que quand je le regarde. Je ne regarde plus.', 'Au milieu du pont, il n’y a plus que le vent et mon dérailleur.'],
  arete: ['À gauche, le vide. À droite, l’autre vide.', 'Un fil de terre et du ciel des deux côtés. Je respire après.'],
  tremplin: ['J’ai volé ! Dix centimètres, mais j’ai volé !', 'Le même qu’à mes débuts. Je le prends encore, pour dire bonjour.'],
  toboggan: ['Des murs des deux côtés. Au moins, je ne peux pas me perdre.', 'On monte à gauche, on monte à droite, et la terre fait le travail.'],
  cascade: ['Je voulais une douche. Pas maintenant.', 'Derrière l’eau, on n’entend plus rien. Juste une seconde, et le soleil revient.'],
}
/** Ce qu'on raconte en rentrant, quand le parc a mieux qu'une caisse et une navette. */
export const SEEN: Partial<Record<BuildingId, string>> = {
  ecole: 'Le moniteur m’a dit « regarde loin ». Je regarde mon lit.',
  pumptrack: 'Cinq tours de pumptrack sans pédaler. Je ne sens plus mes bras, mais je les ai encore.',
  lavage: 'Mon vélo est propre. C’est le seul de nous deux.',
  hebergement: 'Je dors ici ce soir. J’ai demandé une chambre avec vue sur la file d’attente.',
  camping: 'Ce soir, saucisses au camping. Demain, on dira que c’était de la récupération.',
  piquenique: 'Le pique-nique était parfait. La fourmi qui a pris mon fromage est du même avis.',
  ebike: 'J’ai essayé l’électrique. J’ai doublé un lycéen dans la montée. J’ai soixante-deux ans.',
  parcenfants: 'Ma fille a choisi : elle vit au parc des petits, maintenant. On viendra le dimanche.',
  glacier: 'Trois boules, une par descente. J’ai peut-être un peu arrondi les descentes.',
  photo: 'Sur la photo, on ne voit que ma bouche. Elle est très grande ouverte.',
  airbag: 'J’ai sauté dans un coussin géant. À quarante-huit ans. J’y retourne.',
  scene: 'Le chanteur a fini sur un vélo. Le vélo chantait plus juste.',
  musee: 'Au musée, ils ont un vélo sans freins de 1890. J’ai eu le même en location, en 1998.',
  resto: 'Au restaurant, le menu est si bien écrit que j’ai failli l’applaudir.',
  tyrolienne: 'La tyrolienne ! J’ai crié d’un bout à l’autre. Et un peu après l’arrivée.',
  observatoire: 'J’ai regardé la Lune de près. Aucune trace de pneu. Il reste tout à faire.',
  spa: 'Vingt minutes de bain chaud. Je n’ai plus d’os.',
  telecabine: 'Dans la télécabine, une dame tricotait. Elle ne descend jamais, elle vient pour le trajet.',
}
export const AT_NIGHT = [
  'Ma lampe éclaire deux mètres. Je découvre donc la piste deux mètres par deux mètres.',
  'La nuit, tous les cailloux ont l’air de dormir. Aucun ne dort.',
  'Un hibou m’a regardé passer. Il a noté quelque chose.',
  'On entend tout, la nuit : la rivière, les roues, et mon cœur qui dépasse la limite.',
  'J’ai éteint ma lampe pour voir les étoiles. J’ai surtout vu un arbre, de très près.',
  'La nuit, je roule plus doucement et je raconte que j’allais plus vite.',
  'Quelqu’un me suit depuis le départ. C’est mon ombre. Elle freine mieux que moi.',
  'Deux petits yeux verts au bord du virage. Je leur ai laissé la priorité.',
]
export const MORNING = [
  'Première trace du matin. La piste n’a encore servi à personne, elle sent le neuf.',
  'Réveillé avant le réveil. Ça ne m’arrive jamais pour le bureau.',
  'J’ai mis mon maillot à l’envers. On dira que c’est une tactique.',
  'La rosée brille sur la piste. C’est très beau, et très glissant.',
  'Mon café est encore dans la voiture. Mon esprit aussi.',
  'Les oiseaux chantent. Ils ont l’air de se moquer, mais gentiment.',
  'Je suis là le premier. J’ai gagné, non ?',
]
export const EVENING = [
  'La lumière est dorée, mes jambes sont en bois. Une petite dernière ?',
  'On avait dit une dernière il y a trois dernières.',
  'De grandes ombres traversent la piste. Je saute par-dessus, c’est gratuit.',
  'Mon téléphone dit huit heures d’activité. Mon téléphone est sous le choc.',
  'Le soleil se couche. Il a de la chance.',
  'J’ai promis d’être à la maison pour le dîner. Je n’ai pas dit quel jour.',
  'Tout le monde a la même tête : cheveux en l’air, sourire de travers.',
]
/** Une phrase par saison à thème (testé). */
export const THEME: Record<string, string> = {
  familles: 'On est venus à onze. On était douze ce matin, mais tonton a trouvé le bar.',
  shapers: 'Un élève shaper m’a expliqué ce virage pendant vingt minutes. Il avait les larmes aux yeux.',
  dolce: 'Cette année, je ralentis. Je me suis fait doubler par un papillon, et on s’est salués.',
  jeux: 'J’ai vu les championnats à la télé. Je sais donc tout faire. En théorie.',
  retro: 'Mon maillot fluo de 1993 me va encore. À condition de ne pas respirer.',
  brume: 'Je descends dans un nuage. Quelqu’un crie « à droite ! ». Je ne sais pas qui. Merci.',
  clubs: 'Notre club a voté la couleur du maillot. On est deux clubs, maintenant.',
  etoiles: 'Et si le critique anonyme, c’était moi ? Personne ne m’a offert de café, donc non.',
  cinema: 'Dans le film, le héros atterrissait mieux. Mais il avait un matelas et un cascadeur.',
  anciens: 'J’étais là le premier été. Il y avait une caisse, une navette et beaucoup d’optimisme.',
}
/** Le décor de chaque montagne. */
export const PLACE: Record<string, string[]> = {
  alpes: ['Il y a une marmotte sur le bord. Elle juge les trajectoires.', 'L’air sent la résine et le reblochon. Je ne me plains pas.', 'Un sommet enneigé, un lac, et moi au milieu avec un pneu mou.',
    'Les cloches des vaches donnent le tempo. Aujourd’hui, elles sont pressées.', 'J’ai demandé mon chemin à un berger. Il m’a montré le ciel, puis il a souri.', 'Une pomme de pin est tombée devant moi. J’ai fait un écart digne d’un championnat.', 'Le lac est là, tout en bas. Il attend que je rate un virage.', 'Un chamois est passé sur la même ligne, sans vélo, et plus vite.', 'Il fait frais à l’ombre et chaud au soleil. Je change de saison à chaque virage.', 'L’écho m’a répondu « encore ». Je n’avais rien demandé, mais d’accord.'],
  canyon: ['Tout est rouge ici. Même moi, mais c’est le soleil.', 'Le silence est si grand que j’entends ma gourde penser.', 'Un lézard m’a regardé tomber sans faire un geste.',
    'J’ai de la poussière dans des endroits dont j’ignorais l’existence.', 'Une arche de pierre, un virage, et l’impression de rouler dans un vieux film.', 'J’ai salué un cactus de loin. De loin, il ressemblait à mon oncle.', 'La roche garde la chaleur. Mes pneus aussi. On cuit tous ensemble, gentiment.', 'Le vent a effacé mes traces. J’ai donc le droit de recommencer.', 'Trois vautours tournent là-haut. Je pédale avec beaucoup d’entrain.', 'On voit si loin que j’aperçois déjà ma fatigue de demain.'],
  ile: ['Il y a un perroquet qui imite mon frein. Il le fait mieux que mon frein.', 'Le volcan fume un peu. On m’a dit que c’était normal. On m’a dit ça en courant.', 'J’ai du sable, du sel et de la mangue partout. Je reste.',
    'La terre est noire, la mer est bleue, et mon maillot n’a plus de couleur du tout.', 'Une averse de trois minutes. Je suis trempé, puis sec, puis content.', 'Les fougères me frappent les bras. Je les remercie à chaque fois, par politesse.', 'J’entends la cascade avant de la voir. Je l’ai sentie avant de l’entendre.', 'Un crabe a pris l’intérieur du virage. Trajectoire parfaite.', 'En bas, il y a la plage. C’est la meilleure ligne d’arrivée du monde.', 'Le sol est tiède. C’est le volcan qui chauffe la piste, quelle attention.'],
}
