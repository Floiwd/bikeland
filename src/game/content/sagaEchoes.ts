// Les histoires au long cours laissent des traces : les riders en parlent (une histoire par jour), le livre d'or et la gazette aussi.
import type { GameState } from '../state'
import { SECRET } from './dogSecret'
import { friendLosses, friendWins } from './duel'
import { featsDone } from './feats'
import { claimsDone } from './monitors'
import { PENPALS, cardsFrom, num } from './postcards'
import { MORE_SAGA_TALK } from './sagaTalk2'
import { hasSouvenir } from './souvenirs'
import { third, thirdClues } from './treasure'

interface Une { title: string; lead: string; img: string }
export interface Saga {
  id: string
  when: (s: GameState) => boolean
  talk: string[] // les riders, sur le parc
  reviews: { stars: number; text: string }[] // le livre d'or
  une: Une
}
const secret = (s: GameState) => num(s, 'chien:secret')
const visitsPaid = (s: GameState) => Object.keys(s.content.counters).filter((k) => k.startsWith('visite-chez:') && num(s, k) > 0).length

export const SAGAS: Saga[] = [
  { id: 'cartes', when: (s) => PENPALS.reduce((a, w) => a + cardsFrom(s, w), 0) >= 3, talk: [
    'Le facteur a lu ta carte postale. Il dit que non, mais il m’a donné des nouvelles de tout le monde.',
    'Tu reçois du courrier d’une autre montagne ? Moi, d’une autre montagne, j’ai reçu une amende.',
    'J’ai envoyé une carte à ma sœur. J’ai écrit « Tout va bien », et je suis tombé juste après.',
  ], reviews: [
    { stars: 5, text: 'Il y a des cartes postales au mur de l’accueil. J’en ai lu une. J’en ai lu douze. Mon groupe est parti sans moi.' },
    { stars: 4, text: 'J’ai voulu acheter une carte postale du parc. On m’a prêté un stylo et raconté trois histoires. Pas de carte.' },
  ], une: { title: 'Le facteur réclame un vélo de descente', img: 'histoires/passeport', lead: 'Trop de cartes postales pour le bike park, trop de virages jusqu’à la boîte aux lettres. La Poste étudie la demande. Le facteur, lui, s’entraîne déjà.' } },
  { id: 'visites', when: (s) => visitsPaid(s) > 0, talk: [
    'Tu as revu ton ancien parc ? Moi, je suis retourné voir mon ancien vélo. On a pleuré tous les deux.',
    'Mon cousin roule dans ton ancien parc. Il dit que là-bas aussi, on parle de toi. En bien, surtout le matin.',
    'Ça fait quoi, de revenir en visite ? Tu as payé ton forfait, au moins ?',
  ], reviews: [
    { stars: 5, text: 'J’ai connu l’ancien parc, je découvre celui-ci. Même accueil, mêmes blagues. Les blagues ont un peu vieilli.' },
    { stars: 5, text: 'Je visite dans l’ordre tous les parcs ouverts par la même équipe. Il paraît qu’il y en aura d’autres. J’ai pris un abonnement.' },
  ], une: { title: 'Retour sur les lieux : la visite qui a duré tout l’après-midi', img: 'histoires/panneau', lead: 'Il s’agissait de passer cinq minutes dans un ancien parc, « juste pour dire bonjour ». Il a fallu rallumer les lumières pour retrouver la sortie.' } },
  { id: 'rencontre', when: (s) => hasSouvenir(s, 'rencontre4'), talk: [
    'Trois personnes en chapeau ont roulé avec moi. On ne parlait pas la même langue. On a très bien ri.',
    'Il paraît que quelqu’un a rapporté de la neige dans un bocal. J’ai peur de demander la suite.',
    'Depuis la visite de tes amis, tout le monde veut un râteau. Même ceux qui n’ont pas de jardin.',
  ], reviews: [
    { stars: 5, text: 'À ma table, trois shapers venus de trois montagnes se disputaient sur un virage. J’ai mangé mon dessert, puis le leur.' },
    { stars: 5, text: 'Un monsieur m’a posé un chapeau sur la tête et il est reparti chez lui, à l’autre bout du monde. J’ai gardé le chapeau.' },
  ], une: { title: 'Trois montagnes à la même table, une seule soupe', img: 'histoires/refuge', lead: 'Greta, Silas et Tavita ne s’étaient jamais vus. Notre journaliste devait rester dix minutes. Il est rentré à minuit, avec un chapeau et la recette.' } },
  { id: 'megaride-ami', when: (s) => friendWins(s) + friendLosses(s) > 0, talk: [
    'J’ai vu le directeur de Mega Ride dans ta file. Il a payé, il a souri, il a pris des photos des bancs.',
    'Alors, Mega Ride et toi, c’est fini, la guerre ? J’avais choisi mon camp. J’avais même la casquette.',
    'Le directeur d’en face m’a demandé si je roulais ici. J’ai dit oui. Il a répondu : « Moi aussi. »',
  ], reviews: [
    { stars: 5, text: 'Je travaille chez Mega Ride et je viens ici le dimanche. Mon directeur aussi. On fait semblant de ne pas se voir.' },
    { stars: 4, text: 'Le directeur du parc voisin tenait la buvette « pour rendre service ». Le café était tiède, la conversation excellente.' },
  ], une: { title: 'Mega Ride et le bike park : la poignée de main a duré onze minutes', img: 'histoires/burgers', lead: 'Aucun des deux ne voulait lâcher en premier. Un burger a finalement réglé la question. Les matchs continuent, « mais pour rire », disent-ils sans rire.' } },
  { id: 'moniteurs', when: (s) => claimsDone(s) > 0, talk: [
    'Ma monitrice a huit ans, elle s’appelle Suzon. Elle m’a dit de plier les genoux. J’ai plié les genoux.',
    'Bastien m’a donné un cours. Il y avait un ordre du jour. Le point trois, c’était « tomber ».',
    'Honorine m’appelle « jeune homme » et corrige mes virages. J’ai cinquante-quatre ans. Je progresse.',
  ], reviews: [
    { stars: 5, text: 'Cours de pilotage avec Maître Aldebert, notaire. J’ai signé en bas de chaque virage.' },
    { stars: 5, text: 'Fanny enseigne en comptant les temps, comme à la danse. Mes épaules ont compris. Mes pieds demandent un délai.' },
  ], une: { title: 'École de pilotage : les élèves ont pris le pouvoir', img: 'eleves/suzon-diplome', lead: 'Ils apprenaient à freiner l’an dernier, ou presque. Ils donnent maintenant des cours. La plus jeune exige qu’on lève la main avant de tomber.' } },
  { id: 'chien-secret', when: (s) => secret(s) >= 2 && secret(s) < SECRET.length, talk: [
    'À dix-neuf heures, ton chien m’a dépassé avec l’air très occupé. J’ai cherché une excuse pour ralentir.',
    'Dérailleur m’a regardé dans les yeux, ce matin. Longtemps. J’ai vérifié mon casque, au cas où.',
    'On parie, avec les copains : où va le chien, le soir ? J’ai mis une barre de céréales sur « au restaurant ».',
  ], reviews: [
    { stars: 5, text: 'Le chien du parc m’a dévisagé à l’entrée comme un douanier. Il m’a laissé passer. J’étais soulagé.' },
    { stars: 4, text: 'Demandé où allait le chien, le soir. Quatre personnes, quatre réponses, dont une à voix basse.' },
  ], une: { title: 'Où va Dérailleur à dix-neuf heures ? Nos hypothèses', img: 'chien/patte', lead: 'Une deuxième gamelle, un amour, un syndicat : la rédaction a voté. Notre photographe a tenté une filature. Le chien l’a raccompagné à sa voiture.' } },
  { id: 'chien-garde', when: (s) => secret(s) >= SECRET.length, talk: [
    'Hier soir, je traînais en haut. Ton chien s’est assis à côté de moi. Il attendait que je sois prêt.',
    'Dérailleur m’a compté, ce matin. J’ai vu sa truffe bouger. Je suis le numéro quarante-deux.',
    'Je ferme toujours la marche. Enfin, je la fermais. Maintenant, derrière moi, il y a un chien.',
  ], reviews: [
    { stars: 5, text: 'Ma fille était la dernière sur la piste. Enfin, l’avant-dernière : le chien descendait derrière elle, au pas.' },
    { stars: 5, text: 'Lampe en panne au dernier virage. Un chien casqué m’a ramené jusqu’au parking. Je n’ai rien à ajouter.' },
  ], une: { title: 'Chaque soir, un chien fait l’appel', img: 'chien/secours', lead: 'Dérailleur compte les riders le matin et les recompte le soir. La mairie a voulu vérifier : le chien avait raison, la mairie avait oublié le maire.' } },
  { id: 'carte-futur', when: (s) => thirdClues(s) >= 2, talk: [
    'Tu creuses au milieu de rien avec une ficelle. Je ne pose pas de question. J’ai rebouché derrière toi.',
    'Il paraît que tu t’écris du futur. Demande-toi si je vais finir par passer ce saut.',
    'Si tu te réponds dans dix ans, dis-moi seulement si ma selle grince encore.',
  ], reviews: [
    { stars: 5, text: 'La direction mesure la montagne avec une ficelle, très sérieusement. J’ai tenu un bout. On ne m’a pas dit pourquoi.' },
    { stars: 4, text: 'Je me suis assis sur le vieux banc. Quelqu’un a noté l’heure, puis m’a demandé si j’étais important. J’ai dit : « Un peu. »' },
  ], une: { title: 'Pénurie de ficelle : le bike park montré du doigt', img: 'tresor/pelle', lead: 'La quincaillerie avait déjà vendu toutes ses pelles. Cette fois, la pelote y est passée. « Je me l’étais promis », aurait expliqué la direction du parc.' } },
  { id: 'carte-futur-fin', when: (s) => thirdClues(s) >= third.riddles.length, talk: [
    'Une carte blanche ? Commence par la buvette. Tout le reste s’organise autour.',
    'Dans dix ans, je serai encore dans cette file. Garde-moi la place, je vais chercher un sandwich.',
    'J’ai acheté une boîte pour écrire à mon moi de dans dix ans. J’y ai mis une chambre à air.',
  ], reviews: [
    { stars: 5, text: 'Rendez-vous ici dans dix ans, même heure, même table. J’ai prévenu ma femme, le serveur et mes genoux.' },
    { stars: 5, text: 'J’ai laissé un mot sous une pierre pour mon moi de dans dix ans. Il pleuvait. Il aura du mal à me lire.' },
  ], une: { title: 'Le village s’écrit à lui-même', img: 'tresor/boite', lead: 'Depuis la dernière trouvaille du parc, chacun enterre une lettre à ouvrir dans dix ans. Le boulanger a déjà rouvert la sienne : il y avait laissé ses clés.' } },
  { id: 'records-dix', when: (s) => featsDone(s) >= 10, talk: [
    'J’ai un record du monde, grâce à toi. Ma mère l’a encadré à côté de mon permis raté.',
    'Le notaire m’a salué par mon prénom. J’ai trop de records, ou pas assez de vie privée.',
    'C’est quoi, le prochain record ? J’ai une combinaison, un tuba et tout mon samedi.',
  ], reviews: [
    { stars: 5, text: 'Venus pour rouler, repartis champions du monde de quelque chose. On cherche encore de quoi. Le diplôme est superbe.' },
    { stars: 5, text: 'Le notaire du parc a pris un café avec nous. Il a compté les sucres, par réflexe, puis il s’est excusé.' },
  ], une: { title: 'Records farfelus : le notaire demande une deuxième étagère', img: 'histoires/critique', lead: 'Plus de dix records homologués, dont aucun n’a d’utilité connue. « C’est justement ce qui est beau », répond l’homme de loi en nettoyant son tampon.' } },
  { id: 'marthe', when: (s) => s.content.seen.marthe6a !== undefined || s.content.seen.marthe6b !== undefined, talk: [
    'J’ai pris le sentier de Marthe. Je n’ai croisé personne, et pourtant j’ai dit bonjour.',
    'Il paraît qu’elle livrait le pain par là. J’ai essayé avec une baguette. J’ai deux baguettes.',
    'Regarde devant, pas ta peur. Je me le répète. Ma peur aussi, elle regarde devant.',
  ], reviews: [
    { stars: 5, text: 'On m’a raconté Marthe pendant toute la montée. En bas, j’avais envie d’apprendre le vélo à quelqu’un.' },
    { stars: 5, text: 'Un sentier de 1931, un vélo de 2020, des genoux de 1958. Tout le monde est arrivé en bas.' },
  ], une: { title: 'Le sentier oublié sentait encore le pain', img: 'histoires/benevoles', lead: 'Quatre-vingt-dix ans sous les ronces, et pas un virage de travers. La boulangerie a retrouvé la recette, et une file d’attente qui commence à cinq heures du matin.' } },
  { id: 'trace', when: (s) => s.content.seen.trace4a !== undefined || s.content.seen.trace4b !== undefined, talk: [
    'Je suis arrivé tôt. Il y avait déjà une trace. J’ai roulé à côté, par respect.',
    'Une dame m’a doublé à l’aube, sans un bruit. En bas, elle m’a offert un biscuit au citron.',
    'Il paraît qu’il faut deux cents grammes de patience. Je n’en ai jamais eu plus de cinquante.',
  ], reviews: [
    { stars: 5, text: 'Je travaille de nuit. Ici, quelqu’un a pensé à nous. J’ai dormi comme un caillou, pour la première fois depuis mars.' },
    { stars: 5, text: 'Descente au lever du jour, café, silence, café. J’ai rarement si peu parlé pour dire autant de bien d’un endroit.' },
  ], une: { title: 'Qui descend la piste avant le soleil ?', img: 'histoires/aurore', lead: 'Notre journaliste a voulu enquêter à cinq heures du matin. Il a dormi. Une couverture était posée sur ses genoux, et un biscuit sur son carnet.' } },
  { id: 'pret', when: (s) => s.content.seen.pret5a !== undefined || s.content.seen.pret5b !== undefined, talk: [
    'J’ai emprunté un vélo qui n’est à personne. Je l’ai rendu plus propre que le mien.',
    'Dans le carnet, j’ai écrit deux lignes. J’ai lu les autres pendant une heure.',
    'Je n’osais pas demander. On m’a tendu un guidon, et je n’ai pas eu le temps d’avoir honte.',
  ], reviews: [
    { stars: 5, text: 'Je n’ai pas de vélo. Personne ne me l’a fait remarquer. On m’en a donné un, avec un carnet et une sonnette.' },
    { stars: 5, text: 'J’ai appris à cinquante-sept ans, sur un vélo jaune. Ma femme commence lundi. Elle a déjà choisi sa ligne à onze mètres.' },
  ], une: { title: 'Le vélo que personne ne vole', img: 'histoires/antivol', lead: 'Il dort dehors, sans antivol, et il est toujours là. Notre rédaction a laissé un parapluie à côté, pour comparer. Le parapluie a disparu.' } },
  { id: 'dernier', when: (s) => s.content.seen.dernier5a !== undefined || s.content.seen.dernier5b !== undefined, talk: [
    'Honoré m’a dit bonjour. J’ai répondu. J’ai perdu huit secondes et gagné ma journée.',
    'J’ai fini avant-dernier. Mes parents m’ont demandé pourquoi je n’avais pas fait mieux.',
    'La combinaison fluo se voit du parking. On sait tout de suite qu’il reste vingt minutes.',
  ], reviews: [
    { stars: 5, text: 'Arrivé bon dernier. Trois cents personnes m’attendaient. À mon mariage, ils étaient quarante.' },
    { stars: 5, text: 'Un monsieur fluo m’a rendu mon gant, mon bouchon et ma bonne humeur. Il notait tout dans un carnet.' },
  ], une: { title: 'Honoré, le dernier que l’on attend', img: 'histoires/honore', lead: 'Notre journaliste sportif a rangé son chronomètre et sorti un calendrier. Il écrit que c’était sa plus belle course, et qu’il en a raté le dîner.' } },
  { id: 'margaux', when: (s) => (s.content.counters['margaux:numero'] ?? 0) >= 2, talk: [
    'Une petite avec un carnet m’a demandé si j’étais content. J’ai dit oui. Elle a écrit « à vérifier ».',
    'J’ai eu quatre sur dix en atterrissage. Elle m’a dit que c’était un bon début.',
    'L’inspectrice des bosses est passée. Tout le monde s’est mis à rouler très droit.',
  ], reviews: [
    { stars: 5, text: 'Contrôlé par une inspectrice de la taille de ma roue avant. Contrôle réussi. J’ai le tampon sur la main.' },
    { stars: 4, text: 'Une enfant m’a noté sept sur dix en politesse. J’ai demandé une deuxième chance. Elle est très juste.' },
  ], une: { title: 'Notre journal noté par Margaux : peut mieux faire', img: 'histoires/margaux', lead: 'L’inspectrice des bosses a relu notre dernier numéro au crayon rouge. Elle juge les mots croisés solides, et le rédacteur en chef un peu bavard.' } },
  { id: 'praline', when: (s) => s.content.seen.file5a !== undefined || s.content.seen.file5b !== undefined, talk: [
    'J’étais assis à côté de Praline dans la navette. Elle m’a laissé la fenêtre.',
    'Théophile m’a montré le toit d’en face. Il en parle comme d’un vieil ami.',
    'Praline a refermé la barrière derrière moi. Je me suis excusé.',
  ], reviews: [
    { stars: 5, text: 'La dame devant nous dans la file avait quatre pattes. Très correcte. Elle avait son forfait.' },
    { stars: 5, text: 'Théophile nous a raconté son alpage. On a raté trois descentes, et on n’en regrette aucune.' },
  ], une: { title: 'Elle prend la navette chaque matin, et elle a ses raisons', img: 'histoires/navette47', lead: 'Notre reporter a voyagé à côté de Praline. Elle n’a fait aucune déclaration. Elle a tout de même mangé le carnet.' } },
  { id: 'opal', when: (s) => s.content.seen.reponse5a !== undefined || s.content.seen.reponse5b !== undefined, talk: [
    'J’ai crié « ohé ». Opal m’a demandé si j’avais mangé.',
    'Chez moi aussi, il y a un écho. Il n’a aucune conversation.',
    'Opal m’a dit de moins freiner. À quatre cents mètres, elle l’avait entendu.',
  ], reviews: [
    { stars: 5, text: 'J’ai crié au bord du vide, et le vide m’a donné la recette de sa tarte. Je reviendrai avec un carnet.' },
    { stars: 5, text: 'Une dame de quatre-vingt-quatre ans m’a félicité depuis l’autre bord. J’ai refait la piste exprès.' },
  ], une: { title: 'Le canyon a répondu, et il s’appelle Opal', img: 'histoires/opal', lead: 'Notre reporter a crié ses questions pendant une heure. Les réponses étaient claires, polies, et souvent plus courtes que les questions.' } },
  { id: 'ilot', when: (s) => s.content.seen.ilot5a !== undefined || s.content.seen.ilot5b !== undefined, talk: [
    'Heiata et Rosalie m’ont doublé. Elles se tenaient la main.',
    'Ma mère a soixante-huit ans. Elle vient de me demander comment on freine.',
    'J’ai demandé où était passée la chèvre. Tout le monde a regardé ailleurs.',
  ], reviews: [
    { stars: 5, text: 'J’ai appris à rouler à cinquante ans, dans un rond de sable, encouragé par deux villages. Il n’est jamais trop jeudi.' },
    { stars: 5, text: 'On m’a offert des mangues, une rustine en forme de poisson, et aucune explication. Séjour parfait.' },
  ], une: { title: 'Le nord et le sud se reparlent, grâce à un frein', img: 'histoires/pirogue', lead: 'Quarante ans de silence, une chèvre et un vélo de vingt-six pouces. Notre rédaction a tout vérifié, sauf la chèvre, restée injoignable.' } },
  { id: 'trou', when: (s) => s.content.seen.trou5a !== undefined || s.content.seen.trou5b !== undefined, talk: [
    'J’ai demandé où menait ce trou. On m’a dit « loin ». On m’a tendu une cuillère.',
    'Félix m’a expliqué la Terre. C’est rond, c’est grand, et il y a des gens qu’on aime de l’autre côté.',
    'J’ai appelé ma sœur, ce soir. Elle habite à deux rues. Ça faisait longtemps.',
  ], reviews: [
    { stars: 5, text: 'Mon fils est rentré avec de la terre dans les oreilles et une amie à l’autre bout du monde. Belle journée.' },
    { stars: 5, text: 'J’ai laissé une cuillère. On m’a remercié très officiellement, avec un casque.' },
  ], une: { title: 'Le trou du deuxième virage mène plus loin que prévu', img: 'histoires/pelle', lead: 'Notre envoyé spécial y est descendu avec une lampe, un carnet et une mousse au chocolat. Il a perdu la cuillère. Un enfant la lui a rendue.' } },
  { id: 'case', when: (s) => s.content.seen.case5a !== undefined || s.content.seen.case5b !== undefined, talk: [
    'On m’a mesuré le sourire. Onze centimètres. Je compte revenir pour douze.',
    'J’ai coché la case dix-sept. Je ne savais pas qu’il y en avait seize autres.',
    'Ambroise m’a dit bonjour sans sortir son chronomètre. On progresse.',
  ], reviews: [
    { stars: 5, text: 'Plaisir du visiteur : j’ai coché, j’ai entouré, j’ai débordé sur la table.' },
    { stars: 5, text: 'Un monsieur très droit m’a demandé si j’étais content. J’ai dit oui. Il a dit : « Moi aussi. » Il avait l’air surpris.' },
  ], une: { title: 'Après trente et un ans, il coche enfin la case', img: 'histoires/trottinette', lead: 'Quatre cent onze parcs, une seule croix, et elle est pour celui-ci. Interrogé, Ambroise a parlé d’une trottinette rouge pendant quarante minutes.' } },
  { id: 'milo', when: (s) => s.content.seen.pot5a !== undefined || s.content.seen.pot5b !== undefined, talk: [
    'J’ai porté quelque chose de lourd sur deux mètres, hier. Je ne dirai pas quoi. Tout le monde sait.',
    'Milo m’a montré les sommets. Il y en a un qui s’appelle « le grand Marcel ». Je ne l’ai pas sur ma carte.',
    'J’ai laissé un caillou blanc là-haut. Je ne sais pas pourquoi j’étais aussi content.',
  ], reviews: [
    { stars: 5, text: 'On m’a tendu un pot de fleurs au milieu de la montée. J’ai fait mes deux mètres. Meilleure randonnée de ma vie.' },
    { stars: 5, text: 'Un enfant a la clé d’un pré qui n’a pas de porte. Il nous a fait entrer. On a dit merci.' },
  ], une: { title: 'Trente-huit suspects, un seul pot', img: 'histoires/potsenfile', lead: 'Chacun croyait être seul à l’aider. Le facteur, le boulanger et la moitié du conseil municipal ont avoué. Aucune plainte : l’arbre se dit satisfait.' } },
  { id: 'loretta', when: (s) => s.content.seen.relais5a !== undefined || s.content.seen.relais5b !== undefined, talk: [
    'J’ai dormi chez Loretta. Ma serviette était un cygne. Je n’ai pas osé me sécher.',
    'Loretta m’a donné la chambre quatre. Elle a dit : « Enfin. » Je crois qu’elle parlait à la chambre.',
    'J’ai oublié ma casquette là-bas. Exprès. Il paraît que cela oblige à revenir.',
  ], reviews: [
    { stars: 5, text: 'Crêpes à six heures, café à volonté, et quelqu’un de vraiment heureux que l’on soit là. Je ne savais plus que cela existait.' },
    { stars: 5, text: 'Nous nous sommes perdus dans le désert. Une flèche nous a trouvés. La chambre était prête.' },
  ], une: { title: 'Le relais qui n’a jamais fermé', img: 'histoires/crepes', lead: 'La route était partie, les clients aussi. Loretta a continué à changer les draps. Son registre compte des milliers de pages blanches, et depuis peu, une liste d’attente.' } },
  { id: 'tehani', when: (s) => s.content.seen.tambour5a !== undefined || s.content.seen.tambour5b !== undefined, talk: [
    'Un, deux, trois, quatre, cinq, et moi. J’ai été un tambour pendant une seconde.',
    'Tehani dit que je suis toujours un peu en retard. Elle a eu l’air de trouver cela très bien.',
    'Je compte dans les virages, maintenant. Je tombe toujours, mais en mesure.',
  ], reviews: [
    { stars: 5, text: 'Au coucher du soleil, tout le monde se tait au même moment. J’ai eu des frissons jusque dans les pneus.' },
    { stars: 5, text: 'On nous a prêté un seau et deux pompes. Mon fils veut arrêter le piano.' },
  ], une: { title: 'Vingt-deux ans de silence, bien gardé', img: 'histoires/tamboursfete', lead: 'Un temps vide, chaque soir, pour un frère parti en mer. Le village de Tehani n’en a jamais parlé. Il a suffi qu’un parc sache compter jusqu’à six.' } },
]
/** L'histoire dont on parle aujourd'hui, ou rien : une seule par jour, chacune son tour. */
export function sagaTalk(s: GameState): string[] {
  const known = SAGAS.filter((x) => x.when(s))
  if (!known.length) return []
  const x = known[Math.abs(s.totalDays) % known.length]
  return [...x.talk, ...(MORE_SAGA_TALK[x.id] ?? [])]
}
