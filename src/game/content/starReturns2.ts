// Une star fidèle revient bien plus de trois fois : trois arrivées et trois petites phrases de plus pour chacune, dites après celles de starReturns.ts.
type Three = [string, string, string]
export const MORE_RETURNS: Record<string, { arrive: Three; again: Three }> = {
  star1: { // Léa, championne
    arrive: ['Léa a salué d’un signe de tête. Elle a déjà repéré une ligne que personne n’avait vue.', 'On a retrouvé un ruban de chronométrage au départ. Léa s’est levée tôt.', 'Léa est de retour. La machine à café a proposé un double, sans qu’on lui demande.'],
    again: ['J’ai gagné une course dimanche. J’ai pensé à ton deuxième virage. Il est mieux.', 'J’ai essayé de rouler lentement, une fois. Je me suis perdue.', 'Mon entraîneur demande pourquoi je reviens toujours ici. J’ai répondu : « Pour l’entraînement. » Il n’est pas dupe.'],
  },
  star2: { // Gus, ancien
    arrive: ['Quelqu’un raconte 1989 près du départ, avec les mains. Gus est revenu.', 'Gus a apporté sa propre chaise pliante. Elle a plus de victoires que beaucoup de gens.', 'Un vélo sans suspension est appuyé contre l’accueil. Gus ne doit pas être loin de la cafetière.'],
    again: ['Mes genoux m’ont dit de ne pas venir. On s’est disputés dans la voiture.', 'J’ai montré ton parc à un vieux copain. Il a dit « pas mal ». Il n’avait rien dit depuis 1994.', 'J’ai regardé les prix d’une suspension. Puis j’ai bien ri, et j’ai fermé le catalogue.'],
  },
  star3: { // Théo, 17 ans
    arrive: ['Théo est arrivé. Sa mère aussi. Elle a choisi la chaise qui tourne le dos aux sauts.', 'Il y a un cahier de maths ouvert sur une bosse. Théo révise, à sa façon.', 'Théo a sauté la barrière du parking. Elle était pourtant ouverte.'],
    again: ['J’ai eu onze en maths ! J’ai calculé une rotation. Le prof a demandé à voir la vidéo.', 'Ma mère a ouvert un œil, l’autre jour. Un seul. On progresse.', 'J’ai essayé d’apprendre le saut à mon chat. Il savait déjà.'],
  },
  star4: { // Claire, conseils
    arrive: ['Claire est là. Trois riders ont remis de la pression dans leurs pneus, par précaution.', 'Un thermos, un carnet, un crayon bien taillé : Claire a pris la table du coin.', 'Claire est arrivée par le chemin le plus raide. Elle appelle ça un échauffement.'],
    again: ['J’ai relu mes notes sur ton parc. J’avais écrit « à revoir ». Je suis venue vérifier.', 'J’ai enfin crevé quelque part sans rustine. Un enfant m’a dépannée. J’ai pris des notes.', 'J’ai conseillé ton parc à une amie. Elle m’a conseillé de dormir un peu plus.'],
  },
  star5: { // Malik, vidéaste
    arrive: ['Malik a demandé à la lumière de ne pas bouger. Elle est restée jusqu’à midi.', 'Quelqu’un descend la piste à reculons, une caméra devant les yeux. Bonjour, Malik.', 'Malik est revenu avec deux batteries et trois idées. Il manque déjà de batteries.'],
    again: ['Ta vidéo a été vue par ma grand-mère. Elle l’a mise en plein écran. C’est mon meilleur public.', 'J’ai filmé un coucher de soleil sans vélo. Personne n’a compris. Moi non plus.', 'Mon drone connaît la route. L’autre jour, il est parti sans moi.'],
  },
  star6: { // Yuna, endurance
    arrive: ['Quelqu’un a fait trois fois le tour du parking pour s’échauffer. Yuna est là.', 'Yuna est venue avec onze amis et une seule crème solaire. Il en reste.', 'On a entendu « encore une ! » avant même la première montée. C’est Yuna.'],
    again: ['J’ai fait deux cents kilomètres hier. Ne le dis pas à mon club, j’avais promis de me reposer.', 'J’ai une nouvelle recette de barres aux figues. Elles sont dures. On s’en est servi pour caler une porte.', 'J’ai appris une chanson qui dure exactement une montée. Je te la chante ? Trop tard.'],
  },
  star7: { // Marguerite, 67 ans
    arrive: ['Il y a une odeur de violette dans la file. Marguerite distribue ses bonbons avant de rouler.', 'Marguerite a garé son vélo entre deux motos. Les motards ont reculé pour lui faire de la place.', 'Trois débutants ont trouvé du courage d’un seul coup. Marguerite vient de leur parler.'],
    again: ['Mon médecin m’a demandé si je faisais un peu de marche. J’ai dit « un peu ».', 'J’ai emmené ma voisine. Elle a crié tout du long. Elle demande quand on revient.', 'La confiture de l’autre jour était à la rhubarbe. Celle d’aujourd’hui est encore tiède, attention au couvercle.'],
  },
  star8: { // Capucine, 11 ans
    arrive: ['Le casque à autocollants est accroché au départ. Capucine a gardé sa place dans la file.', 'Capucine a demandé si l’on avait bien dormi. Elle a l’air de penser qu’il faudra être en forme.', 'Une institutrice compte ses élèves près du snack. Il en manque une. Capucine est déjà sur la piste.'],
    again: ['J’ai fait un exposé sur ton parc. J’ai eu une bonne note, et trois copains sont tombés de leur chaise.', 'Papa a essayé la petite bosse. Je lui ai tenu la main. Il ne veut pas que je le dise.', 'J’ai grandi d’un centimètre ! On doit régler ma selle. C’est très officiel.'],
  },
  star9: { // Samuel, ancien pompier
    arrive: ['Un rire énorme a traversé le parking. Samuel vient de retrouver quelqu’un, ou de se présenter.', 'Samuel est là. Le chat du quartier est descendu tout seul de son arbre, par politesse.', 'Quelqu’un a réglé les freins de quatre inconnus. Samuel attendait son tour, il s’ennuyait.'],
    again: ['Une dame m’a reconnu. J’avais sorti son piano d’un incendie. Elle joue toujours aussi mal, c’est merveilleux.', 'J’ai prêté mon vélo à un gamin qui n’osait pas. Je ne l’ai pas revu avant midi. Le vélo non plus.', 'On m’a demandé une photo avec ma prothèse. Je leur ai dit que je venais avec.'],
  },
  star10: { // Solveig, voyageuse
    arrive: ['Du linge sèche sur la barrière du départ. Solveig a posé ses bagages.', 'Solveig a demandé quel jour on était. Elle a eu l’air contente de la réponse.', 'Une carte est dépliée sur trois tables. Solveig cherche où elle était hier.'],
    again: ['J’ai croisé quelqu’un qui portait ta casquette, à six cents kilomètres d’ici. On a dîné ensemble.', 'J’ai perdu ma petite cuillère. On me l’a renvoyée ici. Tu es donc mon adresse.', 'J’ai changé de pneus. Les anciens avaient vu la mer deux fois. Je leur ai fait un petit discours.'],
  },
  star11: { // Nour, trial
    arrive: ['Quelqu’un a remis le tableau de l’accueil bien droit. Nour est passée par là.', 'Nour attend l’ouverture, debout sur son vélo, sans bouger. Un oiseau s’est posé sur le guidon.', 'On n’entend plus aucune chaîne grincer dans la file. Nour a sorti son petit flacon d’huile.'],
    again: ['J’ai remonté une horloge d’église. Le village est à l’heure. Il m’en veut un peu.', 'Je suis tombée, mardi. C’était très instructif. Je ne recommencerai pas.', 'J’ai compté les vis de ton parc. Il en manque une. Je sais laquelle. Je ne dors plus.'],
  },
  star12: { // Iñaki, malvoyant
    arrive: ['Une clochette a tinté devant l’accueil. Iñaki dit qu’on a repeint la porte. C’est vrai, ça sentait encore.', 'Iñaki est là. Il a demandé des nouvelles du troisième virage, comme on demande des nouvelles d’un cousin.', 'Deux rires, une clochette, un seul sandwich pour deux. Iñaki et sa sœur font la pause avant de commencer.'],
    again: ['J’ai écouté la pluie sur ta piste, l’autre fois. Elle tombe plus joyeusement ici.', 'Ma sœur a pris un jour de congé. J’ai roulé avec un guide qui chuchotait. J’ai cru qu’on cambriolait la piste.', 'Un oiseau a changé de place, près du départ. Il est plus à gauche. Il chante mieux.'],
  },
  star13: { // Fatou, coursière
    arrive: ['Fatou a demandé trois adresses en arrivant : la piste, le café, et encore la piste.', 'On a trouvé un mot sur la porte : « Passée à 8 h 02, vous dormiez. Fatou. » Elle est revenue à 8 h 04.', 'Le vélo jaune est contre la barrière. Fatou ne l’attache pas : « Qui le rattraperait ? »'],
    again: ['J’ai pris un jour de repos. J’ai tenu jusqu’à neuf heures.', 'J’ai un paquet fragile. C’est mon casse-croûte. Je te confie son avenir.', 'Tu sais ce qui ne rentre pas dans un sac ? Ta piste. J’ai essayé de l’expliquer au dépôt.'],
  },
  star14: { // Wassim, équilibriste
    arrive: ['Une chute, un silence, un salut : Wassim vient de garer son vélo.', 'Les enfants marchent en file sur la bordure, les bras écartés. Wassim est au parc.', 'Wassim a déplié un nez rouge, puis l’a rangé. « Pas avant la première descente. »'],
    again: ['Ma troupe joue ce soir à trente kilomètres. J’ai dit que j’allais acheter du pain.', 'J’ai appris un nouveau tour : rester assis. Il me demande beaucoup de travail.', 'On m’a demandé où je m’entraînais. J’ai dit « chez des amis ». Ça ne t’ennuie pas ?'],
  },
}
