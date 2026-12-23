// Une troisième longue histoire par montagne : cinq étapes, trois débuts d'enquête, deux fins (comme dans farStories.ts).
import type { Dilemma } from './dilemmas'

const w: Pick<Dilemma, 'world' | 'once'> = { world: ['alpes'], once: true }
export const FIR_DILEMMAS: Dilemma[] = [
  {
    ...w, id: 'pot1', title: 'Un sapin sur le parking', img: 'histoires/potparking', level: 5,
    text: 'Un tout petit sapin, dans un pot, avec une écharpe rouge. Lundi, il était sur le parking. Mardi, à la caisse. Ce matin, il est au départ de la bleue. Personne ne l’a vu bouger.',
    choices: [
      { label: 'Le surveiller toute la nuit', text: 'Tu as tenu jusqu’à quatre heures. À quatre heures dix, tu as cligné des yeux. À quatre heures onze, il était trois mètres plus haut.', out: { sat: [3, 3], then: ['pot2a', 3] } },
      { label: 'Noter sa position sur une carte', text: 'L’équipe a planté une épingle par jour, reliées par un fil de laine. Le fil fait des détours, mais il ne redescend jamais.', out: { rep: 2, then: ['pot2b', 3] } },
      { label: 'Interroger les promeneurs', text: 'Une dame a rougi. Un monsieur a parlé du temps. Un facteur a demandé un avocat. Ils avaient tous de la terre sur les manches.', out: { sat: [4, 2], then: ['pot2c', 3] } },
    ],
  },
  {
    ...w, id: 'pot2a', title: 'Des cailloux dans la nuit', img: 'histoires/potnuit', followUp: true,
    text: 'Derrière lui, quelqu’un a posé un petit caillou blanc à chaque étape. Il y en a soixante-deux, bien alignés, depuis le parking. Devant lui, il n’y a que la pente.',
    choices: [
      { label: 'Poser le soixante-troisième', text: 'Tu l’as porté sur deux mètres. Juste pour l’aider. En te relevant, tu as croisé le regard de la dame aux bâtons. Elle a mis un doigt sur sa bouche.', out: { sat: [4, 3], then: ['pot3', 4] } },
      { label: 'Laisser un arrosoir', text: 'Au matin, l’arrosoir était vide et le pot humide. Quelqu’un avait aussi resserré l’écharpe. La nuit avait été fraîche.', out: { rep: 3, then: ['pot3', 4] } },
    ],
  },
  {
    ...w, id: 'pot2b', title: 'Deux mètres par jour', img: 'histoires/cartefil', followUp: true,
    text: 'Le chef d’équipe a fait le calcul au crayon. À ce rythme, il sera au sommet dans quatre ans et demi. « Il a pris le bon côté de la crête », a-t-il ajouté, avec respect.',
    choices: [
      { label: 'Lui réserver une place dans la navette', text: 'Il a voyagé attaché, côté fenêtre. Le chauffeur a freiné tout doucement. Il jure qu’il a senti qu’on le remerciait.', out: { sat: [4, 3], then: ['pot3', 4] } },
      { label: 'Lui dégager le chemin', cost: 0.02, text: 'Trois branches, une ornière, un panneau : « Priorité au petit. » Le lendemain, il avait gagné quatre mètres. Le chef a refait son calcul.', out: { rep: 3, then: ['pot3', 4] } },
    ],
  },
  {
    ...w, id: 'pot2c', title: 'Ils ont tous avoué', img: 'histoires/potrando', followUp: true,
    text: 'La dame aux bâtons l’avait porté de dix pas, « parce qu’il avait l’air de vouloir monter ». Le facteur aussi. Le boulanger aussi. Trente-huit personnes, et chacune se croyait la seule.',
    choices: [
      { label: 'Leur demander qui a commencé', text: 'Personne. Le premier soir, il était déjà sur le parking, avec une étiquette au pot. Le facteur l’a gardée. L’écriture penche, et il manque un r.', out: { rep: 3, then: ['pot3', 4] } },
      { label: 'Avouer aussi', text: 'Hier soir, trois mètres, en regardant derrière toi. Ils ont éclaté de rire. Le boulanger a sorti une brioche. Il se doutait de quelque chose.', out: { sat: [5, 3], then: ['pot3', 4] } },
    ],
  },
  {
    ...w, id: 'pot3', title: 'Milo n’a pas de jardin', img: 'histoires/milo', followUp: true,
    text: 'Sur l’étiquette : « Il a passé Noël sur notre balcon. Il ne voyait que le garage. Il voudrais voir la montagne. Merci. » Milo a sept ans. Il croyait que quelqu’un l’avait jeté.',
    choices: [
      { label: 'Lui montrer la carte et les cailloux', text: 'Il a suivi le fil du doigt, sans parler. En haut, il a compté. « Tout ça, c’est des gens ? » Il a refait ses lacets. Il voulait monter tout de suite.', out: { sat: [5, 4], then: ['pot4', 5] } },
      { label: 'L’emmener lui dire bonjour', text: 'Il s’est assis à côté du pot, et il lui a tout raconté : l’école, le garage, la voisine. Le sapin a pris dix centimètres. Milo est formel.', out: { rep: 4, then: ['pot4', 5] } },
    ],
  },
  {
    ...w, id: 'pot4', title: 'La dernière pente', img: 'histoires/potsommet', followUp: true,
    text: 'Le voilà en haut du dernier pré. Après, c’est raide, il y a des rochers, et on ne passe pas seul avec un pot dans les bras. Tout le monde s’est arrêté au même endroit. On te regarde. Milo aussi.',
    choices: [
      { label: 'Faire une chaîne jusqu’au sommet', cost: 0.1, text: 'Des cordes, des casques, et une annonce au micro. À midi, ils étaient cent quarante sur la pente, un tous les deux mètres. Le cuisinier avait gardé sa toque.', out: { sat: [4, 4], rep: 2, then: ['pot5a', 6] } },
      { label: 'Le laisser choisir son endroit ici', text: 'Milo a tourné autour du pré avec le pot. Il s’est arrêté trois fois. À la quatrième, il a mis la main sur la terre. « Là, il voit tout. »', out: { rep: 4, then: ['pot5b', 6] } },
    ],
  },
  {
    ...w, id: 'pot5a', title: 'De main en main', img: 'histoires/chainepot', followUp: true,
    text: 'Il est passé entre deux cent quatre-vingts mains, et personne ne l’a lâché. Le dernier maillon, c’est Milo. Il tient le pot, là-haut, et il ne dit rien. Le vent fait bouger l’écharpe.',
    choices: [
      { label: 'Lui prêter une petite pelle', text: 'Il l’a planté tout seul. Il a reculé pour vérifier, puis il lui a présenté les sommets, un par un. Il en a inventé deux. On ne les a pas corrigés.', out: { gems: 7, sat: [7, 6], rep: 3 } },
      { label: 'Ouvrir le chemin à tout le monde', text: 'On monte le voir le dimanche. Chacun apporte un peu d’eau, dans un bidon, et un caillou blanc. La pente s’appelle maintenant « La chaîne ».', out: { gems: 7, demand: [16, 5], sat: [5, 4] } },
    ],
  },
  {
    ...w, id: 'pot5b', title: 'Il a cessé d’avancer', img: 'histoires/miloplante', followUp: true,
    text: 'Ce soir, on le sort de son pot. L’équipe a retiré ses casquettes. Milo a creusé avec les mains, pour bien faire. Trente-huit personnes regardent leurs chaussures. Elles ne le porteront plus, et cela leur fait drôle.',
    choices: [
      { label: 'Garder le pot vide sur le parking', text: 'Le lendemain, il y avait un petit érable dedans. Avec une étiquette, et une autre écriture. Mercredi, il était à la caisse.', out: { gems: 7, sat: [6, 6], rep: 4 } },
      { label: 'Donner à Milo la clé du pré', text: 'Il n’y a pas de barrière, donc pas de serrure. Il porte la clé autour du cou, et il vient tous les mercredis vérifier que c’est bien ouvert.', out: { gems: 7, rep: 8, sat: [4, 4] } },
    ],
  },
]
export const FAR_STORIES_2: Dilemma[] = [...FIR_DILEMMAS]
