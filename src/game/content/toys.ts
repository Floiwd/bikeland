// « En vrai, c'est quoi ? » : chaque objet rangé au parc enfants est expliqué par un enfant, qui sait mieux que les grands.
import type { GameState } from '../state'

/** Tout objet trouvé doit y être (testé). */
export const TOY_TALES: Record<string, { by: string; text: string }> = {
  chaussette: { by: 'Lila, 5 ans', text: 'C’est le manteau d’un serpent. Il est parti sans, parce qu’il faisait beau. On la garde pour quand il aura froid.' },
  dentier: { by: 'Noé, 6 ans', text: 'Ce sont des dents de rechange. Mon papi en a. La souris est passée, elle a fait un chèque.' },
  cle: { by: 'Inès, 4 ans', text: 'Elle ouvre la montagne. Mais il faut trouver le trou, et il est derrière. J’ai pas le droit d’aller derrière.' },
  lunettes: { by: 'Tom, 7 ans', text: 'C’est pour dormir d’un œil. L’autre surveille ma sœur.' },
  nain: { by: 'Zélie, 5 ans', text: 'Il est grand, en fait. Il est très loin.' },
  ourson: { by: 'Malo, 4 ans', text: 'C’est lui qui m’a appris le vélo. Il tombait en premier, pour me montrer que ça va.' },
  sandwich: { by: 'Jeanne, 6 ans', text: 'C’est une preuve. On n’a pas le droit d’y toucher. Il manque une deuxième bouchée, depuis hier. Je mène l’enquête la bouche pleine.' },
  moumoute: { by: 'Sami, 5 ans', text: 'Elle s’appelle Biscotte. Elle ne mange rien et elle ne court pas. C’est la plus sage de la classe.' },
  talkie: { by: 'Rose, 7 ans', text: 'J’ai dit « allô » et quelqu’un a dit « crrr ». J’ai dit « crrr » aussi. On est amis depuis lundi.' },
  flute: { by: 'Gabin, 8 ans', text: 'C’est une longue-vue pour les oreilles. Si tu souffles dedans, tu entends ta maman dire « moins fort ».' },
  cactus: { by: 'Anouk, 5 ans', text: 'Il veut un câlin. Tout le monde le veut, le câlin. C’est après que c’est compliqué.' },
  noeud: { by: 'Ulysse, 6 ans', text: 'C’est un papillon qui travaille dans un bureau.' },
  masque: { by: 'Maya, 7 ans', text: 'C’est pour regarder sous le bac à sable. J’ai vu du sable. Dessous, il y en a encore.' },
  canard: { by: 'Léon, 3 ans', text: 'Coin.' },
  carte: { by: 'Apolline, 8 ans', text: 'On a suivi la croix. Il y avait un banc, avec Marius dessus qui dormait. C’est lui, le trésor. On l’a laissé, il était trop lourd.' },
  chausson: { by: 'Victor, 5 ans', text: 'C’est un bateau pour orteils. Il a fait le tour du bassin sans capitaine. Le capitaine était enrhumé.' },
  montre: { by: 'Alma, 6 ans', text: 'Le temps est dedans, et la chaîne, c’est pour qu’il ne parte pas. Une fois, on l’a lâchée. Il était déjà l’heure de rentrer.' },
  rouleau: { by: 'Basile, 7 ans', text: 'C’est pour faire les pistes. Le monsieur le passe la nuit, quand personne ne regarde. Après, il fait une tarte.' },
  gateau: { by: 'Capucine, 4 ans', text: 'C’est l’anniversaire du gâteau. Il a un an. On ne le mange pas, c’est lui qui invite.' },
  escarpin: { by: 'Oscar, 6 ans', text: 'C’est un toboggan pour souris. J’ai demandé à une souris. Elle a dit qu’il manquait des escaliers.' },
  rape: { by: 'Adèle, 5 ans', text: 'C’est l’échelle du fromage. Il est monté tout seul, et il est redescendu en petits morceaux.' },
  accordeon: { by: 'Marin, 7 ans', text: 'C’est une valise qui n’aime pas voyager. Quand on l’ouvre, elle pleure. Quand on la ferme aussi.' },
  moufle: { by: 'Louise, 4 ans', text: 'Les doigts dorment tous ensemble, comme au refuge. Sauf le pouce. Il ronfle.' },
  coucou: { by: 'Arsène, 6 ans', text: 'L’oiseau sort pour demander l’heure. Personne ne lui répond jamais. Moi, je lui ai dit : « C’est goûter. »' },
  botte: { by: 'Joséphine, 6 ans', text: 'Le cow-boy est rentré à cloche-pied. Il doit être très musclé d’un côté.' },
  harmonica: { by: 'Eliott, 5 ans', text: 'C’est un sandwich à la musique. J’ai croqué. Ça a fait un blues.' },
  etoile: { by: 'Billie, 7 ans', text: 'Je suis shérif. J’ai arrêté mon frère trois fois ce matin. Il a tout avoué, même des choses que je ne savais pas.' },
  lasso: { by: 'Augustin, 6 ans', text: 'J’ai attrapé Marius. Il a dit qu’il se laissait faire. C’est ce qu’ils disent tous.' },
  ukulele: { by: 'Moana, 6 ans', text: 'C’est un bébé guitare. Il ne faut pas le secouer, il faut le gratter dans le dos.' },
  palme: { by: 'Timéo, 5 ans', text: 'J’ai couru avec. Je suis tombé avec. En courant avec, on tombe plus longtemps.' },
  coco: { by: 'Naïa, 4 ans', text: 'C’est la tête d’un monsieur qui boit. Je lui ai fait des yeux. Maintenant, il regarde tout le monde boire.' },
  chemise: { by: 'Isidore, 7 ans', text: 'C’est un jardin qu’on boutonne. J’ai arrosé la mienne. Maman n’a pas trouvé ça logique.' },
}
export const toldToy = (s: GameState, id: string) => s.content.counters['jouet:' + id] > 0
/** Les objets rangés ce jour : combien d'explications nouvelles. */
export function tellToys(s: GameState, ids: string[]): number {
  const fresh = ids.filter((id) => TOY_TALES[id] && !toldToy(s, id))
  for (const id of fresh) s.content.counters['jouet:' + id] = 1
  return fresh.length
}
