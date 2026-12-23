// Le projet du mois : un but à moyen terme, tiré au début de chaque mois d'après ce que le parc sait déjà faire.
// Tout tient dans quatre compteurs : le mois en cours, le projet choisi, le point de départ et le but.
import { BUILDINGS, SEASON_DAYS, type BuildingId } from '../data'
import { ELEMENT_MAX } from '../progress'
import { expectedRiders, isBuilt, monthIndex } from '../sim'
import type { GameState } from '../state'
import { wellTold } from './askers'
import { CRAFT_TOTAL } from './crafts'
import { EXCUSES, excusesHeard } from './excuses'
import { GOAL_DONE } from './headlines'
import { GROUP_PHOTOS, groupPhotos } from './groupPhoto'
import { toursDone } from './memoirs'
import { MORE_MONTHS } from './monthGoals2'
import { currentPupil, lessonsDone } from './pupils'
import { REGULARS, chaptersOf } from './regulars'
import { inTurn } from './returning'

export const MONTH_GEMS = 5
/** Une journée réussie, pour le projet « bonne humeur ». */
export const GOOD_DAY = 80
const MONTH = 'projet-mois', KIND = 'projet-genre', FROM = 'projet-depart', GOAL = 'projet-but', PAID = 'projet-paye', SEEN = 'projet-vu-', TIMES = 'projet-fois-'

interface Kind {
  id: string; name: string; ask: (n: number) => string
  /** pourquoi on s'y met, puis ce qu'on en dit une fois fait : deux versions ici, quatre dans monthGoals2.ts */
  why: [string, string]; done: [string, string]
  when?: (s: GameState) => boolean
  goal: (s: GameState, days: number) => number
  /** une valeur qui ne fait que monter ; `from` : la valeur au départ */
  value: (s: GameState, from: number) => number
  start?: (s: GameState) => number
}
const sum = (l: number[]) => l.reduce((a, b) => a + b, 0)
const upgrades = (s: GameState) => sum(Object.values(s.buildings).flatMap((b) => Object.values(b.levels)))
const elements = (s: GameState) => sum(Object.values(s.pistes).flatMap((p) => p.slots.map((e, i) => (e ? 1 + (p.lv[i] ?? 0) : 0))))
/** Ce qu'il reste à améliorer ou à renforcer : un parc presque fini ne reçoit pas un projet impossible. */
const upgradesLeft = (s: GameState) => sum((Object.keys(BUILDINGS) as BuildingId[]).filter((b) => isBuilt(s, b))
  .flatMap((b) => BUILDINGS[b].upgrades.map((u) => u.costs.length - s.buildings[b].levels[u.id])))
const elementsLeft = (s: GameState) => sum(Object.values(s.pistes).filter((p) => p.open).map((p) => p.slots.length * (1 + ELEMENT_MAX))) - elements(s)
const chapters = (s: GameState) => sum(REGULARS.map((x) => Math.min(chaptersOf(s, x.id), x.chapters.length)))
const allChapters = sum(REGULARS.map((x) => x.chapters.length))
const photos = (s: GameState) => sum(Object.keys(GROUP_PHOTOS).map((id) => groupPhotos(s, id)))
const count = (s: GameState, k: string) => { const v = s.content.counters[k]; return Number.isFinite(v) ? v : 0 }
const crafts = (s: GameState) => sum(Object.values(CRAFT_TOTAL).map((total) => total(s)))
const usualDay = (s: GameState) => { const h = s.history.slice(-7); return h.length ? sum(h.map((d) => d.revenue)) / h.length : 0 }
/** L'ordre compte, la sauvegarde garde un rang : tout nouveau projet va à la fin. */
export const MONTH_KINDS: Kind[] = [
  { id: 'visiteurs', name: 'Remplir le parc', ask: (n) => `Accueille ${n.toLocaleString('fr-FR')} riders avant la fin du mois`,
    why: ['Maurice a préparé un carnet neuf. Il voudrait le finir.', 'Le marchand de sandwichs a commandé double, sur un pressentiment.'],
    done: ['Le carnet est plein. Maurice a écrit les derniers dans la marge.', 'Plus un sandwich. Le marchand parle de ses pressentiments à tout le monde.'],
    goal: (s, days) => Math.max(20, Math.round((expectedRiders(s) * days * 0.9) / 10) * 10), value: (s) => s.stats.riders },
  { id: 'travaux', name: 'Le mois des travaux', ask: (n) => `Fais ${n} améliorations de bâtiments`,
    why: ['Il y a une liste sur le frigo. Elle date de l’ouverture.', 'Le menuisier est libre ce mois-ci. Cela n’arrive jamais, il faut en profiter.'],
    done: ['La liste est barrée jusqu’en bas. Quelqu’un en a déjà commencé une autre.', 'Le menuisier a rangé son crayon derrière l’oreille. C’est sa façon d’applaudir.'],
    when: (s) => upgradesLeft(s) >= 20, goal: () => 10, value: upgrades },
  { id: 'terre', name: 'Les mains dans la terre', ask: (n) => `Pose ou renforce ${n} éléments de piste`,
    why: ['Les pelles s’ennuient, et cela s’entend.', 'On a livré un tas de terre. Personne ne sait qui l’a commandé, mais il est très beau.'],
    done: ['Les pelles sont usées, les pistes sont neuves. C’est le bon sens.', 'Le tas de terre a disparu. Il est maintenant sous les roues de tout le monde.'],
    when: (s) => elementsLeft(s) >= 8, goal: () => 4, value: elements },
  { id: 'humeur', name: 'Le mois des sourires', ask: (n) => `Termine ${n} journées à ${GOOD_DAY} % de satisfaction`,
    why: ['Un visiteur a dit « pas mal ». On vise mieux que pas mal.', 'Le livre d’or a trois pages collées. On soupçonne une critique.'],
    done: ['Même les gens qui râlent toujours ont cherché leurs mots.', 'On a décollé les pages. C’était une recette de tarte, et un merci.'],
    when: (s) => s.reputation >= 65, goal: () => 3, start: (s) => s.totalDays, value: (s, from) => from + s.history.filter((h) => h.day >= from && h.sat >= GOOD_DAY).length },
  { id: 'tours', name: 'Faire le tour, et le refaire', ask: (n) => `Termine ${n} tours du parc`,
    why: ['Papi Roger dit qu’on ne connaît un endroit qu’à la deuxième visite.', 'Il paraît que des choses changent dès qu’on a le dos tourné. À vérifier.'],
    done: ['Papi Roger demande maintenant s’il y a un troisième tour.', 'Tout a été vérifié. Les choses ont bien changé, et en mieux.'],
    when: (s) => toursDone(s) > 0, goal: () => 2, value: toursDone },
  { id: 'course', name: 'Sortir les dossards', ask: (n) => `Organise ${n} course${n > 1 ? 's' : ''}`,
    why: ['Les dossards sont repassés. Il serait dommage de les froisser pour rien.', 'La ligne d’arrivée est repeinte. Elle attend que quelqu’un la franchisse.'],
    done: ['Les dossards sont froissés, boueux et signés. Mission accomplie.', 'La peinture porte des traces de pneus. Elle est enfin finie.'],
    when: (s) => s.stats.races > 0, goal: () => 1, value: (s) => s.stats.races },
  { id: 'groupes', name: 'La table est mise', ask: (n) => `Rends ${n} groupes heureux`,
    why: ['On a ressorti la grande nappe. Il faut du monde autour.', 'Un car a klaxonné deux fois en passant. C’était peut-être une question.'],
    done: ['La grande nappe est au lavage. C’est le signe d’un bon mois.', 'Le chauffeur du car connaît maintenant ton prénom, et la carte du café.'],
    when: (s) => s.stats.groups >= 2, goal: () => 2, value: (s) => s.stats.groups },
  { id: 'reponses', name: 'Bien renseigner', ask: (n) => `Renseigne bien ${n} visiteurs`,
    why: ['Quelqu’un cherche les toilettes depuis mardi.', 'Un visiteur tourne autour du plan depuis dix minutes. Le plan aussi commence à douter.'],
    done: ['Tout le monde sait où aller. Le panneau se sent un peu inutile.', 'On a offert un plan à chacun. Ils le gardent en souvenir, ils n’en ont plus besoin.'],
    when: (s) => wellTold(s) > 0, goal: () => 2, value: wellTold },
  { id: 'habitues', name: 'Prendre des nouvelles', ask: (n) => `Écoute ${n} chapitres des habitués, un cœur au-dessus de la tête`,
    why: ['Ils viennent tous les jours. On connaît leur vélo, pas encore leur histoire.', 'Quelqu’un a commencé une phrase lundi. Il manque toujours la fin.'],
    done: ['On sait maintenant pourquoi il regarde toujours la barrière.', 'La phrase est finie. Elle était très belle, avec un canard dedans.'],
    when: (s) => chapters(s) > 0 && allChapters - chapters(s) >= 4, goal: () => 2, value: chapters },
  { id: 'excuses', name: 'Relever, puis écouter', ask: (n) => `Écoute ${n} excuses de riders tombés`,
    why: ['Personne ne tombe jamais par sa faute. On aimerait vérifier.', 'Un buisson est accusé de tout. Il mérite un procès équitable.'],
    done: ['Verdict : le soleil, une mouche et un caillou mal élevé.', 'Le buisson est innocenté. Il a reçu un petit panneau à son nom.'],
    when: (s) => excusesHeard(s) > 0 && EXCUSES.length - excusesHeard(s) >= 6, goal: () => 3, value: excusesHeard },
  { id: 'photos', name: 'Souriez, tous !', ask: (n) => `Prends ${n} photos de groupe, un sourire au-dessus de la tête`,
    why: ['Il reste un clou vide au mur de l’accueil. Il commence à se vexer.', 'Irma a nettoyé son objectif deux fois. Elle attend un prétexte.'],
    done: ['Le clou tient un cadre. Il se tient plus droit, lui aussi.', 'Tout le monde a les yeux ouverts, sauf un. Il y en a toujours un.'],
    when: (s) => photos(s) > 0 && Object.keys(GROUP_PHOTOS).length * 3 - photos(s) >= 18, goal: () => 2, value: photos },
  { id: 'bonjour', name: 'Un mot pour chacun', ask: (n) => `Dis bonjour à ${n} riders : touche-les sur la carte`,
    why: ['Un rider a dit bonjour à une poubelle, faute de mieux. Il faut réagir.', 'Quelqu’un a compté : trois casques sur quatre repartent sans un mot.'],
    done: ['La poubelle ne reçoit plus de bonjour. Elle le prend assez bien.', 'Tout le monde a eu son mot. Certains en ont redemandé.'],
    goal: () => 25, value: (s) => count(s, 'saluts') },
  { id: 'metiers', name: 'Mettre la main à la pâte', ask: (n) => `Réussis ${n} gestes dans les activités du jour (Gestion, onglet Vie)`,
    why: ['L’équipe a posé un tablier sur ta chaise. Le message est assez clair.', 'Quelqu’un a demandé ce que tu sais faire de tes mains. Bonne question.'],
    done: ['Le tablier a des taches. L’équipe les regarde avec respect.', 'Tes mains ont répondu. Il a fallu les savonner deux fois.'],
    when: (s) => (Object.keys(CRAFT_TOTAL) as BuildingId[]).some((b) => isBuilt(s, b)), goal: () => 6, value: crafts },
  { id: 'recette', name: 'Faire chanter la caisse', ask: (n) => `Encaisse ${n.toLocaleString('fr-FR')} € avant la fin du mois`,
    why: ['La caisse fait un petit bruit triste quand on l’ouvre. Il y a de l’écho.', 'Le tiroir des pièces de deux euros contient un bouton et une vis.'],
    done: ['La caisse ferme mal. Il y a trop de monde dedans.', 'Le bouton et la vis ont dû déménager. Ils manquaient de place.'],
    when: (s) => s.history.length >= 3 && usualDay(s) >= 50, goal: (s, days) => Math.round((usualDay(s) * days) / 50) * 50, value: (s) => s.stats.revenue },
  { id: 'cours', name: 'Passer le savoir', ask: (n) => `Donne ${n > 1 ? `${n} cours` : 'un cours'} à ton élève (Gestion, onglet Vie)`,
    why: ['Ton élève a une question. Puis une autre. Puis une sur la première.', 'Un casque attend devant l’école. Il y a quelqu’un dessous, très droit.'],
    done: ['Ton élève a une réponse. Il en reste assez pour ses parents.', 'Le casque est reparti un peu plus haut qu’à l’arrivée.'],
    when: (s) => !!currentPupil(s), goal: () => 1, value: lessonsDone },
  { id: 'decisions', name: 'Trancher', ask: (n) => `Prends ${n > 1 ? `${n} décisions` : 'une décision'} dans une histoire du parc`,
    why: ['Deux personnes attendent ton avis. Elles attendent chacune le contraire.', 'La phrase « on verra » a été dite onze fois cette semaine.'],
    done: ['Une personne est ravie. L’autre a trouvé que c’était bien expliqué.', '« On verra » est au repos. On a vu.'],
    when: (s) => count(s, 'decisions') >= 3, goal: () => 1, value: (s) => count(s, 'decisions') },
]

const read = (s: GameState, k: string) => { const v = s.content.counters[k]; return Number.isFinite(v) ? v : -1 }
const monthKey = (s: GameState) => s.prestige.count * 10_000 + s.year * 7 + monthIndex(s)
/** Les jours qui restent dans le mois, aujourd'hui compris. */
export function daysLeft(s: GameState): number {
  let n = 1
  while (s.day + n <= SEASON_DAYS && monthIndex({ ...s, day: s.day + n }) === monthIndex(s)) n++
  return n
}

export function monthGoal(s: GameState) {
  const k = MONTH_KINDS[read(s, KIND)], goal = read(s, GOAL), from = read(s, FROM)
  if (!k || goal <= 0 || from < 0) return null
  // compté par projet : compté par mois, le tour des versions pouvait tomber en cadence avec celui des projets et redire toujours la même
  const n = read(s, TIMES + MONTH_KINDS.indexOf(k)) - 1, more = MORE_MONTHS[k.id]
  const value = Math.min(goal, Math.max(0, k.value(s, from) - from))
  return { id: k.id, name: k.name, ask: k.ask(goal), why: inTurn([...k.why, ...more.why], n), done: inTurn([...k.done, ...more.done], n), goal, value, reached: value >= goal, paid: read(s, PAID) === read(s, MONTH) }
}
export const monthGoalReady = (s: GameState) => { const g = monthGoal(s); return !!g && g.reached && !g.paid }
export function claimMonthGoal(s: GameState): number {
  if (!monthGoalReady(s)) return 0
  s.content.counters[PAID] = read(s, MONTH)
  s.content.counters.projets = Math.max(0, read(s, 'projets')) + 1
  s.gems += MONTH_GEMS
  return MONTH_GEMS
}

/** Chaque matin : au changement de mois, on règle un projet fini mais oublié, puis on en choisit un autre. */
export function startMonthGoal(s: GameState) {
  const key = monthKey(s), c = s.content.counters
  if (read(s, MONTH) === key) return
  const old = monthGoal(s)
  if (old && claimMonthGoal(s)) s.news.push({ title: inTurn(GOAL_DONE, read(s, TIMES + read(s, KIND)) + read(s, KIND) - 1).replace('{x}', old.name), text: `${old.done} +${MONTH_GEMS} gemmes.`, img: 'ico-objectifs' })
  const last = read(s, KIND)
  // remplir le parc reste toujours possible : la liste peut donc être vide, jamais le projet
  const list = MONTH_KINDS.map((k, i) => ({ k, i })).filter(({ k, i }) => i !== last && (!k.when || k.when(s)))
  // le projet laissé de côté depuis le plus longtemps ; à égalité, le mois départage
  const from = list.length ? Math.abs(key) % list.length : 0
  const { k, i } = [...list.slice(from), ...list.slice(0, from)].reduce<{ k: Kind; i: number } | undefined>((a, x) => (!a || read(s, SEEN + x.i) < read(s, SEEN + a.i) ? x : a), undefined) ?? { k: MONTH_KINDS[0], i: 0 }
  c[SEEN + i] = s.totalDays
  c[TIMES + i] = Math.max(0, read(s, TIMES + i)) + 1
  c[MONTH] = key
  c[KIND] = i
  c[FROM] = k.start ? k.start(s) : k.value(s, 0)
  c[GOAL] = k.goal(s, daysLeft(s))
}
