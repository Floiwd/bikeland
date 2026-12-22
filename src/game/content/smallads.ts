// Répondre à la petite annonce de la semaine : deux réponses possibles, et le mot que l'on reçoit en retour.
import type { GameState } from '../state'
import { ADS, type Issue } from './gazette'
import { count } from './state'

export interface Reply { say: string; back: string }
/** Dans l'ordre de ADS (testé). */
export const REPLIES: [Reply, Reply][] = [
  [{ say: 'Pourquoi le vendre, alors ?', back: 'Parce qu’il me regarde quand je mange.' }, { say: 'Je le prends pour décorer la caisse', back: 'Parfait. C’est exactement ce qu’il faisait chez moi.' }],
  [{ say: 'J’ai un ami très moyen', back: 'Moyen comment ? Moyen qui tombe, ou moyen qui double en s’excusant ?' }, { say: 'Et si vous perdez ?', back: 'Alors on dira que c’était un échauffement. J’ai déjà imprimé le mot.' }],
  [{ say: 'J’ai une brouette', back: 'Une roue, pas d’écran, et elle va dehors. Marché conclu.' }, { say: 'Venez rouler au parc, gardez-le', back: 'Je suis venu. J’ai transpiré, et en plus j’ai avancé ! Personne ne m’avait prévenu.' }],
  [{ say: 'Donnez-m’en un seul', back: 'Un seul ? Alors : le regard. Et les coudes. Et les chevilles. Et le poids. Et…' }, { say: 'Que dit votre femme ?', back: 'Elle dit « regarde la route ». Elle a gagné quatre courses, cela dit.' }],
  [{ say: 'J’ai une photo, elle est superbe', back: 'Combien pour le silence ? J’ai des confitures.' }, { say: 'Personne n’a rien vu', back: 'Merci. Trois cents personnes m’ont écrit la même chose.' }],
  [{ say: 'Il ira à mon neveu', back: 'Dites-lui de ne pas grandir. C’est comme ça que tout a commencé.' }, { say: 'Vous l’avez porté longtemps ?', back: 'Deux jours. Une minute pour le mettre, le reste pour l’enlever.' }],
  [{ say: 'Pourquoi un clou ?', back: 'Pour la crevaison. On ne va quand même pas attendre qu’elle vienne toute seule.' }, { say: 'J’inscris toute mon équipe', back: 'Merveilleux ! Prévoyez dix-sept clous. Et le repas du soir.' }],
  [{ say: 'Et que dit le voisin ?', back: '« Trop vite. » « Trop lent. » « Le jaune, là, c’était bien. » On s’y attache.' }, { say: 'Je loue le voisin pour nos courses', back: 'Il accepte. Il demande un micro, une chaise et un rival.' }],
  [{ say: 'Elle est à moi, je crois', back: 'Pointure ? … Non. Mais nous avons aussi une gauche, sur le toit de la mairie.' }, { say: 'Je mène l’enquête', back: 'Le chauffeur avoue : c’est la sienne. Il conduit pieds nus depuis mardi, il trouve ça mieux.' }],
  [{ say: 'C’était moi, pardon', back: 'Aucun problème ! On a vu une cascade, deux vallées et un beau-frère. On recommence samedi ?' }, { say: 'Je vous envoie un plan du parc', back: 'Merci. Le monsieur l’a pris. Il a dit qu’il connaissait mieux.' }],
  [{ say: 'Combien affiche-t-il ?', back: 'Onze kilomètres à l’heure. En descente. Avec le vent.' }, { say: 'Je le prends pour la navette', back: 'Bonne idée. Elle, au moins, elle a un moteur pour encaisser.' }],
  [{ say: 'Le parc l’adopte', back: 'Il est arrivé. Il s’est installé sur le tiroir-caisse. Il refuse les billets de cinquante.' }, { say: 'Comment s’appelle-t-il ?', back: 'Gap. Il ne vient pas quand on l’appelle, il saute par-dessus.' }],
  [{ say: 'Tenez bon, on arrive', back: 'Je suis debout. Je suis debout depuis lundi. Je vous attends debout.' }, { say: 'Essayez en pédalant debout', back: 'J’essaie. Mes cuisses viennent de passer leur propre annonce.' }],
  [{ say: 'Moi, j’ai tout vu !', back: 'Merci ! Il faisait bien quatre mètres, n’est-ce pas ? … Trois ? … Un et demi, mais avec du style ?' }, { say: 'Refaites-le devant moi', back: 'J’ai dit que je l’avais fait. Je n’ai pas dit que je l’avais voulu.' }],
  [{ say: 'Et il est d’accord ?', back: 'Il a pleuré, puis il a demandé la moitié de la somme.' }, { say: 'Je la prends pour les outils', back: 'Elle est solide. Elle a transporté un doudou, deux goûters et un caillou nommé Bernard.' }],
  [{ say: 'Le snack ne parlera jamais', back: 'Je comprends. J’ai mangé douze cookies pour enquêter. Il me faut un treizième avis.' }, { say: 'Envoyez toujours celle de mamie', back: 'Elle est au courant. Elle est derrière moi. Elle demande votre adresse.' }],
  [{ say: 'Et si on n’y va pas ?', back: 'Alors c’est le cours du jeudi : « respirer en remontant à pied ». Très beau groupe.' }, { say: 'Je vous prête le haut de la piste', back: 'Merci ! Quinze personnes ont expiré en même temps. Un buisson a bougé.' }],
  [{ say: 'Trop tard, je l’ai trouvée', back: 'Gardez-la. Elle m’obligeait à me lever le lundi.' }, { say: 'Où l’avez-vous vue pour la dernière fois ?', back: 'Au départ de la bleue, vers dix heures. Ensuite, il a fait nuit.' }],
  [{ say: 'Compris quoi ?', back: 'Les racines. J’ai compris les racines.' }, { say: 'Venez, je vous prête un vélo', back: 'Deux grandes roues, une selle, des freins ! Pourquoi personne ne m’en avait parlé ?' }],
  [{ say: 'Onze ? Pour combien de personnes ?', back: 'Deux. Ne posez pas la question à ma compagne, elle croit qu’il y en a neuf.' }, { say: 'J’ai un garage avec trois chambres', back: 'Je le prends sans visiter. Les vélos ont adoré les photos.' }],
  [{ say: 'Et le sanglier ?', back: 'Il a gardé le matelas. Nous n’avons pas insisté.' }, { say: 'Je la prends pour le camping', back: 'Elle est à vous. Il y a une porte d’origine, et une autre, plus récente.' }],
  [{ say: 'Je réponds dans une semaine', back: 'C’était très long. J’ai beaucoup appris. Combien vous dois-je ?' }, { say: 'Faites la queue à la navette', back: 'J’y suis depuis une heure. J’ai trois nouveaux amis et une recette de lasagnes.' }],
  [{ say: 'Le parc a ce qu’il faut', back: 'Merci. Il est rose. Elle dit que je saute mieux avec. Elle a raison.' }, { say: 'Quel était le pari ?', back: 'Que je freinerais avant elle. J’ai freiné avant elle.' }],
  [{ say: 'Sait-elle rouler ?', back: 'Elle vient de me doubler. Annonce annulée. Je garde la belle-mère.' }, { say: 'La place est à vous', back: 'Elle l’a prise. Elle vous remercie. Je monte à pied.' }],
  [{ say: 'Quel genre de surprises ?', back: 'Un lac en trop. Et votre bureau est dans la rivière. Rien de personnel.' }, { say: 'Je l’affiche à l’entrée', back: 'Trois personnes ont trouvé un raccourci. Il n’existait pas. Il existe maintenant.' }],
  [{ say: 'J’envoie une fanfare', back: 'Il est monté en quatre minutes, pour qu’elle s’arrête. Record personnel.' }, { say: 'Et s’il montait en navette ?', back: 'Il a pleuré de joie. La fanfare aussi, elle portait le tuba.' }],
  [{ say: 'Je lance un appel au micro', back: 'Onze personnes se sont touché la mâchoire. Aucune n’a osé avancer.' }, { say: 'Au musée !', back: 'Théodule lui a fait une vitrine. L’étiquette dit : « Descente réussie, en partie. »' }],
  [{ say: 'Et le silence tient ?', back: 'Presque. J’ai demandé une fois si la citronnade était bonne. Je m’en veux encore.' }, { say: 'J’y envoie les cuisses en feu', back: 'Ils sont neuf dans le hamac. Il est prévu pour un. Personne ne bouge, c’est magnifique.' }],
  [{ say: 'Je le prends pour l’équipe', back: 'Méfiez-vous. Il a déjà réveillé un tracteur.' }, { say: 'Mettez-le dans la boîte à outils', back: 'Il sonne encore, mais on croit que c’est le vélo. Je dors enfin.' }],
  [{ say: 'Que vous a-t-il dit ?', back: '« Votre boîtier a du jeu. » J’ai répondu que moi aussi, j’aimais jouer.' }, { say: 'Édouard traduit volontiers', back: 'Il a dit : « C’est cassé. » Quelle clarté, quel homme.' }],
  [{ say: 'Par où commence-t-on ?', back: 'Par le sourire. Ensuite l’herbe. Jamais l’inverse.' }, { say: 'Je vous engage pour une démonstration', back: 'Fait ! Le public a noté 9 sur 10. Le dixième point est resté dans le buisson.' }],
  [{ say: 'C’était peut-être moi', back: 'Alors sachez que j’y pense tous les matins, sous la douche.' }, { say: 'Belle trajectoire !', back: 'Ah ! … Merci. Je suis tranquille pour vingt ans.' }],
]
export const REPLY_GEMS = 2
const key = (g: Issue) => 'annonce:' + g.no
const replies = (g: Issue) => REPLIES[ADS.indexOf(g.ad)] as [Reply, Reply] | undefined

/** La réponse déjà envoyée à cette édition, avec le mot reçu. */
export const replied = (s: GameState, g: Issue): Reply | null => replies(g)?.[(s.content.counters[key(g)] ?? 0) - 1] ?? null
/** On ne répond qu'à la dernière édition. */
export const canReply = (s: GameState, g: Issue): [Reply, Reply] | null => (s.content.gazette[0] === g && !replied(s, g) && replies(g)) || null
export function sendReply(s: GameState, i: number): boolean {
  const g = s.content.gazette[0]
  if (!g || !canReply(s, g)?.[i]) return false
  s.content.counters[key(g)] = i + 1
  count(s, 'annonces')
  s.gems += REPLY_GEMS
  return true
}
