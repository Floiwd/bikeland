// Les stars se connaissent : ce que chacune dit des autres, une fois que tu les as toutes les deux reçues.
import type { GameState } from '../state'

/** Trois mots par star : de qui elle parle, puis ce qu'elle en dit. Toute nouvelle star doit y être, et être citée au moins deux fois (testé). */
export const STAR_FRIENDS: Record<string, [string, string][]> = {
  star1: [ // Léa
    ['star3', 'Théo saute. Moi, je descends. On s’est croisés une fois, à mi-hauteur.'],
    ['star4', 'Claire m’a prêté son carnet. Page douze, il y a mon défaut. Avec un croquis.'],
    ['star13', 'J’ai chronométré Fatou sans le lui dire. Elle portait un gâteau. Je préfère garder le résultat pour moi.'],
  ],
  star2: [ // Gus
    ['star7', 'Marguerite m’a corrigé une phrase. J’ai cinquante-huit ans. J’ai répondu « oui, madame ».'],
    ['star5', 'Malik voulait filmer ma chute de 1989. Je lui ai dit qu’il fallait venir en 1989.'],
    ['star14', 'Wassim tombe et on l’applaudit. Moi, je suis tombé trente ans pour rien.'],
  ],
  star3: [ // Théo
    ['star2', 'Gus m’a dit « pas mal ». Il paraît qu’il ne l’avait pas dit depuis 1997. Je l’ai écrit sur ma main !'],
    ['star8', 'Capucine m’a battu au pumptrack. J’avais le soleil dans les yeux. Oui, il pleuvait.'],
    ['star9', 'Samuel connaît papa, ils étaient à la même caserne ! Du coup, papa sait tout. TOUT.'],
  ],
  star4: [ // Claire
    ['star1', 'Léa freine tard. Moi, je freine juste. Nous en avons discuté deux heures, sans freiner.'],
    ['star10', 'Solveig appelle mes étapes des « promenades ». Je l’ai invitée à la prochaine. Elle viendra à vélo, de chez elle.'],
    ['star6', 'Le club de Yuna est venu encourager. Ils avaient plus de sandwichs que mes ravitaillements.'],
  ],
  star5: [ // Malik
    ['star12', 'J’ai fait écouter ma vidéo à Iñaki, sans l’image. Il a trouvé une coupe que je n’avais pas vue.'],
    ['star2', 'Gus est la plus belle archive de ce sport. Il a refusé d’être numérisé.'],
    ['star7', 'Marguerite a fait deux millions de vues en laçant sa chaussure. Moi, il me faut un drone.'],
  ],
  star6: [ // Yuna
    ['star4', 'Claire a donné un cours au club. Bruno a pris des notes. Bruno ne prend jamais de notes.'],
    ['star13', 'Fatou a livré le goûter du club en haut de la montée. Avant nous. On n’a pas osé demander comment.'],
    ['star11', 'Nour a réglé la montre de tout le club. Depuis, on est vingt à être en retard de la même façon.'],
  ],
  star7: [ // Marguerite
    ['star3', 'J’ai relu le devoir de Théo. Le fond est bon, la forme est en l’air.'],
    ['star8', 'Capucine m’apprend à sauter. Elle est patiente, juste, et sévère. Elle fera une bonne maîtresse.'],
    ['star14', 'Monsieur Belkacem tombe avec beaucoup de grammaire. Sujet, verbe, tapis.'],
  ],
  star8: [ // Capucine
    ['star1', 'J’ai demandé à Léa si elle avait peur de moi. Elle a dit « pas encore ». PAS ENCORE !'],
    ['star7', 'Marguerite dit que je dois perdre une fois, pour voir. J’ai dit que j’avais trop de travail.'],
    ['star14', 'Wassim m’a appris à jongler. Je suis déjà meilleure que lui. Il ramasse souvent, lui.'],
  ],
  star9: [ // Samuel
    ['star4', 'Claire m’a demandé mon avis sur son parcours. J’ai élargi un passage. Tout le monde l’a pris.'],
    ['star12', 'Avec Iñaki, on s’est échangé un conseil. Il m’a dit d’écouter, je lui ai dit de freiner.'],
    ['star3', 'Le père de Théo était dans mon équipe. J’ai promis de garder un œil sur le petit. Il est difficile à suivre.'],
  ],
  star10: [ // Solveig
    ['star13', 'Fatou connaît sa ville comme moi le monde. Elle a moins de tampons, mais beaucoup plus de boîtes aux lettres.'],
    ['star5', 'Malik m’a montré mon voyage vu du ciel. J’étais un petit point. C’est exactement ce que je ressentais.'],
    ['star2', 'Gus m’a offert un clou, « pour la route ». J’ai crevé le lendemain. Le clou n’y était pour rien.'],
  ],
  star11: [ // Nour
    ['star1', 'J’ai réparé le chronomètre de Léa. Il était juste. C’est elle qui avait accéléré.'],
    ['star14', 'Wassim et moi avons tenu en équilibre face à face. Quarante minutes. Il a éternué. J’ai gagné.'],
    ['star12', 'Iñaki reconnaît mes montres à leur bruit. Il en a trouvé une triste. Je l’ai rouverte : une vis pleurait.'],
  ],
  star12: [ // Iñaki
    ['star10', 'Solveig m’a raconté la steppe. J’ai entendu le vent. Ma sœur a mis un pull.'],
    ['star9', 'Le fauteuil de Samuel chante dans les virages à droite. Je le lui ai dit. Depuis, il tourne à droite exprès.'],
    ['star11', 'Nour arrive toujours à la seconde. Je règle mon rire sur elle.'],
  ],
  star13: [ // Fatou
    ['star10', 'Solveig met six mois pour aller là où j’envoie des colis en trois jours. Elle a raison. J’envie le colis lent.'],
    ['star6', 'Yuna m’a proposé de rouler avec le club, « tranquillement ». Je n’ai pas compris le mot.'],
    ['star9', 'Samuel vérifie toujours mes freins avant de dire bonjour. C’est sa façon de dire bonjour.'],
  ],
  star14: [ // Wassim
    ['star11', 'Nour ne tombe jamais. Jamais ! Je lui ai proposé des cours.'],
    ['star3', 'Théo tombe avec un talent fou. Il ne sait pas encore que c’est un compliment.'],
    ['star5', 'Malik m’a filmé au ralenti. Au ralenti, on voit très bien que j’ai peur. J’ai adoré.'],
  ],
}
const came = (s: GameState, id: string) => (s.stars[id]?.visits ?? 0) > 0
/** Ce que cette star a à dire de celles que le parc a déjà reçues. */
export const aboutFriends = (s: GameState, id: string): string[] => (STAR_FRIENDS[id] ?? []).filter(([who]) => came(s, who)).map(([, text]) => text)
