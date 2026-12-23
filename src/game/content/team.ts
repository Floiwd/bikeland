// L'équipe du parc : une star dont l'histoire est terminée prend le départ des courses sous tes couleurs.
import type { Style } from '../data'
import { STARS } from '../events'
import { STORY_LENGTH } from './state'

export interface TeamRider { skill: Record<Style, number>; note: string; win: string; podium: string }
const r = (flow: number, saut: number, technique: number, note: string, win: string, podium: string): TeamRider => ({ skill: { flow, saut, technique }, note, win, podium })
/** Malik filme et Marguerite applaudit : tous les autres roulent. */
export const TEAM: Record<string, TeamRider> = {
  star1: r(90, 74, 82, 'descend comme si elle était en retard', 'Le poignet va très bien, merci.', 'Deux dixièmes. Je sais exactement où je les ai laissés.'),
  star2: r(72, 74, 90, 'connaît la piste depuis avant la piste', 'Dites aux jeunes que je les attends au café.', 'Pas mal, pour un musée ambulant.'),
  star3: r(74, 93, 68, 'passe plus de temps en l’air qu’au sol', 'MAMAN, T’AS VU ?', 'J’ai tenté un truc. Ça a presque marché.'),
  star4: r(80, 68, 93, 'ne laisse rien au hasard, même pas la gourde', 'Tout était dans le carnet, page douze.', 'Bon résultat. Trois points à revoir, je les ai notés.'),
  star6: r(92, 66, 80, 'sourit dans les montées, ce qui agace', 'Elle est pour le club. Bruno a souri !', 'Le goûter est à la même heure, podium ou pas.'),
  star8: r(82, 82, 66, 'la plus petite, et la plus pressée', 'J’AI GAGNÉ CONTRE DES GRANDS ! Est-ce que je peux avoir une crêpe ?', 'J’ai grandi d’un centimètre depuis la dernière fois, ça aide.'),
  star9: r(86, 76, 86, 'calme au départ, intouchable à l’arrivée', 'À mes anciens collègues, qui regardent depuis la caserne.', 'Le bon dosage, c’est de repartir avec l’envie de revenir.'),
  star10: r(88, 66, 86, 'ne commence à s’échauffer qu’après l’arrivée', 'C’est déjà fini ? Je refais un tour.', 'Je me suis arrêtée regarder un aigle. Cela valait la deuxième place.'),
  star11: r(64, 72, 91, 'avance au millimètre, et le millimètre avance bien', 'J’ai lâché les freins au dernier virage. Ne le dites pas à mes clients.', 'Trois centièmes. Dans mon métier, on appelle ça un gouffre.'),
  star12: r(85, 62, 80, 'écoute la piste, avec sa sœur Maialen devant', 'Maialen, tu peux arrêter la clochette. On a gagné. MAIALEN !', 'J’ai entendu le premier passer la ligne. Il soufflait comme un bœuf, tout va bien.'),
  star13: r(90, 70, 78, 'part à l’heure, arrive en avance', 'Livré ! Il me faut juste une signature, ici, sur la coupe.', 'Deuxième. Il y avait un feu rouge ? Non ? Alors je n’ai pas d’excuse.'),
  star14: r(72, 84, 88, 'tient debout sur tout, surtout sur le reste', 'Mesdames, messieurs, deux roues, sans filet !', 'J’ai salué un peu tôt. C’est le métier.'),
}
type WithStories = { content: { stories: Record<string, number> } }
export interface TeamPro { id: string; name: string; from: string; note: string; skill: Record<Style, number> }
const RIDERS: TeamPro[] = STARS.filter((x) => TEAM[x.id]).map((x) => ({ id: x.id, name: x.name, from: 'équipe du parc', note: TEAM[x.id].note, skill: TEAM[x.id].skill }))
export const parkTeam = (s: WithStories): TeamPro[] => RIDERS.filter((x) => (s.content.stories[x.id] ?? 0) >= STORY_LENGTH)
export const teamRider = (name: string) => RIDERS.find((x) => x.name === name)
