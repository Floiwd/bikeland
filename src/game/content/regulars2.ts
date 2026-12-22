// Les habitués du canyon et de l'île (regulars.ts) : chaque montagne a les siens.
import type { Regular } from './regulars'

/** `review` et `une` : ce qu'en disent le livre d'or et la gazette, une fois l'histoire finie. */
export type LocalRegular = Regular & { review: string; une: { title: string; lead: string } }

export const CANYON_REGULARS: LocalRegular[] = [
  { id: 'earl', name: 'Earl', who: 'Un cow-boy à la retraite, une botte et pas de cheval', img: 'objets/botte', skin: 'rider1', chapters: [
    'Quarante ans de selle, et on me dit que ça, c’est une selle aussi. Elle est bien petite. Où est-ce qu’on lui donne à manger ?',
    'Je l’ai attaché à la barrière avec un bon nœud. Quelqu’un m’a dit qu’il ne partirait pas tout seul. Il ne connaît pas les chevaux.',
    'J’ai dit « ho » avant le virage. Il ne s’est pas arrêté. J’ai redit « ho » dans le buisson.',
    'Un petit gars m’a montré les freins. Il y en a deux ! Quarante ans à crier « ho », alors qu’il suffisait de serrer les doigts.',
    'Je lui ai trouvé un nom : Tonnerre. Il ne mange rien, il ne mord pas, il m’attend. Le soir, je lui donne quand même une carotte. On ne sait jamais.',
  ], after: ['Tonnerre a une nouvelle chaîne. Il est fier comme un poulain.', 'La carotte disparaît toutes les nuits. Je ne pose pas de questions.', 'Mon vieux cheval est venu voir. Il a regardé Tonnerre longtemps. Il a soupiré.'],
  review: 'Un monsieur en bottes a brossé son vélo pendant une heure en lui parlant doucement. J’ai brossé le mien. On se sent mieux.', une: { title: 'Un vélo nommé Tonnerre', lead: 'Earl, quarante ans de ranch, a troqué l’étrier pour la pédale. La bête est docile. Le marchand de carottes, lui, ne comprend pas ses ventes.' } },
  { id: 'juanita', name: 'Juanita', who: 'Un cactus dans le sac à dos, bien attaché', img: 'objets/cactus', skin: 'rider2', chapters: [
    'Ne me serre pas dans tes bras, j’ai Pedro dans le sac. Pedro est un cactus. Il n’avait jamais vu le bas du canyon.',
    'Pedro n’aime pas les bosses. Moi non plus : c’est mon dos qui les amortit, et c’est Pedro qui les commente.',
    'J’ai rencontré quelqu’un dans la file. Il a voulu porter mon sac. Il est revenu vite, avec beaucoup de respect.',
    'Il est là tous les jours, maintenant. Il a apporté des gants épais. Pedro a fait un bourgeon. Je ne dis pas que c’est lié.',
    'Pedro a fleuri ! Une fleur rose, énorme, en pleine descente. On s’est arrêtés tous les trois. Il m’a pris la main. Avec les gants épais.',
  ], after: ['Pedro a un pot plus grand et un petit casque. Il refuse de poser pour les photos.', 'Nous avons un deuxième cactus. Il s’appelle Frein. Il pique dans les virages.', 'La fleur est tombée. Je l’ai gardée. Il l’avait gardée aussi. Nous l’avons donc en deux moitiés.'],
  review: 'J’ai vu un cactus fleurir dans un sac à dos à trente à l’heure. Plus rien ne m’étonnera, et c’est un peu dommage.', une: { title: 'Le cactus qui fleurit en descente', lead: 'Pedro, dix-neuf ans, trente centimètres, a donné sa première fleur sur nos pistes. Les botanistes veulent essayer. Leur assurance hésite.' } },
  { id: 'virgil', name: 'Virgil', who: 'Un harmonica, et une note qui manque', img: 'objets/harmonica', skin: 'rider3', chapters: [
    'Mon harmonica a perdu une note. Le sol. Je l’ai fait tomber dans le canyon, il y a des années. Depuis, je joue autour du trou.',
    'J’ai écouté tes pistes. Le vent fait un do, la passerelle fait un mi. Il y a peut-être un sol quelque part.',
    'J’ai soufflé dans quatre bouteilles, un casque et une botte. La botte était presque juste. Son propriétaire était dedans.',
    'Je l’ai entendu ! Ce matin, en haut, une seconde. Une roue libre, un rayon tordu, et un sol parfait. Le temps de freiner, il était parti.',
    'C’était la roue d’une petite fille. Elle roule à côté de moi, je joue, et quand arrive le trou, elle lâche les pédales. Le morceau est complet.',
  ], after: ['On a joué au coucher du soleil. Un coyote a pris la voix du dessus.', 'On lui a proposé de réparer son rayon. Elle a répondu : « Et la musique, alors ? »', 'J’ai appris à la petite à souffler. Elle m’a appris à ne pas freiner. Je suis perdant, et ravi.'],
  review: 'Un vieux monsieur et une petite fille ont donné un concert en roulant. Il jouait, elle faisait le sol. Oui, le sol, avec sa roue.', une: { title: 'On a retrouvé le sol de Virgil', lead: 'La note manquait à son harmonica depuis des années. Elle était dans le rayon tordu d’une enfant de huit ans. Prière de ne rien réparer.' } },
  { id: 'mabel', name: 'Mabel', who: 'Une étoile de shérif, et beaucoup de contraventions', img: 'objets/etoile', skin: 'rider4', chapters: [
    'Adjointe Mabel, à la retraite depuis lundi. Je ne suis pas en service. Mais tu roulais un peu sur ta gauche.',
    'J’ai distribué onze contraventions ce matin. Excès de sourire, défaut de goûter. Les gens les encadrent. Je perds mon autorité.',
    'Un rider m’a demandé une contravention pour sa grand-mère. J’en ai fait une belle : « Absence prolongée. Doit revenir dimanche. »',
    'La grand-mère est venue. Elle a payé l’amende : une tarte. J’ai dû recompter les parts, par conscience professionnelle.',
    'J’ai rendu mon étoile au bureau. Ils me l’ont renvoyée avec un mot : « Continue. » Alors je continue. Tu as ta tarte ? Non ? Je note.',
  ], after: ['Contravention pour nuage mal garé. Il n’a pas voulu signer.', 'On me dénonce des gens heureux. Je dois vérifier chaque cas. C’est épuisant, c’est formidable.', 'Je me suis mis une amende. J’avais oublié de rouler. Je l’ai payée tout de suite, deux fois.'],
  review: 'J’ai reçu une contravention pour « bonne humeur sans permis ». Elle est sur mon frigo. Je compte récidiver.', une: { title: 'La justice passe, en souriant', lead: 'Quarante contraventions en un mois, toutes réglées en pâtisseries. L’adjointe Mabel assure que la récidive est très élevée. Elle s’en réjouit.' } },
  { id: 'cole', name: 'Cole', who: 'Un lasso, et une cible qui roule', img: 'objets/lasso', skin: 'rider5', chapters: [
    'Je m’entraîne à lancer le lasso en roulant. J’ai attrapé un panneau, un sandwich et mon propre pied. Dans cet ordre.',
    'J’ai attrapé un rider ! Je me suis excusé. Il m’a demandé de le tirer jusqu’en haut. J’ai dit oui, par politesse. J’ai mal partout.',
    'La nouvelle circule. On fait la queue pour se faire tirer. J’ai des mollets de bison et aucun entraînement au lancer.',
    'Aujourd’hui, un vélo est parti tout seul dans la pente, sans personne. J’ai lancé sans réfléchir. Vingt mètres. Attrapé.',
    'Le vélo était à mon père. Il l’avait mal calé, exprès, je crois. Il m’a dit : « Je voulais voir. » Il a vu. Il a pleuré dans son chapeau.',
  ], after: ['Mon père s’entraîne aussi, maintenant. Il a attrapé la mascotte du village voisin. Il refuse de la rendre.', 'J’ai lancé, j’ai raté, j’ai attrapé un coucher de soleil. Enfin, de loin, on aurait dit.', 'Je n’attrape plus les sandwichs. Sauf au jambon.'],
  review: 'Mon vélo descendait sans moi. Un lasso est sorti de nulle part. J’ai applaudi, le vélo aussi, à sa manière.', une: { title: 'Un vélo en fuite, rattrapé au lasso', lead: 'Vingt mètres, un seul lancer, aucun blessé. Le père de Cole jure que le vélo est parti tout seul. Son clin d’œil, lui, a été filmé.' } },
  { id: 'rosa', name: 'Rosa', who: 'Un vieil appareil, et une seule photo à prendre', img: 'souvenirs/appareil', skin: 'rider6', chapters: [
    'Il me reste une seule photo sur la pellicule. Mon grand-père a pris les trente-cinq autres. Je cherche celle qui mérite d’être la dernière.',
    'Ce matin, les rochers étaient rouges comme des braises. J’ai levé l’appareil. Puis je l’ai baissé. Il y aura mieux.',
    'Un enfant, son premier saut, les deux bras en l’air. J’ai regardé tellement fort que j’ai oublié d’appuyer.',
    'J’ai compris que je ne voulais pas la prendre. Tant qu’il reste une photo, la pellicule n’est pas finie. Lui non plus, un peu.',
    'J’ai tendu l’appareil à un inconnu et j’ai dit : « Prends-moi, là, en train de rouler. » C’est la trente-sixième. Il aurait choisi celle-là.',
  ], after: ['Elles sont développées. Sur la première, il est ici, au même virage. Il avait mon âge.', 'J’ai acheté une pellicule neuve. Trente-six photos ! Je les ai toutes prises avant midi.', 'J’apprends à l’inconnu à cadrer. Il coupe toujours les pieds. On prend notre temps.'],
  review: 'Une dame m’a confié son appareil pour une seule photo. Mes mains tremblaient. Elle a dit que c’était très bien, un peu flou.', une: { title: 'La trente-sixième photo', lead: 'Rosa a fini la pellicule commencée par son grand-père. Notre photographe a proposé de publier l’image. Elle a répondu qu’elle était déjà regardée.' } },
]

export const ISLE_REGULARS: LocalRegular[] = [
  { id: 'tino', name: 'Tino', who: 'Un bar à coco sur le porte-bagages', img: 'objets/coco', skin: 'rider1', chapters: [
    'Bienvenue chez Tino, le plus petit bar de l’île ! Un tabouret, une paille, une noix. Le tabouret, c’est la selle. Ne t’assieds pas.',
    'J’ai servi en roulant. La boisson est arrivée avant le client. Il l’a reçue en pleine figure, il a dit : « Très frais. »',
    'Une dame m’a commandé « la même chose, sans la noix ». J’ai réfléchi toute la nuit. Je lui ai donné la paille.',
    'Le grand hôtel m’a proposé son comptoir en marbre. Trente mètres, climatisé. J’ai demandé s’il descendait les pistes.',
    'L’hôtel a compris : il m’a acheté un deuxième vélo. C’est ma mère qui le conduit. Elle double tout le monde et ne renverse rien. Je suis jaloux.',
  ], after: ['Ma mère a inventé le service en plein saut. Je ne regarde pas, j’écoute les applaudissements.', 'Plus de pailles ce matin. On a bu avec les yeux.', 'Quelqu’un a laissé un pourboire dans une noix. J’ai dû la rouvrir. C’était un bouton. Joli bouton.'],
  review: 'J’ai bu un jus de coco servi par une dame de soixante-dix ans, en l’air. Il ne manquait rien, même pas le petit parasol.', une: { title: 'Le bar le plus rapide de l’île', lead: 'Deux vélos, une mère, un fils et cent vingt noix par jour. Le syndicat des serveurs demande si le casque compte dans l’uniforme.' } },
  { id: 'hina', name: 'Hina', who: 'Une chemise à fleurs qui n’est pas à elle', img: 'objets/chemise', skin: 'rider2', chapters: [
    'Cette chemise n’est pas à moi. Je l’ai reçue par erreur, à la laverie. Je la porte pour que quelqu’un la reconnaisse. Elle me va, en plus.',
    'Trois personnes m’ont dit : « Joli, cette chemise ! » Aucune n’a dit : « Rendez-moi cette chemise ! » L’enquête avance peu.',
    'Dans la poche, il y avait une liste : du riz, du fil, « lui dire ». Lui dire quoi ? Et à qui ? Je ne dors plus.',
    'Un pêcheur a regardé la chemise, et il est devenu tout rouge. Il porte un chemisier bleu, à ma taille. Le mien.',
    'On a échangé les chemises. Puis j’ai demandé ce qu’il devait dire, et à qui. À moi, figure-toi. On se croisait à la laverie depuis deux ans.',
  ], after: ['Nous lavons tout ensemble, maintenant. Le bleu a déteint. Nous sommes assortis.', 'Il fait encore des listes. Hier : « du riz, du fil, elle ». J’ai gardé la liste.', 'La laverie nous a invités à fêter ça. Il y avait de la mousse. Beaucoup trop de mousse.'],
  review: 'Mon mari a mis une liste dans la poche de sa chemise, « au cas où ». Il paraît que ça marche très bien, par ici.', une: { title: 'Un mariage commence à la laverie', lead: 'Il avait sa chemise, elle avait la sienne. Hina et son pêcheur se sont retrouvés sur nos pistes. La laverie a doublé son prix, par émotion.' } },
  { id: 'nahele', name: 'Nahele', who: 'Une palme au pied gauche, une pédale au pied droit', img: 'objets/palme', skin: 'rider3', chapters: [
    'Je suis plongeur. On me dit que la descente, c’est pareil : on respire, on regarde, on ne panique pas. J’ai gardé une palme, par prudence.',
    'La palme accroche dans les virages à gauche. Du coup, je ne tourne qu’à droite. J’ai fait onze fois le tour du parking.',
    'J’ai retenu mon souffle du haut jusqu’en bas. On m’a dit que ce n’était pas nécessaire. J’ai vu des étoiles, dont deux de mer.',
    'J’ai enlevé la palme. J’ai respiré. Il y a du vent, là-haut ! Sous l’eau, on n’a jamais de vent. J’ai ri comme un dauphin.',
    'J’ai emmené ma monitrice de vélo plonger. Elle a gardé son casque, par prudence. Je n’ai rien dit. J’ai pris une photo.',
  ], after: ['Elle plonge bien. Elle signale encore ses virages aux poissons.', 'J’ai croisé une tortue ce matin. Elle prenait la trajectoire extérieure.', 'La palme est clouée au-dessus de ma porte. Elle indique la droite.'],
  review: 'Un monsieur est arrivé en bas avec une palme, tout bleu, en levant le pouce. On lui a rappelé de respirer. Il a trouvé ça malin.', une: { title: 'Il descendait sans respirer', lead: 'Plongeur depuis toujours, Nahele a découvert le vent sur nos pistes. Il recommande vivement l’air, « à condition de ne pas en abuser ».' } },
  { id: 'oceane', name: 'Océane', who: 'Un masque sur le front, et un poisson à retrouver', img: 'objets/masque', skin: 'rider4', chapters: [
    'Je compte les poissons du lagon pour l’université. Il m’en manque un. Un seul ! Depuis le haut de tes pistes, on voit tout le lagon.',
    'Quatre mille deux cent onze. Un rider est passé devant la vue. J’ai dû recommencer à un.',
    'Il s’appelle Bernard. Il est jaune, avec l’air de quelqu’un qui a oublié une casserole sur le feu. Si tu le vois, ne crie pas.',
    'J’ai demandé de l’aide dans la file. Vingt riders comptent avec moi, là-haut, chacun son carré d’eau. On n’entend plus un mot. C’est très beau.',
    'Trouvé ! Il était derrière le bateau de l’université, à regarder les gens qui comptent les poissons. Le compte est bon. Il en manque un autre.',
  ], after: ['Bernard va bien. Il a une amie. J’ai donc un poisson de trop.', 'Les vingt riders reviennent chaque jeudi. L’un d’eux a compté les vagues. On ne lui a rien dit.', 'J’ai publié mon étude. La vue depuis la bleue est citée dans les remerciements.'],
  review: 'Vingt inconnus assis en haut de la piste, en silence, à compter des poissons. J’ai pris un carré. J’en ai eu cent douze.', une: { title: 'Bernard est retrouvé', lead: 'Le poisson jaune manquait au grand recensement du lagon. Il observait les savants, caché derrière leur bateau. Il aurait compté onze chercheurs.' } },
  { id: 'raoul', name: 'Raoul', who: 'Un parasol, une chaise longue, et aucune envie de rouler', img: 'surprises/parasol', skin: 'rider5', chapters: [
    'Je suis en vacances. Le médecin a dit : « Reposez-vous. » Ma femme a dit : « Bouge. » J’ai planté le parasol au départ de la piste. Compromis.',
    'J’ai observé tout le monde. J’ai une théorie : ceux qui crient tombent moins. Je n’ai pas l’intention de vérifier.',
    'On vient me demander conseil. Je n’ai jamais roulé ! Mais je les ai tellement regardés que je leur dis tout. Et ils passent.',
    'Un petit m’a dit : « Et toi, tu le fais quand ? » J’ai cherché une réponse sous le parasol. Il n’y en avait pas.',
    'Je suis descendu. J’ai crié tout du long. Ma théorie est bonne ! Le parasol est resté là-haut, et ma femme est dessous. Elle prend des notes.',
  ], after: ['Ma femme est descendue sans crier. Ma théorie a besoin de travail.', 'Le médecin est venu voir. Il a pris le parasol. On ne peut plus lui parler.', 'Je rentre demain. J’ai dit ça la semaine dernière aussi.'],
  review: 'Sous un parasol, un monsieur donne d’excellents conseils à tout le monde. J’ai appris ensuite qu’il n’avait jamais roulé. Je le recommande.', une: { title: 'L’entraîneur en chaise longue', lead: 'Raoul a formé quarante riders avant sa première descente. Il l’a faite en criant, comme il le conseille. On l’a entendu jusqu’au port.' } },
  { id: 'vaimiti', name: 'Vaimiti', who: 'Un cerf-volant, et un message à faire passer', img: 'surprises/cerfvolant', skin: 'rider6', chapters: [
    'Ma sœur habite l’île d’en face. On n’a pas de téléphone, on a mieux : j’accroche un cerf-volant à mon guidon, et je descends vite.',
    'Rouge, ça veut dire « tout va bien ». Vert, ça veut dire « viens manger ». Hier, je me suis emmêlée. Elle a compris « le poulet va bien ».',
    'Pas de réponse depuis trois jours. Sa colline est vide. Je descends quand même, matin et soir. Plus vite, pour monter plus haut.',
    'Tous les riders ont mis un ruban à leur vélo. Trente rubans qui descendent ensemble. Si elle ne voit pas ça, c’est qu’elle dort.',
    'Elle ne dormait pas. Elle était dans le bateau ! Elle est arrivée ce matin, avec son vélo, et un cerf-volant. Vert. J’ai mis la table.',
  ], after: ['Elle repart, elle revient. Le ciel est plein de phrases.', 'On a inventé le jaune. On ne sait pas encore ce qu’il veut dire. On le trouve beau.', 'L’île d’en face a répondu tout entière, hier soir. Je crois qu’ils demandent la recette du poulet.'],
  review: 'On m’a donné un ruban à l’entrée. J’ai demandé pourquoi. On m’a dit : « Pour sa sœur. » J’ai descendu quatre fois.', une: { title: 'Trente rubans pour l’île d’en face', lead: 'Vaimiti écrivait à sa sœur par cerf-volant. Sans réponse, tout le parc s’y est mis. La réponse est arrivée par bateau, avec faim.' } },
]
