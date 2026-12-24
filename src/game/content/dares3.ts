/** Papi Roger, encore : trois façons de lancer et quatre de reconnaître, en plus, pour chaque défi. Tout nouveau défi doit y être (testé). */
export const LAST_DARES: Record<string, { dare: [string, string, string]; win: [string, string, string, string] }> = {
  riders: {
    dare: ['J’ai mis deux chaises de plus. Une pour mes jambes, une pour l’optimisme.', 'Hier, c’était bien. Aujourd’hui, je veux devoir pousser quelqu’un pour m’asseoir.', 'Je fais un trait par personne sur mon journal. Il me reste de la place dans les sports.'],
    win: ['Il n’y a plus de place dans mon journal. J’ai fini sur la manche de Marcel.', 'J’ai reconnu trois cousins. Je n’ai que deux cousins.', 'Quelqu’un s’est assis sur mes jambes. Il s’est excusé, on a bavardé.', 'Il a fallu faire la queue pour faire la queue. Magnifique.'],
  },
  recette: {
    dare: ['Un sou est un sou. Deux sous, c’est déjà un projet.', 'J’ai demandé une augmentation à Marcel. Il m’a renvoyé vers ta caisse.', 'Je veux que le comptable transpire. De joie, mais qu’il transpire.'],
    win: ['Le comptable a ouvert la fenêtre. C’est gagné.', 'J’ai voulu porter la caisse. J’ai changé d’avis.', 'J’ai enfin pu dire « nous sommes riches » à table. On m’a repassé les haricots.', 'Marcel a sifflé en voyant le total. Il ne sait pas siffler, il a surtout soufflé.'],
  },
  services: {
    dare: ['Quelqu’un a faim, quelque part dans ce parc. C’est moi, mais il y en a d’autres.', 'Un rider sans gourde, c’est une plante sans pot. Occupe-t’en.', 'Je fais le tour des comptoirs. À chacun, je dis « et avec ceci ? ».'],
    win: ['On m’a vendu un parapluie pour vélo. Je n’ai pas de vélo. Quel talent.', 'Même Marcel a sorti son porte-monnaie. Il y avait de la buée dedans.', 'J’ai dit « et avec ceci ? » à un monsieur. Il a tout repris en double.', 'Je suis entré pour demander l’heure. J’ai un sac dans chaque main.'],
  },
  sat: {
    dare: ['Je me suis entraîné à sourire devant la glace. Elle n’a rien dit, c’est déjà ça.', 'Si quelqu’un fait la tête, prête-lui la mienne. Il se trouvera mieux tout de suite.', 'Il paraît que le bonheur se partage. Coupe des petites parts, il y a du monde.'],
    win: ['J’ai mal aux joues. À mon âge, c’est un sport.', 'Un bébé m’a souri. Il n’avait pas plus de dents que moi. On s’est compris.', 'Le livre des réclamations a servi à caler une table. Il est enfin utile.', 'On m’a dit merci et je n’avais rien fait. J’ai dit « je vous en prie ».'],
  },
  pistes: {
    dare: ['Une bonne piste, ça s’entretient comme un secret. Tous les jours, et sans en parler.', 'J’ai posé une bille au départ. Si elle s’arrête, c’est qu’il y a du travail.', 'Prends le râteau. Moi, je prends la chaise, je regarderai si c’est droit.'],
    win: ['La bille est arrivée en bas. Marcel aussi, il voulait la rattraper.', 'C’est si lisse que j’ai ôté mes chaussures. Marcel me les a rendues.', 'J’ai regardé si c’était droit. C’était ma chaise qui penchait.', 'J’ai passé le doigt sur le virage. Pas une miette.'],
  },
  forfaits: {
    dare: ['Dis bien fort « pour la journée ? ». Les gens n’osent jamais dire non à une journée.', 'J’ai proposé d’animer le guichet. On m’a proposé de m’asseoir.', 'Accroche-leur ça au guidon. C’est comme une médaille, mais avant l’effort.'],
    win: ['Il y a tant de forfaits aux guidons que l’on dirait un mariage.', 'Le rouleau de tickets est fini. J’ai demandé le carton du milieu, pour ma longue-vue.', 'Un monsieur en a acheté deux. Un pour lui, un pour son vélo.', 'Je tenais la porte du guichet. Elle ne s’est pas refermée de la journée.'],
  },
  sourires: {
    dare: ['Le plus important, c’est la fin. Demande aux gâteaux.', 'Ce soir, j’agite un mouchoir à la sortie. Fais en sorte qu’on me réponde.', 'Un bon départ, c’est quand les enfants dorment avant le premier virage.'],
    win: ['Mon mouchoir a eu quarante réponses. Et un rhume, de quelqu’un d’autre.', 'J’ai compté onze enfants endormis. Et un père, mais il ne conduisait pas.', 'Une voiture est revenue. Ils avaient oublié de dire au revoir.', 'Quelqu’un a klaxonné tout le long de la route. J’ai levé ma canne tout le long aussi.'],
  },
  coffres: {
    dare: ['Une tirelire pleine n’accepte plus personne. Comme mon beau-frère.', 'J’ai un truc : je secoue. Si ça ne sonne plus, c’est que c’est trop tard.', 'Fais le tour avant la soupe. Après la soupe, on ne fait plus rien de bien.'],
    win: ['J’ai secoué chaque coffre. Rien. J’ai donc secoué Marcel, par habitude.', 'Tu es passé partout avant la soupe. Il en reste un bol.', 'Rien n’a débordé. Même pas le lait, et pourtant je le surveillais.', 'Ta tournée était si bien faite que le facteur a pris des notes.'],
  },
  travaux: {
    dare: ['Il y a une planche là-bas qui s’ennuie. Fais-en quelque chose.', 'Marcel a retrouvé son marteau. Dépêche-toi, avant qu’il ne s’en serve.', 'Construis. Moi, je viendrai dire « tiens, c’est nouveau », j’ai beaucoup répété.'],
    win: ['« Tiens, c’est nouveau ! » Voilà. J’attendais depuis ce matin.', 'Je me suis assis dessus, je me suis levé dessus. C’est du solide.', 'La planche ne s’ennuie plus. Elle a même des visites.', 'On a caché le marteau de Marcel. C’est notre plus belle réussite du jour.'],
  },
  accueil: {
    dare: ['Compte-les à l’arrivée, compte-les au départ. C’est tout le métier.', 'J’ai préparé un discours de bienvenue. Il commence en 1953. Fais vite.', 'Un groupe content, cela s’entend du parking. Je vais au parking.'],
    win: ['Ils étaient quinze à l’arrivée, seize au départ. Marcel est rentré avec eux.', 'Ils ont applaudi mon discours. J’en étais à 1954.', 'Je les ai entendus du parking. Et le parking les a entendus aussi.', 'Ils m’ont donné leur casquette. Je la mets par-dessus la mienne.'],
  },
  reserver: {
    dare: ['Demain, c’est comme une chaise : si tu ne la gardes pas, quelqu’un s’assied.', 'Je réserve toujours deux fois. Une pour moi, une pour ma mémoire.', 'Réponds avant la troisième sonnerie. Après, les gens raccrochent, ou ils réfléchissent.'],
    win: ['Un nom dans le carnet, c’est une lumière à la fenêtre.', 'Marcel a voulu réserver aussi. Pour hier. On a fait ce que l’on a pu.', 'J’ai mis un nœud à mon mouchoir pour m’en souvenir. C’est pour toi, le nœud.', 'Ils ont dit « à demain ». J’aime beaucoup les gens qui disent « à demain ».'],
  },
  histoire: {
    dare: ['Un parc sans histoires, c’est un jardin sans fourmis. Quelqu’un va venir. Écoute.', 'Quand j’hésite, je demande l’avis de ma femme. Puis je fais comme elle a dit.', 'Ne cherche pas la bonne réponse. Cherche la tienne, elle n’est jamais loin.'],
    win: ['Tu as tranché pendant que je cherchais mes lunettes. Elles étaient sur Marcel.', 'J’ai raconté ta réponse à ma femme. Elle a dit « enfin quelqu’un ».', 'C’est fait, et on n’en meurt pas. On le raconte même au dîner.', 'Je n’ai pas tout compris, mais je suis fier. Cela m’arrive souvent avec toi.'],
  },
  averse: {
    dare: ['Mon genou m’avait prévenu. Il est plus fiable que la radio.', 'Il y a deux sortes de gens : ceux qui rentrent, et ceux qui auront une histoire.', 'Ouvre grand la porte, et mets un paillasson. Un grand.'],
    win: ['Le paillasson a démissionné. On l’a remercié pour tout.', 'Ils ont tous une histoire, maintenant. Elles commencent toutes par « il pleuvait ».', 'Mon genou n’y croyait pas. Il me doit cinq centimes.', 'On a étendu les chaussettes devant le comptoir. C’est la plus belle des guirlandes.'],
  },
  matin: {
    dare: ['Avant midi, l’air est neuf. Après, il a déjà servi.', 'Les lève-tôt sont de braves gens. Ils ne parlent pas encore, c’est reposant.', 'J’ai mis de l’ordre dans la matinée. Il ne manque plus que les gens dedans.'],
    win: ['La matinée affichait complet. J’ai dû rester debout dedans.', 'Ils étaient là si tôt qu’ils ont pris le petit déjeuner de Marcel.', 'Midi sonne, et tout le monde a déjà raconté sa journée. J’ai bien dormi, merci.', 'J’ai dit « bonjour » si souvent que j’ai continué l’après-midi.'],
  },
  bonjour: {
    dare: ['Touche-les du doigt, un par un. Doucement, certains sont en plein virage.', 'Il y en a un, là-bas, à qui personne n’a parlé aujourd’hui. Je le vois à ses épaules.', 'Tu peux aussi dire « salut ». Moi, je dis « jeunesse », ça marche avec tout le monde.'],
    win: ['Celui aux épaules basses est reparti en sifflant. Voilà. C’est tout ce que je voulais.', '« Bonjour, jeunesse ! » Il avait soixante-dix ans. Il était ravi.', 'J’ai vu des mains se lever jusque dans le grand virage. Une seule est tombée.', 'On m’a salué en croyant que j’étais de la famille. J’ai demandé des nouvelles de tous.'],
  },
  cliche: {
    dare: ['Cette bête a un meilleur profil que Marcel. Dépêche-toi avant qu’elle ne le sache.', 'Je l’ai vue ce matin. Elle m’a vu aussi. On était tous les deux déçus.', 'Pas de flash. À mon mariage, on ne voit que mes yeux.'],
    win: ['Regarde ce regard. On dirait ma tante, mais en plus doux.', 'Elle a posé, je t’assure qu’elle a posé. On sent l’habitude.', 'Marcel l’a montrée à tout le monde en disant « nous avons réussi ». Nous.', 'La bête aura un cadre. Marcel aura un clou, il voulait participer.'],
  },
  trouvaille: {
    dare: ['Tout ce qui tombe d’une poche a été important cinq minutes. Va voir.', 'J’ai perdu un bouton en 1977. Si c’est lui, ne dis rien, apporte-le-moi.', 'Regarde là où personne ne regarde. C’est ainsi que j’ai trouvé ma femme.'],
    win: ['Ce n’est pas mon bouton. C’est mieux, mais ce n’est pas mon bouton.', 'Tu as l’œil. Moi, j’ai marché dessus deux fois en disant « tiens, ça roule ».', 'On l’a posé sur le comptoir. Tout le monde a une théorie. La mienne parle d’un cirque.', 'Quelqu’un va être bien content ce soir en vidant ses poches à l’envers.'],
  },
  habitue: {
    dare: ['Les habitués ne demandent jamais rien. C’est pour cela qu’il faut aller les voir.', 'Il vient tous les jours, il dit que c’est pour l’air. Personne ne vient pour l’air.', 'Va l’écouter. Tu verras, au bout d’un moment, on a moins de choses à dire et on reste.'],
    win: ['Vous avez parlé longtemps. Le banc est encore tiède.', 'J’ai tout entendu. Enfin, j’ai tout entendu sauf les mots.', 'Depuis, quand il passe, il lève deux doigts du guidon. C’est énorme, deux doigts.', 'Il m’a demandé qui tu étais. J’ai dit « quelqu’un qui s’arrête ». Il a hoché la tête.'],
  },
  mascotte: {
    dare: ['Le chien a une feuille morte à te montrer. Il y tient beaucoup.', 'Il a couru toute la matinée après rien. Il aimerait en parler à quelqu’un.', 'Gratte-le derrière l’oreille gauche. La droite, c’est pour moi, on a un accord.'],
    win: ['Il a posé la feuille à tes pieds. Il ne me l’a jamais proposée, à moi.', 'Il ronfle. Marcel dit que c’est moi. On ne saura jamais.', 'Sa queue a renversé mon café. Je n’ai rien dit, il avait l’air si heureux.', 'Il sent le chien heureux. C’est comme le chien mouillé, mais on pardonne.'],
  },
  lecon: {
    dare: ['Commence par la chute. Comme ça, après, il n’y a que des bonnes nouvelles.', 'Ton élève a mis son casque dès le petit déjeuner. Sa mère a dû passer la tartine par-dessous.', 'Montre une fois, regarde dix fois. L’inverse, c’est du spectacle.'],
    win: ['Ton élève a tout raconté à la boulangère. Elle sait prendre un virage, maintenant.', 'J’ai suivi le cours de loin. J’ai réussi le regard. Il me manque le vélo.', 'Il y a eu un « j’y arrive ! » si fort que Marcel a félicité sa soupe.', 'On reconnaît une bonne leçon : c’est le professeur qui sourit le plus.'],
  },
  'chez-cafe': {
    dare: ['On m’a limité à deux tasses par jour. Compte donc sur les autres.', 'Le café, c’est du feu poli. Sers-en à tout le monde.', 'Mets-toi au comptoir et dis « comme d’habitude ? ». Même aux nouveaux. Surtout aux nouveaux.'],
    win: ['Un nouveau a répondu « comme d’habitude ». C’en est un, maintenant.', 'Il reste du marc pour lire l’avenir. Il dit : « Encore un. »', 'Marcel parle très vite depuis midi. On a presque compris une phrase.', 'J’ai tenu mes deux tasses. Des grandes. On n’a pas précisé.'],
  },
  'chez-snack': {
    dare: ['J’ai prévenu ma femme que je rentrerais avec de l’appétit. C’est faux, aide-moi à mentir.', 'Un sandwich bien fait tient dans une main et dans la mémoire.', 'Quand la file avance, le moral avance. Nourris-moi cette file.'],
    win: ['Ma femme a compris au premier coup d’œil. J’avais de la sauce sur la casquette.', 'Il restait un cornichon. On a tiré au sort. J’ai un cornichon.', 'La file a disparu, mais les gens sont restés assis. C’est le plus beau compliment.', 'Marcel a commandé « la même chose que le monsieur ». Le monsieur, c’était lui, à midi.'],
  },
  'chez-boutique': {
    dare: ['Dis-leur que cette couleur leur va bien. Une fois sur deux, c’est vrai.', 'Les chaussettes, c’est comme les amis. On en perd, il faut en refaire.', 'J’ai essayé les lunettes. Je vois tout en jaune et je me trouve très bien.'],
    win: ['J’ai gardé les lunettes jaunes. Marcel a enfin bonne mine.', 'Quelqu’un a acheté le mannequin. Pas les habits, le mannequin.', 'Le miroir de la cabine est fatigué. Il a dit « superbe » toute la journée.', 'Je suis ressorti avec six paires de chaussettes. J’ai refait mes amis.'],
  },
}
