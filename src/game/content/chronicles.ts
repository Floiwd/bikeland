// Chronique de la montagne : une grande histoire par parc, portée par un personnage du lieu.
import { WORLD_ID, type WorldId } from '../data'
import type { GameState } from '../state'
import { applyOutcome } from './dilemmas'
import { CHRONICLES_2 } from './chronicles2'
import { CHRONICLES_3 } from './chronicles3'
import { CHRONICLES_4 } from './chronicles4'
import { CHRONICLES_5 } from './chronicles5'
import { CHRONICLES_6 } from './chronicles6'
import { CHRONICLE_KEY, CHRONICLE_LENGTH, addJournal, count, spoken } from './state'
import { bestFun, cap, daySat, fullPistes, has, kinds, lit, minCond, named, openCount, placed, races, riders, styleCount, type Chapter } from './stories'

export interface Chronicle { title: string; host: string; img: string; chapters: Chapter[]; end: string }

export const CHRONICLES: Record<WorldId, Chronicle> = {
  alpes: {
    title: 'La montagne de Mme Perrin', host: 'Odette Perrin, agricultrice', img: 'histoires/perrin',
    end: 'La Traversée Perrin figure dans tous les guides. Odette fait semblant de ne pas les lire.',
    chapters: [
      { title: 'On se présente', say: 'Mon grand-père montait déjà ici à vélo, avec le lait. Montre-moi ce que tu sais faire de cette pente.', goal: 'Installer 4 éléments de piste', progress: (s) => cap(placed(s).length, 4), thanks: 'C’est propre. Je m’attendais à pire, tu sais.', out: { gems: 5, sat: [3, 3] } },
      { title: 'Les vaches d’abord', say: 'Des pistes en bon état, ce sont des vélos qui restent dessus, et pas dans mon pré.', goal: 'Toutes les pistes ouvertes à 90 % d’état', progress: minCond(90), thanks: 'Marguerite a repris ses douze litres par jour. Elle te salue.', out: { gems: 8, rep: 4 } },
      { title: 'La photo jaunie', say: 'Regarde : 1951, la course du lait. Vingt coureurs, un fromage au vainqueur. Et si on la refaisait ?', goal: 'Organiser 2 compétitions', progress: races(2), thanks: 'Le vainqueur a mangé le fromage sur le podium. Entier. Grand-père aurait approuvé.', out: { gems: 12, demand: [15, 4] } },
      { title: 'Le vieux chemin', say: 'Sous la forêt passe l’ancien sentier des contrebandiers. Il faut des pistes qui aient du caractère pour lui rendre honneur.', goal: 'Installer 5 éléments techniques', progress: styleCount('technique', 5), thanks: 'J’ai retrouvé une borne gravée des initiales de mon arrière-grand-mère. Une sacrée contrebandière, apparemment.', out: { gems: 15, sat: [5, 5] } },
      { title: 'Une table pour tous', say: 'Autrefois, le village entier mangeait dehors le dernier dimanche d’été. Il faudrait de quoi nourrir tout ce monde.', goal: 'Avoir café, snack et chalet-hôtel', progress: has('cafe', 'snack', 'hebergement'), thanks: 'Deux cents couverts, onze tartes, et mon neveu qui a dansé. On ne l’avait pas vu danser depuis 2004.', out: { gems: 20, demand: [20, 5] } },
      { title: 'La Traversée Perrin', say: 'Je ne suis pas éternelle, la montagne si. Fais-en quelque chose dont le pays soit fier.', goal: 'Finir une journée à 85 % de satisfaction', progress: daySat(85), thanks: 'Tu donneras mon nom à une piste, m’a-t-on dit. N’importe quoi. Laquelle ?', out: { gems: 40, rep: 10 } },
    ],
  },
  canyon: {
    title: 'La piste du dinosaure', host: 'Dr Amara Diop, paléontologue', img: 'histoires/paleontologue',
    end: 'Le squelette complet est exposé à l’entrée du parc. Les riders lui tapent sur l’orteil pour se porter chance.',
    chapters: [
      { title: 'Une empreinte', say: 'Ne roulez pas là ! Pardon. C’est une empreinte de soixante-dix millions d’années. Il me faut une autre piste ouverte pour dévier le passage.', goal: 'Ouvrir 2 pistes', progress: openCount(2), thanks: 'Trois orteils, un mètre de large. Vous roulez sur un boulevard à dinosaures.', out: { gems: 6, sat: [3, 3] } },
      { title: 'Le campement', say: 'Mon équipe arrive : six chercheurs, quarante caisses, et une dépendance grave au café.', goal: 'Avoir café et toilettes', progress: has('cafe', 'toilettes'), thanks: 'La science avance au rythme de votre machine à café. Elle avance bien.', out: { gems: 8, rep: 4 } },
      { title: 'Suivre la strate', say: 'La couche fossile longe vos virages. Plus vous en modelez, plus nous en découvrons. Creusez, creusez !', goal: 'Installer 8 éléments de piste', progress: (s) => cap(placed(s).length, 8), thanks: 'Une vertèbre sous le virage, une côte sous la table de saut. Votre parc est un puzzle.', out: { gems: 14, demand: [15, 4] } },
      { title: 'Fouilles de nuit', say: 'Sous une lumière rasante, les reliefs apparaissent. Pourriez-vous éclairer une piste ? Pour la science.', goal: 'Éclairer une piste', progress: lit(1), thanks: 'Le crâne ! Il était là, à deux mètres du départ. J’ai réveillé tout le canyon en criant.', out: { gems: 18, sat: [5, 5] } },
      { title: 'Le monde regarde', say: 'Les journalistes arrivent demain. Beaucoup de journalistes. Le parc va tenir ?', goal: 'Accueillir 200 riders en une journée', progress: riders(200), thanks: 'On m’a demandé cent fois si le dinosaure faisait du vélo. J’ai fini par dire oui.', out: { gems: 22, demand: [25, 5] } },
      { title: 'Debout, enfin', say: 'Le squelette est complet. Il lui faut un écrin : une piste dont on se souvienne, elle aussi, dans soixante-dix millions d’années.', goal: 'Une piste à 80 de fun', progress: bestFun(80), thanks: 'Il est debout pour la première fois depuis le Crétacé. Et il regarde votre ligne d’arrivée.', out: { gems: 45, rep: 10 } },
    ],
  },
  ile: {
    title: 'Le gardien du phare', host: 'Anselme, gardien du phare', img: 'histoires/gardien',
    end: 'Chaque soir, la lampe du phare balaie les pistes. Anselme jure que c’est un hasard.',
    chapters: [
      { title: 'L’homme qui ne parle pas', say: 'Hmm. Des vélos. Sur mon volcan. Prouvez-moi au moins que vous savez tenir un sentier.', goal: 'Toutes les pistes ouvertes à 85 % d’état', progress: minCond(85), thanks: 'Hmm. Correct.', out: { gems: 6, sat: [3, 3] } },
      { title: 'Le bateau du mardi', say: 'Le ravitaillement passe une fois par semaine. Vos visiteurs mangent quoi, les autres jours ?', goal: 'Avoir snack et aire de pique-nique', progress: has('snack', 'piquenique'), thanks: 'Le poisson grillé, c’est ma recette. Ne le dites pas. Vous l’avez déjà dit.', out: { gems: 8, rep: 4 } },
      { title: 'Ce que dit le volcan', say: 'Quand la terre gronde, il faut des secours tout près. J’ai vu ce que ça donne, sans.', goal: 'Construire le poste de secours', progress: has('secours'), thanks: 'Ma femme était infirmière ici, avant. Elle aurait bien aimé votre équipe.', out: { gems: 14, sat: [5, 4] } },
      { title: 'La jungle a des idées', say: 'Le sentier d’en haut change tout le temps d’allure. Le vôtre devrait surprendre aussi.', goal: 'Installer 7 éléments différents', progress: kinds(7), thanks: 'J’ai descendu votre piste. À pied. Bon, sur la fin, à vélo.', out: { gems: 18, demand: [15, 5] } },
      { title: 'Le carnet de Rose', say: 'Elle avait dessiné une course autour de l’île, dans ce carnet. On ne l’a jamais faite.', goal: 'Réunir 5 combos nommés sur tes pistes', progress: named(5), thanks: 'C’est exactement son dessin. Jusqu’au virage au-dessus de la mer.', out: { gems: 24, sat: [6, 6] } },
      { title: 'Rallumer le phare', say: 'La lampe est éteinte depuis trente ans. Je la rallume si vous me montrez un parc entièrement terminé.', goal: 'Aménager entièrement 2 pistes', progress: fullPistes(2), thanks: 'Regardez. On la voit depuis le continent. Elle aussi, sûrement, elle la voit.', out: { gems: 45, rep: 10 } },
    ],
  },
}
/** Les tomes de la montagne actuelle, joués l'un après l'autre. */
const TOMES = [CHRONICLES[WORLD_ID], CHRONICLES_2[WORLD_ID], CHRONICLES_3[WORLD_ID], CHRONICLES_4[WORLD_ID], CHRONICLES_5[WORLD_ID], CHRONICLES_6[WORLD_ID]]
/** Rappel de la fin du tome précédent, au premier chapitre du suivant. */
export const previousEnd = (s: GameState) => (tomeIndex(s) > 0 && chronicleStep(s) === 0 ? TOMES[tomeIndex(s) - 1].end : null)
export const CHRONICLE_LEVEL = 2
const stepsDone = (s: GameState) => s.content.counters[CHRONICLE_KEY] ?? 0
const tomeIndex = (s: GameState) => Math.min(TOMES.length - 1, Math.floor(stepsDone(s) / CHRONICLE_LENGTH))
export const chronicleOf = (s: GameState): Chronicle => TOMES[tomeIndex(s)]
/** Chapitres terminés dans le tome en cours. */
export const chronicleStep = (s: GameState) => stepsDone(s) - tomeIndex(s) * CHRONICLE_LENGTH
export const chronicleChapter = (s: GameState): Chapter | undefined => chronicleOf(s).chapters[chronicleStep(s)]
export const chronicleReady = (s: GameState) => {
  const c = chronicleChapter(s)
  if (!c) return false
  const [a, b] = c.progress(s)
  return a >= b
}
export function finishChronicleChapter(s: GameState): Chapter | null {
  const c = chronicleChapter(s)
  if (!c || !chronicleReady(s)) return null
  const tome = chronicleOf(s)
  applyOutcome(s, c.out, c.title)
  count(s, CHRONICLE_KEY)
  addJournal(s, c.title, spoken(c.thanks, tome.host), tome.img)
  if (tome.chapters.at(-1) === c) addJournal(s, tome.title, tome.end, tome.img)
  return c
}
/** Tomes déjà commencés, avec leurs chapitres terminés : pour relire l'histoire. */
export const finishedTomes = (s: GameState) =>
  TOMES.map((tome, i) => {
    const chapters = tome.chapters.slice(0, Math.max(0, stepsDone(s) - i * CHRONICLE_LENGTH))
    return { tome, chapters, over: chapters.length === tome.chapters.length }
  }).filter((x) => x.chapters.length > 0)
