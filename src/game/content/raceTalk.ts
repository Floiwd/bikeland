// Le public d'un jour de course : trois phrases et un avis par format, parce qu'une Gadoue ne se raconte pas comme un cross-country.
import type { GameState } from '../state'

/** `talk` : dit sur les pistes le jour de la course. `review` : laissé le soir même dans le livre d'or. */
export const RACE_CROWD: Record<string, { talk: [string, string, string]; review: string }> = {
  descente: {
    talk: ['Ils font en deux minutes ce que je fais en un après-midi, pause comprise.', 'J’ai cligné des yeux. Il y en avait trois de moins en haut et trois de plus en bas.', 'On ne les voit pas passer, on les entend. Ensuite, on sent le vent.'],
    review: 'Une descente en deux minutes, et trois heures à en parler. Mon fils a raconté un seul virage jusqu’à la maison.',
  },
  slopestyle: {
    talk: ['Il a tourné trois fois, dans deux sens. J’ai mal à la nuque rien qu’en regardant.', 'Les juges ont levé un neuf. Moi, j’ai levé mes deux enfants.', 'Je ne connais pas le nom de la figure. J’ai crié « oh là là », c’était la bonne.'],
    review: 'Des gens volent, d’autres notent. J’ai mis dix à tout le monde, même au monsieur qui ramassait les cônes.',
  },
  enduro: {
    talk: ['Il est arrivé avec la moitié de son vélo. La bonne moitié, d’après lui.', 'On a compté les coureurs au départ, et les pièces à l’arrivée.', 'Ils souffrent, ils grimacent, et ils demandent quand est la prochaine.'],
    review: 'J’ai vu un homme réparer son vélo avec un lacet et finir quatrième. Je ne jetterai plus jamais mes lacets.',
  },
  xc: {
    talk: ['Ils montent plus vite que je ne descends. J’ai préféré regarder ailleurs.', 'Toute la famille encourage. Mamie donne les temps, elle n’a pas de montre.', 'J’ai tendu un gobelet à un coureur. Il l’a bu, puis il me l’a rendu en disant merci.'],
    review: 'Une course où l’on a le temps de voir les visages. Ils étaient rouges, tous, et contents, presque tous.',
  },
  nocturne: {
    talk: ['Ce soir, ça roule sous les projecteurs. J’ai pris une lampe, pour participer.', 'On va voir des ombres qui sautent. La mienne tient un sandwich.', 'J’ai couché les enfants tôt. Ils sont là quand même, en pyjama.'],
    review: 'Les projecteurs, la foule, le silence d’avant le départ. Mon petit dernier dort encore avec son bracelet lumineux.',
  },
  fourcross: {
    talk: ['Quatre au départ, une seule trajectoire. J’ai fait le même calcul que toi.', 'Celui de gauche a dit pardon. En doublant. Quelle éducation.', 'Mon favori change à chaque virage. Je suis très fidèle, mais pas longtemps.'],
    review: 'Quatre coureurs de front et des coudes partout : on se serait cru au buffet du mariage de ma cousine.',
  },
  relais: {
    talk: ['Le bidon est tombé. Toute une équipe à quatre pattes, c’est beau, l’esprit de club.', 'Ma voix est restée au deuxième relais. Je fais signe avec les bras.', 'Ils se passent le bidon sans se regarder. Moi, je rate le verre d’eau sur la table.'],
    review: 'Notre club a fini avant-dernier. Le bidon, lui, a fini chez nous. Il est sur la cheminée.',
  },
  classique: {
    talk: ['La grande classique ! Mon grand-père la regardait. D’ici même, avec le même sandwich.', 'On ne vient pas voir qui gagne. On vient pouvoir dire que l’on y était.', 'Il paraît que le vainqueur a un air particulier. J’essaie l’air, déjà.'],
    review: 'Une course avec une histoire. On nous l’a racontée trois fois, jamais la même, et toujours avec les larmes aux yeux.',
  },
  eliminatoire: {
    talk: ['Le dernier rentre à la buvette. Certains freinent un peu trop tôt, je trouve.', 'La buvette est pleine de champions. Je n’ai jamais bu à côté d’autant de mollets.', 'Il en reste cinq. Non, quatre. Le cinquième a commandé des frites.'],
    review: 'À la fin, il restait un coureur en piste et onze à notre table. Nous avons passé une bien meilleure journée que lui.',
  },
  epoque: {
    talk: ['Pas de suspension, pas de freins, pas de regrets. Une époque de courage.', 'Celui en fluo rose, c’est mon dentiste. Je ne le regarderai plus jamais pareil.', 'Le vélo a trente ans, le coureur soixante. On entend grincer, mais on ne sait pas lequel.'],
    review: 'Le bruit de ces vieux freins m’a rendu ma jeunesse. Et une petite douleur au coude, d’origine.',
  },
  duo: {
    talk: ['Le champion attend l’enfant. L’enfant dit que c’est lui qui attend le champion.', 'Ils arrivent ensemble, main sur l’épaule. J’ai une poussière dans l’œil. Dans les deux.', 'La petite a crié « plus vite ! » à un champion du monde. Il a accéléré.'],
    review: 'Ma fille a couru avec un champion. Elle dit qu’il s’est bien débrouillé, et qu’il pourra revenir.',
  },
  gadoue: {
    talk: ['Je ne sais pas qui est premier. Personne ne sait. Même lui cherche son numéro.', 'J’étais au premier rang. Je fais maintenant partie de la course.', 'Un coureur a perdu sa chaussure. La boue ne rend rien, c’est dans le règlement.'],
    review: 'Venus en spectateurs, repartis en statues. La voiture est à vendre, ou à donner, selon l’odeur.',
  },
  chaudfroid: {
    talk: ['Un saut, un caillou, un virage… J’ai le vertige, et je suis assis.', 'Le speaker a annoncé « du flow » au moment du rocher. Il a trois obstacles de retard.', 'Ils changent de style à chaque obstacle. Moi, je garde le même partout : la prudence.'],
    review: 'Jamais deux obstacles pareils à la suite. Ma femme a dit que ça ressemblait à notre première année de mariage.',
  },
  refrain: {
    talk: ['Encore le même ! Et encore le même ! Je connais l’air, il me manque les paroles.', 'Au cinquième passage, toute la tribune a fait « hop ». Je fais « hop » depuis.', 'Mon voisin s’est endormi au troisième et réveillé au sixième. Il n’a rien raté.'],
    review: 'Le même obstacle toute la journée, et je veux y retourner. Je crois que c’est comme ça qu’on tombe amoureux.',
  },
}
/** Le format couru aujourd'hui, avant, pendant et après la finale. */
export const raceToday = (s: GameState) => (s.competition?.day === s.totalDays ? RACE_CROWD[s.competition.format ?? 'descente'] ?? null : null)

/** Un avis sur un jour d'événement : `{x}` est son nom. Chaque événement garde toujours le même, deux voisins n'ont pas le même. */
export const EVENT_REVIEWS = [
  'Tombés par hasard sur « {x} » : quelle ambiance !',
  '« {x} » : on m’avait dit de venir, on ne m’avait pas dit de ne plus vouloir repartir.',
  'Je note « {x} » cinq sur cinq. Ma femme aussi, et nous ne sommes jamais d’accord.',
  'C’était le jour de « {x} ». J’ai pris quarante photos et je suis flou sur toutes.',
  'Les enfants demandent si « {x} », c’est tous les jours. J’ai répondu « on verra », comme un lâche.',
  '« {x} », et en plus il y avait des pistes. On ne savait plus où donner du casque.',
  'Venus pour deux heures. À cause de « {x} », nous avons raté le train, puis le suivant, exprès.',
]
