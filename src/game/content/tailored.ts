// L'excuse sur mesure : une fois tout le livre des excuses entendu, les riders tombés sont à court d'idées. À toi de leur en souffler une,
// en trois morceaux, au goût de la personne qui les attend en bas. Une par jour.
// Lu par l'album : ne rien importer de sim ici.
import type { GameState } from '../state'

/** Ce qui plaît : des faits, de l'impossible ou de la douceur. */
export type Taste = 'faits' | 'fou' | 'doux'
export const TASTES: Taste[] = ['faits', 'fou', 'doux']
/** Trois morceaux qui s'assemblent toujours : un sujet au singulier, ce qu'il a fait, une phrase pour finir. */
export const PIECES: Record<Taste, string[]>[] = [
  {
    faits: ['un caillou non répertorié', 'une rafale de travers', 'mon frein arrière', 'une bosse mal calculée', 'le soleil de face', 'mon pneu avant'],
    fou: ['un pingouin en trottinette', 'mon ombre', 'une baignoire à roulettes', 'un fantôme très poli', 'ma jambe gauche', 'un piano à queue'],
    doux: ['une coccinelle', 'un enfant déguisé en dinosaure', 'une dame de quatre-vingts ans', 'un chiot', 'un couple d’amoureux', 'un vieux monsieur en gilet'],
  },
  {
    faits: ['a dévié ma trajectoire de onze degrés', 'a faussé tous mes calculs', 'a retardé mon freinage d’une demi-seconde', 'a déplacé mon centre de gravité', 'a contredit le manuel, page douze', 'a réduit mon adhérence d’un tiers'],
    fou: ['m’a demandé l’heure en latin', 'a réclamé un pourboire', 'a voulu conduire', 'm’a doublé en chantant', 'a éternué des paillettes', 'm’a traité de parapluie'],
    doux: ['m’a souri', 'm’a rappelé mes sept ans', 'cherchait son chemin', 'avait l’air d’avoir froid', 'm’a dit bonjour tout bas', 'avait besoin d’un peu de place'],
  },
  {
    faits: ['J’ai choisi le sol, par sécurité.', 'Un rapport suivra, avec un schéma.', 'Le terrain a confirmé mon analyse.', 'C’était la seule décision raisonnable.', 'J’ai appliqué la procédure : tomber, puis réfléchir.', 'Les chiffres sont formels.'],
    fou: ['Depuis, je suis roi d’une petite flaque.', 'J’ai atterri hier.', 'Mon vélo a demandé une augmentation.', 'Le buisson et moi, nous partons en vacances.', 'On m’a élu maire du fossé.', 'J’ai fini la descente en lisant le journal.'],
    doux: ['Je me suis poussé, et je ne regrette rien.', 'J’ai préféré tomber que déranger.', 'J’avais les yeux un peu mouillés.', 'Un genou, ça se répare.', 'J’ai laissé passer, avec le cœur.', 'C’était une jolie journée pour tomber.'],
  },
]
export const PIECE_ASK = ['Qui est le coupable ?', 'Qu’est-ce qui s’est passé ?', 'Comment ça finit ?']
export const tell = (p: string[]) => `Je roulais très bien, et ${p[0]} ${p[1]}. ${p[2]}`

/** Qui attend en bas. `said` : ce que l'on entend de loin, l'indice ; puis sa réaction : convaincu, à moitié, pas du tout. */
export interface Listener { id: string; name: string; img: string; taste: Taste; said: string; all: string; half: string; none: string }
export const LISTENERS: Listener[] = [
  { id: 'assureur', name: 'Son assureur', img: 'objets/lunettes', taste: 'faits', said: 'Il me faut des angles, des durées et une conclusion. Pas de poésie.', all: 'Dossier accepté. J’ai rarement lu une chute aussi bien rédigée.', half: 'Recevable, mais je barre une phrase au stylo rouge.', none: 'Dans quelle case voulez-vous que je mette ça ?' },
  { id: 'frere', name: 'Son petit frère, six ans', img: 'objets/ourson', taste: 'fou', said: 'Raconte ! Mais pas un truc de grand. Un truc impossible !', all: 'Je le savais ! Je le dis à toute l’école. Demain. Avec un dessin.', half: 'C’est bien. Mais il manque un dragon.', none: 'C’est nul, on dirait la météo.' },
  { id: 'mamie', name: 'Sa grand-mère', img: 'objets/gateau', taste: 'doux', said: 'Mon petit, ne m’inquiète pas. Dis-moi seulement que c’était pour une bonne raison.', all: 'Tu as bien fait. Assieds-toi, il y a du gâteau. Et du sparadrap.', half: 'Je n’ai pas tout compris, mais tu as l’air entier. Mange.', none: 'Tu as pris un coup sur la tête, toi. Mange d’abord.' },
  { id: 'chrono', name: 'Le chronométreur', img: 'objets/montre', taste: 'faits', said: 'Douze secondes d’arrêt. Je veux une explication précise.', all: 'Douze secondes, expliquées en neuf. Je vous en rends trois.', half: 'Presque précis. Je note : « à peu près ».', none: 'J’ai arrêté le chrono pendant votre histoire. Il ne veut plus repartir.' },
  { id: 'copains', name: 'Les copains, au complet', img: 'histoires/burgers', taste: 'fou', said: 'On a parié un burger que ton histoire serait encore plus bête que la dernière !', all: 'Pari gagné ! On se la racontera encore dans vingt ans, en pire.', half: 'Pas mal. On ajoutera des détails nous-mêmes.', none: 'Trop sérieux. C’est toi qui paies les burgers.' },
  { id: 'fille', name: 'Sa fille', img: 'histoires/fillette', taste: 'doux', said: 'Tu as eu mal ? Tu étais triste ? Dis-moi que quelqu’un était gentil avec toi.', all: 'Alors ça va. Je fais un bisou au genou, et un au guidon.', half: 'D’accord. Mais je te donne quand même la main.', none: 'Je préfère l’histoire du lapin. On rentre ?' },
  { id: 'physique', name: 'Sa prof de physique', img: 'histoires/carnet', taste: 'faits', said: 'Une chute, c’est une équation. Montre-moi que tu as suivi en cours.', all: 'Dix-huit sur vingt. Deux points en moins pour l’atterrissage.', half: 'Le raisonnement tient. Le résultat, moins longtemps.', none: 'Newton vient de quitter la pièce.' },
  { id: 'micro', name: 'L’animateur, micro ouvert', img: 'histoires/sono', taste: 'fou', said: 'Mesdames et messieurs, il se relève ! Vite, une histoire incroyable pour le public !', all: 'Le public est debout ! Une dame a lancé son chapeau ! Qui a perdu un chapeau ?', half: 'On applaudit… poliment ! Merci, merci, ça ira.', none: 'Et maintenant, une page de publicité.' },
  { id: 'banc', name: 'Le monsieur du banc', img: 'histoires/vieuxbanc', taste: 'doux', said: 'À mon âge, on n’écoute plus que les histoires qui réchauffent.', all: 'Ça m’a rappelé quelqu’un. Restez cinq minutes. Il y a de la place.', half: 'Joli début. J’ai déjà entendu mieux, mais c’était en 1961.', none: 'Il fait frais, tout à coup, non ?' },
  { id: 'cheffe', name: 'Sa cheffe de service', img: 'objets/talkie', taste: 'faits', said: 'La réunion est à quatorze heures. J’espère que ce retard est documenté.', all: 'Parfaitement clair. Vous présenterez cela à la réunion, avec le genou.', half: 'Je transmets. J’enlèverai peut-être un adjectif.', none: 'On en reparle lundi. Avec un témoin.' },
  { id: 'voisine', name: 'Sa voisine de camping', img: 'objets/accordeon', taste: 'fou', said: 'Hier, vous m’avez raconté l’ours en pyjama. Ce soir, je veux encore plus gros !', all: 'J’ai ri si fort que trois tentes se sont ouvertes. Demain, même heure ?', half: 'L’ours était mieux. Mais il y avait le pyjama.', none: 'Je vais me coucher. Dites bonsoir à l’ours.' },
  { id: 'coeur', name: 'La personne de son cœur', img: 'objets/noeud', taste: 'doux', said: 'Je t’ai vu tomber, j’ai eu peur. Dis-moi quelque chose de tendre, vite.', all: 'Idiot. Viens là. Non, enlève le casque d’abord.', half: 'C’est presque romantique. Tu as une feuille dans les cheveux.', none: 'Tu me raconteras ça autrement, un autre jour. Donne-moi la main.' },
]
export const TAILOR_GEMS = { all: 2, less: 1 }

const num = (s: GameState, k: string) => { const v = s.content.counters['sur-mesure:' + k]; return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0 }
export const tailored = (s: GameState) => num(s, 'nb')
export const tailorToday = (s: GameState) => tailored(s) === 0 || num(s, 'jour') !== s.totalDays
export const convinced = (s: GameState, id: string) => num(s, 'qui-' + id) > 0
export const convincedCount = (s: GameState) => LISTENERS.filter((x) => convinced(s, x.id)).length
export const listenerNow = (s: GameState) => LISTENERS[tailored(s) % LISTENERS.length]
/** Les trois propositions d'une étape : une de chaque goût, jamais dans le même ordre, et neuves quand la même personne revient. */
export function piecesNow(s: GameState, step: number): { taste: Taste; text: string }[] {
  const n = tailored(s), turn = n + Math.floor(n / LISTENERS.length)
  const list = TASTES.map((taste, t) => ({ taste, text: PIECES[step][taste][(turn + step * 2 + t) % 6] }))
  const at = (n + step * 2 + Math.floor(n / 3)) % 3
  return [...list.slice(at), ...list.slice(0, at)]
}
export interface Told { who: Listener; text: string; score: number; reply: string; gems: number; first: boolean }
/** Les trois choix, par rang. */
export function whisper(s: GameState, picks: number[]): Told | null {
  if (!tailorToday(s) || picks.length !== PIECES.length) return null
  const chosen = picks.map((p, step) => piecesNow(s, step)[p])
  if (chosen.some((x) => !x)) return null
  const who = listenerNow(s), c = s.content.counters
  const score = chosen.filter((x) => x.taste === who.taste).length, all = score === PIECES.length
  const first = all && !convinced(s, who.id), gems = all ? TAILOR_GEMS.all : TAILOR_GEMS.less
  c['sur-mesure:nb'] = tailored(s) + 1
  c['sur-mesure:jour'] = s.totalDays
  if (all) c['sur-mesure:qui-' + who.id] = num(s, 'qui-' + who.id) + 1
  s.gems += gems
  return { who, text: tell(chosen.map((x) => x.text)), score, reply: all ? who.all : score ? who.half : who.none, gems, first }
}
