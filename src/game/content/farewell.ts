// Le jour de la vente du parc : l'équipe dit au revoir (ou fait ses valises), puis le repreneur reçoit les clés.
import type { BuildingId } from '../data'
import { talent } from '../progress'
import type { GameState } from '../state'
import { HEIRS } from './heirs'
import { STAFF } from './staff'

/** Pour chaque gérant : ce qu'il dit s'il reste au parc, ce qu'il dit s'il suit le joueur. */
export const FAREWELL: Partial<Record<BuildingId, [string, string]>> = {
  caisse: ['Merci, bonne route, au suivant. Pardon. Je ne sais dire au revoir que comme ça.', 'J’ai démonté ma caisse. Il me reste une vis. On verra bien là-haut.'],
  cafe: ['Je t’ai rempli un thermos. À ouvrir en cas d’urgence, ou de sieste.', 'Le moulin de mon père voyage sur mes genoux. Je ne prends pas de questions.'],
  location: ['Ton casque du premier jour est resté au crochet douze. Personne n’y touche.', 'J’ai compté les vélos, puis je me suis compté. On est tous là.'],
  snack: ['Je garde ta recette de frites au menu. Celle où tu as eu la main lourde sur le sel.', 'La friteuse est attachée à l’arrière. Si ça sent bon sur la route, c’est nous.'],
  atelier: ['Un dernier serrage avant de partir ? Même ta valise a du jeu.', 'J’emporte la clé de huit. Pour le reste, on improvisera.'],
  boutique: ['Je t’ai mis un bonnet de côté. Il te va mal. Tu le porteras quand même.', 'Tout est plié par taille et par couleur. Le carton « divers » contient le chat du voisin, je le rends.'],
  hebergement: ['La chambre sept reste à ton nom. Nous dirons aux clients qu’elle est en travaux.', 'J’ai pris les clés de toutes les chambres. Par émotion. Je les renverrai.'],
  ecole: ['Regarde loin devant, pas tes roues. Ça marche aussi pour partir.', 'Mes élèves m’ont fait une haie d’honneur. Trois sont tombés. J’étais fier.'],
  lavage: ['Tu repars propre. C’était important pour moi.', 'Nouvelle montagne, nouvelle boue. J’ai pris deux brosses.'],
  camping: ['Ta tente restera montée. On ne sait jamais, un orage, une envie.', 'Je n’ai rien à emballer. Tout ce que je possède se plie en quatre.'],
  ebike: ['Je t’ai chargé une batterie d’avance. Elle tient deux montagnes.', 'Tout est chargé à cent pour cent. Moi aussi.'],
  glacier: ['Une boule pour la route. Mange vite, je n’ai pas su emballer un au revoir froid.', 'La glace ne voyage pas. J’ai donc distribué quarante litres ce matin. Quelle fête.'],
  photo: ['Je t’ai pris de dos, devant la montagne. C’est la meilleure de toutes.', 'J’ai gardé une pellicule neuve pour ta première journée là-bas.'],
  musee: ['Ton bureau entre dans la collection. Merci de ne pas reprendre l’agrafeuse.', 'J’ai emballé trois siècles dans du papier bulle. Conduis doucement.'],
  resto: ['La table du fond est réservée ce soir, demain, et les autres soirs. À ton nom.', 'J’ai pris mes couteaux, mon tablier et une opinion sur la cuisine de là-bas.'],
  tyrolienne: ['Je lâche rarement quelqu’un sans harnais. Fais attention à toi.', 'Avec un câble assez long, on y serait déjà.'],
  observatoire: ['Ce soir, regarde vers le nord vers dix heures. Je ferai pareil.', 'Les étoiles seront les mêmes. J’ai vérifié, mais j’emporte le télescope.'],
  spa: ['Respire. Encore. Voilà, maintenant tu peux y aller.', 'J’ai mis les galets chauds dans la voiture. Tout le monde dort déjà.'],
}
/** Au moment de recevoir les clés, dans le même ordre que HEIRS. */
export const KEYS: string[] = [
  'Les clés sont lourdes. J’ai compris en voyant le décapsuleur. File, je m’occupe du courrier.',
  'Une clé chacun ! (Basile) C’est la même porte. (Prune) Pars vite, nous allons très bien nous entendre.',
  'Dix-sept clés, j’ai signé pour dix-sept clés. Je vous souhaite un bon départ. Voilà, c’est noté aussi.',
  'Pris les clés. Vu la terre. Elle est contente de toi. Va.',
  'Le petit a déjà perdu la clé du portail. Il l’a retrouvée dans sa chaussure. Tout est sous contrôle.',
  'Garde un double. Un matin, tu voudras voir le soleil se lever ici. Je mettrai deux tasses.',
]
export const followsYou = (s: GameState, id: BuildingId) => talent(s, 'equipe') >= 2 || (talent(s, 'equipe') >= 1 && id === 'caisse')
/** Les trois gérants les plus formés prennent la parole avant la vente. */
export const goodbyes = (s: GameState) =>
  (Object.keys(FAREWELL) as BuildingId[])
    .filter((id) => s.buildings[id].manager)
    .sort((a, b) => s.buildings[b].mlv - s.buildings[a].mlv)
    .slice(0, 3)
    .map((id) => ({ id, name: STAFF[id]!.name, follows: followsYou(s, id), line: FAREWELL[id]![followsYou(s, id) ? 1 : 0] }))
/** Le repreneur du parc que le joueur s'apprête à vendre. */
export const nextHeir = (s: GameState) => HEIRS[(Math.floor(s.prestige.count) || 0) % HEIRS.length]
/** Juste après la vente : le repreneur du dernier parc a les clés en main. */
export function handKeys(s: GameState) {
  const i = Math.max(0, s.prestige.count - 1) % HEIRS.length
  const heir = HEIRS[i]
  s.news.push({ title: `${heir.name} : les clés sont remises`, text: `« ${KEYS[i]} » Ton ancien parc est entre de bonnes mains : ${heir.about}.`, img: heir.img })
}
