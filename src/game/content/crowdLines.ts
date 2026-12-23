import type { BuildingId } from '../data'
import type { Rider } from '../state'

/** Ce que disent les membres d'un groupe réservé : chacun commence par une phrase différente. */
export const GROUP_LINES: Record<string, string[]> = {
  scolaire: [
    'Maîtresse a dit de rester groupés. Maîtresse est dans le fossé.',
    'On est vingt-quatre. Ce matin, on était vingt-quatre aussi. Maîtresse est très contente.',
    'J’ai échangé mon goûter contre une place devant. J’ai déjà faim.',
    'C’est mieux que l’aquarium. Les poissons ne font pas de sauts.',
    'Il faudra écrire une rédaction. Je tombe exprès, pour avoir des idées.',
    'Jules a dit un gros mot dans le virage. C’était un gros virage.',
  ],
  club: [
    'Notre président note nos temps. Personne ne lui a demandé.',
    'On roule ensemble depuis douze ans. On se perd ensemble aussi.',
    'Le dernier paie les cafés. Je suis en train de réfléchir à une chute.',
    'Le nouveau maillot du club est orange. On nous voit depuis le village d’à côté.',
    'On attend le trésorier. On attend toujours le trésorier.',
    'Règle du club : on ne parle pas du dernier virage de l’an dernier.',
  ],
  famille: [
    'Mamie est devant. On ne la voit même plus.',
    'On devait parler de l’héritage. On parle des freins. C’est bien plus calme.',
    'Tonton filme avec son pouce. On aura deux heures de pouce.',
    'Je suis le cousin de la tante de quelqu’un. Je viens surtout pour le gâteau.',
    'Papa a dit « suivez-moi ». On a bien fait de ne pas le suivre.',
    'La photo de famille est à midi. Je dois rester propre jusqu’à midi.',
  ],
  entreprise: [
    'Officiellement, je suis en réunion.',
    'Le directeur descend en premier. C’est lui qui a voulu « montrer la voie ».',
    'J’ai mis une alerte dans mon agenda : « tomber avec le sourire ».',
    'La comptable vient de tous nous doubler. Elle n’a rien dit. Elle a noté.',
    'On m’a demandé de sortir de ma zone de confort. Elle est restée au parking.',
    'Si je réponds à cet appel, on entendra les oiseaux. Je ne réponds pas.',
  ],
  agence: [
    'Le programme disait « balade ». J’ai des doutes sur le programme.',
    'Notre guide a un parapluie rouge. Il descend avec. C’est très beau.',
    'J’ai quatorze minutes pour être libre. C’est écrit sur la feuille.',
    'Hier, une cathédrale. Demain, un fromage. Aujourd’hui, j’ai crié. Je préfère aujourd’hui.',
    'J’envoie une carte postale à mon voisin. Il croit que je tricote.',
    'Le car repart à cinq heures. Le car attendra.',
  ],
  equipe: [
    'Quatre secondes à gagner. Je sais où. Je ne dirai rien.',
    'L’entraîneuse a souri ce matin. On s’inquiète tous.',
    'Mon menu : du riz. Mon rêve : la gaufre de l’enfant, là-bas.',
    'On me demande un autographe. J’ai signé sur un plâtre. Il était frais.',
    'Je dors dix heures, je mange à heure fixe et je tombe comme tout le monde.',
    'Mon vélo pèse moins lourd que mon sac. Dans mon sac, il y a mes doudous.',
  ],
  colonie: [
    'On a une chanson ! Vous voulez l’entendre ? Il y a dix-sept couplets !',
    'Le moniteur compte les casques. Il en a un de trop. C’est le sien.',
    'On m’a donné un partenaire de sécurité. Il s’est endormi dans la file.',
    'J’ai écrit à mes parents : « Tout va bien, j’ai une bosse. »',
    'Si on range la chambre, on revient demain. Je n’ai jamais autant rangé.',
    'Ce soir, c’est la veillée. Je vais raconter ma chute. Avec un ours en plus.',
  ],
  aines: [
    'À mon âge, on ne freine plus : on négocie.',
    'J’ai deux hanches neuves et un vélo d’occasion. Je mélange les époques.',
    'Mon médecin m’a conseillé la marche. Je n’ai pas entendu, j’avais ôté mon appareil.',
    'Nous étions quatre en haut. En bas, nous serons quatre et une tarte.',
    'Raymond a peur. Il dit que c’est le vent dans les yeux.',
    'On m’a cédé la place dans la file. J’ai cédé la mienne à un plus vieux.',
  ],
  celibataire: [
    'Je me marie samedi. Je suis en tutu. Tout va très bien.',
    'J’ai les alliances dans ma poche. Enfin, je les avais en haut.',
    'Le tutu est réglementaire. J’ai demandé à la caisse.',
    'Mon témoin a tout prévu, sauf moi en haut d’une piste.',
    'La belle-famille roule derrière nous. Personne n’était au courant.',
    'J’ai promis de revenir entier. J’ai demandé une définition d’« entier ».',
  ],
  secouristes: [
    'Si vous tombez, prévenez-nous avant, c’est pour l’exercice.',
    'Je joue la victime aujourd’hui. J’ai répété ma grimace toute la semaine.',
    'On a sauvé trois personnes, dont deux qui cherchaient les toilettes.',
    'Mon sac pèse douze kilos. Il y a un pansement et onze kilos d’au cas où.',
    'Ne bougez pas ! Pardon. Réflexe.',
    'Le brancard a descendu la piste tout seul. Très belle trajectoire.',
  ],
  handisport: [
    'Quatre roues, un guidon, et tout le monde derrière. Comme prévu.',
    'On me propose de l’aide pour monter. Je propose la course pour descendre.',
    'Mon fauteuil m’attend en bas. Il est jaloux.',
    'Je pilote, ma sœur règle les suspensions. On se dispute très efficacement.',
    'Le virage relevé, en quatre roues, c’est un manège sans ticket.',
    'On me dit « courageux ». Je préfère « rapide ». Regardez le chrono.',
  ],
  guides: [
    'Redescendre sans marcher… Trente ans que l’on nous cachait ça.',
    'J’ai une corde, un piolet et une boussole. J’ai surtout besoin de freins.',
    'D’habitude, c’est moi qui dis « on y est presque ». C’est très désagréable à entendre.',
    'Le temps va tenir. Mon genou est formel.',
    'Un guide ne se perd pas. Il inaugure un itinéraire.',
    'Mes clients me croient au refuge. Je suis au refuge, si on demande.',
  ],
  fouilles: [
    'Ce caillou, là, c’est un fémur. Je repasserai avec un pinceau.',
    'J’ai freiné devant une trace vieille de cent millions d’années. La mienne est juste à côté.',
    'Je suis tombé dans la bonne couche géologique. C’est l’essentiel.',
    'Nous creusons depuis avril. Nous avons trouvé une fourchette. Elle est à nous.',
    'On ne touche à rien ! Sauf au guidon.',
    'Dans mille ans, on trouvera ma gourde ici. J’espère qu’on dira du bien de moi.',
  ],
  croisiere: [
    'Le sol ne bouge pas. C’est très perturbant.',
    'Le bateau siffle à cinq heures. Je ferai semblant de ne pas connaître ce bateau.',
    'À bord, le buffet est ouvert jour et nuit. Je viens ici pour lui échapper.',
    'J’ai gardé mon gilet de sauvetage. Dans les virages, on ne sait jamais.',
    'Le capitaine est là-bas. Il descend à bâbord.',
    'Ma cabine n’a pas de hublot. Alors je regarde tout, tout, tout.',
  ],
}

/** Pendant un service. */
export const AT_SERVICE: Partial<Record<BuildingId, string[]>> = {
  cafe: ['Ce café ferait remonter la piste à un mort.', 'Un sucre pour la descente, un sucre pour la montée, un sucre pour rien.', 'Je raconte ma descente à ma tasse. Elle écoute bien.', 'Il y a une moustache en mousse sur ma moustache.'],
  snack: ['Les frites d’abord. La discussion ensuite.', 'J’ai commandé pour deux. L’autre, c’est moi dans dix minutes.', 'La sauce est sur mes gants. Mes gants sentent très bon.', 'Je partage. Non. J’ai réfléchi, je ne partage pas.'],
  toilettes: ['Un instant, s’il vous plaît.', 'Occupé ! Et concentré !', 'Enlever une salopette de VTT, c’est un sport à part.', 'Quelqu’un a dessiné un vélo sur la porte. Il a oublié les pédales.'],
  atelier: ['Il a souri en voyant mon dérailleur. Un sourire triste.', 'Je dis « ça fait un bruit », je refais le bruit, et tout l’atelier se tait.', 'On m’a demandé depuis quand. J’ai répondu : « Depuis le vélo d’avant. »', 'Il me rend trois vis. Il dit qu’elles étaient en trop. J’ai peur.'],
  boutique: ['Il existe en vert ? Je prends le vert. Et le bleu.', 'Ce casque me va très bien. Il faudrait juste changer la tête.', 'Je venais pour une gourde. J’ai donc des lunettes, un maillot et un porte-clés.', 'Je cache le ticket de caisse. Même à moi.'],
  glacier: ['Trois boules. J’ai fait trois descentes, c’est logique.', 'Elle fond plus vite que je ne roule.', 'J’en ai sur le nez, le casque et un inconnu.', 'Pistache ou citron ? C’est la décision la plus dure de la journée.'],
  observatoire: ['J’ai vu un cratère. Il est mieux shapé que ma ligne préférée.', 'Un anneau autour de Saturne ! Une seule roue, mais quelle taille !', 'Elle s’éloigne, cette étoile. Elle aussi a lâché les freins.', 'J’ai regardé dans le mauvais bout. Mon ami est minuscule.'],
  spa: ['Ne me parlez pas. Je suis une nouille.', 'L’eau était claire quand je suis arrivé.', 'Mes mollets me demandent pardon. Je leur demande pardon aussi.', 'Encore cinq minutes. J’ai dit ça il y a une heure.'],
  camping: ['J’ai planté la tente. Elle penche. Nous aussi.', 'Il reste trois piquets. La notice dit que c’est impossible.', 'Mon voisin de tente ronfle en descente libre.', 'J’ai oublié l’oreiller. Mon casque est très décevant.'],
  musee: ['Ils descendaient avec ça ? Sans suspension ? Et sans dentiste ?', 'Mon premier vélo est dans la vitrine. Je me sens un peu exposé.', 'Il est écrit « ne pas toucher ». J’ai touché avec les yeux, très fort.', 'En 1890, les freins étaient en option. Le courage, non.'],
  lavage: ['Je le lave, et je le salis dans dix minutes. C’est un cycle.', 'Il était bleu ! Je l’avais oublié.', 'J’ai rincé mes chaussures. Avec mes pieds dedans.', 'Dessous, j’ai trouvé une rayure, une feuille et un escargot. L’escargot reste.'],
}

/** En route vers un service. */
export const WANTS: Record<string, string[]> = {
  faim: ['J’ai si faim que mon guidon ressemble à une saucisse.', 'Mon ventre fait plus de bruit que ma roue libre.', 'J’ai une barre de céréales de 2019. Je garde ça pour la fin du monde.', 'Je suis l’odeur. Mon nez connaît le chemin.'],
  pause: ['Un café, un banc, et je redeviens quelqu’un de bien.', 'Je m’assois cinq minutes. Réveillez-moi au printemps.', 'Mes mains tremblent. C’est la joie. Et la fourche.', 'J’ai besoin d’une chaise qui n’a pas de pédales.'],
  toilettes: ['Ne me faites pas rire. Vraiment. Pas maintenant.', 'Je marche vite et je ne donne aucune explication.', 'J’aurais dû y aller avant. Maman avait raison.', 'Les bosses. Pourquoi toutes ces bosses. Pardon, je suis pressé.'],
  reparation: ['Il fait clic, puis clac. Avant, il ne faisait que clic.', 'J’ai réparé moi-même. Donc, je cherche l’atelier.', 'Ma roue dessine des huit. Très réguliers, d’ailleurs.', 'Quelqu’un a vu une pédale ? Elle ressemble à celle-ci, en plus libre.'],
  shopping: ['Je regarde seulement. Oui, avec ma carte à la main.', 'Il me faut un maillot assorti à mes bleus.', 'J’ai perdu un gant. J’en rachète trois, par prudence.', 'Un petit souvenir pour ma sœur. Et un grand pour moi.'],
}

/** La même liste, commencée à un endroit différent pour chaque rider : deux voisins ne disent pas la même chose. */
export const from = (list: string[], r: Pick<Rider, 'id'>): string[] => list.map((_, i) => list[(i + r.id) % list.length])
/** Le même rider, numéro brassé : à utiliser pour choisir quand une autre règle dépend déjà de son numéro.
    Sinon les deux tombent en cadence, et c'est toujours la même phrase qui sort. */
export function shuffled(r: Pick<Rider, 'id'>): { id: number } {
  let h = Math.imul(r.id + 1, 0x9e3779b1)
  h = Math.imul(h ^ (h >>> 15), 0x85ebca6b)
  return { id: (h ^ (h >>> 13)) >>> 0 }
}
