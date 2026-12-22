// Une première décision pour les deuxième, troisième et quatrième parcs, dès le deuxième jour : on ne recommence pas de zéro, on recommence avec une histoire.
import type { Dilemma } from './dilemmas'

/** Dans l'ordre des parcs, à partir du deuxième. Prévues par planDilemma, jamais tirées au hasard. */
export const RESTARTS = ['carton1', 'blanche1', 'lampe1']
export const RESTART_DILEMMAS: Dilemma[] = [
  // --- deuxième parc : le carton en trop ---
  {
    id: 'carton1', title: 'Le carton numéro treize', img: 'histoires/inventaire', followUp: true, once: true,
    text: 'Douze cartons sont partis de l’ancien parc. Treize sont arrivés. Le dernier est fermé avec beaucoup trop de scotch, et l’étiquette dit seulement : « Pas tout de suite. »',
    choices: [
      { label: 'L’ouvrir tout de suite', text: 'Dedans, un carton plus petit : « On te connaît. » Et dedans encore, une clochette, avec un mot de l’équipe d’avant : « À sonner le jour où ça ira. »', out: { sat: [3, 3], then: ['carton2a', 2] } },
      { label: 'Le poser bien en vue et attendre', text: 'Il trône au milieu du bureau. L’équipe passe devant dix fois par jour, l’air de rien. Quelqu’un a déjà posé son oreille dessus.', out: { rep: 2, then: ['carton2b', 2] } },
    ],
  },
  {
    id: 'carton2a', title: 'Est-ce que ça va ?', img: 'histoires/virage', followUp: true, once: true,
    text: 'La clochette pend à l’entrée, et personne n’ose y toucher. Un rider vient de finir la première piste. Il remonte aussitôt, sans un mot, avec un sourire jusqu’aux oreilles.',
    choices: [
      { label: 'Sonner', text: 'Un seul coup, bien net. L’équipe a applaudi. Au téléphone, l’ancien parc a sonné la sienne. Ils en avaient acheté deux.', out: { sat: [5, 4], gems: 2 } },
      { label: 'Lui tendre la corde', text: 'Il a demandé ce que ça voulait dire. « Que ça va. » Il a sonné deux fois. Depuis, chacun sonne quand ça va, et on l’entend souvent.', out: { rep: 4, gems: 2 } },
    ],
  },
  {
    id: 'carton2b', title: 'Tout de suite, alors', img: 'histoires/carnet', followUp: true, once: true,
    text: 'Deux jours, un record. Le scotch a cédé tout seul, d’après l’équipe. À l’intérieur : le carnet de l’ancien parc, avec une page blanche marquée d’un ruban et un crayon taillé.',
    choices: [
      { label: 'Écrire la première phrase', text: '« On a commencé par un virage. » Tu n’as rien trouvé de mieux. L’équipe a relu par-dessus ton épaule, et quelqu’un s’est mouché.', out: { sat: [4, 4], gems: 2 } },
      { label: 'Faire signer toute l’équipe', text: 'Sept signatures, une tache de café et l’empreinte d’un pneu. C’est officiel, ce parc existe.', out: { cond: 6, rep: 2, gems: 2 } },
    ],
  },
  // --- troisième parc : la carte à dessiner ---
  {
    id: 'blanche1', title: 'La carte est toute blanche', img: 'histoires/maquette', followUp: true, once: true,
    text: 'Philibert dessine des cartes. La sienne a un trou, pile ici. « Trois parcs, et vous n’avez jamais été dessus. Donnez-moi un nom pour ce coin, je l’imprime demain. »',
    choices: [
      { label: 'Lui dire de venir le parcourir d’abord', text: 'Il a marché toute la journée avec un crayon derrière chaque oreille. Il est revenu avec onze noms, dont « Là où j’ai perdu ma gourde ».', out: { sat: [3, 3], then: ['blanche2a', 2] } },
      { label: 'Laisser le blanc', text: '« Personne ne m’a jamais demandé ça. » Il a imprimé la carte avec un beau vide au milieu, et dessous, en tout petit : « Allez voir. »', out: { rep: 2, then: ['blanche2b', 2] } },
    ],
  },
  {
    id: 'blanche2a', title: 'Onze noms, une gourde', img: 'histoires/detecteur', followUp: true, once: true,
    text: 'La carte est en vente depuis ce matin. Tout le monde descend au même endroit, celui de la gourde. Philibert est ravi. Il n’a toujours pas de gourde.',
    choices: [
      { label: 'Organiser les recherches', text: 'Trente riders, une heure, quatre gourdes. Aucune n’est la sienne. Il a gardé la plus cabossée, elle avait l’air d’avoir voyagé.', out: { sat: [5, 4], gems: 2 } },
      { label: 'Lui en offrir une neuve', text: 'Il l’a perdue avant midi. Il a sorti son crayon, l’air rêveur. La prochaine édition comptera douze noms.', out: { rep: 4, gems: 2 } },
    ],
  },
  {
    id: 'blanche2b', title: 'Ils sont allés voir', img: 'histoires/car', followUp: true, once: true,
    text: 'Un car entier, la carte dépliée sur les genoux. « On cherche le blanc. » Ils regardent le parc, la piste, le ciel, et ils ont l’air de l’avoir trouvé.',
    choices: [
      { label: 'Leur demander de dessiner ce qu’ils voient', text: 'Quarante dessins, quarante parcs différents. Dans l’un d’eux, tu mesures trois mètres. Tu l’as accroché juste derrière ta chaise.', out: { sat: [5, 4], gems: 2 } },
      { label: 'Leur prêter des râteaux', text: 'Ils ont ratissé un virage en chantant. Au départ, chacun a colorié un petit bout de sa carte. « Celui-là, il est à nous. »', out: { cond: 8, gems: 2 } },
    ],
  },
  // --- quatrième parc : les gens de la nuit ---
  {
    id: 'lampe1', title: 'Quatre lampes dans la nuit', img: 'histoires/premiernuit', followUp: true, once: true,
    text: 'Hier soir, quatre personnes étaient assises au bord de ta piste. Elles viennent ici une nuit par an, depuis vingt ans, pour ne rien faire. « On ne savait pas que c’était devenu quelque chose. »',
    choices: [
      { label: 'T’asseoir avec elles', text: 'On t’a servi un fond de café dans un bouchon. Personne n’a parlé pendant une heure. C’était, de loin, ta meilleure réunion de l’année.', out: { sat: [3, 3], then: ['lampe2a', 2] } },
      { label: 'Leur garder la place', text: 'Un cercle de quatre pierres, un petit panneau : « Réservé, une nuit par an. » Elles ont demandé si les autres nuits étaient libres.', out: { rep: 2, then: ['lampe2b', 2] } },
    ],
  },
  {
    id: 'lampe2a', title: 'Une cinquième tasse', img: 'histoires/carnet', followUp: true, once: true,
    text: 'Un paquet t’attendait ce matin : une tasse ébréchée, la cinquième du lot. « Elle était à celui qui parlait trop. Il aurait adoré les vélos. »',
    choices: [
      { label: 'Boire dedans tous les matins', text: 'Elle fuit un peu, sur la gauche. On apprend à la tenir. L’équipe sait qu’on ne te parle pas avant qu’elle soit vide.', out: { sat: [5, 4], gems: 2 } },
      { label: 'Donner son nom au premier virage', text: 'Il s’appelait Aldo. Le virage est long, bavard, il revient deux fois sur ce qu’il a dit. Elles ont ri, puis elles ont demandé à le descendre.', out: { rep: 4, gems: 2 } },
    ],
  },
  {
    id: 'lampe2b', title: 'Les autres nuits', img: 'histoires/bougies', followUp: true, once: true,
    text: 'Le cercle de pierres ne désemplit pas. On vient s’y taire à quatre, chacun son tour, avec une lampe. Il y a une liste d’attente, et elle est très calme.',
    choices: [
      { label: 'Poser un deuxième cercle', text: 'Plus loin, pour ceux qui préfèrent chuchoter. Il a fallu trois jours pour qu’on ose te dire qu’il est encore plus agréable.', out: { sat: [5, 4], gems: 2 } },
      { label: 'Laisser la place à la liste', text: 'On attend six jours pour s’asseoir une heure. Ceux qui en reviennent roulent plus doucement. Ils disent bonjour aux virages.', out: { rep: 4, gems: 2 } },
    ],
  },
]
