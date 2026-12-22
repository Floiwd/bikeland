// Le deuxième mot des gens sans fiche de gérant : un jour sur deux, ils parlent d'autre chose que de leur grande affaire.
import type { BuildingId } from '../data'

export const KEEPER_DAYS: Partial<Record<BuildingId, string[]>> = {
  navette: [
    'Je freine toujours en douceur. Dans le bus, il y a des vélos, et des siestes.',
    'Le petit du troisième rang chante depuis l’arrêt. Je roule en rythme, maintenant.',
    'J’ai un klaxon pour bonjour et un pour au revoir. Il n’y a que moi qui entends la différence.',
    'On me demande si on arrive bientôt. Je réponds toujours oui. Un jour ou l’autre, c’est vrai.',
  ],
  telesiege: [
    'J’ai retrouvé un gant sur le siège 12. Il a fait quatre tours avant que je l’attrape.',
    'Les bavards montent plus lentement. Je n’ai pas de preuve, mais j’ai des oreilles.',
    'Quand quelqu’un a peur, je m’assois à côté pour le premier tour. Je redescends par le suivant.',
    'Je dis « bonne montée ». Un monsieur m’a répondu « bonne journée assise ». Je travaille debout.',
  ],
  teleski: [
    'La perche ne mord pas. Elle tire un peu la manche, comme un enfant pressé.',
    'J’ai vu un papa et sa fille prendre la même. Ils sont arrivés ensemble, de travers, ravis.',
    'Lâcher la perche au bon moment, ça ne s’explique pas. Ça se rate trois fois, puis ça vient.',
    'Aujourd’hui, personne n’est tombé au départ. J’ai regardé ma montre pour noter l’heure.',
  ],
  telecabine: [
    'On m’a demandé si la cabine allait vite. J’ai répondu : juste assez pour finir une phrase.',
    'J’essuie les vitres chaque matin. À midi, il y a déjà des nez dessus. Des petits, surtout.',
    'Deux inconnus sont montés dans la cabine 4. En haut, ils partageaient un sandwich.',
    'Le silence du dernier voyage, le soir, je le garde pour moi. Enfin, je vous le raconte.',
  ],
  toilettes: [
    'Le rouleau se met devant, pas derrière. J’ai tranché. Il fallait quelqu’un.',
    'Un groupe de douze, un seul besoin. J’ai tenu la porte, les casques et le moral.',
    'J’ai changé le savon. On m’a demandé si c’était une nouvelle saison.',
    'J’ai trouvé une bague près du lavabo. Sa propriétaire m’a embrassée. Mon tablier s’en souvient.',
  ],
  secours: [
    'Rien de cassé. Je vous mets quand même un bandage, pour l’histoire à raconter.',
    'Le casque a une bosse, la tête n’en a pas. C’est exactement comme ça que ça doit se passer.',
    'Les petits montrent leur genou. Les grands disent « ce n’est rien » en boitant. Je préfère les petits.',
    'J’ai rangé la trousse par taille. Puis par couleur. C’était une bonne journée calme.',
  ],
  pumptrack: [
    'Plie, pousse, regarde loin. Si tu regardes ta roue, elle le sent.',
    'Un tout-petit a fait le tour sur une draisienne. Il m’a demandé l’addition.',
    'J’ai retrouvé mon balai planté dans une bosse, avec un casque dessus. Il a eu trois compliments.',
    'Une bosse, ça se retouche à la main. J’ai la paume qui connaît tout le circuit.',
  ],
  bureau: [
    'J’ai reçu une lettre sans adresse, sans nom, sans question. J’ai répondu quand même.',
    'L’agrafeuse a disparu mardi. J’ai trois suspects et un trombone.',
    'On m’a dit « c’est pour hier ». J’ai mis la date d’avant-hier, pour prendre de l’avance.',
    'Un formulaire bien rempli, ça se regarde deux fois. La deuxième, c’est pour le plaisir.',
  ],
  parking2: [
    'Le petit dernier rang, là-bas, c’est pour ceux qui ont besoin de marcher un peu avant de rouler.',
    'Quelqu’un a oublié où était sa voiture. On l’a cherchée ensemble. On a parlé de sa mère.',
    'J’ai deux gestes : « venez » et « doucement ». Avec ça, on fait une carrière.',
    'Une portière claque, et je sais si la journée a été bonne. Celle-là, elle a ri en claquant.',
  ],
  solaire: [
    'Aujourd’hui, le compteur a chantonné. Bon, il a bipé. Mais avec le sourire.',
    'Un oiseau s’est posé sur le panneau du milieu. On a perdu un watt et gagné un voisin.',
    'On me demande ce que je fais la nuit. Je fais confiance.',
    'J’ai expliqué le soleil à une classe entière. Ils ont surtout retenu que j’avais un escabeau.',
  ],
  piquenique: [
    'Le secret d’un bon pique-nique ? Quelqu’un a oublié le couteau. Alors on se parle.',
    'J’ai jugé un concours de tartes entre deux tables. J’ai demandé à regoûter. Trois fois.',
    'Une guêpe a fait lever tout le monde. Elle voulait juste la confiture. Je la comprends.',
    'Je retourne les bancs le soir. Dessous, il y a des miettes, et parfois un mot doux.',
  ],
  parcenfants: [
    'Aujourd’hui, le sol, c’est de la lave. J’ai fait tout mon service sur un tabouret.',
    'On m’a confié un secret. Puis trois. Ils se contredisent, je les garde tous.',
    'Une petite m’a payé en cailloux. C’est très bien payé, il y en avait un brillant.',
    'J’ai perdu à cache-cache. On m’a trouvé en premier, je suis grand. J’avais mis un seau, pourtant.',
  ],
  airbag: [
    'Le plus dur, ce n’est pas de sauter. C’est de lâcher la barrière. Je la tiens avec eux.',
    'J’ai entendu un six et demi, ce matin. Très pur. Un peu tremblé sur la fin.',
    'On me demande si le coussin est confortable. Personne ne veut en redescendre, voilà ma réponse.',
    'J’ai retrouvé une chaussure tout au fond. Son propriétaire était reparti content, et bancal.',
  ],
  scene: [
    'J’ai scotché les câbles au sol. Un câble, ça attend toujours celui qui danse.',
    'Le bouton rouge, on n’y touche pas. Il ne fait rien. C’est ma façon de repérer les curieux.',
    'Le public arrive par petits bouts. Je baisse la lumière doucement, pour les laisser se trouver.',
    'J’ai réglé le son pour le dernier rang. C’est là que s’assoient les timides.',
  ],
}
