// Le Livre des Records Farfelus : on annonce la veille un record à battre, et jusqu'où on ose aller. Le notaire vient compter.
import type { GameState } from '../state'
import { levelOf } from '../data'
import { addJournal } from './state'

export interface Feat {
  id: string; name: string; img: string
  /** ce qui compte vraiment, avec l'objectif */
  goal: (t: string) => string
  unit?: string
  value: (s: GameState) => number
  /** objectif des trois paliers, calculé la veille */
  targets: (s: GameState) => number[]
  /** jugé à la fermeture, sinon dès que l'objectif est atteint */
  evening?: boolean
  /** heure limite */
  before?: number
  from?: (s: GameState) => number
  /** heure à partir de laquelle on compte (avec `from`) */
  after?: number
  win: string; lose: string
}
/** La meilleure des deux : la veille, ou la moyenne de la semaine (un jour d'orage ne rend pas le record facile). */
const usual = (s: GameState, last: number, week: (d: GameState['history'][number]) => number) => {
  const h = s.history.slice(-7)
  return Math.max(last, h.reduce((a, d) => a + week(d), 0) / Math.max(1, h.length))
}
const ladder = (base: number, step: number, min: number) => [1.1, 1.3, 1.55].map((k, i) => Math.max(min + i * step, Math.ceil((base * k) / step) * step))
const share = (s: GameState, k: 'services' | 'forfaits') => { const d = s.lastDay!; return d[k] / Math.max(1, d.forfaits + d.services) }
const works = (s: GameState) =>
  Object.values(s.pistes).reduce((a, p) => a + p.slots.filter(Boolean).length + p.lv.reduce((x, y) => x + y, 0), 0) +
  Object.values(s.buildings).reduce((a, b) => a + Object.values(b.levels).reduce((x, y) => x + y, 0), 0)
const greetings = (s: GameState) => s.content.counters.saluts ?? 0
const glides = (s: GameState) => s.content.counters['roue-descentes'] ?? 0
/** Ce qui s'est passé depuis que le notaire compte. */
const sinceStart = (s: GameState, f: (s: GameState) => number) => Math.max(0, f(s) - (s.content.counters[K + 'de'] ?? f(s)))
const ridersBase = (s: GameState) => usual(s, s.lastDay!.riders, (d) => d.riders)
const cash = (s: GameState) => usual(s, s.lastDay!.forfaits + s.lastDay!.services, (d) => d.revenue)

export const FEATS: Feat[] = [
  { id: 'tutu', name: 'La plus longue file de tutus', img: 'histoires/tutu', goal: (t) => `Accueillir ${t} riders dans la journée`, value: (s) => s.today.riders, targets: (s) => ladder(ridersBase(s), 1, 12), win: 'Le notaire a compté les tutus un par un. Puis il a demandé s’il en restait un à sa taille.', lose: 'Il manquait des tutus. Le magasin de danse du village présente ses excuses.' },
  { id: 'pyjama', name: 'La plus grande descente en pyjama', img: 'histoires/aurore', before: 12 * 60, goal: (t) => `Accueillir ${t} riders avant midi`, value: (s) => s.today.riders, targets: (s) => ladder(ridersBase(s) * 0.42, 1, 6), win: 'Tous en pyjama, dont un à rayures avec un numéro de dossard. Le record tient, les bretelles aussi.', lose: 'À midi pile, tout le monde s’était habillé. Le règlement est formel sur les boutons.' },
  { id: 'gouter', name: 'Le goûter le plus long du monde', img: 'histoires/surplus', unit: '€', goal: (t) => `Encaisser ${t} dans les services`, value: (s) => s.today.services, targets: (s) => ladder(cash(s) * share(s, 'services'), 10, 100), win: 'Le goûter a commencé avant midi et personne n’a trouvé la fin. Le notaire a repris deux fois du dessert, par souci de vérification.', lose: 'Le goûter s’est arrêté faute d’appétit. Un seul homme a continué, mais seul, cela s’appelle un repas.' },
  { id: 'billet', name: 'Le plus long rouleau de billets', img: 'histoires/file', unit: '€', goal: (t) => `Vendre pour ${t} de forfaits`, value: (s) => s.today.forfaits, targets: (s) => ladder(cash(s) * share(s, 'forfaits'), 10, 100), win: 'Déroulé, le rouleau de la caisse va jusqu’au premier virage. Il a fallu le ré-enrouler. Personne ne s’est porté volontaire.', lose: 'Le rouleau s’arrête devant les toilettes. Ce n’est pas la fin qu’on espérait.' },
  { id: 'sourire', name: 'Le plus grand sourire collectif', img: 'histoires/victoire', unit: '%', evening: true, goal: (t) => `Finir la journée avec ${t} de satisfaction moyenne`, value: (s) => average(s), targets: (s) => { const b = Math.max(50, Math.min(86, s.lastDay!.satisfaction)); return [b + 2, b + 4, b + 7].map(Math.round) }, win: 'Mesuré bout à bout, le sourire fait quarante et un mètres. Le dentiste du village a demandé une photo.', lose: 'Le sourire était large, mais pas homologué : deux personnes pensaient à leur lundi.' },
  { id: 'peigne', name: 'La montagne la mieux coiffée', img: 'histoires/ornieres', unit: '%', evening: true, goal: (t) => `Garder toutes les pistes au-dessus de ${t} d’état jusqu’au soir`, value: (s) => Math.floor(Math.min(...Object.values(s.pistes).filter((p) => p.open).map((p) => p.cond))), targets: () => [70, 80, 90], win: 'Le notaire a passé un peigne sur la piste. Il est ressorti propre. Le peigne, pas le notaire.', lose: 'Un épi rebelle, au troisième virage. Il était pourtant plaqué ce matin.' },
  { id: 'pelle', name: 'Le plus grand ballet de pelles', img: 'histoires/pelle', from: works, goal: (t) => `Faire ${t} travaux : éléments, renforts ou améliorations`, value: (s) => Math.max(0, works(s) - (s.content.counters[K + 'de'] ?? 0)), targets: () => [3, 6, 10], win: 'Douze pelles levées ensemble, en musique. On n’avait rien vu d’aussi beau depuis l’arrivée de la mini-pelle.', lose: 'Le ballet s’est arrêté à l’entracte. Les pelles demandent une loge.' },
  { id: 'coffre', name: 'Le coffre le plus lourd jamais soulevé', img: 'histoires/trophee', unit: '€', goal: (t) => `Encaisser ${t} dans la journée, tout compris`, value: (s) => s.today.forfaits + s.today.services, targets: (s) => ladder(cash(s), 10, 250), win: 'Il a fallu quatre personnes et un encouragement. Le notaire a soulevé le stylo, c’était sa part.', lose: 'Le coffre s’est soulevé d’une seule main. L’assistance a applaudi, par politesse.' },
  // Un nouveau record va toujours à la fin : la sauvegarde garde sa place dans la liste.
  { id: 'reveil', name: 'Le réveil le plus matinal du monde', img: 'histoires/cafetiere', before: 11 * 60, unit: '€', goal: (t) => `Vendre pour ${t} de forfaits avant 11 h`, value: (s) => s.today.forfaits, targets: (s) => ladder(cash(s) * share(s, 'forfaits') * 0.2, 10, 40), win: 'Le coq du village a déposé une réclamation. On lui a offert un forfait saison.', lose: 'À onze heures, la moitié des riders cherchait encore sa deuxième chaussette.' },
  { id: 'brunch', name: 'Le brunch le plus déraisonnable', img: 'histoires/banquet', before: 13 * 60, unit: '€', goal: (t) => `Encaisser ${t} dans les services avant 13 h`, value: (s) => s.today.services, targets: (s) => ladder(cash(s) * share(s, 'services') * 0.23, 10, 30), win: 'Entre le petit déjeuner et le déjeuner, ils ont trouvé la place d’un troisième repas. Le notaire a demandé son nom, pour le dossier.', lose: 'Le brunch est arrivé trop tard. Juridiquement, c’était un déjeuner.' },
  { id: 'poignee', name: 'La plus longue série de bonjours', img: 'histoires/duo', from: greetings, goal: (t) => `Saluer ${t} riders différents en les touchant sur la carte`, value: (s) => sinceStart(s, greetings), targets: () => [8, 18, 35], win: 'Tout le monde a été salué, y compris un épouvantail très poli. Le notaire l’a retiré du total.', lose: 'La main était tendue, mais les riders passaient trop vite. Un sapin a été salué trois fois.' },
  { id: 'sagesse', name: 'La plus grande leçon du monde', img: 'histoires/scolaire', unit: 'XP', goal: (t) => `Gagner ${t} dans la journée`, value: (s) => Math.floor(s.today.xp), targets: (s) => ladder(s.lastDay!.xp, 10, 60), win: 'Tout le parc a appris quelque chose. Même le notaire : il sait maintenant freiner.', lose: 'Au fond de la classe, quelqu’un dormait. Il s’agissait du professeur.' },
  { id: 'grasse', name: 'La plus belle grasse matinée', img: 'histoires/sieste', after: 15 * 60, from: (s) => s.today.riders, goal: (t) => `Accueillir ${t} riders après 15 h`, value: (s) => sinceStart(s, (x) => x.today.riders), targets: (s) => ladder(ridersBase(s) * 0.2, 1, 4), win: 'Ils sont arrivés à quinze heures en demandant si c’était encore le matin. Le notaire a répondu « juridiquement, non ».', lose: 'Les vrais champions de la grasse matinée ne se sont pas levés du tout. Ils sont hors concours.' },
  { id: 'midi', name: 'Le plus grand pique-nique sur selle', img: 'histoires/piqueselle', after: 12 * 60, before: 13 * 60, from: (s) => s.today.riders, goal: (t) => `Accueillir ${t} riders entre midi et 13 h`, value: (s) => sinceStart(s, (x) => x.today.riders), targets: (s) => ladder(ridersBase(s) * 0.085, 1, 2), win: 'Ils ont roulé la bouche pleine, une main sur le guidon, l’autre sur le sandwich. Le notaire a compté les cornichons à part.', lose: 'À midi, tout le monde était à table. Comme des gens normaux. C’est une déception.' },
  { id: 'diner', name: 'Le goûter qui devient un dîner', img: 'histoires/burgers', after: 16 * 60, from: (s) => s.today.services, unit: '€', goal: (t) => `Encaisser ${t} dans les services après 16 h`, value: (s) => sinceStart(s, (x) => x.today.services), targets: (s) => ladder(cash(s) * share(s, 'services') * 0.41, 10, 60), win: 'Personne n’a su dire à quel moment la crêpe était devenue une soupe. Le notaire a repris des deux, pour être impartial.', lose: 'Le goûter est resté un goûter. Il a même été raisonnable.' },
  { id: 'panier', name: 'Les poches les plus légères', img: 'histoires/inventaire', evening: true, unit: '€', goal: (t) => `Encaisser ${t} par rider en moyenne sur la journée`, value: (s) => (s.today.riders ? Math.floor((s.today.forfaits + s.today.services) / s.today.riders) : 0), targets: (s) => { const b = cash(s) / Math.max(1, ridersBase(s)); return [1.02, 1.12, 1.25].map((k, i) => Math.max(5 + i, Math.ceil(b * k) + i)) }, win: 'Tout le monde est reparti avec un souvenir, une crêpe et un porte-clés. Le notaire a trois porte-clés. Il ne s’explique pas le troisième.', lose: 'Les visiteurs ont surtout regardé. Regarder est gratuit, le notaire a vérifié.' },
  { id: 'roue', name: 'La plus longue journée sans pédaler', img: 'histoires/chaises', from: glides, goal: (t) => `Faire ${t} descentes en Roue libre dans la journée`, value: (s) => sinceStart(s, glides), targets: () => [3, 6, 10], win: 'Les pédales n’ont pas servi une seule fois. Elles ont demandé leur journée, le notaire la leur a accordée.', lose: 'Quelqu’un a donné un petit coup de pédale. Personne n’a rien dit, mais le notaire l’a entendu.' },
]
export const DARES = ['Prudent', 'Culotté', 'Déraisonnable'] as const
/** Total de gemmes d'un record au palier atteint : faire mieux ne verse que la différence. */
export const FEAT_GEMS = [3, 7, 12]
export const FEAT_LEVEL = 4
const K = 'farfelu:'

export const average = (s: GameState) => (s.today.visits ? Math.round(s.today.satisfaction / s.today.visits) : 0)
const read = (s: GameState, k: string) => { const n = s.content.counters[K + k]; return Number.isFinite(n) ? n : 0 }
/** 0 : jamais homologué, puis 1 à 3. */
export const featRank = (s: GameState, id: string) => Math.max(0, Math.min(3, Math.floor(read(s, 'fait-' + id))))
export const featsDone = (s: GameState) => FEATS.filter((f) => featRank(s, f.id) > 0).length
export const featsOpen = (s: GameState) => levelOf(s.xp) >= FEAT_LEVEL && s.history.length >= 3 && !!s.lastDay
export const amount = (f: Feat, n: number) => (f.unit ? `${Math.round(n).toLocaleString('fr-FR')} ${f.unit}` : String(n))

/** Le carnet du notaire : une ligne de plus à chaque record homologué. La dernière sert aussi pour la suite. */
export const NOTARY = [
  'Un premier record. J’ai acheté un carnet. Un seul devrait suffire.',
  'Deux records. On m’a offert une casquette du parc. Je la porte à l’envers, par neutralité.',
  'Trois. À l’étude, on me demande où je passe mes après-midi. J’ai répondu : « En constat. »',
  'Quatre. J’ai taillé mon crayon des deux côtés. C’est une première dans la profession.',
  'Cinq. Un confrère prétend que tout cela n’a aucune valeur. Je lui ai envoyé une photo des tutus.',
  'Six. J’ai rêvé que je comptais des riders pour m’endormir. Je me suis réveillé pour noter le total.',
  'Sept. Ma mère a découpé l’article. Pour mon diplôme, elle avait seulement dit « bien ».',
  'Huit. Le premier carnet est plein. J’ai pris le même, avec un vélo sur la couverture.',
  'Neuf. On m’a proposé de tenter un record moi-même. J’ai refusé fermement. J’y pense depuis.',
  'Dix. J’ai compté jusqu’à dix sans crayon. Le public a retenu son souffle, et moi aussi.',
  'Onze. Un visiteur m’a demandé un autographe. J’ai signé en bas à droite, avec la mention « lu et approuvé ».',
  'Douze. Une douzaine, comme les œufs. J’en prends grand soin, et je les compte tous les soirs.',
  'Treize. Je ne suis pas superstitieux. J’ai tout de même recompté le douzième.',
  'Quatorze. L’étude ouvre désormais à dix heures. Les héritiers comprennent très bien.',
  'Quinze. J’ai proposé à l’ordre des notaires une tenue avec genouillères. La commission réfléchit.',
  'Seize. Il ne reste presque rien à battre. J’ai demandé qu’on invente quelque chose, vite.',
  'Dix-sept. Tout est homologué. J’ai fermé le carnet, je l’ai rouvert, et j’ai écrit : « Merci. » Trois exemplaires.',
]
export const notaryNote = (s: GameState) => { const n = featsDone(s); return n ? NOTARY[Math.min(n, NOTARY.length) - 1] : '' }

/** La tentative annoncée : pour demain, ou en cours aujourd'hui. */
export function attempt(s: GameState) {
  const f = FEATS[read(s, 'no') - 1], day = read(s, 'jour')
  if (!f || day < s.totalDays) return null
  const dare = Math.max(0, Math.min(2, Math.floor(read(s, 'palier'))))
  return { feat: f, dare, target: Math.max(1, read(s, 'but')), today: day === s.totalDays }
}
export function announce(s: GameState, id: string, dare: number): boolean {
  const i = FEATS.findIndex((f) => f.id === id), f = FEATS[i]
  if (!f || !FEAT_GEMS[dare] || !featsOpen(s) || attempt(s)?.today || featRank(s, id) > dare) return false
  Object.assign(s.content.counters, { [K + 'no']: i + 1, [K + 'jour']: s.totalDays + 1, [K + 'palier']: dare, [K + 'but']: f.targets(s)[dare] })
  delete s.content.counters[K + 'de']
  return true
}
export const cancelFeat = (s: GameState) => { if (!attempt(s)?.today) s.content.counters[K + 'no'] = 0 }

function settle(s: GameState, f: Feat, dare: number, won: boolean) {
  const c = s.content.counters
  c[K + 'no'] = 0
  if (!won) {
    s.news.push({ title: 'Record manqué, de peu', text: `${f.name} : ${f.lose} Tu peux retenter quand tu veux.`, img: f.img, minor: true })
    return
  }
  const gems = FEAT_GEMS[dare] - (FEAT_GEMS[featRank(s, f.id) - 1] ?? 0)
  c[K + 'fait-' + f.id] = dare + 1
  s.gems += gems
  s.news.push({ title: 'Record homologué !', text: `${f.name}. ${f.win} +${gems} gemmes.`, img: f.img })
  addJournal(s, `Record : ${f.name.charAt(0).toLowerCase()}${f.name.slice(1)}`, f.win, f.img)
}
/** Appelé pendant la journée, puis deux fois à la fermeture : `soir` juge l'état du parc, `nuit` compte aussi les recettes de la nuit. */
export function checkFeat(s: GameState, end?: 'soir' | 'nuit') {
  if (!read(s, 'no')) return
  const a = attempt(s)
  if (!a?.today || (!end && s.dayOver > 0)) return
  const { feat: f, dare, target } = a
  if (f.from && s.time >= (f.after ?? 0) && s.content.counters[K + 'de'] === undefined) s.content.counters[K + 'de'] = f.from(s)
  const late = !!f.before && s.time >= f.before
  const won = !late && f.value(s) >= target
  if (f.evening ? end === 'soir' : won || late || end === 'nuit') settle(s, f, dare, won)
}
