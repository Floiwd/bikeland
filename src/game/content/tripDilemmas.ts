// Les visites de retour : quelques jours après un voyage réussi, quelqu'un rencontré là-bas débarque au parc (trips.ts).
import type { Dilemma } from './dilemmas'

const back = (trip: string, d: Omit<Dilemma, 'id' | 'img' | 'once' | 'followUp' | 'trip'>): Dilemma => ({ id: 'visite-' + trip, img: 'voyages/' + trip, once: true, followUp: true, trip, ...d })

export const TRIP_DILEMMAS: Dilemma[] = [
  back('vosges', {
    title: 'Les Vosges débarquent avec le goûter',
    text: 'Le village des tartes aux myrtilles est venu en car. Quarante personnes, quarante tartes, et une question : « On les pose où ? »',
    choices: [
      { label: 'Dresser une grande table', cost: 0.1, text: 'La table faisait trente mètres. À la fin, tout le parc avait les dents bleues, y compris le chien et un inspecteur de passage.', out: { sat: [6, 4], rep: 3 } },
      { label: 'Une tarte au bas de chaque piste', text: 'Les riders n’ont jamais roulé aussi vite. Personne ne regardait le chrono.', out: { demand: [12, 3] } },
    ],
  }),
  back('ardeche', {
    title: 'Le kayakiste a une dette',
    text: 'Le kayakiste dépanné dans les gorges arrive avec son bateau sur le toit. Il veut rendre service à son tour. Il ne sait faire que du kayak.',
    choices: [
      { label: 'Lui confier une initiation', cost: 0.08, text: 'Il a appris la pagaie à soixante riders, sur un tapis, puis dans un vrai plan d’eau. Quatre sont tombés du tapis.', out: { demand: [16, 4], rep: 2 } },
      { label: 'Lui prêter un vélo', text: 'Il a dévalé la piste en pagayant. Cela n’aide pas, mais le public a adoré.', out: { sat: [5, 3] } },
    ],
  }),
  back('ligurie', {
    title: 'Le glacier a suivi le minibus',
    text: 'Le marchand de glaces du bord de mer a fermé sa boutique une semaine. « Vos riders en ont pris neuf chacun. Je viens voir d’où sortent ces gens. »',
    choices: [
      { label: 'L’installer près de la caisse', cost: 0.12, text: 'Il a créé un parfum pour le parc : chambre à air citron. C’est très bon, à condition de ne pas y penser.', out: { demand: [18, 5], sat: [3, 5] } },
      { label: 'L’emmener rouler', text: 'Il freine peu et parle beaucoup. Il est rentré raconter la montagne à toute sa plage.', out: { demand: [9, 6] } },
    ],
  }),
  back('foretnoire', {
    title: 'Un coucou de deux mètres',
    text: 'L’horloger de la Forêt-Noire offre un coucou géant. Il sonne toutes les heures, fort, et l’oiseau sort de quarante centimètres.',
    choices: [
      { label: 'Le fixer à l’arrivée des pistes', cost: 0.09, text: 'À midi pile, l’oiseau a décoiffé un rider. Depuis, on vient exprès à midi pile.', out: { demand: [15, 6] } },
      { label: 'Le garder dans l’atelier', text: 'Les mécanos ne sont plus jamais en retard. Ils sont un peu nerveux, mais jamais en retard.', out: { sat: [4, 5] } },
    ],
  }),
  back('ecosse', {
    title: 'Le mouton connaît le chemin',
    text: 'Un éleveur des Highlands descend d’une bétaillère, avec le mouton du raccourci. « Il voulait revoir ses amis. Je n’ai pas discuté. On ne discute pas avec lui. »',
    choices: [
      { label: 'Lui confier l’herbe des talus', text: 'Les talus n’ont jamais été aussi nets. Le mouton a aussi mangé un panneau et demi.', out: { cond: 8, sat: [2, 4] }, risk: { chance: 0.25, text: 'Il a trouvé un raccourci vers le potager des voisins. On a remboursé les salades. Il ne regrette rien.', out: { money: -0.04, rep: 1 } } },
      { label: 'Organiser un jeu écossais', cost: 0.1, text: 'Lancer de tronc, tir à la corde et cornemuse. La cornemuse a gagné : elle a duré plus longtemps que tout le monde.', out: { demand: [17, 4], rep: 2 } },
    ],
  }),
  back('dolomites', {
    title: 'Le gardien du refuge prend des vacances',
    text: 'Le gardien venu dîner avec tes riders a enfin des congés, les premiers depuis onze ans. Il les passe ici. Il se lève à quatre heures et cherche quelque chose à garder.',
    choices: [
      { label: 'Lui laisser le parc à l’aube', text: 'À huit heures, tout était balayé, plié et rangé par taille. Il a aussi réveillé trois campeurs pour leur souhaiter bonne nuit.', out: { cond: 6, sat: [3, 3] } },
      { label: 'Lui offrir une soirée polenta', cost: 0.1, text: 'Il devait se reposer : il a cuisiné pour cent vingt personnes. C’est sa manière de ne rien faire.', out: { sat: [6, 3], rep: 3 } },
    ],
  }),
  back('mine', {
    title: 'Les mineurs veulent voir le ciel',
    text: 'Six anciens mineurs arrivent avec leurs casques. Après quarante ans de galeries, ils demandent une seule chose : une piste avec de la vue.',
    choices: [
      { label: 'Les monter tout en haut', text: 'Ils n’ont rien dit pendant dix minutes. Puis l’un d’eux a demandé où on éteignait.', out: { rep: 5, sat: [2, 3] } },
      { label: 'Une descente aux lampes, le soir', cost: 0.1, text: 'Ils ont mené la file dans le noir, sans une hésitation. Les riders les ont suivis comme on suit une étoile.', out: { demand: [16, 4], rep: 2 } },
    ],
  }),
  back('islande', {
    title: 'La dame de la source chaude',
    text: 'Elle vous avait prêté des serviettes. Elle vient vérifier qu’elles sont bien rentrées, et trouve qu’il fait très chaud ici. Il fait neuf degrés.',
    choices: [
      { label: 'Installer un bain nordique', cost: 0.14, text: 'Une cuve en bois, de l’eau à trente-huit degrés, et une file de riders en casque. Elle a hoché la tête. C’est beaucoup, pour elle.', out: { demand: [18, 6], sat: [4, 6] } },
      { label: 'Rendre les serviettes, pliées', text: 'Elle les a comptées deux fois, puis elle a raconté une légende avec un troll cycliste. Elle est peut-être vraie.', out: { rep: 4 } },
    ],
  }),
  back('atlas', {
    title: 'Capitaine est arrivé',
    text: 'Votre hôte de l’Atlas rend la visite, avec sa théière et l’âne Capitaine. L’âne a fait le voyage à l’avant. Il a choisi la musique.',
    choices: [
      { label: 'Monter la tente à thé', cost: 0.1, text: 'On venait pour un verre, on restait trois heures. La file de la navette n’a jamais été aussi calme.', out: { sat: [7, 4], rep: 2 } },
      { label: 'Nommer Capitaine guide d’un jour', text: 'Il s’est arrêté à chaque belle vue et n’en est reparti qu’une fois la photo prise. Meilleur guide de la saison.', out: { demand: [13, 4] } },
    ],
  }),
  back('himalaya', {
    title: 'La grand-mère aux bonnets',
    text: 'La tricoteuse de là-haut a fait tout ce chemin avec deux valises de laine. Elle regarde la tête de tes riders et soupire : « Tous nus. »',
    choices: [
      { label: 'Commander un bonnet par rider', cost: 0.15, text: 'Trois cents bonnets, aucun pareil. Certains les portent sur le casque. Elle approuve.', out: { sat: [6, 6], demand: [10, 6] } },
      { label: 'Lui faire ouvrir un cours de tricot', text: 'Dix-huit riders, trente-six aiguilles, une seule écharpe très longue. Elle fait maintenant le tour de la caisse.', out: { sat: [4, 4], rep: 2 } },
    ],
  }),
  back('quebec', {
    title: 'Le sirop passe la douane',
    text: 'Les gens de la cabane à sucre débarquent avec un baril. L’étiquette dit « échantillon ». Il a fallu un chariot élévateur.',
    choices: [
      { label: 'Une soirée crêpes pour tout le parc', cost: 0.11, text: 'Le baril a tenu une heure et dix minutes. Le guidon d’un rider colle encore, et il refuse qu’on le lave.', out: { demand: [18, 4], sat: [4, 4] } },
      { label: 'En vendre des petites bouteilles', text: 'Parties en un après-midi. L’orignal dessiné sur l’étiquette a maintenant des admirateurs.', out: { money: 0.15 } },
    ],
  }),
  back('sequoias', {
    title: 'La pièce manquante',
    text: 'Une garde forestière venue de l’autre bout du monde pose un colis sur le comptoir. Dedans : une graine d’arbre géant, et un mot. « Pour dans huit cents ans. »',
    choices: [
      { label: 'La planter à l’entrée', text: 'On a mis une barrière, un panneau et un banc pour attendre. Trois personnes attendent déjà.', out: { rep: 5, demand: [6, 6] } },
      { label: 'Une grande fête de plantation', cost: 0.12, text: 'Deux cents arbres plantés en un jour, et un nom d’enfant accroché à chacun. Le plus petit rider a promis de revenir mesurer.', out: { demand: [15, 6], rep: 5 } },
    ],
  }),
]
