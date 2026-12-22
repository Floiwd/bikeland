// Le soir, l'habitué à qui l'on a parlé dans la journée dit au revoir à sa façon. Phrases vraies à n'importe quel chapitre de son histoire.
import type { GameState } from '../state'
import { REGULARS, regularDay } from './regulars'

export const GOODNIGHTS: Record<string, string[]> = {
  firmin: ['Il est l’heure. Ma montre est d’accord, pour une fois.', 'Je repars à l’heure pile. Personne ne l’a remarqué. Moi, si.', 'Je reviendrai. Je dis l’heure ou je laisse la surprise ?'],
  odette: ['J’ai laissé une part sur le comptoir. Mangez-la avec bienveillance.', 'Le gâteau a fait trois descentes. Il est mieux qu’au départ.', 'Je rentre, j’ai un four qui m’attend. Lui aussi doute.'],
  wanda: ['Le canard est fatigué. Il a crié dans tous les virages.', 'Je pars sur une roue. L’autre se repose.', 'Le canard a noté la journée. Il a dit coin. C’est beaucoup.'],
  ulysse: ['Je rentre en chantant. Les autres rentrent plus vite.', 'Trois accords ce matin, trois accords ce soir. Je suis constant.', 'J’ai trouvé une rime en « guidon ». Je ne la partage pas encore.'],
  perle: ['J’ai ajouté un caillou à ma carte. Il le méritait.', 'Aujourd’hui, j’ai dessiné une ombre. Demain, elle aura bougé.', 'Je rentre par le chemin le plus long. Il manque à ma carte.'],
  kevin: ['Un bleu de plus ! Je les compte, c’est mon calendrier.', 'Je rentre à pied. Le vélo aussi. On s’est disputés.', 'Mon pied gauche a froid, mais il a passé une bonne journée.'],

  earl: ['Je rentre au pas. Le vélo connaît la route.', 'J’ai attaché le vélo à la barrière. Avec un seau d’eau, au cas où.', 'Le soleil se couche. On se regarde. L’un de nous part le premier.'],
  juanita: ['Pedro a pris le soleil. Il est rouge. Enfin, vert foncé.', 'On rentre. Pedro n’aime pas les au revoir, il est très piquant.', 'Pedro a bu sa goutte du mois. Quelle soirée.'],
  virgil: ['Je vous joue un au revoir. Il y aura un petit trou au milieu.', 'Un coyote m’a répondu. Il était plus juste que moi.', 'J’ai soufflé toute la journée. La montée aussi m’a soufflé.'],
  mabel: ['Aucun incident. J’ai donc verbalisé le calme.', 'Vous fermez à l’heure. C’est noté. En bien, pour une fois.', 'Mon carnet est plein. Le crime roule bien, par ici.'],
  cole: ['J’ai attrapé un poteau. Il n’a pas résisté.', 'Je range le lasso. Il s’est encore attrapé tout seul.', 'Aujourd’hui, j’ai visé une gourde. J’ai eu son propriétaire. Charmant.'],
  rosa: ['Pas de photo aujourd’hui. La lumière était trop sûre d’elle.', 'J’ai cadré toute la journée. J’ai appuyé zéro fois. Bonne journée.', 'Ce ciel, je le garde dans les yeux. Il n’y a pas de grain.'],

  tino: ['Il me reste une noix. Je la bois à votre santé.', 'Trois cocos vendues, dont deux à moi. Le commerce tourne.', 'Je ferme le bar. C’est rapide : je descends du vélo.'],
  hina: ['La chemise a encore reçu des compliments. Je les lui transmets.', 'Une fleur de plus sur la chemise ? Non, c’est de la boue.', 'Je rentre. La chemise serait bien restée.'],
  nahele: ['J’ai fait un détour par la droite. C’est mon côté préféré.', 'J’ai doublé quelqu’un dans la flaque. Mon élément.', 'Je rentre par la plage. Mon pied gauche insiste.'],
  oceane: ['J’ai salué une forme jaune. C’était une gourde. Très polie.', 'Je garde le masque pour la descente. On ne sait jamais.', 'Zéro poisson sur les pistes. Je note, c’est une donnée.'],
  raoul: ['Journée épuisante. J’ai déplacé le parasol deux fois.', 'Je n’ai pas roulé aujourd’hui. J’ai très bien regardé.', 'Je plie la chaise. C’est mon sport.'],
  vaimiti: ['Le vent est tombé. Moi non. Belle journée.', 'Le cerf-volant a vu tout le parc. Il recommande.', 'J’enroule le fil. Trente mètres de bonne humeur.'],
}
const WHO = 'habitue-qui' // rang, à partir de 1, de l'habitué rencontré en dernier
export const rememberTalk = (s: GameState, id: string) => { s.content.counters[WHO] = REGULARS.findIndex((x) => x.id === id) + 1 }
export function goodnight(s: GameState) {
  if (s.content.counters[regularDay] !== s.totalDays) return null
  const who = REGULARS[s.content.counters[WHO] - 1]
  if (!who) return null
  const lines = GOODNIGHTS[who.id]
  return { who: who.name, img: who.img, text: lines[Math.floor(s.totalDays / REGULARS.length) % lines.length] }
}
