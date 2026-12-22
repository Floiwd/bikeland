// Les élèves : un débutant demande conseil un jour sur deux. Les réponses sont de vrais conseils de pilotage ; se tromper fait rire, puis on explique.
import { levelOf } from '../data'
import type { GameState } from '../state'
import { addJournal } from './state'

/** Le premier conseil est toujours le bon : l'écran les mélange (voir `tips`). */
export interface Lesson { ask: string; tips: [string, string, string]; good: string; fall: string; why: string }
export interface Pupil { id: string; name: string; who: string; lessons: Lesson[]; end: string; mention: string }

export const PUPILS: Pupil[] = [
  {
    id: 'suzon', name: 'Suzon', who: 'Huit ans, deux tresses, un grand frère à doubler.',
    lessons: [
      {
        ask: 'Je m’assois ou je me mets debout ? Mon frère dit que ça ne change rien.',
        tips: ['Debout, genoux et coudes souples', 'Bien assise, jambes tendues', 'Debout, bras et jambes raides'],
        good: 'Suzon descend debout, souple comme un chat. Le chat du snack est vexé.', fall: 'Le vélo a sauté, Suzon aussi, mais pas au même moment.',
        why: 'Debout, les genoux et les coudes un peu pliés, le corps amortit les chocs à la place du vélo.',
      },
      {
        ask: 'Je regarde quoi, quand je roule ? Ma roue est très jolie.',
        tips: ['Loin devant, là où tu veux aller', 'Ta roue avant, pour la surveiller', 'L’arbre, pour bien l’éviter'],
        good: 'Elle a regardé la sortie du virage, et le vélo a suivi. Elle le soupçonne d’être magique.', fall: 'Elle a regardé le buisson. Le vélo a compris « buisson ».',
        why: 'Le vélo va où vont les yeux. On regarde loin, vers la sortie, jamais l’obstacle.',
      },
      {
        ask: 'J’ai deux freins. Il y en a un pour le dimanche ?',
        tips: ['Les deux ensemble, en douceur', 'Seulement celui de devant, très fort', 'Seulement les pieds par terre'],
        good: 'Deux doigts, deux freins, zéro dérapage. Ses baskets la remercient.', fall: 'Freinage très court. Atterrissage un peu plus long.',
        why: 'On dose les deux freins ensemble, un doigt sur chaque levier. Bloquer une roue, c’est perdre l’adhérence.',
      },
      {
        ask: 'Dans les virages, je freine quand ? Moi, je freine tout le temps, comme ça je suis tranquille.',
        tips: ['Avant le virage, puis tu relâches', 'Au milieu du virage, d’un coup', 'Après le virage, pour fêter ça'],
        good: 'Elle freine, elle lâche, elle tourne, elle crie de joie. Dans cet ordre.', fall: 'La roue a glissé au milieu. Suzon a fini le virage sur les fesses, très proprement.',
        why: 'On ralentit avant. Dans la courbe, les pneus servent à tourner et n’ont plus grand-chose à donner pour freiner.',
      },
      {
        ask: 'Quand ça secoue, mes pieds s’envolent. Il me faut des chaussures plus lourdes ?',
        tips: ['Talons bas, pieds bien appuyés', 'Sur la pointe des pieds', 'Les pieds écartés des pédales'],
        good: 'Talons bas, pieds collés. Le champ de bosses a renoncé.', fall: 'Une pédale à gauche, un pied à droite, et Suzon entre les deux.',
        why: 'Les talons bas plaquent les pieds sur les pédales et gardent le poids au bon endroit.',
      },
      {
        ask: 'Mon frère passe les bosses sans pédaler. Il triche ?',
        tips: ['Plie en haut, pousse dans la descente', 'Pédale plus vite sur chaque bosse', 'Ferme les yeux et tiens bon'],
        good: 'Elle pompe, elle accélère, elle double son frère. Il parle d’un problème de vélo.', fall: 'Elle a pédalé dans une bosse. La bosse a gagné.',
        why: 'On se fait léger en montant sur la bosse, puis on pousse dans la descente : le relief donne la vitesse.',
      },
    ],
    end: 'Suzon a son diplôme. Son frère demande maintenant s’il reste de la place dans ton cours.',
    mention: 'Diplôme avec mention ! Suzon a doublé son frère devant toute la famille. Il en existe une vidéo, et onze copies.',
  },
  {
    id: 'honorine', name: 'Honorine', who: 'Soixante et onze ans, un pari perdu au club de jardinage.',
    lessons: [
      {
        ask: 'Ma selle est à la bonne hauteur pour pédaler. Je la laisse comme ça pour descendre ?',
        tips: ['Baissez-la avant la descente', 'Montez-la encore, pour la vue', 'Laissez-la, c’est plus élégant'],
        good: 'Selle baissée, Honorine a de la place pour bouger. Elle dit que ses rosiers n’ont pas tant de confort.', fall: 'La selle l’a poussée dans le dos au premier dévers. Honorine lui a parlé sévèrement.',
        why: 'Selle basse, on peut plier les jambes et laisser le vélo bouger sous soi.',
      },
      {
        ask: 'Je gonfle mes pneus comme ceux de ma brouette, durs comme du bois. C’est bien ?',
        tips: ['Un peu moins, pour qu’ils accrochent', 'Encore plus dur, pour rebondir', 'Presque à plat, c’est moelleux'],
        good: 'Le pneu épouse les cailloux. Honorine épouserait bien le pneu.', fall: 'Elle a rebondi sur trois cailloux. Le quatrième l’a arrêtée.',
        why: 'Trop dur, le pneu rebondit et glisse. Trop mou, il se pince sur la jante. On cherche le juste milieu.',
      },
      {
        ask: 'Des racines mouillées ! Au jardin, je les arrache. Et ici ?',
        tips: ['Bien droit, sans freiner dessus', 'En biais, en freinant fort', 'En tournant le guidon dessus'],
        good: 'Tout droit, freins lâchés. Les racines n’ont même pas eu le temps de glisser.', fall: 'La roue est partie avec la racine. Honorine est restée avec la boue.',
        why: 'Une racine humide glisse comme du savon. On la croise le plus droit possible, sans freiner ni tourner.',
      },
      {
        ask: 'Cette pente est raide comme mon escalier de cave. Je me mets comment ?',
        tips: ['Buste bas, hanches un peu en arrière', 'Penchée sur le guidon', 'Droite comme un piquet'],
        good: 'Elle descend basse et calme. En bas, elle demande s’il n’y a pas plus raide.', fall: 'Le guidon était devant, Honorine encore plus devant.',
        why: 'On se fait bas, les hanches un peu en arrière, le poids dans les pieds. Trop reculer enlève de l’adhérence à la roue avant.',
      },
      {
        ask: 'Au pied de la montée, tout craque et je m’arrête. C’est moi ou le vélo ?',
        tips: ['Changez de vitesse avant la montée', 'Changez en forçant, au milieu', 'Gardez la plus dure, c’est bon pour le cœur'],
        good: 'Clic, clic, et elle monte en racontant la taille des pommiers. Tout le monde suit, personne n’ose l’interrompre.', fall: 'La chaîne a sauté. Honorine l’a remise avec un sécateur.',
        why: 'On passe la vitesse facile avant que la pente commence : une chaîne qui force saute ou casse.',
      },
      {
        ask: 'Je veux doubler un jeune homme très lent. J’ai le droit ?',
        tips: ['Prévenez, puis doublez où c’est large', 'Doublez tout de suite, sans rien dire', 'Klaxonnez jusqu’à ce qu’il tombe'],
        good: 'Elle a annoncé « à gauche, mon petit », elle est passée, elle a dit merci. Le jeune homme en parle encore.', fall: 'Deux vélos pour une seule trajectoire. Ils ont pris le café ensemble.',
        why: 'Le rider devant est prioritaire. On annonce le côté et on attend un endroit large.',
      },
    ],
    end: 'Honorine a gagné son pari. Le club de jardinage lui doit trente kilos de terreau, livrés à vélo.',
    mention: 'Diplôme avec mention ! Honorine a inscrit tout le club de jardinage. Les allées du village sont devenues un pumptrack.',
  },
  {
    id: 'bastien', name: 'Bastien', who: 'Quarante-cinq ans, un vélo neuf, et une réunion à quinze heures.',
    lessons: [
      {
        ask: 'J’ai mis tout le budget dans le vélo. Il me reste de quoi acheter une seule chose.',
        tips: ['Des protections, avant tout le reste', 'Un compteur, pour les statistiques', 'Un porte-gobelet en carbone'],
        good: 'Genouillères et gants. Il les porte aussi au bureau, au cas où.', fall: 'Ses genoux ont signé le sentier. En deux exemplaires.',
        why: 'Casque, gants et genouillères servent dès la première sortie. Le vélo le plus cher ne protège pas les genoux.',
      },
      {
        ask: 'Première fois sur cette piste. J’attaque directement à fond, pour optimiser ?',
        tips: ['Un premier passage lent, pour regarder', 'À fond, on verra bien', 'À fond, mais les yeux plissés'],
        good: 'Il a repéré, puis il a roulé. Il appelle cela « une étude préalable ».', fall: 'Il a découvert le virage en même temps que le fossé.',
        why: 'On reconnaît une piste lentement, on revient sur ce qui pose question, et seulement ensuite on accélère.',
      },
      {
        ask: 'Mon téléphone sonne pendant la descente. Je m’arrête où ?',
        tips: ['Sur le côté, hors de la piste', 'Au milieu, on me verra mieux', 'Juste derrière une bosse, à l’abri'],
        good: 'Il s’est rangé, il a rappelé, il a dit « je suis en forêt ». C’était vrai.', fall: 'Un club de douze personnes est arrivé. Le client a tout entendu.',
        why: 'On ne s’arrête jamais sur la piste, surtout derrière une bosse : celui qui arrive ne voit rien.',
      },
      {
        ask: 'Un virage relevé. On dirait un mur. Je reste en bas, par prudence ?',
        tips: ['Appuie-toi dessus et penche le vélo', 'Reste en bas et freine', 'Monte tout en haut et arrête-toi'],
        good: 'Le mur l’a porté jusqu’à la sortie. Il voudrait le même sur sa rocade.', fall: 'Il a freiné contre le mur. Le mur n’a pas bougé, il a l’habitude.',
        why: 'Le virage relevé tient le vélo : on garde sa vitesse, on penche, et on regarde déjà la sortie.',
      },
      {
        ask: 'Une petite marche de quarante centimètres. J’ai fait un tableau des risques.',
        tips: ['Assez de vitesse, bien centré sur le vélo', 'Très lentement, le poids en avant', 'Un coup de frein juste au bord'],
        good: 'Deux roues posées, un sourire, un tableau des risques à refaire.', fall: 'La roue avant est descendue toute seule. Bastien a suivi, par solidarité.',
        why: 'Avec un peu de vitesse et le corps centré, les deux roues se posent ensemble. Trop lent, l’avant plonge.',
      },
      {
        ask: 'J’ai les bras en coton. Allez, une dernière, et la plus dure !',
        tips: ['On s’arrête là, la piste sera là demain', 'La plus dure, tant que c’est chaud', 'La plus dure, mais sans les mains'],
        good: 'Il a pris une limonade. Il a appelé cela « la meilleure décision du trimestre ».', fall: 'La dernière descente a duré six mètres. La limonade, une heure.',
        why: 'La fatigue ralentit les réflexes et les mains ne freinent plus aussi bien. On s’arrête tant que c’est encore facile.',
      },
    ],
    end: 'Bastien a son diplôme. Il l’a encadré au bureau, juste devant celui de sa grande école.',
    mention: 'Diplôme avec mention ! Bastien a déplacé toutes ses réunions de quinze heures. Définitivement.',
  },
]
export const LESSONS = PUPILS[0].lessons.length
export const PUPIL_LEVEL = 3
export const LESSON_REST = 2 // un cours un jour sur deux
export const RIGHT_GEMS = 2
export const DIPLOMA_GEMS = 10
export const MENTION_GEMS = 5
export const MENTION = LESSONS - 1 // bonnes réponses pour la mention

const num = (s: GameState, key: string) => {
  const v = s.content.counters['eleve:' + key]
  return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0
}
export const lessonsDone = (s: GameState) => Math.min(num(s, 'cours'), PUPILS.length * LESSONS)
export const rightOnes = (s: GameState, id: string) => Math.min(num(s, id), LESSONS)
export const graduated = (s: GameState, id: string) => lessonsDone(s) >= (PUPILS.findIndex((p) => p.id === id) + 1) * LESSONS
export const graduates = (s: GameState) => PUPILS.filter((p) => graduated(s, p.id))
export const hasMention = (s: GameState, id: string) => graduated(s, id) && rightOnes(s, id) >= MENTION
export const farewell = (s: GameState, p: Pupil) => (hasMention(s, p.id) ? p.mention : p.end)
/** Jours avant le prochain cours : 0 s'il attend aujourd'hui. */
export const lessonIn = (s: GameState) => (num(s, 'cours') && num(s, 'jour') <= s.totalDays ? Math.max(0, num(s, 'jour') + LESSON_REST - s.totalDays) : 0)

/** Le carnet de pilotage de l'album : une carte par leçon, la dernière de chaque élève porte son diplôme. */
export const LESSON_CARDS = PUPILS.flatMap((pupil) => pupil.lessons.map((lesson, i) => ({ key: `${pupil.id}-${i + 1}`, pupil, lesson, last: i === LESSONS - 1, pose: i === LESSONS - 1 ? 'diplome' : ['debut', 'chute', 'roule'][i % 3] })))

/** L'élève en cours et sa prochaine leçon ; rien avant le niveau 3 ni après le dernier diplôme. */
export function currentPupil(s: GameState): { pupil: Pupil; step: number; lesson: Lesson } | null {
  const n = lessonsDone(s)
  if (levelOf(s.xp) < PUPIL_LEVEL || n >= PUPILS.length * LESSONS) return null
  const pupil = PUPILS[Math.floor(n / LESSONS)], step = n % LESSONS
  return { pupil, step, lesson: pupil.lessons[step] }
}
export const lessonWaiting = (s: GameState) => !!currentPupil(s) && lessonIn(s) === 0
/** Les conseils dans l'ordre affiché, avec leur vrai numéro (0 = le bon). */
const ORDERS = [[1, 0, 2], [2, 1, 0], [0, 2, 1], [1, 2, 0], [0, 1, 2], [2, 0, 1]]
export function tips(s: GameState): { id: number; text: string }[] {
  const now = currentPupil(s)
  return now ? ORDERS[(lessonsDone(s) * 5 + Math.floor(lessonsDone(s) / LESSONS)) % ORDERS.length].map((id) => ({ id, text: now.lesson.tips[id] })) : []
}

export interface LessonResult { pupil: Pupil; right: boolean; text: string; why: string; gems: number; diploma?: string }
export function teach(s: GameState, tip: number): LessonResult | null {
  const now = currentPupil(s)
  if (!now || !lessonWaiting(s) || !now.lesson.tips[tip]) return null
  const { pupil, lesson } = now, c = s.content.counters
  const right = tip === 0
  c['eleve:cours'] = lessonsDone(s) + 1
  c['eleve:jour'] = s.totalDays
  if (right) c['eleve:' + pupil.id] = rightOnes(s, pupil.id) + 1
  let gems = right ? RIGHT_GEMS : 0, diploma: string | undefined
  if (graduated(s, pupil.id)) {
    diploma = farewell(s, pupil)
    gems += DIPLOMA_GEMS + (hasMention(s, pupil.id) ? MENTION_GEMS : 0)
    addJournal(s, `${pupil.name} a son diplôme de pilotage`, diploma, `eleves/${pupil.id}-diplome`)
  }
  s.gems += gems
  return { pupil, right, text: right ? lesson.good : lesson.fall, why: lesson.why, gems, diploma }
}

/** La première demande est annoncée, une seule fois. */
export function announcePupil(s: GameState) {
  const now = currentPupil(s)
  if (!now || num(s, 'annonce')) return
  s.content.counters['eleve:annonce'] = 1
  s.news.push({ title: `${now.pupil.name} veut apprendre`, text: `${now.pupil.who} Un jour sur deux, une question t’attend dans Gestion, onglet Vie. Ton conseil décide de la suite.`, img: `eleves/${now.pupil.id}-debut` })
}
