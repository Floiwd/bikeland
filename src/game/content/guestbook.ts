// Livre d'or : chaque soir, quelques riders racontent leur journée. Leurs avis reflètent l'état réel du parc.
import { LOCALS, chaptersOf } from './regulars'
import { EVENTS, PISTES, STYLE, type WorldId, WORLD_ID } from '../data'
import { featRank, featsDone } from './feats'
import { SAGAS } from './sagaEchoes'
import { found } from './surprises'
import { tripsSeen } from './trips'
import { hasSeenNight, nightsSeen } from './nights'
import { excusesHeard } from './excuses'
import { tended } from './care'
import type { GameState } from '../state'
import { species } from './animals'
import { freshParty } from './festival'
import { guideReport } from './guide'
import { graduated } from './pupils'
import { cluesFound, secondClues, treasureDone } from './treasure'
import { goodTrails } from './goodTrails'
import { inTurn } from './returning'
import { EVENT_REVIEWS, RACE_CROWD, raceToday } from './raceTalk'
import { MORE_REVIEWS } from './reviews2'
import { LOCAL_REVIEWS_AGAIN, REVIEWS_AGAIN } from './reviews3'
import { count } from './state'
import { hasSouvenir, souvenirCount } from './souvenirs'
import { eventDef, fairPrice, isBuilt, pisteCombos, pisteFun } from '../sim'

export interface Review { id: string; name: string; stars: number; text: string; day: number }
interface Template { id: string; stars: number; text: string | ((s: GameState) => string); when: (s: GameState) => boolean; weight?: number }

const NAMES = ['Camille, 34 ans', 'Hugo, 12 ans', 'Bernard, 66 ans', 'Sarah et Tom', 'Nadia, 41 ans', 'La famille Roche', 'Enzo, 19 ans', 'Mireille, 58 ans', 'Karim, 29 ans', 'Les cousins Vasseur', 'Agathe, 23 ans', 'Paul, 47 ans', 'Ingrid, 37 ans', 'Louis, 8 ans et demi', 'Fatou, 31 ans', 'Le club de Vif', 'Marco, 52 ans', 'Chloé, 16 ans', 'Yves, 70 ans', 'Priya, 27 ans', 'Odile, 80 ans', 'Les trois Julien', 'Samira, 38 ans', 'Kenji, 25 ans', 'Mamie Jo', 'Basile, 10 ans', 'Ana et Luís', 'Un groupe de facteurs', 'Rosa, 45 ans', 'Tim, 14 ans', 'Yvonne et Maurice', 'Anouk, 15 ans', 'Le club de belote', 'Farid, 38 ans', 'Domitille, 27 ans', 'Papa de Malo', 'Gaston, 72 ans', 'Les sœurs Pham', 'Ulysse, 9 ans', 'Brigitte, 63 ans', 'Oumar, 25 ans', 'Une maîtresse épuisée']

const open = (s: GameState) => PISTES.filter((p) => s.pistes[p.id].open)
/** La piste dont on parle : les bonnes pistes à tour de rôle, une par jour (voir `goodTrails`). */
const best = (s: GameState) => inTurn(goodTrails(s), s.totalDays)
const worst = (s: GameState) => open(s).reduce((a, p) => (s.pistes[p.id].cond < s.pistes[a.id].cond ? p : a), open(s)[0])
const element = (s: GameState, id: string) => open(s).some((p) => s.pistes[p.id].slots.includes(id))
/** La décision a été prise. */
const did = (id: string) => (s: GameState) => hasSouvenir(s, id)
/** Cette décision a déjà été proposée. */
const met = (id: string) => (s: GameState) => Number.isFinite(s.content.seen[id])
/** L'histoire de cet habitué est finie. */
const heard = (id: string) => (s: GameState) => chaptersOf(s, id) >= 5
const here = (w: WorldId) => WORLD_ID === w

const T: Template[] = [
  // ce qui manque ou va mal : des conseils utiles pour le joueur
  { id: 'no-wc', stars: 2, text: 'Très belles pistes. Mais pas de toilettes. J’ai fait la connaissance d’un buisson.', when: (s) => !isBuilt(s, 'toilettes'), weight: 3 },
  { id: 'no-food', stars: 3, text: 'On a déjeuné d’une barre de céréales écrasée au fond du sac. Un snack, ce serait royal.', when: (s) => !isBuilt(s, 'snack'), weight: 2 },
  { id: 'no-cafe', stars: 3, text: 'Personne pour me servir un café avant dix heures. J’ai roulé les yeux fermés.', when: (s) => !isBuilt(s, 'cafe'), weight: 2 },
  { id: 'no-fix', stars: 2, text: 'Crevaison à la première descente, et pas d’atelier. J’ai regardé les autres rouler. Longtemps.', when: (s) => !isBuilt(s, 'atelier'), weight: 2 },
  { id: 'no-rent', stars: 3, text: 'Venus sans vélo, on pensait en louer. Nous avons donc fait une très jolie promenade.', when: (s) => !isBuilt(s, 'location') },
  { id: 'worn', stars: 2, text: (s) => `${worst(s).name}, quel chantier ! Mes poignets demandent une pause, et moi un râteau.`, when: (s) => !tended(s, worst(s).id, 50), weight: 4 },
  { id: 'pricey', stars: 2, text: (s) => `${s.price} € la journée, tout de même. J’ai compté mes descentes pour rentabiliser.`, when: (s) => s.price > fairPrice(s) * 1.2, weight: 4 },
  { id: 'cheap', stars: 5, text: (s) => `${s.price} € pour tout ça ? N’en parlez à personne, ils vont augmenter.`, when: (s) => s.price < fairPrice(s) * 0.85, weight: 3 },
  { id: 'empty-slots', stars: 3, text: (s) => `${best(s).name}, ça a du potentiel, mais il manque encore des modules. On sent que ça va venir.`, when: (s) => !s.pistes[best(s).id].slots.every(Boolean), weight: 2 },
  { id: 'wait-bus', stars: 2, text: 'La navette est sympa, mais je connais maintenant le prénom de toute la file d’attente.', when: (s) => (s.lastDay?.riders ?? 0) > 120 && s.buildings.navette.levels.places < 2, weight: 2 },
  { id: 'wait-desk', stars: 2, text: 'Un seul guichet pour autant de monde ! Ma glace a fondu, et je ne l’avais même pas encore achetée.', when: (s) => (s.lastDay?.riders ?? 0) > 90 && s.buildings.caisse.levels.guichets < 1, weight: 2 },
  // ce qui va bien
  { id: 'dream', stars: 5, text: (s) => `Sept descentes sur ${best(s).name}. La huitième, c’était en rêve, cette nuit.`, when: (s) => pisteFun(s, best(s).id) >= 60, weight: 3 },
  { id: 'combo', stars: 5, text: (s) => `L’enchaînement « ${pisteCombos(s, best(s).id)[0].name} » sur ${best(s).name}, c’est de l’orfèvrerie.`, when: (s) => pisteCombos(s, best(s).id).length > 0, weight: 3 },
  { id: 'smooth', stars: 5, text: 'Pistes impeccables. On dirait que quelqu’un les coiffe chaque matin.', when: (s) => s.crew && s.pistes[worst(s).id].cond > 80, weight: 2 },
  { id: 'cafe', stars: 5, text: 'Le café en terrasse face aux pistes. Je suis venu pour le vélo, je reste pour la chaise.', when: (s) => isBuilt(s, 'cafe') },
  { id: 'burger', stars: 4, text: 'Le burger du snack mérite son propre forfait.', when: (s) => isBuilt(s, 'snack') },
  { id: 'atelier', stars: 5, text: 'Dérailleur plié, réparé en dix minutes, avec le sourire et sans soupir. Du jamais vu.', when: (s) => isBuilt(s, 'atelier') },
  { id: 'ecole', stars: 5, text: 'Première leçon à 58 ans. Je sais désormais freiner. Mon mari est soulagé.', when: (s) => isBuilt(s, 'ecole') },
  { id: 'kids', stars: 5, text: 'Les petits au parc enfants, les grands sur la rouge. Première fois que nous finissons une journée sans dispute.', when: (s) => isBuilt(s, 'parcenfants') },
  { id: 'camping', stars: 4, text: 'Nuit au camping, réveil avec vue sur le sommet. Le voisin ronflait en rythme avec le ruisseau.', when: (s) => isBuilt(s, 'camping') },
  { id: 'wash', stars: 4, text: 'La station de lavage a retrouvé la couleur de mon vélo. Il est bleu. J’avais oublié.', when: (s) => isBuilt(s, 'lavage') },
  { id: 'pump', stars: 5, text: 'Le pumptrack ! J’ai battu papa. Trois fois. Il dit que c’est à cause du vent.', when: (s) => isBuilt(s, 'pumptrack') },
  { id: 'ebike', stars: 5, text: 'L’e-bike m’a rendu vingt ans. Il a fallu le rendre aussi.', when: (s) => isBuilt(s, 'ebike') },
  { id: 'night', stars: 5, text: 'La descente de nuit sous les lampadaires, avec les grillons. Inoubliable.', when: (s) => open(s).some((p) => s.pistes[p.id].lit), weight: 2 },
  { id: 'tunnel', stars: 5, text: 'Le tunnel dans le tronc ! J’ai crié dedans à chaque passage. Pardon à ceux qui suivaient.', when: (s) => element(s, 'tunnel') },
  { id: 'gue', stars: 4, text: 'Le passage du gué : pieds mouillés, moral au sec.', when: (s) => element(s, 'gue') },
  { id: 'spirale', stars: 5, text: 'La spirale en bois donne le tournis juste ce qu’il faut.', when: (s) => element(s, 'spirale') },
  { id: 'jumps', stars: 4, text: 'Des sauts partout. Mon chirurgien vous passe le bonjour.', when: (s) => open(s).flatMap((p) => s.pistes[p.id].slots).filter((e) => e && STYLE[e] === 'saut').length >= 4 },
  { id: 'dog', stars: 5, text: 'Votre chien Dérailleur a dormi sur mes gants tout l’après-midi. Je n’ai pas osé les reprendre.', when: (s) => !!s.content.flags.mascotte, weight: 2 },
  { id: 'b-glacier', stars: 4, text: 'Deux boules après la rouge : la meilleure récupération connue de la science.', when: (s) => isBuilt(s, 'glacier') },
  { id: 'b-photo', stars: 5, text: 'La photo de mon saut est au-dessus de la cheminée. Ma femme a choisi le cadre, et le grenier.', when: (s) => isBuilt(s, 'photo') },
  { id: 'b-airbag', stars: 5, text: 'Vingt-trois chutes sur l’airbag, zéro bleu. Je recommande cette façon d’échouer.', when: (s) => isBuilt(s, 'airbag') },
  { id: 'b-scene', stars: 4, text: 'Venu pour rouler, resté pour le concert, reparti sans voix.', when: (s) => isBuilt(s, 'scene') },
  { id: 'b-musee', stars: 5, text: 'Mon premier VTT est au musée. J’ai trente-quatre ans. On en est là.', when: (s) => isBuilt(s, 'musee') },
  { id: 'b-resto', stars: 5, text: 'La vue du restaurant fait oublier la montée. Le dessert fait oublier la vue.', when: (s) => isBuilt(s, 'resto') },
  { id: 'b-tyrolienne', stars: 4, text: 'Mon mari a fait la tyrolienne en silence complet. Il dit que c’était de la concentration.', when: (s) => isBuilt(s, 'tyrolienne') },
  { id: 'b-observatoire', stars: 5, text: 'Venu pour le vélo, reparti avec la date de la prochaine éclipse et un torticolis très heureux.', when: (s) => isBuilt(s, 'observatoire'), weight: 2 },
  { id: 'b-spa', stars: 5, text: 'Descente, spa, sieste. J’ai enfin compris le triathlon.', when: (s) => isBuilt(s, 'spa') },
  { id: 'b-telecabine', stars: 5, text: 'Monter au chaud avec son vélo et un café : le luxe tient à peu de chose.', when: (s) => isBuilt(s, 'telecabine') },
  { id: 'equipe', stars: 5, text: 'Ma fille court pour « Les Retournés ». Elle dort avec le maillot.', when: (s) => !!s.content.flags.equipe, weight: 2 },
  // éléments, courses et vie du parc
  { id: 'e-baleine', stars: 5, text: 'Le dos de baleine : on monte, on flotte, on sourit bêtement. J’ai la vidéo.', when: (s) => element(s, 'baleine') },
  { id: 'e-racines', stars: 4, text: 'Le tapis de racines a remis en place une vertèbre que mon ostéo cherchait depuis mars.', when: (s) => element(s, 'racines') },
  { id: 'e-bascule', stars: 4, text: 'La bascule m’a appris la patience, puis la gravité, dans cet ordre.', when: (s) => element(s, 'bascule') },
  { id: 'e-hip', stars: 5, text: 'Posé le hip en travers, comme à la télé. À la télé, ils tombent moins après.', when: (s) => element(s, 'hip') },
  { id: 'e-escalier', stars: 4, text: 'L’escalier de granit. Je l’ai descendu à vélo, ma mère l’a remonté à pied. Elle a gagné.', when: (s) => element(s, 'escalier') },
  { id: 'e-rampe', stars: 5, text: 'La grande rampe : j’ai eu le temps de penser à ma vie. Bilan plutôt positif.', when: (s) => element(s, 'rampe') },
  { id: 'e-rondin', stars: 4, text: 'Le rondin est très large. Vu de dessus, il l’est beaucoup moins.', when: (s) => element(s, 'rondin') },
  { id: 'e-bol', stars: 5, text: 'Je suis entré dans le bol à midi. J’en suis sorti à midi vingt, sans avoir pédalé.', when: (s) => element(s, 'bol') },
  { id: 'e-quarter', stars: 5, text: 'Le quarter m’a renvoyé exactement d’où je venais. C’est rare, les choses honnêtes.', when: (s) => element(s, 'quarter') },
  { id: 'e-dalle', stars: 5, text: 'La dalle a trois cents millions d’années. Elle m’a trouvé crispé.', when: (s) => element(s, 'dalle') },
  { id: 'e-pont', stars: 5, text: 'Sur le pont suspendu, j’ai chanté pour me donner du courage. Le pont dansait. On a eu un beau moment.', when: (s) => element(s, 'pont') },
  { id: 'e-arete', stars: 5, text: 'L’arête de terre : on monte d’un côté, on redescend de l’autre, on vieillit un peu entre les deux.', when: (s) => element(s, 'arete') },
  { id: 'r-firmin', stars: 5, text: 'Deux messieurs se sont disputé une chambre à air, puis se sont embrassés. J’ai proposé la mienne. Ils en avaient vingt-quatre.', when: heard('firmin'), weight: 2 },
  { id: 'r-odette', stars: 5, text: 'Une dame m’a donné du gâteau en pleine descente. J’ai lâché une main. Je ne regrette rien.', when: heard('odette'), weight: 2 },
  { id: 'r-wanda', stars: 5, text: 'Mon fils a été noté par un canard en plastique. Il a eu 12. Il s’entraîne tous les soirs.', when: heard('wanda'), weight: 2 },
  { id: 'r-ulysse', stars: 5, text: 'On m’a chanté le prix du forfait, à deux voix. J’en ai pris un deuxième pour le refrain.', when: heard('ulysse'), weight: 2 },
  { id: 'r-perle', stars: 5, text: 'Sur la carte de Perle, il y a un endroit marqué « ici ». J’y suis allé. C’est bien là.', when: heard('perle'), weight: 2 },
  { id: 'r-kevin', stars: 4, text: 'Dix riders pieds nus dans leurs chaussures. J’ai demandé pourquoi. J’ai maintenant les pieds nus.', when: heard('kevin'), weight: 2 },
  { id: 'g-lucette', stars: 5, text: 'Une dame de quatre-vingt-sept ans m’a dit de tenir ma perche droite. J’ai tenu ma perche droite.', when: did('saga-lucette4') },
  { id: 'g-dolores', stars: 5, text: 'Descente de nuit avec Radio Coyote dans le casque. Dolores a salué « le rider qui freine trop ». C’était moi.', when: did('saga-radio4') },
  { id: 'g-teva', stars: 5, text: 'Mon fils a doublé un petit garçon nommé Teva, puis Teva l’a doublé. Ils s’écrivent. Par bouteille, évidemment.', when: did('saga-bouteille4') },
  { id: 'e-tremplin', stars: 5, text: 'Premier saut de ma vie, sur le petit tremplin. J’ai cinquante-huit ans. J’en ai fait onze autres.', when: (s) => element(s, 'tremplin') },
  { id: 'e-toboggan', stars: 5, text: 'Dans le toboggan de terre, j’ai arrêté de freiner. Je ne sais pas si c’était une décision.', when: (s) => element(s, 'toboggan') },
  { id: 'e-cascade', stars: 5, text: 'On passe sous la cascade et on ressort trempé, propre, et un peu meilleur. Je recommande sans serviette.', when: (s) => element(s, 'cascade') },
  { id: 'e-gap', stars: 5, text: 'J’ai enfin passé le gap. J’ai appelé tout mon répertoire, même mon dentiste.', when: (s) => element(s, 'gap') },
  { id: 'race-fan', stars: 5, text: 'On a crié si fort pendant la course que les coureurs nous ont demandé si ça allait.', when: (s) => (s.content.counters.races ?? 0) >= 1 && s.totalDays - s.lastCompetition <= 2, weight: 4 },
  { id: 'star-seen', stars: 5, text: 'J’ai mangé une glace à côté d’une championne. Je n’ai rien osé dire. La glace a coulé sur ma chaussure.', when: (s) => !!s.starToday, weight: 3 },
  { id: 'regular', stars: 5, text: 'Dixième visite. Le caissier connaît mon prénom, mon vélo et mes excuses.', when: (s) => s.totalDays > 20 },
  { id: 'old-days', stars: 4, text: 'Je venais ici quand il n’y avait qu’une piste et une caisse. Je le dis à tout le monde, très souvent.', when: (s) => s.totalDays > 40 && open(s).length >= 3, weight: 2 },
  { id: 'crowd', stars: 3, text: 'Plus de monde que dans le métro, mais ici, au moins, les gens sourient.', when: (s) => (s.lastDay?.riders ?? 0) > 500, weight: 2 },
  { id: 'huge', stars: 5, text: 'Un parc immense, et pourtant quelqu’un a pris le temps de regonfler le pneu de ma fille.', when: (s) => (s.lastDay?.riders ?? 0) > 800 && s.reputation > 70, weight: 2 },
  { id: 'second-parc', stars: 5, text: 'J’avais aimé votre parc précédent. On reconnaît la patte : les virages sont polis.', when: (s) => s.prestige.count > 0, weight: 2 },
  // ce que tes décisions ont laissé derrière elles
  { id: 'd-souvenirs', stars: 5, text: 'La vitrine à l’entrée, on y passe dix minutes. Mon fils veut maintenant perdre quelque chose de célèbre.', when: (s) => souvenirCount(s) >= 3, weight: 2 },
  { id: 'd-bague', stars: 5, text: 'J’ai vu l’histoire de l’alliance dans la vitrine. J’ai vérifié la mienne. Deux fois.', when: did('bague2'), weight: 2 },
  { id: 'd-ane', stars: 5, text: 'Un âne m’a doublé dans la montée. Il portait une roue. Il ne s’est pas retourné.', when: did('ane2'), weight: 2 },
  { id: 'd-retro', stars: 4, text: 'J’avais exactement le même vélo rose en 1995. Je l’ai dit à onze personnes. Aucune n’était née.', when: did('retro2'), weight: 2 },
  { id: 'd-classe', stars: 5, text: 'Je suis venu avec ma classe et la maîtresse a dit que je pouvais écrire dans le livre. Voilà.', when: did('classe-verte'), weight: 2 },
  { id: 'd-cloche', stars: 5, text: 'On finit la descente, la cloche sonne là-haut, et tout le monde se tait une seconde. J’y pense encore.', when: did('cloche2'), weight: 2 },
  { id: 'd-champignons', stars: 4, text: 'J’ai demandé à un monsieur avec un panier où étaient les cèpes. Il m’a montré le ciel.', when: did('champignons'), weight: 2 },
  { id: 'd-nuit', stars: 5, text: 'J’étais là pour les vingt-quatre heures de Solène. J’ai roulé une heure et dormi deux jours.', when: did('vingt-quatre'), weight: 2 },
  { id: 'd-chaises', stars: 5, text: 'Deux messieurs en chaise longue ont noté ma descente. 4 sur 10. J’y retourne demain.', when: did('vieux-rival'), weight: 2 },
  { id: 'd-demande', stars: 5, text: 'On nous a montré l’endroit de la demande en mariage. Mon ami a regardé ses chaussures pendant un long moment.', when: did('demande'), weight: 2 },
  { id: 'd-perdu', stars: 5, text: 'J’avais perdu mon mari. L’annonce au micro a été très digne. Lui, un peu moins.', when: did('perdu'), weight: 2 },
  { id: 'd-mustang', stars: 5, text: 'Rouler au lever du jour à côté de douze chevaux. Je n’ai pas de blague. C’était juste ça.', when: did('mustang2'), weight: 2 },
  { id: 'd-chili', stars: 3, text: 'J’ai tenu quatre bouchées. Mon casque avait de la buée.', when: did('chili'), weight: 2 },
  { id: 'd-orpailleur', stars: 5, text: 'Clarence a expertisé mon caillou. « Très beau caillou », a-t-il conclu. Il est sur mon bureau.', when: did('orpailleur'), weight: 2 },
  { id: 'd-chapeaux', stars: 5, text: 'Mama Léontine a regardé mon chapeau du commerce. Elle n’a rien dit. J’ai acheté le sien.', when: did('chapeaux'), weight: 2 },
  { id: 'd-cascade', stars: 5, text: 'Mon chrono sur la bleue : une heure dix, dont une heure de baignade. Record personnel.', when: did('cascade'), weight: 2 },
  { id: 'd-phare', stars: 5, text: 'Le soir, la lampe du phare passe sur les pistes comme une main sur une épaule.', when: did('phare2'), weight: 2 },
  { id: 'd-rival', stars: 4, text: 'Je viens de chez Mega Ride. Là-bas, il y a un écran géant. Ici, il y a des gens.', when: did('concurrent'), weight: 2 },
  { id: 'd-decisions', stars: 5, text: 'On sent que quelqu’un réfléchit, ici. Et parfois qu’il a tiré à pile ou face.', when: (s) => (s.content.counters.decisions ?? 0) >= 15 },
  // la saga des parcs
  { id: 'l-ambre', stars: 5, text: 'Je viens de la colline d’Ambre. Elle dit que tout ce qu’elle sait vient d’ici. J’ai vérifié : même café froid.', when: did('ambre2'), weight: 2 },
  { id: 'l-duel', stars: 5, text: 'J’étais au duel des collines. J’ai perdu ma voix, mon bob et mon sens de la mesure.', when: did('ambre3'), weight: 2 },
  { id: 'l-banc', stars: 5, text: 'Je me suis assis sur le vieux banc. Il a grincé. Mon grand-père a dit : « Ah, il va bien. »', when: did('banc-premier'), weight: 2 },
  { id: 'l-passeport', stars: 5, text: 'Passeport tamponné ! Le vrai, celui pour l’avion, aussi. Ma femme n’était pas d’accord.', when: did('passeport'), weight: 2 },
  { id: 'l-virage', stars: 4, text: 'J’ai mesuré le fameux virage avec mes bras. Trois fois et demie moi.', when: did('virage-copie'), weight: 2 },
  { id: 'l-sacha', stars: 5, text: 'Je travaille aux remontées avec Sacha. Il nous parle de son stage ici comme d’autres parlent du service militaire.', when: did('sacha-chef'), weight: 2 },
  { id: 'l-ecole', stars: 5, text: 'Dans mon école, on range les vélos avant les cartables. C’est écrit dans le règlement. C’est moi qui l’ai écrit.', when: did('ecole-nom'), weight: 2 },
  { id: 'l-maquette', stars: 5, text: 'J’ai vu la maquette au musée, puis le vrai parc. Le vrai est plus grand. Je le signale au musée.', when: did('maquette'), weight: 2 },
  // stars et équipe du parc
  { id: 't-win', stars: 5, text: 'L’équipe du parc a gagné ! J’ai embrassé un inconnu, un poteau, puis ma femme.', when: (s) => (s.content.counters['equipe-victoires'] ?? 0) > 0 && s.totalDays - s.lastCompetition <= 3, weight: 4 },
  { id: 't-marguerite', stars: 5, text: 'Une dame de 67 ans m’a corrigé ma position et mon orthographe. Merci madame Lenoir.', when: (s) => !!s.stars.star7, weight: 2 },
  { id: 't-capucine', stars: 4, text: 'Doublé par une petite à tresses. Elle a dit « pardon monsieur ». C’est le « monsieur » qui fait mal.', when: (s) => !!s.stars.star8, weight: 2 },
  { id: 't-samuel', stars: 5, text: 'J’ai suivi un gars sur la rouge. En bas, il a réajusté sa jambe. J’ai arrêté de me plaindre de mon genou.', when: (s) => !!s.stars.star9, weight: 2 },
  { id: 't-solveig', stars: 5, text: 'Une Norvégienne m’a raconté vingt pays pendant la montée. J’ai raté l’arrêt. Exprès.', when: (s) => !!s.stars.star10, weight: 2 },
  // ce qui se joue dans l'onglet Vie
  { id: 't-nour', stars: 5, text: 'Une dame tenait en équilibre sur un caillou. Je suis allé manger. À mon retour, elle y était encore.', when: (s) => !!s.stars.star11, weight: 2 },
  { id: 't-inaki', stars: 5, text: 'Un monsieur aveugle m’a doublé en me disant que ma chaîne était sèche. Elle l’était.', when: (s) => !!s.stars.star12, weight: 2 },
  { id: 't-fatou', stars: 5, text: 'Une dame m’a doublé avec un colis, puis m’a redoublé avec le reçu. J’ai signé en roulant.', when: (s) => !!s.stars.star13, weight: 2 },
  { id: 't-wassim', stars: 5, text: 'Un monsieur m’a appris à tomber. Depuis, je tombe mieux que toute ma famille.', when: (s) => !!s.stars.star14, weight: 2 },
  { id: 'v-fete', stars: 5, text: 'Resté pour la fête. Je suis rentré avec un lampion, trois numéros de téléphone et une seule chaussure.', when: (s) => freshParty(s)?.score === 3, weight: 5 },
  { id: 'v-fete-plate', stars: 3, text: 'La fête était calme. J’ai entendu un pissenlit pousser. Bonne nuit de sommeil, en revanche.', when: (s) => freshParty(s)?.score === 0, weight: 5 },
  { id: 'v-pelles', stars: 4, text: 'Tout le monde regarde la montagne avec une pelle à la main. J’en ai pris une, pour ne pas avoir l’air bête.', when: (s) => cluesFound(s) > 0 && !treasureDone(s), weight: 3 },
  { id: 'v-tresor', stars: 5, text: 'J’ai vu le trésor dans la vitrine. Mon fils a creusé tout notre jardin en rentrant. On a trouvé le chauffage.', when: (s) => treasureDone(s), weight: 2 },
  { id: 'v-suzon', stars: 5, text: 'Une petite de huit ans m’a expliqué où regarder dans les virages. J’ai trente ans de permis. Elle avait raison.', when: (s) => graduated(s, 'suzon'), weight: 2 },
  { id: 'v-honorine', stars: 5, text: 'Honorine m’a doublée en parlant de ses rosiers. J’ai perdu la course et gagné une bouture.', when: (s) => graduated(s, 'honorine'), weight: 2 },
  { id: 'v-bastien', stars: 5, text: 'Mon patron roule ici depuis peu. Nos réunions durent dix minutes et il arrive avec de la boue. Continuez.', when: (s) => graduated(s, 'bastien'), weight: 2 },
  { id: 'v-guide', stars: 5, text: 'Venus à cause du Guide des Sentiers, restés à cause du reste.', when: (s) => (guideReport(s)?.sapins ?? 0) >= 2, weight: 2 },
  { id: 'v-animaux', stars: 5, text: 'J’ai vu plus d’animaux ici qu’au zoo, et aucun n’avait l’air de vouloir ma gaufre. Sauf un.', when: (s) => species(s).length >= 3, weight: 2 },
  { id: 'v-cloche', stars: 5, text: 'Quelqu’un a sonné la cloche pendant toute la finale. Je n’entends plus rien, mais quelle course !', when: (s) => (s.content.counters.cloche ?? 0) >= 4, weight: 2 },
  { id: 'v-excuses', stars: 5, text: 'Je suis tombé, et quelqu’un a noté mon excuse dans un livre. Elle est entre un drone et une banane. Très fier.', when: (s) => excusesHeard(s) >= 3, weight: 2 },
  { id: 'v-riposte', stars: 5, text: 'Le directeur d’en face m’a demandé si c’était mieux ici. J’ai répondu la bouche pleine de tarte. Il a pris une part.', when: (s) => (s.content.counters['duel:dejoues'] ?? 0) > 0, weight: 2 },
  { id: 'v-farfelu', stars: 5, text: 'J’ai participé à un record du monde en tutu. Mon fils ne me parle plus, mais il a gardé la photo.', when: (s) => featRank(s, 'tutu') > 0, weight: 2 },
  { id: 'v-notaire', stars: 4, text: 'Un notaire a compté mes virages. Il en manque un, il revient demain.', when: (s) => featsDone(s) >= 2, weight: 2 },
  { id: 'v-annonce', stars: 5, text: 'J’avais passé une petite annonce. C’est le parc qui a répondu. Je n’ai rien vendu, mais j’ai ri.', when: (s) => (s.content.counters.annonces ?? 0) >= 2, weight: 2 },
  { id: 'v-pose', stars: 5, text: 'Il y avait un piano au bord de la piste. Personne n’a su m’expliquer. J’ai joué, puis je suis redescendu.', when: (s) => found(s, 'piano'), weight: 2 },
  { id: 'v-brebis', stars: 4, text: 'Une brebis m’a refusé la priorité. Elle avait raison.', when: (s) => found(s, 'brebis'), weight: 2 },
  { id: 'v-voyage', stars: 5, text: 'Le club nous a raconté son voyage pendant toute la montée. On a raté l’arrêt. Deux fois.', when: (s) => tripsSeen(s) >= 1, weight: 2 },
  { id: 'v-nuit', stars: 5, text: 'Venu pour une descente de nuit, reparti avec un club, un thermos et trois accords de guitare.', when: (s) => nightsSeen(s) >= 2, weight: 2 },
  { id: 'x-herisson', stars: 5, text: 'Bouchon de onze minutes en pleine nuit, à cause d’un hérisson. Meilleur embouteillage de ma vie.', when: (s) => hasSeenNight(s, 'herisson'), weight: 2 },
  { id: 'x-boulanger', stars: 5, text: 'Du pain chaud en haut d’une piste, à vingt heures. J’ai oublié de descendre. J’ai repris du pain.', when: (s) => hasSeenNight(s, 'boulanger'), weight: 2 },
  { id: 'x-hamac', stars: 4, text: 'Je me suis endormi dans un hamac avec mon casque. Réveil un peu serré. Le casque, pas l’horaire.', when: (s) => hasSeenNight(s, 'hamac'), weight: 2 },
  { id: 'x-saxo', stars: 4, text: 'Quelqu’un joue du saxophone sur le télésiège. On ne sait pas qui. Il faudrait lui dire, pour le fa dièse.', when: (s) => hasSeenNight(s, 'saxo'), weight: 2 },
  { id: 'v-parrain', stars: 5, text: 'J’ai regardé l’entraînement du coureur du parc. J’ai mal aux jambes, et je n’ai pas quitté mon banc.', when: (s) => !!s.content.championship.sponsored, weight: 2 },
  // courses, visites de retour, deuxième trésor, records
  { id: 'w-epoque', stars: 5, text: 'Couru sur un vélo de 1988 en combinaison fluo. Je n’ai rien gagné. On m’a vu de la lune.', when: (s) => (s.content.counters.races ?? 0) >= 6, weight: 2 },
  { id: 'w-chaudfroid', stars: 5, text: 'Au Chaud et Froid, j’ai mis un pull, enlevé le pull, remis le pull. Je parle de la course, pas de la météo.', when: (s) => (s.content.counters.races ?? 0) >= 21, weight: 2 },
  { id: 'w-gadoue', stars: 4, text: 'La Grande Gadoue porte bien son nom. J’ai retrouvé mon frère au jet d’eau.', when: (s) => (s.content.counters.races ?? 0) >= 15, weight: 2 },
  { id: 'w-dehors', stars: 4, text: 'Éliminé à la première manche. La buvette est excellente, et j’y avais la meilleure place.', when: (s) => (s.content.counters.races ?? 0) >= 3, weight: 2 },
  { id: 'w-bonnet', stars: 5, text: 'Une grand-mère m’a posé un bonnet sur le casque sans me demander mon avis. Je ne l’enlève plus.', when: met('visite-himalaya'), weight: 2 },
  { id: 'w-mouton', stars: 5, text: 'Suivi un mouton par erreur. Il connaît un raccourci. Troisième au classement du jour.', when: met('visite-ecosse'), weight: 2 },
  { id: 'w-capitaine', stars: 5, text: 'Un âne nommé Capitaine s’est arrêté devant la vue. Nous aussi, du coup. Merci Capitaine.', when: met('visite-atlas'), weight: 2 },
  { id: 'w-coucou', stars: 3, text: 'L’horloge à coucou m’a décoiffé à midi pile. Je note trois, le coucou note ma coupe.', when: met('visite-foretnoire'), weight: 2 },
  { id: 'w-sirop', stars: 5, text: 'Soirée crêpes au parc. Mon guidon colle, mes gants collent, mes enfants collent. Parfait.', when: met('visite-quebec'), weight: 2 },
  { id: 'w-lettres', stars: 5, text: 'On m’a raconté la deuxième carte au trésor en montant. J’ai pleuré dans la navette, avec le chauffeur.', when: (s) => secondClues(s) >= 6, weight: 2 },
  { id: 'w-double-fond', stars: 4, text: 'Depuis qu’ils ont trouvé un double fond au coffre, mon mari tape sur tous nos meubles.', when: (s) => secondClues(s) > 0, weight: 2 },
  { id: 'w-salut', stars: 5, text: 'On m’a dit bonjour en pleine descente. J’ai répondu. J’ai fini dans le foin, mais poli.', when: (s) => (s.content.counters.saluts ?? 0) >= 15, weight: 2 },
  { id: 'w-gazette', stars: 4, text: 'Je viens surtout pour lire la gazette à la buvette. Le vélo est loué, il attend dehors.', when: (s) => (s.content.counters.gazette ?? 0) >= 4, weight: 2 },
  { id: 'w-grasse', stars: 4, text: 'Arrivé à quinze heures en pantoufles pour un record. Homologué. Ma mère est très fière.', when: (s) => featRank(s, 'grasse') > 0, weight: 2 },
  { id: 'w-brunch', stars: 5, text: 'Brunch de dix heures à treize heures. J’ai roulé onze minutes. Excellente journée de sport.', when: (s) => featRank(s, 'brunch') > 0, weight: 2 },
  // météo et événements
  { id: 'rain', stars: 4, text: 'Trempés, boueux, ravis. La machine à laver, elle, l’est moins.', when: (s) => s.weather === 'pluie', weight: 3 },
  { id: 'storm', stars: 2, text: 'L’orage nous a cloués sous un auvent pendant une heure. On a appris un jeu de cartes.', when: (s) => s.weather === 'orage', weight: 3 },
  { id: 'sun', stars: 5, text: 'Grand soleil, terre souple, zéro souci. Je signe pour toute la saison.', when: (s) => s.weather === 'soleil' && s.reputation > 60 },
  { id: 'event', stars: 5, text: (s) => EVENT_REVIEWS[EVENTS.indexOf(eventDef(s)!) % EVENT_REVIEWS.length].replace('{x}', eventDef(s)!.name), when: (s) => !!eventDef(s) && (eventDef(s)!.sat ?? 0) > 0, weight: 3 },
  ...Object.entries(RACE_CROWD).map(([id, x]): Template => ({ id: 'jour-' + id, stars: 5, text: x.review, when: (s) => raceToday(s) === x, weight: 5 })),
  // selon la montagne
  { id: 'alpes', stars: 5, text: 'Une marmotte m’a regardé tomber. Elle avait l’air d’avoir vu pire.', when: () => here('alpes') },
  { id: 'canyon', stars: 5, text: 'La roche rouge au coucher du soleil… J’ai du sable jusque dans mes souvenirs.', when: () => here('canyon') },
  { id: 'ile', stars: 5, text: 'VTT le matin, baignade à midi, volcan au dîner. Je ne rentre pas.', when: () => here('ile') },
  // toujours possibles
  { id: 'plain1', stars: 3, text: 'Un parc à taille humaine. Je reviendrai voir comment il grandit.', when: (s) => (s.lastDay?.riders ?? 0) < 80 },
  { id: 'plain2', stars: 4, text: 'Bonne journée, bon accueil, bonnes courbatures.', when: (s) => s.reputation >= 50 },
  { id: 'plain3', stars: 2, text: 'Pas convaincu. J’ai connu des journées plus organisées, y compris à la préfecture.', when: (s) => s.reputation < 50, weight: 3 },
  ...SAGAS.flatMap((x) => x.reviews.map((r, i) => ({ id: `saga-${x.id}-${i}`, ...r, when: x.when, weight: 2 }))),
  ...LOCALS.map((x) => ({ id: 'r-' + x.id, stars: 5, text: x.review, when: heard(x.id), weight: 2 })),
]
export const REVIEW_TEMPLATES = T
/** Un avis qui revient change de mots : trois versions, à tour de rôle. */
export function reviewText(s: GameState, t: Template, times: number): string {
  const x = inTurn([null, ...(MORE_REVIEWS[t.id] ?? REVIEWS_AGAIN[t.id] ?? LOCAL_REVIEWS_AGAIN[t.id] ?? [])], times)
  if (x === null) return typeof t.text === 'string' ? t.text : t.text(s)
  return x.replace('{x}', t.id === 'worn' ? worst(s).name : t.id === 'pricey' || t.id === 'cheap' ? `${s.price} €` : best(s).name)
}
const seenTimes = (s: GameState, id: string) => { const n = s.content.counters['avis-vu:' + id]; return Number.isFinite(n) && n > 0 ? n : 0 }
/** Un bon avis déjà lu pèse moins ; un reproche garde son poids, il aide à savoir quoi améliorer (la foule n'en est pas un). */
const pull = (s: GameState, t: Template) => (t.weight ?? 1) / (t.stars >= 4 || t.id === 'crowd' ? 1 + seenTimes(s, t.id) : 1)
const KEEP = 12

/** Ajoute les avis du soir (appelé à la fermeture). */
export function writeReviews(s: GameState, rnd: () => number = Math.random) {
  const book = s.content.guestbook
  const recent = new Set(book.slice(0, 9).map((r) => r.id))
  const usedNames = new Set(book.slice(0, 9).map((r) => r.name))
  const list = T.filter((t) => !recent.has(t.id) && t.when(s))
  const fresh: Review[] = []
  for (let n = 0; n < 3 && list.length; n++) {
    let k = rnd() * list.reduce((a, t) => a + pull(s, t), 0)
    const at = Math.max(0, list.findIndex((t) => (k -= pull(s, t)) <= 0))
    const [t] = list.splice(at, 1)
    const names = NAMES.filter((x) => !usedNames.has(x))
    const name = names[Math.floor(rnd() * names.length)]
    usedNames.add(name)
    fresh.push({ id: t.id, name, stars: t.stars, text: reviewText(s, t, seenTimes(s, t.id)), day: s.totalDays })
    count(s, 'avis-vu:' + t.id)
  }
  s.content.guestbook = [...fresh, ...book].slice(0, KEEP)
}
export const averageStars = (s: GameState) => {
  const b = s.content.guestbook
  return b.length ? b.reduce((a, r) => a + r.stars, 0) / b.length : 0
}
