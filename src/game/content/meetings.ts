// « Quand ils se croisent » : deux grandes histoires terminées, et leurs personnages finissent par se rencontrer au parc.
import { WORLD_ID } from '../data'
import type { GameState } from '../state'
import { addJournal, count } from './state'
import { TALES, taleDone } from './storybook'

export interface Meeting { of: [string, string]; title: string; text: string; img: string }
/** Jours entre deux rencontres. */
export const MEET_GAP = 4
const LAST = 'croisement-jour'
const key = (m: Meeting) => `croisement:${m.of[0]}-${m.of[1]}`

export const MEETINGS: Meeting[] = [
  // --- les histoires communes, deux par deux ---
  { of: ['marthe1', 'trace1'], title: 'Le pain de cinq heures et demie', img: 'histoires/painchaud', text: 'La boulangère finit sa nuit quand Édith finit la sienne. Elles se sont assises sur une marche, avec un pain trop chaud. « On ne se voit jamais, nous autres. » Depuis, elles se voient.' },
  { of: ['marthe1', 'pret1'], title: 'Le vélo du dimanche', img: 'histoires/carnet', text: 'Armande a lu le carnet de 1931. Page douze : « Prêté mon vélo à la petite d’en bas. » La petite d’en bas, c’était sa grand-mère. Elle a relu la page trois fois, à voix haute.' },
  { of: ['marthe1', 'dernier1'], title: 'Quatre heures pour un sentier', img: 'histoires/vieuxbanc', text: 'Honoré a pris le sentier de Marthe. Une demi-heure, disait la pancarte. Il a mis quatre heures : il a salué chaque pierre. Sous le banc, il a répondu au crayon : « Merci. H. »' },
  { of: ['marthe1', 'trou1'], title: 'La cuillère du fournil', img: 'histoires/pelle', text: 'La boulangère a offert à Félix une grande cuillère en bois, celle du levain. « Elle a creusé plus de pain que toi de terre. » Il l’a prise à deux mains et n’a pas osé creuser avec.' },
  { of: ['trace1', 'pret1'], title: 'Un vélo de vingt-huit ans', img: 'histoires/mecanos', text: 'Armande a reconnu le modèle d’Édith : sa sœur avait le même. L’une a proposé une selle, l’autre a montré sa rustine préférée. À l’atelier, on a éteint la radio pour écouter.' },
  { of: ['trace1', 'dernier1'], title: 'Celui qui arrive et celle qui part', img: 'histoires/premiernuit', text: 'Hier, Honoré a fini sa descente du soir. Édith commençait celle du matin. Ils se sont dit bonjour en même temps, et pour une fois, il n’a pas eu à s’arrêter : elle freinait déjà.' },
  { of: ['trace1', 'trou1'], title: 'Un pansement très officiel', img: 'histoires/passeport', text: 'Félix s’est coupé avec une cuillère. Édith a sorti sa trousse, et le grand jeu : pansement, tampon, certificat. « Creuseur, apte. » Il le garde plié dans son casque.' },
  { of: ['pret1', 'dernier1'], title: 'La page la plus longue', img: 'histoires/carnetjaune', text: 'Honoré a emprunté un vélo du râtelier. D’habitude, on écrit deux lignes dans le carnet. Lui, il en est à onze pages, et il n’a raconté que le parking. Armande a racheté un carnet.' },
  { of: ['pret1', 'trou1'], title: 'À la bonne taille', img: 'histoires/fillette', text: 'Un tout petit vélo est arrivé au râtelier, sans mot. Félix l’a rendu au bout d’une heure, avec du sable dans la sonnette et une page signée : « Il va très bien sous terre aussi. »' },
  { of: ['dernier1', 'trou1'], title: 'Il s’est arrêté devant', img: 'histoires/felix', text: 'Honoré a trouvé Félix au bord du talus. Il a salué le trou, puis Félix, puis le trou encore. Ils ont discuté de ce qu’il y a au bout des choses. La navette a attendu, tous phares éteints.' },
  { of: ['marthe1', 'case1'], title: 'La règle et la baguette', img: 'histoires/regle', text: 'Ambroise a mesuré une baguette par habitude. La boulangère lui a confisqué sa règle. « Ici, on pèse avec la main. » Il a pesé. Il a fermé les yeux. Il a pris les deux.' },
  { of: ['trace1', 'case1'], title: 'Une mesure de cinq heures du matin', img: 'histoires/aurore', text: 'Édith a prêté sa première trace à Ambroise. Il a sorti son chronomètre, il l’a regardé, il l’a remis dans sa poche. En bas, elle a demandé : « Combien ? » Il a répondu : « Beaucoup. »' },
  { of: ['pret1', 'case1'], title: 'Emprunteur numéro un', img: 'histoires/velojaune', text: 'Ambroise a voulu signer un reçu pour le vélo jaune. Armande a dit qu’il n’y en avait pas. Il en a dessiné un, avec des cases. Dans « date de retour », il a écrit : « À regret. »' },
  { of: ['dernier1', 'case1'], title: 'Hors chronomètre', img: 'histoires/honore', text: 'Ambroise a chronométré Honoré. À deux heures douze, la pile s’est arrêtée la première. Honoré s’est excusé auprès du chronomètre, puis il les a invités tous les deux à goûter.' },
  { of: ['trou1', 'case1'], title: 'Six centimètres de travers', img: 'histoires/felix', text: 'Félix a demandé à Ambroise si son trou était droit. Il est descendu avec son mètre. « Six centimètres de travers. » Un temps. « C’est la meilleure partie. » Félix l’a engagé.' },
  // --- les Alpes ---
  { of: ['saga-lucette', 'file1'], title: 'Priorité au tire-fesses', img: 'histoires/tirefesses2', text: 'Praline a essayé la perche de Lucette. Lucette a tenu le levier à deux mains, très lentement. Dix mètres. « En douze hivers, je n’avais jamais eu quelqu’un d’aussi calme. »' },
  { of: ['saga-lucette', 'dernier1'], title: 'La perche des salutations', img: 'histoires/tirefesses', text: 'Honoré lâche la perche à chaque bonjour. Il en est à neuf départs. Lucette arrête le câble, le relance, et note les points. « Cinquante-cinq ans que j’attendais un client pareil. »' },
  { of: ['saga-lucette', 'marthe1'], title: 'Elle se souvenait d’elle', img: 'histoires/cloche', text: '« Marthe ? Elle m’a appris à tomber », dit Lucette. La boulangère a posé son panier. Personne ne savait que quelqu’un l’avait connue. Elle a parlé jusqu’au soir, et il a fallu un deuxième pain.' },
  { of: ['file1', 'trou1'], title: 'Un avis d’experte', img: 'histoires/felix', text: 'Praline a regardé Félix creuser pendant une heure, en mâchant. Il lui a demandé si c’était assez profond. Elle a soufflé. Il a hoché la tête et il a creusé encore un peu.' },
  { of: ['file1', 'trace1'], title: 'La première navette', img: 'histoires/navette47', text: 'Édith attend la première navette, les yeux à moitié fermés. Praline aussi. Théophile a mis sa veste sur les épaules de l’une et une main sur le cou de l’autre. Personne n’a parlé avant le terminus.' },
  { of: ['pot1', 'file1'], title: 'Deux passagers de la même navette', img: 'histoires/potnavette', text: 'Le petit sapin avait la place côté fenêtre. Praline a regardé le sapin. Théophile a dit non, tout doucement. Elle a soupiré, et elle s’est assise à côté. Elle n’a pas goûté. Presque pas.' },
  { of: ['pot1', 'saga-lucette'], title: 'La perche la plus lente', img: 'histoires/potrando', text: 'Lucette a voulu l’aider aussi. Elle a accroché le pot à une perche et réglé la machine sur « tout doux ». Elle l’a suivi des yeux jusqu’en haut. « Il ne s’est pas retourné, lui. »' },
  { of: ['pot1', 'trou1'], title: 'Félix a trouvé du travail', img: 'histoires/miloarrose', text: 'Milo avait un sapin, Félix avait une cuillère. Ils ont creusé ensemble, et mis les vers de terre à l’abri. « Tu vois, un trou, ça peut servir à rester. » Félix a noté la phrase.' },
  // --- le canyon ---
  { of: ['saga-radio', 'reponse1'], title: 'Dédicace à la voix d’en face', img: 'histoires/radiopirate', text: 'À onze heures, Dolores a lancé un disque « pour Opal, qui n’a pas la radio ». Elle avait poussé le son. D’en face, Opal a chanté le refrain. Dolores a baissé la musique pour l’entendre.' },
  { of: ['saga-radio', 'trace1'], title: 'Celles qui veillent', img: 'histoires/radiopirate2', text: '« Une chanson pour celles et ceux qui travaillent quand vous dormez. » Au poste de nuit, Édith a monté le son. Le lendemain, il y avait un biscuit au citron devant l’antenne.' },
  { of: ['saga-radio', 'dernier1'], title: 'Une course en direct', img: 'histoires/radiopirate', text: 'Dolores a commenté la descente d’Honoré. Elle avait prévu une chanson, il a fallu l’album entier. À la dernière plage, il a passé la ligne. Elle jure qu’elle n’a rien calculé.' },
  { of: ['reponse1', 'trou1'], title: 'Par en haut ou par en bas', img: 'histoires/opal', text: 'Félix a crié à Opal que, pour aller de l’autre côté, il suffisait de creuser. Un silence, puis : « Et moi qui n’y ai pas pensé en soixante ans. » Il a rougi jusqu’au casque.' },
  { of: ['reponse1', 'pret1'], title: 'Un carnet qui traverse', img: 'histoires/telescope', text: 'Armande a envoyé le carnet jaune à Opal. Il est revenu avec une page de plus : « Je n’ai pas roulé. J’ai tout vu. Le troisième, là, avec le panier, il freine trop. »' },
  { of: ['relais1', 'reponse1'], title: 'Deux lumières qui se parlent', img: 'histoires/lampefalaise', text: 'Opal voyait la flèche depuis soixante ans. « Je croyais que c’était une étoile mal rangée. » Un soir, Loretta a cligné trois fois. De l’autre bord du vide, une lampe a répondu.' },
  { of: ['relais1', 'saga-radio'], title: 'La seule auditrice', img: 'histoires/loretta', text: 'Dolores a cru, toutes ces années, n’avoir qu’un auditeur. Il y en avait deux. Loretta pliait ses cygnes en l’écoutant. Elle a apporté le premier. Dolores l’a posé sur son micro.' },
  { of: ['relais1', 'dernier1'], title: 'Chambre douze, départ tardif', img: 'histoires/relaisplein', text: 'Honoré devait rendre la clé à onze heures. Il a salué chaque porte. À quinze heures, il en était à la huitième. Loretta lui a compté une nuit de plus, et l’a offerte.' },
  // --- l'île ---
  { of: ['tambour1', 'ilot1'], title: 'Une leçon contre une autre', img: 'histoires/tehani', text: 'Tehani apprend le rythme à Heiata et Rosalie. Elles lui apprennent à freiner. Le nord tape plus vite que le sud. « Très bien, dit Tehani, vous ferez les deux mains. »' },
  { of: ['tambour1', 'saga-bouteille'], title: 'Même mer, même courant', img: 'histoires/cargo', text: 'Teva a reconnu le nom du cargo de Teiki. Sa bouteille avait croisé la même route. Ils ont comparé les dates sur la carte. À deux jours près, Teiki la repêchait.' },
  { of: ['tambour1', 'trace1'], title: 'Le tambour de l’aube', img: 'histoires/seau', text: 'Édith passe à cinq heures et demie. Un petit garçon l’attend avec un seau et deux pompes, et il joue tout doucement. « C’est pour que tu t’endormes bien, après. »' },
  { of: ['saga-bouteille', 'ilot1'], title: 'Une bouteille pour l’îlot', img: 'histoires/bouteille', text: 'Teva a écrit à Heiata et Rosalie : « Moi non plus, je ne savais pas freiner. » Elles ont répondu par la même marée, avec un dessin de chèvre. Il n’a pas compris. Il l’a encadré.' },
  { of: ['saga-bouteille', 'trou1'], title: 'Deux façons d’écrire loin', img: 'histoires/bouteille2', text: 'Manoa envoie ses lettres par la mer, et Félix par la terre. Ils ont comparé pendant tout un goûter. La mer est plus rapide. La terre garde mieux le chocolat.' },
  { of: ['saga-bouteille', 'dernier1'], title: 'Le ponton des bonjours', img: 'histoires/bateau', text: 'Honoré a salué un bateau au large. Le bateau a fait demi-tour pour lui répondre. Teva et Manoa rient encore. Le capitaine aussi, mais il a raté la marée.' },
  { of: ['ilot1', 'pret1'], title: 'Vingt-six pouces', img: 'histoires/velosjaunes', text: 'Le vélo de l’îlot a rejoint le râtelier d’Armande. Dans le carnet, Rosalie a écrit : « Freine bien. » En dessous, d’une autre écriture : « C’est faux. Heiata. »' },
  { of: ['ilot1', 'marthe1'], title: 'Une phrase qui sert partout', img: 'histoires/heiata', text: 'La boulangère a raconté Marthe à Heiata et Rosalie. « Regarde devant, pas ta peur. » Elles l’ont peinte sur leurs casques, une moitié chacune. Il faut les croiser ensemble pour tout lire.' },
]
const here = (m: Meeting) => m.of.every((id) => { const t = TALES.find((x) => x.first === id); return !!t && (!t.world || t.world === WORLD_ID) })
/** Celles qui peuvent arriver sur cette montagne. */
export const meetingsHere = () => MEETINGS.filter(here)
export const met = (s: GameState) => meetingsHere().filter((m) => s.content.counters[key(m)])
/** Le matin : une rencontre possible et pas encore racontée ? */
export function meetPeople(s: GameState) {
  const c = s.content.counters
  if (s.totalDays - (c[LAST] ?? -99) < MEET_GAP) return
  const ready = meetingsHere().find((m) => !c[key(m)] && m.of.every((id) => taleDone(s, TALES.find((t) => t.first === id)!)))
  if (!ready) return
  count(s, key(ready))
  c[LAST] = s.totalDays
  s.news.push({ title: ready.title, text: ready.text, img: ready.img })
  addJournal(s, ready.title, ready.text, ready.img)
}
