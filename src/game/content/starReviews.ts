// Avis des riders stars : chacun parle avec sa voix, selon l'état des pistes et la meilleure ligne du parc.
import { PISTES } from '../data'
import type { GameState } from '../state'
import { pisteCombos, pisteFun } from '../sim'
import { PLEASANT, goodTrails } from './goodTrails'
import { MORE_VOICES } from './starReviews2'
import { STAR_COMBOS } from './starCombos'

type Line = (piste: string, combo: string) => string
interface Voice { worn: Line[]; great: Line[]; good: Line[]; meh: Line[]; combo: Line[] }

export const VOICES: Record<string, Voice> = {
  // Léa, descente : précise, directe
  star1: {
    worn: [(p) => `Trop de trous pour lâcher les freins. Sur ${p}, on mérite mieux que ça.`, () => 'Mon poignet a compté les ornières une par une. Un coup de râteau, et je reviens.'],
    great: [(p) => `${p}, j’ai arrêté le chrono en bas et je suis restée assise une minute. Quelle piste.`, (p) => `J’ai battu mon temps sur ${p}, puis je l’ai rebattu. Je dors sur place, s’il le faut.`],
    good: [(p) => `${p}, ça va vite et ça tourne bien. Encore un module costaud et j’amène mon équipe.`, (p) => `Bonne vitesse sur ${p}. Il manque juste l’endroit où l’on retient son souffle.`],
    meh: [(p) => `${p}, c’est joli, mais je n’ai pas eu le temps d’avoir peur.`, (p) => `J’ai fini ${p} avant d’avoir vraiment commencé. Ajoute-moi des modules !`],
    combo: [(p, c) => `L’enchaînement “${c}”, sur ${p} : je l’ai passé six fois. La septième, c’était pour le plaisir.`],
  },
  // Gus, freeride à l'ancienne : bougon et tendre
  star2: {
    worn: [() => 'De mon temps, on réparait les pistes à la main. Vous avez encore des mains, non ?', (p) => `Sur ${p}, il y a plus de rides que sur moi, et ce n’est pas un compliment.`],
    great: [(p) => `${p}… J’ai cru avoir vingt ans. Puis j’ai voulu remonter à pied.`, (p) => `Quarante ans que je roule, et j’ai encore appris quelque chose sur ${p}. C’est vexant.`],
    good: [(p) => `${p}, c’est du travail honnête. Je reviendrai avec les copains, ceux qui tiennent encore debout.`, (p) => `Pas mal, ${p}. Venant de moi, c’est une déclaration d’amour.`],
    meh: [(p) => `${p}, ma tante la descend avec ses courses. Elle roule bien, ma tante, mais tout de même.`, () => 'Gentil parc. Le café est bon. Pour les pistes, il reste de la place.'],
    combo: [(p, c) => `L’enchaînement “${c}” sur ${p}, on faisait pareil en 1993. En moins bien, et avec des planches volées.`],
  },
  // Théo, 17 ans : enthousiaste
  star3: {
    worn: [(p) => `J’ai décollé sur ${p}, mais ce n’était pas un saut. C’était un trou.`, () => 'Faut réparer ! Ma mère a vu l’état des pistes et elle a rangé mon vélo.'],
    great: [(p) => `${p} !!! J’ai crié du début à la fin. J’ai plus de voix et j’ai un oral demain.`, (p) => `${p}, c’est la meilleure piste de ma vie. Bon, j’ai dix-sept ans, mais quand même.`],
    good: [(p) => `Trop bien, ${p} ! Avec un saut de plus, j’y passe toutes mes vacances.`, (p) => `J’ai presque tout posé sur ${p}. Presque. Mon genou va bien, merci.`],
    meh: [(p) => `${p}, c’est cool pour s’échauffer. Et après ?`, () => 'Il manque des trucs pour s’envoler. Je peux dessiner, si vous voulez. J’ai déjà dessiné, en fait.'],
    combo: [(p, c) => `L’enchaînement “${c}” sur ${p}, j’en ai rêvé en cours de maths. J’ai eu 6, ça valait le coup.`],
  },
  // Claire, enduro : analytique
  star4: {
    worn: [(p) => `J’ai pris onze photos sur ${p}. Pas pour l’album : pour votre équipe d’entretien.`, () => 'La règle numéro un : une piste entretenue, c’est une piste sûre. Je repasserai vérifier.'],
    great: [(p) => `${p}, c’est tout à la fois : du rythme, du choix, du caractère. Je note la piste dans mon programme d’entraînement.`, (p) => `J’ai cherché un défaut sur ${p} pendant deux heures. J’ai fini par en trouver un : la piste s’arrête.`],
    good: [(p) => `${p}, c’est du solide. Travaillez les liaisons entre les modules et la piste deviendra grande.`, (p) => `Bon tracé, bonne équipe. Sur ${p}, on n’est qu’à deux idées d’une épreuve officielle.`],
    meh: [(p) => `${p}, ça manque de matière. Les bases sont saines, c’est le plus important.`, () => 'J’ai tout noté dans mon carnet. Une demi-page. J’aimerais en remplir trois.'],
    combo: [(p, c) => `L’enchaînement “${c}”, sur ${p}, est un cas d’école. Je vais le montrer à mes élèves.`],
  },
  // Malik, vidéaste : pense en images
  star5: {
    worn: [(p) => `J’ai dû couper la moitié des images tournées sur ${p}. On voyait surtout les trous.`, () => 'Mon drone a refusé de filmer. Bon, la batterie était vide, mais il avait raison.'],
    great: [(p) => `J’ai filmé ${p} au ralenti, puis en vitesse réelle, puis j’ai posé la caméra et j’ai roulé.`, (p) => `${p}, il n’y a rien à monter. Le film est déjà dedans.`],
    good: [(p) => `Belle lumière et belles courbes sur ${p}. Il me manque le plan que tout le monde partagera.`, (p) => `${p}, ça passe bien à l’image. Encore un module fort et je tiens ma scène d’ouverture.`],
    meh: [(p) => `J’ai trente secondes tournées sur ${p}, et vingt sont un écureuil. Il est très bon, l’écureuil.`, () => 'Le décor est là, il manque l’action. Appelez-moi dès que vous avez posé un saut.'],
    combo: [(p, c) => `L’enchaînement “${c}” sur ${p}, un seul plan, sans coupe. J’ai la chair de poule en le revoyant.`],
  },
  // Yuna, cross-country : chaleureuse, pense au groupe
  star6: {
    worn: [(p) => `Deux débutantes du club ont eu peur sur ${p}. Elles reviendront quand ce sera réparé, et moi avec elles.`, () => 'Les pistes sont fatiguées. Nous aussi, le mardi. Mais nous, on s’étire.'],
    great: [(p) => `Tout le club a fini ${p} en souriant, même Bruno, et Bruno ne sourit jamais.`, (p) => `${p}, ça me rappelle les sentiers de chez moi. Je ne pensais pas écrire ça un jour.`],
    good: [(p) => `${p}, ça plaît à tout le monde, les rapides comme les bavards. Nous revenons mardi !`, (p) => `Du souffle, du rythme et un goûter en bas. ${p}, c’est sur la bonne voie.`],
    meh: [(p) => `${p}, c’est une piste accueillante, mais nous l’avons apprise par cœur en une matinée.`, () => 'Le club voudrait un peu plus de surprises. Nous avons voté à main levée, c’était unanime.'],
    combo: [(p, c) => `L’enchaînement “${c}” sur ${p}, nous l’avons passé à huit, à la queue leu leu. Une chenille à seize roues.`],
  },
  // Marguerite, 67 ans, ancienne institutrice : précise et malicieuse
  star7: {
    worn: [(p) => `${p} : copie à revoir. Des trous dans la marge, et partout ailleurs.`, () => 'Je veux bien tomber par ma faute, mais pas par celle d’un trou.'],
    great: [(p) => `${p} : vingt sur vingt. Je n’ai mis cette note que deux fois en quarante ans.`, (p) => `J’ai descendu ${p} avec des filles de vingt ans. Elles m’ont attendue une fois. Je les ai attendues deux fois.`],
    good: [(p) => `${p} : très bon travail, élève sérieux. Peut encore surprendre.`, (p) => `Sur ${p}, j’ai lâché les freins pendant trois secondes. J’ai compté.`],
    meh: [(p) => `${p}, c’est bien sage. À mon âge, on n’a plus le temps d’être sage.`, () => 'Gentil, propre, un peu court. Je mets un 11 et mes encouragements.'],
    combo: [(p, c) => `L’enchaînement “${c}” sur ${p}, j’ai demandé si c’était obligatoire. Non. Je l’ai fait quand même.`],
  },
  // Capucine, 11 ans : tout est une compétition
  star8: {
    worn: [(p) => `Sur ${p}, il y a un trou où je rentre en entier. J’ai essayé.`, () => 'C’est abîmé partout. Je peux aider à ratisser, si on me prête un râteau à ma taille.'],
    great: [(p) => `${p}, je la mets première, devant les crêpes et les vacances.`, (p) => `J’ai doublé quatre papas sur ${p}. QUATRE. Il y en a un qui a boudé.`],
    good: [(p) => `${p}, elle est super, mais je la connais par cœur depuis midi.`, (p) => `J’ai presque pas freiné sur ${p}. Ne le dites pas à maman.`],
    meh: [(p) => `${p}, c’est pour les bébés. Mon frère a adoré.`, () => 'Il faudrait plus de bosses. Et des plus hautes. Et une tyrolienne, ce serait bien aussi.'],
    combo: [(p, c) => `L’enchaînement “${c}”, sur ${p} ! J’ai fait OUAAAH du début à la fin, sans respirer.`],
  },
  // Samuel, ancien pompier : calme, attentif à la sécurité et aux autres
  star9: {
    worn: [(p) => `J’ai vu trois chutes évitables sur ${p}. Évitons-les.`, () => 'Une piste fatiguée, c’est une intervention de plus. Je préfère venir ici sans mon ancien métier.'],
    great: [(p) => `${p}, ça demande du courage et ça le rend au centuple. Respect à ceux qui l’ont tracée.`, (p) => `Tout en bas, après ${p}, j’ai cherché quelqu’un à remercier. J’ai serré la main à toute l’équipe.`],
    good: [(p) => `${p}, c’est franc : on voit loin, on sait où l’on va. Ajoutez une vraie difficulté, la pente la mérite.`, (p) => `Belle confiance sur ${p}. J’y amènerai le club.`],
    meh: [(p) => `${p}, c’est accueillant, et c’est précieux. Donnez-lui maintenant un peu de feu. J’ai le droit de le dire.`, () => 'Un bon début. J’ai commencé avec moins que ça, et une jambe de moins.'],
    combo: [(p, c) => `L’enchaînement “${c}”, sur ${p} : une seconde de peur, dix secondes de bonheur. Le bon dosage.`],
  },
  // Solveig, voyageuse : compare tout à un pays traversé
  star10: {
    worn: [(p) => `J’ai roulé sur des routes sans nom, en Laponie, plus lisses que la piste “${p}”.`, () => 'Onze mille kilomètres sans crevaison, et deux aujourd’hui. Je vous laisse les rustines.'],
    great: [(p) => `J’ai traversé vingt pays. ${p}, c’est le premier endroit où je suis remontée pour redescendre.`, (p) => `${p}, ce n’était pas sur ma carte. Je viens de l’ajouter, au stylo, et en grand.`],
    good: [(p) => `${p}, ça m’a rappelé une descente en Slovénie. Sans la chèvre, mais aussi bien.`, (p) => `Je devais passer deux heures ici. Il fait nuit. La faute à la piste « ${p} ».`],
    meh: [(p) => `${p}, c’est une jolie halte. Il manque une raison de poser le sac.`, () => 'J’ai pris un café, une photo, et j’ai regardé l’heure. Une bonne piste fait oublier l’heure.'],
    combo: [(p, c) => `L’enchaînement “${c}” sur ${p} : trois pages dans mon carnet, et un dessin raté.`],
  },
  // Nour, trial : précise, pince-sans-rire
  star11: {
    worn: [(p) => `J’ai mesuré les trous sur ${p}. Le plus profond fait onze centimètres et demi. Je peux fournir le relevé.`, () => 'Une piste, c’est comme une montre : si personne ne l’ouvre jamais, elle s’arrête.'],
    great: [(p) => `${p}, c’est réglé. Je ne dis pas « joli », je dis réglé. C’est plus rare.`, (p) => `Je n’ai pas regardé l’heure une seule fois sur ${p}. Pour moi, c’est grave.`],
    good: [(p) => `${p}, ça tourne rond. Il manque une petite pièce, et je crois que vous savez où.`, (p) => `Bon mécanisme, ${p}. Encore un ou deux rouages, et on n’entendra plus que le vent.`],
    meh: [(p) => `J’ai eu le temps de tenir en équilibre trois minutes en plein milieu, sur ${p}. Personne ne m’a dérangée. C’est le problème.`, () => 'Le boîtier est très beau. Maintenant, il faudrait mettre quelque chose dedans.'],
    combo: [(p, c) => `L’enchaînement “${c}”, sur ${p}, s’enclenche avec un petit clic. J’adore les petits clics.`],
  },
  // Iñaki, malvoyant : chaleureux, tout passe par l'oreille
  star12: {
    worn: [(p) => `${p}, ça grince, ça claque et ça tousse. Je n’ai pas besoin de voir la piste pour la savoir fatiguée.`, () => 'J’ai entendu chaque trou. Ma sœur les a entendus aussi : c’est moi qui les disais.'],
    great: [(p) => `${p}, je peux vous la siffler du haut jusqu’en bas. C’est un air qui reste.`, (p) => `Sur ${p}, j’ai entendu les gens sourire. Si, si, ça s’entend.`],
    good: [(p) => `${p}, c’est un beau début et une belle fin. Au milieu, il manque un couplet.`, (p) => `Bon son, ${p}. La terre est ferme, les virages chantent. Ajoutez un instrument.`],
    meh: [(p) => `${p}, c’est très calme. J’ai entendu une mouche réfléchir. Elle aussi attendait quelque chose.`, () => 'Bel endroit, belles voix, bon café. La piste, elle, n’a encore rien dit.'],
    combo: [(p, c) => `L’enchaînement “${c}” sur ${p} : trois notes, un silence, et le ventre qui remonte. On recommence ?`],
  },
  // Fatou, coursière : pressée, précise, toujours un colis
  star13: {
    worn: [(p) => `${p} : mon colis est arrivé en trois morceaux. C’était un ballon.`, () => 'Trop de trous. J’ai livré mes dents avant le paquet. Un coup de râteau, et je remets une étoile.'],
    great: [(p) => `${p}, je l’ai prise en livraison. J’ai fait demi-tour en bas et j’ai tout rapporté, pour recommencer.`, (p) => `Sur ${p}, pour la première fois en dix ans, je n’ai pas regardé l’heure.`],
    good: [(p) => `${p}, ça file, c’est direct, on ne se perd pas. Il manque la petite folie qu’on raconte au dépôt.`, (p) => `Bon itinéraire, ${p}. J’accepterais même une livraison le lundi.`],
    meh: [(p) => `${p}, je l’ai descendue en répondant au téléphone. Ce n’est pas un compliment.`, () => 'Livré en avance, sans un frisson. Mettez-moi des bosses, je tiendrai mieux mes sacs.'],
    combo: [(p, c) => `L’enchaînement “${c}”, sur ${p} : j’ai crié si fort qu’un client a ouvert sa fenêtre.`],
  },
  // Wassim, équilibriste de cirque : sait tomber, aime saluer
  star14: {
    worn: [(p) => `Sur ${p}, je suis tombé quatre fois. D’habitude, je choisis où.`, () => 'Un trou, un numéro. Deux trous, un spectacle. Ici, on a trop de matière.'],
    great: [(p) => `${p}, c’est un chapiteau sans toile. J’ai applaudi la piste, elle a rougi de poussière.`, (p) => `J’ai fait ${p} sans une seule blague. Demandez à ma troupe, ils sont inquiets.`],
    good: [(p) => `${p}, joli numéro, bien répété. Il lui faut un final, avec un roulement de tambour.`, (p) => `J’ai tenu debout du haut en bas sur ${p}. C’est rare. J’en veux plus à raconter.`],
    meh: [(p) => `${p}, je l’ai faite en jonglant. J’ai eu le temps de compter les balles.`, () => 'Bonne scène, bon public. On attend juste le premier numéro.'],
    combo: [(p, c) => `L’enchaînement “${c}” sur ${p}, je l’ai réussi sur deux roues. Sur une seule, il me faut huit jours.`],
  },
}

const ARRIVED = 'star:arrivee', TIRED = 'star:usee:'
const WORN = 50
/** Une star juge les pistes comme elle les trouve en arrivant : le soir, même la mieux soignée a porté des centaines de riders. */
export function starLooks(s: GameState) {
  s.content.counters[ARRIVED] = s.totalDays
  PISTES.forEach((p, i) => { if (s.pistes[p.id].cond < WORN) s.content.counters[TIRED + i] = s.totalDays })
}
/** Usée pour elle : usée à son arrivée, et toujours pas réparée quand elle repart. */
const wornFor = (s: GameState, id: string) => {
  const c = s.content.counters
  return s.pistes[id].cond < WORN && (c[ARRIVED] !== s.totalDays || c[TIRED + PISTES.findIndex((p) => p.id === id)] === s.totalDays)
}

export function starReview(s: GameState, star: string, rnd: () => number = Math.random): { text: string; good: boolean; worn?: string } {
  const id = VOICES[star] ? star : 'star1', v = VOICES[id], more = MORE_VOICES[id], last = s.stars[id]?.review
  const visits = (id: string) => Math.max(0, Math.floor(s.stars[id]?.visits ?? 0) || 0), turn = visits(id)
  /** Ses phrases à tour de rôle, jamais celle de sa visite précédente. */
  const pick = (l: Line[], extra: readonly string[], p: string, c = '') => {
    const all = [...l.map((f) => f(p, c)), ...extra.map((t) => t.replace('{p}', p).replace('{c}', c))], at = turn % all.length
    return all[at] === last ? all[(at + 1) % all.length] : all[at]
  }
  const open = PISTES.filter((p) => s.pistes[p.id].open)
  // Les stars se partagent les bonnes pistes à tour de rôle, et aucune ne reparle de celle de sa visite précédente.
  const near = goodTrails(s)
  const round = Object.keys(s.stars).reduce((n, x) => n + visits(x), 0)
  const turns = near.map((_, i) => near[(round + i) % near.length])
  const best = turns.find((p) => !last?.includes(p.name)) ?? turns[0] ?? open[0]
  const worst = open.filter((p) => wornFor(s, p.id)).sort((a, b) => s.pistes[a.id].cond - s.pistes[b.id].cond)[0]
  const fun = pisteFun(s, best.id)
  if (worst) return { text: pick(v.worn, more.worn, worst.name), good: false, worn: worst.id }
  if (fun < PLEASANT) return { text: pick(v.meh, [more.meh], best.name), good: false }
  const combos = pisteCombos(s, best.id).filter((c) => c.at !== undefined && !c.name.startsWith('Rythme')).sort((a, b) => b.bonus - a.bonus)
  if (combos.length && rnd() < 0.35) return { text: pick(v.combo, STAR_COMBOS[id], best.name, combos[turn % combos.length].name), good: true }
  return { text: fun >= 60 ? pick(v.great, more.great, best.name) : pick(v.good, more.good, best.name), good: true }
}
