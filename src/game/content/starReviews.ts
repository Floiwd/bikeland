// Avis des riders stars : chacun parle avec sa voix, selon l'état des pistes et la meilleure ligne du parc.
import { PISTES } from '../data'
import type { GameState } from '../state'
import { pisteCombos, pisteFun } from '../sim'

type Line = (piste: string, combo: string) => string
interface Voice { worn: Line[]; great: Line[]; good: Line[]; meh: Line[]; combo: Line[] }

export const VOICES: Record<string, Voice> = {
  // Léa, descente : précise, directe
  star1: {
    worn: [(p) => `Trop de trous pour lâcher les freins. ${p} mérite mieux que ça.`, () => 'Mon poignet a compté les ornières une par une. Un coup de râteau, et je reviens.'],
    great: [(p) => `${p}, j’ai arrêté le chrono en bas et je suis restée assise une minute. Quelle piste.`, (p) => `J’ai battu mon temps sur ${p}, puis je l’ai rebattu. Je dors sur place, s’il le faut.`],
    good: [(p) => `${p} va vite et tourne bien. Encore un module costaud et j’amène mon équipe.`, (p) => `Bonne vitesse sur ${p}. Il manque juste l’endroit où l’on retient son souffle.`],
    meh: [(p) => `${p} est jolie, mais je n’ai pas eu le temps d’avoir peur.`, (p) => `J’ai fini ${p} avant d’avoir vraiment commencé. Ajoute-moi des modules !`],
    combo: [(p, c) => `Le « ${c} » de ${p}, je l’ai passé six fois. La septième, c’était pour le plaisir.`],
  },
  // Gus, freeride à l'ancienne : bougon et tendre
  star2: {
    worn: [() => 'De mon temps, on réparait les pistes à la main. Vous avez encore des mains, non ?', (p) => `${p} a plus de rides que moi, et ce n’est pas un compliment.`],
    great: [(p) => `${p}… J’ai cru avoir vingt ans. Puis j’ai voulu remonter à pied.`, (p) => `Quarante ans que je roule, et ${p} m’a encore appris quelque chose. C’est vexant.`],
    good: [(p) => `${p}, c’est du travail honnête. Je reviendrai avec les copains, ceux qui tiennent encore debout.`, (p) => `Pas mal, ${p}. Venant de moi, c’est une déclaration d’amour.`],
    meh: [(p) => `${p}, ma tante la descend avec ses courses. Elle roule bien, ma tante, mais tout de même.`, () => 'Gentil parc. Le café est bon. Pour les pistes, il reste de la place.'],
    combo: [(p, c) => `Le « ${c} » sur ${p}, on faisait pareil en 1993. En moins bien, et avec des planches volées.`],
  },
  // Théo, 17 ans : enthousiaste
  star3: {
    worn: [(p) => `J’ai décollé sur ${p}, mais ce n’était pas un saut. C’était un trou.`, () => 'Faut réparer ! Ma mère a vu l’état des pistes et elle a rangé mon vélo.'],
    great: [(p) => `${p} !!! J’ai crié du début à la fin. J’ai plus de voix et j’ai un oral demain.`, (p) => `${p}, c’est la meilleure piste de ma vie. Bon, j’ai dix-sept ans, mais quand même.`],
    good: [(p) => `Trop bien, ${p} ! Avec un saut de plus, j’y passe toutes mes vacances.`, (p) => `J’ai presque tout posé sur ${p}. Presque. Mon genou va bien, merci.`],
    meh: [(p) => `${p}, c’est cool pour s’échauffer. Et après ?`, () => 'Il manque des trucs pour s’envoler. Je peux dessiner, si vous voulez. J’ai déjà dessiné, en fait.'],
    combo: [(p, c) => `Le « ${c} » sur ${p}, j’en ai rêvé en cours de maths. J’ai eu 6, ça valait le coup.`],
  },
  // Claire, enduro : analytique
  star4: {
    worn: [(p) => `J’ai pris onze photos de ${p}. Pas pour l’album : pour votre équipe d’entretien.`, () => 'La règle numéro un : une piste entretenue, c’est une piste sûre. Je repasserai vérifier.'],
    great: [(p) => `${p} a tout : du rythme, du choix, du caractère. Je la mets dans mon programme d’entraînement.`, (p) => `J’ai cherché un défaut à ${p} pendant deux heures. J’ai fini par en trouver un : elle s’arrête.`],
    good: [(p) => `${p} est solide. Travaillez les liaisons entre les modules et elle deviendra grande.`, (p) => `Bon tracé, bonne équipe. ${p} n’est qu’à deux idées d’une épreuve officielle.`],
    meh: [(p) => `${p} manque de matière. Les bases sont saines, c’est le plus important.`, () => 'J’ai tout noté dans mon carnet. Une demi-page. J’aimerais en remplir trois.'],
    combo: [(p, c) => `Le « ${c} » de ${p} est un cas d’école. Je vais le montrer à mes élèves.`],
  },
  // Malik, vidéaste : pense en images
  star5: {
    worn: [(p) => `J’ai dû couper la moitié des images de ${p}. On voyait surtout les trous.`, () => 'Mon drone a refusé de filmer. Bon, la batterie était vide, mais il avait raison.'],
    great: [(p) => `J’ai filmé ${p} au ralenti, puis en vitesse réelle, puis j’ai posé la caméra et j’ai roulé.`, (p) => `${p}, il n’y a rien à monter. Le film est déjà dedans.`],
    good: [(p) => `Belle lumière et belles courbes sur ${p}. Il me manque le plan que tout le monde partagera.`, (p) => `${p} passe bien à l’image. Encore un module fort et je tiens ma scène d’ouverture.`],
    meh: [(p) => `J’ai trente secondes de ${p}, et vingt sont un écureuil. Il est très bon, l’écureuil.`, () => 'Le décor est là, il manque l’action. Appelez-moi dès que vous avez posé un saut.'],
    combo: [(p, c) => `Le « ${c} » sur ${p}, un seul plan, sans coupe. J’ai la chair de poule en le revoyant.`],
  },
  // Yuna, cross-country : chaleureuse, pense au groupe
  star6: {
    worn: [(p) => `Deux débutantes du club ont eu peur sur ${p}. Elles reviendront quand ce sera réparé, et moi avec elles.`, () => 'Les pistes sont fatiguées. Nous aussi, le mardi. Mais nous, on s’étire.'],
    great: [(p) => `Tout le club a fini ${p} en souriant, même Bruno, et Bruno ne sourit jamais.`, (p) => `${p} me rappelle les sentiers de chez moi. Je ne pensais pas écrire ça un jour.`],
    good: [(p) => `${p} plaît à tout le monde, les rapides comme les bavards. Nous revenons mardi !`, (p) => `Du souffle, du rythme et un goûter en bas. ${p} est sur la bonne voie.`],
    meh: [(p) => `${p} est accueillante, mais nous l’avons apprise par cœur en une matinée.`, () => 'Le club voudrait un peu plus de surprises. Nous avons voté à main levée, c’était unanime.'],
    combo: [(p, c) => `Le « ${c} » sur ${p}, nous l’avons passé à huit, à la queue leu leu. Une chenille à seize roues.`],
  },
}

export function starReview(s: GameState, star: string, rnd: () => number = Math.random): { text: string; good: boolean } {
  const pick = (l: Line[]) => l[Math.min(l.length - 1, Math.floor(rnd() * l.length))]
  const v = VOICES[star] ?? VOICES.star1
  const open = PISTES.filter((p) => s.pistes[p.id].open)
  const best = open.reduce((a, p) => (pisteFun(s, p.id) > pisteFun(s, a.id) ? p : a), open[0])
  const worst = open.reduce((a, p) => (s.pistes[p.id].cond < s.pistes[a.id].cond ? p : a), open[0])
  const fun = pisteFun(s, best.id)
  if (s.pistes[worst.id].cond < 50) return { text: pick(v.worn)(worst.name, ''), good: false }
  if (fun < 30) return { text: pick(v.meh)(best.name, ''), good: false }
  const combos = pisteCombos(s, best.id).filter((c) => c.at !== undefined && !c.name.startsWith('Rythme')).sort((a, b) => b.bonus - a.bonus)
  if (combos.length && rnd() < 0.35) return { text: pick(v.combo)(best.name, combos[0].name), good: true }
  return { text: pick(fun >= 60 ? v.great : v.good)(best.name, ''), good: true }
}
