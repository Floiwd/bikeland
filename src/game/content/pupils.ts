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
  {
    id: 'fanny', name: 'Fanny', who: 'Danseuse, vingt-neuf ans. Elle tient sur un orteil, mais pas encore sur deux roues.',
    lessons: [
      {
        ask: 'Ma première petite table de saut. En danse, on cherche la réception des yeux. Ici aussi ?',
        tips: ['Fléchie, centrée, les yeux sur la réception', 'Assise, en tirant fort sur le guidon', 'Les yeux sur la roue avant, bras tendus'],
        good: 'Elle a décollé de vingt centimètres et salué le public en l’air. Le public était un écureuil.', fall: 'Belle envolée. La réception, elle, était en deux actes.',
        why: 'On aborde le saut debout, fléchi et centré, à vitesse régulière, et on regarde déjà l’endroit où les roues vont se poser.',
      },
      {
        ask: 'Un virage tout plat, sans relevé. Je penche avec le vélo, comme une ballerine ?',
        tips: ['Penche le vélo sous toi, appui sur le pied extérieur', 'Penche-toi seule et garde le vélo bien droit', 'Garde les deux pédales à la même hauteur et serre le guidon'],
        good: 'Le vélo couché, elle au-dessus, la pédale extérieure bien basse. Trois riders ont applaudi avec un temps de retard.', fall: 'Le pneu a glissé doucement, Fanny a terminé en grand écart. Très bien noté.',
        why: 'Sur un virage à plat, on incline le vélo plus que le corps et on appuie sur la pédale extérieure, en bas : les crampons du bord accrochent.',
      },
      {
        ask: 'Il y a des cailloux partout. Je danse entre, ou je passe tout droit ?',
        tips: ['Choisis ta ligne de loin, la plus régulière', 'Vise le plus gros, il sera plus stable', 'Décide au dernier moment, à l’instinct'],
        good: 'Elle a dessiné sa ligne du regard avant de partir. On aurait dit que les cailloux s’écartaient.', fall: 'Elle a improvisé. Les cailloux aussi.',
        why: 'On lit le terrain à l’avance et on choisit la ligne la plus fluide, pas toujours la plus courte. Hésiter au milieu fait perdre l’équilibre.',
      },
      {
        ask: 'Ici, le sol est couvert de gravier. Mes freins font « shhh » et je continue. C’est normal ?',
        tips: ['Freine avant, là où le sol est ferme', 'Freine plus fort dans le gravier', 'Freine seulement de l’avant, dans le virage'],
        good: 'Elle ralentit sur la terre, elle traverse le gravier sur la pointe des pneus. Silence dans la salle.', fall: 'Une longue glissade, très élégante, jusqu’au fossé. Le fossé a rappelé.',
        why: 'Le pneu accroche mal sur un sol meuble. On prend sa vitesse sur la partie ferme, puis on laisse rouler avec le moins de frein possible.',
      },
      {
        ask: 'Au bout de trois minutes, mes mains brûlent. Je serre trop ?',
        tips: ['Relâche les mains et respire, un doigt par frein', 'Serre encore plus, pour être sûre', 'Lâche une main, puis l’autre, en descendant'],
        good: 'Épaules basses, doigts légers, elle respire. Même le vélo a l’air détendu.', fall: 'Ses mains ont démissionné avant l’arrivée. Elle a mangé sa glace avec les coudes.',
        why: 'Serrer le guidon fatigue les avant-bras et raidit tout le corps. On tient sans écraser, un doigt sur chaque frein, et on respire.',
      },
      {
        ask: 'La dernière montée est un mur, et ma roue avant se lève toute seule. C’est une figure ?',
        tips: ['Avance sur le bec de selle, buste baissé, petite vitesse', 'Recule sur la selle et tire le guidon', 'Mets la plus grande vitesse et pousse'],
        good: 'Buste bas, petite vitesse, elle monte comme un couplet. En haut, elle a fait une révérence.', fall: 'La roue s’est cabrée. Fanny a sauté sur ses pieds. Dix sur dix pour les pieds.',
        why: 'Dans le raide, on avance sur la selle en baissant le buste pour garder du poids à l’avant, et on mouline sur une petite vitesse.',
      },
    ],
    end: 'Fanny a son diplôme. Son prochain spectacle s’appelle « Dérailleur », et le chien demande sa part.',
    mention: 'Diplôme avec mention ! Fanny a dansé toute la piste bleue sans poser un pied. Son professeur a réclamé un rappel.',
  },
  {
    id: 'aldebert', name: 'Maître Aldebert', who: 'Le notaire des records. Il a tant compté les autres qu’il veut qu’on le compte.',
    lessons: [
      {
        ask: 'Avant toute signature, on relit l’acte. Et avant une descente, relit-on le vélo ?',
        tips: ['Freins, pneus, serrages, avant chaque sortie', 'Une fois par an, chez le mécano', 'Seulement s’il fait un bruit'],
        good: 'Il a tout vérifié, puis il a tamponné la selle. Rien ne dépassait.', fall: 'Une roue mal serrée. Il a parlé d’un « vice caché ». Elle ne se cachait pas du tout.',
        why: 'Freins, pression des pneus, axes de roues et guidon : une minute avant de partir évite la plupart des mauvaises surprises.',
      },
      {
        ask: 'Je ne bois que lorsque j’ai soif. C’est une règle de famille. Est-elle valable ici ?',
        tips: ['Buvez et mangez un peu, avant d’en avoir besoin', 'Attendez la fin de la journée', 'Un grand litre d’un coup au départ'],
        good: 'Trois gorgées, un demi-biscuit, à heure fixe. Il a gardé les reçus.', fall: 'À quinze heures, il a proposé le mariage à un sandwich.',
        why: 'La soif et la faim arrivent en retard. De petites gorgées et un en-cas réguliers gardent les jambes, et surtout l’attention.',
      },
      {
        ask: 'Mon casque a heurté une branche assez fort. Il a une fente, minuscule. Je le garde ?',
        tips: ['Remplacez-le, même si la fente est petite', 'Un peu de colle et il est neuf', 'Gardez-le pour les pistes faciles'],
        good: 'Nouveau casque. L’ancien a été classé, avec un numéro et une pensée émue.', fall: 'La colle a tenu. Elle tient aussi à ses cheveux. L’atelier cherche une solution.',
        why: 'La mousse d’un casque s’écrase pour protéger la tête, et une seule fois. Après un vrai choc, ou dès qu’il est fendu, on le change.',
      },
      {
        ask: 'Le tonnerre gronde et j’ai encore deux descentes payées. Que dit le règlement ?',
        tips: ['On quitte les crêtes et on redescend s’abriter', 'On finit, puisque c’est payé', 'On attend sous le grand arbre isolé'],
        good: 'Il est rentré avant la première goutte. Il a fait constater l’éclair par deux témoins.', fall: 'Il a voulu finir. Il est revenu rincé, essoré, et beaucoup plus humble.',
        why: 'L’orage frappe d’abord les crêtes et les arbres isolés. Dès que l’on entend le tonnerre, on descend et on s’abrite dans un bâtiment ou une voiture.',
      },
      {
        ask: 'Ce virage est long. En coupant par l’herbe, je gagne onze mètres. Je les ai mesurés.',
        tips: ['Restez sur la piste, même si c’est plus long', 'Coupez, si personne ne regarde', 'Coupez, mais lentement'],
        good: 'Il a suivi toute la courbe. Il a trouvé les onze mètres très agréables.', fall: 'Il a coupé. L’herbe cachait un trou. Le trou n’était pas au cadastre.',
        why: 'Couper un virage abîme les plantes, creuse la pente et ouvre un chemin à la pluie. On reste sur le tracé, il est fait pour ça.',
      },
      {
        ask: 'Un rider est tombé devant moi et il ne se relève pas. Par quoi dois-je commencer ?',
        tips: ['Protéger l’endroit, puis appeler les secours', 'Le relever vite pour dégager la piste', 'Descendre chercher quelqu’un sans rien signaler'],
        good: 'Un vélo planté en travers plus haut, un appel clair, une main sur l’épaule. Le rider va bien. C’était un exercice, et Maître Aldebert l’a réussi.', fall: 'Il a voulu relever le mannequin. Le secouriste a levé les yeux au ciel, puis il a tout repris depuis le début.',
        why: 'On prévient ceux qui arrivent en se plaçant plus haut, on ne déplace pas le blessé, on appelle les secours (112 en Europe) et on reste près de lui.',
      },
    ],
    end: 'Maître Aldebert a son diplôme. Il l’a authentifié lui-même, en trois exemplaires.',
    mention: 'Diplôme avec mention ! Maître Aldebert reçoit désormais ses clients en genouillères. Les héritages se passent beaucoup mieux.',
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
  s.news.push({ title: `${now.pupil.name} veut apprendre`, text: `${now.pupil.who} Un jour sur deux, une question t’attend dans Gestion, onglet Vie. Ton conseil décide de la suite.`, img: `eleves/${now.pupil.id}-debut`, hint: true })
}
