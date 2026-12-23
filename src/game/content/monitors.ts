// Les anciens élèves enseignent à leur tour : un jour sur deux, l'un d'eux te soumet ce qu'il va dire. Juste ou faux ?
// Les explications sont de vrais conseils de pilotage et d'entretien.
import type { GameState } from '../state'
import { LESSONS, PUPILS, lessonsDone, type Pupil } from './pupils'
import { addJournal } from './state'

/** `say` : ce que le moniteur affirme ; `right` : est-ce exact ; `good` : la suite quand tu as bien répondu ; `why` : l'explication. */
export interface Claim { title: string; say: string; right: boolean; good: string; why: string }
export interface Monitor { who: string; oops: [string, string]; claims: Claim[]; end: string }

export const MONITORS: Record<string, Monitor> = {
  suzon: {
    who: 'Elle donne des cours à son grand frère. Il paie en goûters.',
    oops: ['Le grand frère a suivi le conseil à la lettre. Il est tombé à la lettre.', 'Suzon l’a répété très fort. Le grand frère l’a appris très fort, et très mal.'],
    claims: [
      { title: 'Bloquer la roue', say: 'Pour s’arrêter vite, il faut bloquer la roue arrière. En plus, ça fait une belle trace.', right: false, good: 'Suzon a rangé ses dérapages. Le grand frère s’arrête maintenant avant le goûter, et pas dedans.', why: 'Une roue bloquée glisse et freine moins bien qu’une roue qui tourne encore. Et la belle trace devient une ornière.' },
      { title: 'Un doigt sur chaque levier', say: 'On garde un doigt sur chaque frein, même quand on ne freine pas.', right: true, good: 'Le grand frère a freiné à temps devant un hérisson. Le hérisson n’a rien su.', why: 'Le doigt déjà posé gagne un instant précieux, et les autres doigts tiennent bien le guidon.' },
      { title: 'Le casque en arrière', say: 'Le casque, on le met un peu en arrière, pour qu’on voie les cheveux.', right: false, good: 'Casque bien droit pour tout le monde. Le grand frère a perdu sa mèche, mais il a gardé son front.', why: 'Un casque se porte à l’horizontale, bas sur le front, jugulaire ajustée. En arrière, il laisse le front découvert.' },
      { title: 'Les bosses avant les sauts', say: 'Avant de sauter, il faut savoir passer les bosses sans décoller.', right: true, good: 'Il a roulé vingt bosses sans décoller. À la vingt et unième, Suzon a dit : « Maintenant. »', why: 'Absorber une bosse apprend à doser l’appui et la vitesse. Le saut utilise les mêmes gestes, dans l’autre sens.' },
      { title: 'Libérer la piste', say: 'Si on tombe et que ça va, on se pousse vite de la piste, avec le vélo.', right: true, good: 'Il est tombé, il s’est poussé, il a salué. Suzon lui a mis neuf sur dix. Il manquait la révérence.', why: 'Celui qui arrive derrière ne te voit pas forcément. On dégage la piste d’abord, on compte ses bleus ensuite.' },
      { title: 'Les pouces sur le guidon', say: 'Les pouces se posent sur le guidon, à côté des autres doigts. C’est plus joli.', right: false, good: 'Pouces dessous, mains fermées. Le grand frère tient son guidon comme un cornet de glace, sans l’écraser.', why: 'Le pouce passe sous le guidon et referme la main. Posé dessus, il laisse la main glisser au premier choc.' },
    ],
    end: 'Le grand frère a son diplôme, signé par Suzon au feutre violet. Il l’appelle « Madame » pendant les cours, et seulement pendant les cours.',
  },
  honorine: {
    who: 'Elle forme tout le club de jardinage. Les bottes sont acceptées.',
    oops: ['Le club a appliqué la consigne avec soin, sur quatorze vélos. Il a fallu tout reprendre, sur quatorze vélos.', 'Honorine l’a noté dans le bulletin du club. L’erratum est plus long que le bulletin.'],
    claims: [
      { title: 'Laver sans noyer', say: 'Un vélo se lave comme une orchidée : de l’eau, oui, mais pas au jet sur le cœur.', right: true, good: 'Quatorze vélos propres et aucun roulement noyé. Les orchidées sont jalouses.', why: 'Un jet à haute pression chasse la graisse des roulements et y pousse l’eau. Un jet doux et une brosse suffisent.' },
      { title: 'Une goutte d’huile sur le disque', say: 'Un frein à disque qui grince, c’est qu’il a soif. Une goutte d’huile, et on n’en parle plus.', right: false, good: 'Honorine a reposé la burette juste à temps. Le frein grince encore un peu. Il freine, surtout.', why: 'Jamais d’huile sur un disque : les plaquettes s’en imprègnent et ne freinent plus. On nettoie, ou on les change.' },
      { title: 'Marcher à côté', say: 'Si un passage fait trop peur, on descend du vélo et on marche au bord. Il n’y a aucune honte.', right: true, good: 'Trois membres ont marché, deux ont roulé, tous se sont retrouvés en bas pour le thé.', why: 'Marcher au bord de la piste est toujours permis. On revient quand on se sent prêt, pas quand les autres le sont.' },
      { title: 'La chaîne bien grasse', say: 'Une chaîne, plus on y met d’huile, mieux elle se porte.', right: false, good: 'Une goutte par maillon, un coup de chiffon. La chaîne brille, et les pantalons du club aussi restent propres.', why: 'L’huile en trop attire la poussière et fait une pâte qui use tout. On huile peu, puis on essuie ce qui dépasse.' },
      { title: 'Debout dans la montée raide', say: 'Dans une montée raide et glissante, debout sur les pédales, la roue arrière accroche mieux.', right: false, good: 'Tout le club est monté bien assis. Le président a cueilli une fleur au passage, sans poser le pied.', why: 'Assis, on garde du poids sur la roue arrière, qui accroche. Debout, elle s’allège et patine.' },
      { title: 'Le gros pneu moins gonflé', say: 'Plus le pneu est large, moins il a besoin d’être gonflé dur.', right: true, good: 'Pneus larges, pression douce : le club flotte sur les cailloux comme sur un gazon anglais.', why: 'Un pneu large porte le même poids avec moins de pression. Il s’écrase un peu, et il accroche mieux.' },
    ],
    end: 'Le club de jardinage a son diplôme collectif. Il l’a planté, il l’arrose, et il attend de voir.',
  },
  bastien: {
    who: 'Il a remplacé la réunion du lundi par un cours. La présence a doublé.',
    oops: ['Toute l’équipe a validé, à l’unanimité. L’unanimité est tombée au même endroit.', 'Bastien en a fait une présentation de douze pages. Il a dû en faire une treizième, intitulée « Oublions les douze ».'],
    claims: [
      { title: 'La suspension la plus dure', say: 'Pour descendre vite, on règle la suspension aussi dure que possible. Comme un budget.', right: false, good: 'La comptable a assoupli sa fourche. Elle dit avoir découvert que le sol existait.', why: 'Trop dure, elle rebondit au lieu d’absorber, et la roue quitte le sol. Une roue en l’air ne tourne pas et ne freine pas.' },
      { title: 'Elle s’enfonce, c’est normal', say: 'Quand je m’assois, la suspension s’enfonce déjà un peu. C’est normal, c’est même réglé exprès.', right: true, good: 'L’équipe a mesuré l’enfoncement de chacun et l’a mis dans un tableau. Le tableau était juste, pour une fois.', why: 'Cet enfoncement au repos, souvent autour d’un quart de la course, permet à la roue de suivre aussi les creux.' },
      { title: 'Coller au vélo de devant', say: 'On descend collé au rider de devant : il ouvre la voie, on économise la réflexion.', right: false, good: 'Chacun garde ses distances. Le directeur a freiné sec, et personne n’a visité son sac à dos.', why: 'Trop près, on ne voit ni le terrain ni le freinage de l’autre. On laisse de la place, et davantage quand ça va vite.' },
      { title: 'Le vélo électrique freine pareil', say: 'Le vélo électrique est plus lourd, mais il freine exactement pareil. J’ai lu la brochure.', right: false, good: 'L’équipe freine plus tôt. La brochure a été corrigée au stylo et renvoyée à son auteur.', why: 'Quelques kilos de plus, c’est plus d’élan à arrêter : la distance s’allonge. On anticipe, surtout sur sol glissant.' },
      { title: 'Le liquide dans le pneu', say: 'Dans un pneu sans chambre à air, un liquide bouche tout seul les petits trous.', right: true, good: 'Une épine, un petit « pschitt », puis plus rien. L’équipe a applaudi un pneu.', why: 'Le produit préventif sèche au contact de l’air et colmate les petites perforations. Il faut en remettre de temps en temps.' },
      { title: 'La clé qui dit stop', say: 'Il existe une clé qui prévient quand on a assez serré. Je veux la même pour les réunions.', right: true, good: 'Tout est serré juste ce qu’il faut. Bastien a posé la clé au milieu de la table de réunion. Ça marche.', why: 'La clé dynamométrique évite de trop serrer. C’est utile partout, et indispensable sur les pièces en carbone.' },
    ],
    end: 'L’équipe entière a son diplôme. La réunion de quinze heures a été rebaptisée « descente ». Elle finit toujours à l’heure.',
  },
  fanny: {
    who: 'Elle entraîne sa troupe. Ils saluent à la fin de chaque virage.',
    oops: ['La troupe l’a exécuté en parfaite harmonie. La chute aussi.', 'C’était très beau à regarder. Ce n’était pas du tout du pilotage.'],
    claims: [
      { title: 'La tête d’abord', say: 'Dans un virage, on tourne d’abord la tête. Les épaules suivent, puis le vélo.', right: true, good: 'Douze têtes ont tourné, douze vélos ont suivi. Le treizième était celui d’un passant, très ému.', why: 'Le regard entraîne la tête, puis le haut du corps, puis le guidon. C’est le début de tous les bons virages.' },
      { title: 'Entrer large dans l’épingle', say: 'Une épingle serrée se prend au plus court, bien collé à l’intérieur dès l’entrée.', right: false, good: 'La troupe entre large et ressort alignée. On aurait dit une traîne de mariée.', why: 'On entre large pour adoucir la courbe, puis on revient vers l’intérieur. Au plus court, la roue arrière monte sur le bord.' },
      { title: 'Retenir son souffle', say: 'Dans les passages difficiles, je retiens mon souffle. Comme avant un porté.', right: false, good: 'Toute la troupe a soufflé en même temps. Un buisson a bougé.', why: 'Bloquer sa respiration raidit les bras et les épaules. Souffler pendant l’effort garde le corps souple.' },
      { title: 'Les pédales à l’horizontale', say: 'En descente, quand on ne pédale pas, on garde les pédales à la même hauteur.', right: true, good: 'Pieds à niveau, aucun caillou touché. La troupe appelle cela « la sixième position ».', why: 'À l’horizontale, aucune pédale ne descend assez pour cogner un caillou, et le poids est réparti sur les deux pieds.' },
      { title: 'Lever la roue avec les bras', say: 'Pour lever la roue avant, on tire très fort avec les bras. Et on fait une grimace.', right: false, good: 'Les hanches ont reculé, la roue est montée. La grimace est restée, elle est dans le spectacle.', why: 'La roue se lève en reculant le corps, bras tendus, en poussant dans les jambes. Tirer avec les bras fatigue et déséquilibre.' },
      { title: 'S’échauffer', say: 'On commence par quelques minutes faciles, même quand on est en forme.', right: true, good: 'Première descente tranquille, deuxième superbe. Le public avait fait l’inverse avec les applaudissements.', why: 'Des muscles chauds répondent mieux, et la première descente facile sert aussi à vérifier le vélo et le terrain.' },
    ],
    end: 'La troupe a son diplôme. Le spectacle « Dérailleur » affiche complet, et chaque danseur garde un doigt sur chaque frein.',
  },
  aldebert: {
    who: 'Il instruit ses confrères notaires. Les cours sont en trois exemplaires.',
    oops: ['L’acte a été signé, tamponné, puis annulé. La pente ne reconnaît pas les tampons.', 'Les confrères ont pris note. Ils demandent maintenant à qui adresser la réclamation.'],
    claims: [
      { title: 'L’ordre des couleurs', say: 'Verte, bleue, rouge, noire : tel est l’ordre, de la plus facile à la plus difficile.', right: true, good: 'Les confrères ont commencé par la verte. L’un d’eux a versé une larme : personne ne lui avait jamais dit par où commencer.', why: 'C’est l’ordre des couleurs dans les parcs en France. Une bleue d’ici peut pourtant valoir une rouge d’ailleurs : on commence toujours doucement.' },
      { title: 'Piste fermée', say: 'Le panneau « Piste fermée » a valeur de simple conseil. J’ai cherché, il n’est même pas signé.', right: false, good: 'Les confrères ont fait demi-tour. Derrière le panneau, une pelleteuse a manœuvré tranquillement.', why: 'Une piste fermée cache souvent des travaux, un arbre tombé ou un secours en cours. On ne passe pas, même au ralenti.' },
      { title: 'Le frein avant est à droite', say: 'Le levier de droite commande le frein avant. Partout, et de toute éternité.', right: false, good: 'Vérification faite sur chaque vélo avant de partir. Un confrère revenu de Londres a salué la prudence.', why: 'En France, le frein avant est d’ordinaire à gauche ; au Royaume-Uni, à droite. Sur un vélo prêté, on vérifie avant de rouler.' },
      { title: 'Croiser un promeneur', say: 'Sur un chemin partagé, le promeneur passe d’abord. On ralentit et on salue.', right: true, good: 'Neuf promeneurs salués, dont deux clients. Un testament a été amélioré sur place.', why: 'On ralentit, on prévient de la voix ou d’une sonnette, et on laisse la priorité à celui qui marche.' },
      { title: 'Dérapage et ornières', say: 'Après la pluie, un bon dérapage rebouche les ornières. C’est un service rendu.', right: false, good: 'Les confrères ont pris une pelle à la place. Le service est maintenant réellement rendu.', why: 'Sur un sol mouillé, une roue bloquée creuse et emporte la terre. L’ornière s’allonge, et l’eau la suit.' },
      { title: 'Dire où l’on va', say: 'Avant de partir rouler sans compagnie, on dit à quelqu’un où l’on va, et à quelle heure on rentre.', right: true, good: 'Chaque confrère a déposé son itinéraire à l’étude, sous pli cacheté. On a proposé qu’il ne soit pas cacheté.', why: 'En cas de pépin, sans réseau, c’est ce qui permet de chercher au bon endroit. Un message suffit.' },
    ],
    end: 'Les confrères ont leur diplôme. Les études du canton ferment désormais le mercredi, « pour cause de pente ».',
  },
}
/** Un moniteur différent à chaque fois : dans l'ordre des élèves. */
export const CLAIMS = Array.from({ length: 6 }, (_, i) => PUPILS.map((pupil) => ({ key: `${pupil.id}-${i + 1}`, pupil, claim: MONITORS[pupil.id].claims[i], last: i === 5 }))).flat()
export const MONITOR_REST = 2, CLAIM_GEMS = 2, MONITOR_GEMS = 8

const num = (s: GameState, k: string) => { const v = s.content.counters['moniteur:' + k]; return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0 }
export const claimsDone = (s: GameState) => Math.min(num(s, 'cours'), CLAIMS.length)
export const claimsRight = (s: GameState) => Math.min(num(s, 'justes'), claimsDone(s))
/** L'école tourne toute seule : tous les diplômes sont donnés. */
const open = (s: GameState) => lessonsDone(s) >= PUPILS.length * LESSONS
const since = (s: GameState) => Math.max(num(s, 'jour'), Math.max(0, Math.floor(s.content.counters['eleve:jour'] ?? 0)))
/** Jours avant la prochaine affirmation : 0 si elle attend, -1 s'il n'y en a pas. */
export const claimIn = (s: GameState) => (!open(s) || claimsDone(s) >= CLAIMS.length ? -1 : Math.max(0, Math.min(MONITOR_REST, since(s) + MONITOR_REST - s.totalDays)))
export const claimWaiting = (s: GameState) => claimIn(s) === 0
export const currentClaim = (s: GameState) => (open(s) ? CLAIMS[claimsDone(s)] ?? null : null)

export interface Verdict { pupil: Pupil; claim: Claim; ok: boolean; text: string; gems: number; end?: string }
export function judge(s: GameState, says: boolean): Verdict | null {
  const now = currentClaim(s)
  if (!now || !claimWaiting(s)) return null
  const { pupil, claim, last } = now, c = s.content.counters, n = claimsDone(s), ok = says === claim.right, m = MONITORS[pupil.id]
  c['moniteur:cours'] = n + 1
  c['moniteur:jour'] = s.totalDays
  if (ok) c['moniteur:justes'] = num(s, 'justes') + 1
  const gems = (ok ? CLAIM_GEMS : 0) + (last ? MONITOR_GEMS : 0)
  s.gems += gems
  if (last) addJournal(s, `L’école de ${pupil.name}`, m.end, `eleves/${pupil.id}-diplome`)
  return { pupil, claim, ok, text: ok ? claim.good : m.oops[Math.floor(n / PUPILS.length) % 2], gems, end: last ? m.end : undefined }
}
/** Le premier cours donné par un ancien élève est annoncé, une seule fois. */
export function announceMonitors(s: GameState) {
  if (!claimWaiting(s) || num(s, 'annonce')) return
  s.content.counters['moniteur:annonce'] = 1
  s.news.push({ title: 'Tes élèves donnent des cours', text: 'Suzon a déjà un élève : son grand frère. Avant chaque leçon, tes anciens élèves te demandent si ce qu’ils vont dire est juste. Gestion, onglet Vie.', img: 'eleves/suzon-diplome', hint: true })
}
