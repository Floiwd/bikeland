// L'enquête : de temps en temps, un petit mystère au parc. Quatre suspects, un indice par jour pendant trois jours.
// Accuser tôt rapporte plus ; attendre rend sûr de soi. Chaque indice écarte exactement un suspect (`out`, vérifié par les tests).
import { WORLD_ID, levelOf, type WorldId } from '../data'
import type { GameState } from '../state'
import { CASE_CLOSED, CASE_OPENS } from './headlines'
import { inTurn } from './returning'
import { LOCAL_CASES, MORE_CASES } from './mystery2'
import { LATE_CASES } from './mystery3'
import { addJournal, count, knowsWay } from './state'

export const MYSTERY_LEVEL = 5
export const MYSTERY_REST = 5 // jours de calme entre deux affaires
export const MYSTERY_DAYS = 5 // après quoi l'affaire se dénoue toute seule
export const MYSTERY_GEMS = [9, 6, 3] // selon le nombre d'indices lus
export const MYSTERY_IMG = 'histoires/moustache'
export interface Suspect { name: string; trait: string }
export interface Case { id: string; title: string; img: string; ask: string; suspects: [Suspect, Suspect, Suspect, Suspect]; clues: [string, string, string]; out: [number, number, number]; truth: string }
const COMMON: Case[] = [
  { id: 'cafe', title: 'Qui a vidé la cafetière ?', img: 'histoires/cafetiere', ask: 'À huit heures, plus une goutte. L’équipe regarde le fond du pot, et le fond du pot la regarde.',
    suspects: [{ name: 'Le livreur', trait: 'Il arrive toujours à neuf heures pile.' }, { name: 'L’apprentie', trait: 'Première levée, elle siffle en rangeant.' }, { name: 'Le mécano', trait: 'Ses mains sont noires de cambouis dès l’aube.' }, { name: 'Le caissier', trait: 'Sans trois sucres, il ne boit rien.' }],
    clues: ['Un témoin est formel : la cafetière était déjà vide à huit heures.', 'La poignée est impeccable. Pas la moindre trace de doigt.', 'La boîte à sucre est restée fermée, avec son ruban.'], out: [0, 2, 3],
    truth: 'C’était l’apprentie. Elle répétait son discours pour demander une pause café. Elle l’a obtenue.' },
  { id: 'gateau', title: 'Qui a mangé le gâteau ?', img: 'histoires/frigo', ask: 'Il restait un gâteau entier dans le réfrigérateur. Il reste une assiette, et beaucoup de miettes.',
    suspects: [{ name: 'Le chien de passage', trait: 'Très motivé, mais il ne sait pas ouvrir une porte.' }, { name: 'La monitrice', trait: 'Le chocolat lui donne des boutons.' }, { name: 'Le jardinier', trait: 'Ses bottes laissent de la terre partout.' }, { name: 'La comptable', trait: 'Elle dit qu’elle est au régime depuis lundi.' }],
    clues: ['La porte a été ouverte proprement, puis refermée.', 'C’était un gâteau au chocolat. Très, très au chocolat.', 'Le carrelage est resté blanc comme neuf.'], out: [0, 1, 2],
    truth: 'C’était la comptable. Elle a tout noté : une part, puis une part, puis une part. Le total est juste.' },
  { id: 'gants', title: 'Le mystère des gants gauches', img: 'histoires/gants', ask: 'Dans la malle aux objets trouvés, il ne reste que des gants droits. Tous les gauches ont disparu.',
    suspects: [{ name: 'La grimpeuse', trait: 'Elle ne passe au parc que le dimanche.' }, { name: 'Le jongleur', trait: 'Il a les plus petites mains de la région.' }, { name: 'Le marionnettiste', trait: 'Il cherche des idées pour son prochain spectacle.' }, { name: 'La couturière', trait: 'Elle ne sort jamais sans son dé à coudre et ses ciseaux.' }],
    clues: ['La malle a été vidée dans la nuit de mardi à mercredi.', 'Les gants d’enfant sont restés. Seuls les grands ont disparu.', 'Rien n’a été coupé. Pas un bout de fil par terre.'], out: [0, 1, 3],
    truth: 'C’était le marionnettiste. Trente gants, trente personnages. La première est complète, et tu es au premier rang.' },
  { id: 'panneau', title: 'Qui a retourné le panneau ?', img: 'histoires/fleche', ask: 'Depuis ce matin, la flèche « Sortie » montre les toilettes. Il y a du monde aux toilettes.',
    suspects: [{ name: 'Le grand blond', trait: 'Il mesure deux mètres et range tout en hauteur.' }, { name: 'Les jumeaux de six ans', trait: 'Ils font des bêtises, et ils sont couchés à huit heures.' }, { name: 'La factrice', trait: 'Elle a son propre tournevis, toujours dans la poche.' }, { name: 'Le vent', trait: 'Cette nuit, il n’a pas soufflé.' }],
    clues: ['C’est arrivé cette nuit, vers minuit.', 'Le gardien n’a pas entendu un souffle d’air.', 'Une vis a été desserrée, puis resserrée. Avec soin.'], out: [1, 3, 0],
    truth: 'C’était la factrice. Le panneau était à l’envers depuis des mois, dit-elle. Elle a tourné le plan pour vérifier : elle avait raison.' },
  { id: 'guitare', title: 'La chanson de minuit', img: 'histoires/guitare', ask: 'Quelqu’un a joué de la guitare jusqu’à minuit. C’était très beau. On aimerait bien que ça recommence.',
    suspects: [{ name: 'Le campeur', trait: 'Il a la main droite dans le plâtre.' }, { name: 'La directrice de l’hôtel', trait: 'Elle ne chante qu’en italien.' }, { name: 'Le dépanneur', trait: 'Il est reparti avant le coucher du soleil.' }, { name: 'La dame de la caisse', trait: 'Elle dit ne connaître aucun instrument.' }],
    clues: ['On a retrouvé un médiator. Il fallait deux bonnes mains.', 'La musique a commencé à dix heures du soir.', 'Tout le monde a compris les paroles, même le chat.'], out: [0, 2, 1],
    truth: 'C’était la dame de la caisse. Quarante ans de guitare, et personne n’avait demandé. On a demandé. Elle rejoue samedi.' },
  { id: 'antivol', title: 'L’antivol sans vélo', img: 'histoires/antivol', ask: 'Un antivol coupé, mais aucun vélo ne manque. On a recompté deux fois, puis une troisième pour rire.',
    suspects: [{ name: 'Le distrait', trait: 'Il perd ses clés tous les jours, et son vélo est au râtelier.' }, { name: 'Le voleur maladroit', trait: 'La police l’a vu à l’autre bout du pays, hier.' }, { name: 'La cascadeuse', trait: 'Elle travaille sans outils, c’est sa fierté.' }, { name: 'Le bijoutier', trait: 'Il coupe toujours droit, au millimètre.' }],
    clues: ['Cela s’est passé ici, hier après-midi.', 'La coupe a été faite à la pince.', 'La coupe est de travers. Très de travers.'], out: [1, 2, 3],
    truth: 'C’était le distrait. Il a coupé son propre antivol, puis il a oublié pourquoi il était venu. Il est reparti à pied.' },
  { id: 'pelle', title: 'La bosse que personne n’a faite', img: 'histoires/bossemystere', ask: 'Ce matin, il y a une bosse de plus sur la piste. Une très bonne bosse. Personne ne l’a commandée.',
    suspects: [{ name: 'Le shaper stagiaire', trait: 'Il était en congé jusqu’à midi, chez sa grand-mère.' }, { name: 'Le retraité du banc', trait: 'Il a travaillé quarante ans dans les routes.' }, { name: 'La taupe', trait: 'Elle creuse, mais elle ne ratisse pas.' }, { name: 'L’artiste', trait: 'Elle signe toujours ce qu’elle fait.' }],
    clues: ['La terre était encore fraîche à sept heures.', 'La bosse a été ratissée, tassée, puis balayée.', 'On a cherché une signature. Il n’y en a pas.'], out: [0, 2, 3],
    truth: 'C’était le retraité du banc. « Elle manquait », a-t-il dit. Il a maintenant une pelle à son nom et un horaire libre.' },
  { id: 'trophee', title: 'Le trophée voyageur', img: 'histoires/trophee', ask: 'La coupe a quitté sa vitrine. On l’a retrouvée le soir même, sur le toit du minibus, pleine de fleurs.',
    suspects: [{ name: 'Le champion en titre', trait: 'Le pollen le fait éternuer à dix mètres.' }, { name: 'Le chauffeur du minibus', trait: 'Il se marie samedi, et il ne sait pas mentir.' }, { name: 'La gardienne du musée', trait: 'Le vertige l’empêche de monter sur un tabouret.' }, { name: 'Le concurrent jaloux', trait: 'Il jure qu’il l’aurait gardée.' }],
    clues: ['Il a fallu grimper sur le toit pour la poser là.', 'Les fleurs ont été cueillies à la main, une par une.', 'La personne a pris soin de rendre la coupe, bien astiquée.'], out: [2, 0, 3],
    truth: 'C’était le chauffeur. Il cherchait un vase pour sa fiancée. Elle a dit oui, puis elle a dit de rendre la coupe.' },
  { id: 'lettre', title: 'La lettre sans nom', img: 'histoires/lettre', ask: 'Dans la boîte à idées, une lettre d’amour. Elle est adressée au parc. On rougit tous un peu.',
    suspects: [{ name: 'Le poète du village', trait: 'Il écrit en vers, même sa liste de courses.' }, { name: 'La championne', trait: 'Elle a découvert le parc hier seulement.' }, { name: 'Le peintre de panneaux', trait: 'Il n’a que des stylos rouges.' }, { name: 'L’inspecteur des impôts', trait: 'Il vient tous les mardis, pour vérifier. Il n’y a rien à vérifier.' }],
    clues: ['Il est écrit : « Je t’aime depuis le premier printemps. »', 'La lettre ne rime pas du tout.', 'L’encre est bleue, bien appliquée, avec des marges.'], out: [1, 0, 2],
    truth: 'C’était l’inspecteur des impôts. Il a demandé si une lettre d’amour se déclarait. On lui a dit que c’était justement le principe.' },
  { id: 'moustache', title: 'La moustache abandonnée', img: 'histoires/moustache', ask: 'Une moustache, posée sur une pierre. Fausse, mais de très bonne qualité. Quelqu’un se cache au parc.',
    suspects: [{ name: 'L’acteur célèbre', trait: 'Il a une vraie moustache, assurée pour une fortune.' }, { name: 'Le magicien', trait: 'Il sème des cartes à jouer partout où il passe.' }, { name: 'L’enquêteur lui-même', trait: 'Il s’appelle Hippolyte, et il change souvent de sujet.' }, { name: 'La cantatrice', trait: 'Son parfum à la rose arrive toujours avant elle.' }],
    clues: ['La personne en avait besoin. Elle n’en a donc pas de vraie.', 'Autour de la pierre, pas une seule carte.', 'La moustache sent le café et le crayon taillé. Rien d’autre.'], out: [0, 1, 3],
    truth: 'C’était Hippolyte, l’enquêteur. Il enquêtait sur sa propre moustache depuis le début. Il range sa loupe, et il t’offre son chapeau.' },
]
/** Dans l'ordre où elles arrivent, celles de la montagne parmi les autres. La seizième referme la première série d'Hippolyte, puis vient la seconde. Une nouvelle affaire va toujours à la fin. */
const [HERE1, HERE2, HERE3] = LOCAL_CASES[WORLD_ID], [MORE1, MORE2, MORE3] = MORE_CASES
export const CASES: Case[] = [...COMMON.slice(0, 3), HERE1, ...COMMON.slice(3, 6), HERE2, MORE1, ...COMMON.slice(6, 9), HERE3, MORE2, MORE3, ...COMMON.slice(9), ...LATE_CASES]
/** Au canyon et sur l'île, un parc qui commence reçoit les mêmes dossiers dans un autre ordre, et d'abord un dossier du pays. La moustache ferme toujours la première série, la pantoufle ouvre la seconde, le cœur la referme. */
export const CASE_ORDER: Partial<Record<WorldId, string[]>> = {
  canyon: ['os', 'trophee', 'dore', 'pelle', 'chili', 'traces', 'lettre', 'guitare', 'rodeo', 'maillot', 'gants', 'antivol', 'cafe', 'panneau', 'gateau', 'moustache', 'pantoufle', 'drone', 'voix', 'oeuf', 'ourson', 'lanternes', 'fantome', 'coeur'],
  ile: ['bouteille', 'lettre', 'traces', 'antivol', 'coco', 'panneau', 'maillot', 'trophee', 'chapeau', 'gateau', 'guitare', 'dore', 'pelle', 'gants', 'cafe', 'moustache', 'pantoufle', 'ourson', 'fantome', 'voix', 'lanternes', 'oeuf', 'drone', 'coeur'],
}
const ORDERED = (CASE_ORDER[WORLD_ID] ?? []).flatMap((id) => CASES.filter((c) => c.id === id))
const K = 'enquete:'
const num = (s: GameState, k: string) => { const v = s.content.counters[K + k]; return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0 }
const put = (s: GameState, k: string, v: number) => { s.content.counters[K + k] = v }
export const casesSolved = (s: GameState) => num(s, 'resolues')
export const casesClosed = (s: GameState) => Math.min(CASES.length, num(s, 'closes'))
/** Les dossiers dans l'ordre de cette partie. Une partie qui avait déjà commencé ses enquêtes garde le sien. */
export const casesOf = (s: GameState) => ORDERED.length && num(s, 'ordre') ? ORDERED : CASES
export const isClosed = (s: GameState, c: Case) => casesOf(s).indexOf(c) < casesClosed(s)
/** Le nombre d'indices lus quand le joueur a trouvé le coupable, ou 0. */
export const solvedWith = (s: GameState, c: Case) => num(s, 'flair:' + c.id)
export interface OpenCase { file: Case; clues: number; gems: number; left: number }
/** L'affaire en cours et les indices déjà arrivés, ou rien. */
export function openCase(s: GameState): OpenCase | null {
  const from = num(s, 'debut'), file = casesOf(s)[num(s, 'closes')]
  if (!from || !file || s.totalDays < from) return null
  const clues = Math.min(3, s.totalDays - from + 1)
  return { file, clues, gems: MYSTERY_GEMS[clues - 1], left: Math.max(0, from + MYSTERY_DAYS - s.totalDays) }
}
function close(s: GameState) {
  put(s, 'closes', num(s, 'closes') + 1); put(s, 'debut', 0); put(s, 'repos', s.totalDays + MYSTERY_REST); put(s, 'jour', s.totalDays)
}
/** Personne ne l'a aidé : ce qu'il a fait en attendant, avant la vérité. */
export const CASE_ALONE = [
  'Hippolyte a trouvé tout seul.', 'Hippolyte a relu ses notes à l’endroit, et tout s’est éclairé.', 'Le coupable s’est lassé d’attendre, il est venu le dire.',
  'Hippolyte a posé la bonne question, par erreur.', 'Hippolyte a accusé trois personnes. La quatrième a rougi.', 'Un enfant a donné la réponse, contre une glace.',
]
export interface Verdict { right: boolean; gems: number; culprit: string; text: string; title: string }
export const culprit = (c: Case) => [0, 1, 2, 3].find((i) => !c.out.includes(i))!
/** L'ordre d'affichage : fixe pour une affaire, et le coupable passe par les quatre places d'une affaire à l'autre. */
export const lineUp = (c: Case) => {
  const place = Math.max(0, CASES.findIndex((x) => x.id === c.id)) * 7 + 2
  return [0, 1, 2, 3].map((i) => (culprit(c) + i + 40 - (place + (place >> 2)) % 4) % 4)
}
export function accuse(s: GameState, who: number): Verdict | null {
  const now = openCase(s)
  if (!now || !now.file.suspects[who]) return null
  const { file } = now, right = who === culprit(file), gems = right ? now.gems : 1
  s.gems += gems
  if (right) { count(s, K + 'resolues'); put(s, 'flair:' + file.id, now.clues) }
  addJournal(s, file.title, file.truth, file.img)
  close(s)
  return { right, gems, culprit: file.suspects[culprit(file)].name, text: file.truth, title: file.title }
}
/** Chaque matin : une affaire oubliée se dénoue, une nouvelle s'ouvre après quelques jours de calme. */
export function tickMystery(s: GameState) {
  if (num(s, 'debut')) {
    const now = openCase(s)
    if (now?.left) return
    if (now) {
      s.news.push({ title: inTurn(CASE_CLOSED, num(s, 'closes')), text: `« ${now.file.title} » : ${inTurn(CASE_ALONE, num(s, 'closes'))} ${now.file.truth}`, img: now.file.img, minor: true })
      addJournal(s, now.file.title, now.file.truth, now.file.img)
    }
    return close(s)
  }
  if (levelOf(s.xp) < MYSTERY_LEVEL || s.totalDays < Math.max(3, num(s, 'repos'))) return
  if (!num(s, 'closes')) put(s, 'ordre', 1)
  const next = casesOf(s)[num(s, 'closes')]
  if (!next) return
  put(s, 'debut', s.totalDays)
  s.news.push({ title: next.title, text: `${inTurn(CASE_OPENS, num(s, 'closes'))}${knowsWay(s) ? '.' : ' : Gestion, onglet Vie.'}`, img: MYSTERY_IMG, hint: !num(s, 'closes') })
}
