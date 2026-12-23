// Le duel contre Mega Ride : une semaine pour faire mieux que le parc voisin, sur cinq terrains à tour de rôle.
// Mega Ride copie chaque jour ce que le parc a fait la veille, plus ou moins bien : on le bat en progressant.
import { DUEL_DOWN, DUEL_UP } from './headlines'
import type { GameState } from '../state'
import { parkLevel } from '../sim'
import { FRIEND_BOASTS, FRIEND_GEMS, FRIEND_LOST, FRIEND_REST, FRIEND_WON } from './friendly'
import { PLOY_CUT, foiled } from './ploys'
import { MORE_BOASTS, MORE_LOST, inTurn } from './returning'
import { addJournal, count, knowsWay, spoken } from './state'

export const DUEL_DAYS = 7
export const DUEL_REST = 2 // jours de calme entre deux duels
export const DUEL_WINS = 8 // victoires pour refermer la rivalité
export const DUEL_GEMS = 3
export const DUEL_FINAL_GEMS = 25

export const DUEL_KINDS = [
  { id: 'riders', name: 'la foule', rule: 'Accueille plus de riders que lui en sept jours.', boast: 'Une semaine, nos deux parkings, et on compte les voitures. J’ai acheté un compteur.' },
  { id: 'sat', name: 'le sourire', rule: 'Garde une meilleure satisfaction moyenne que lui pendant sept jours.', boast: 'Cette semaine, on compare les sourires. Les miens sont fournis avec le forfait Premium.' },
  { id: 'revenue', name: 'la caisse', rule: 'Encaisse plus que lui en sept jours.', boast: 'À la fin de la semaine, celui qui a la plus petite recette appelle l’autre « patron ».' },
  { id: 'panier', name: 'les petits plaisirs', rule: 'Fais mieux que lui en recette par visiteur, en moyenne sur sept jours.', boast: 'Peu importe combien ils sont. Ce qui compte, c’est ce qu’ils s’offrent. Chez moi, même les toilettes ont une boutique.' },
  { id: 'pic', name: 'le grand jour', rule: 'Réussis une plus grosse journée que la sienne, en nombre de riders, d’ici sept jours.', boast: 'Une seule journée compte : la meilleure. J’ai déjà choisi la mienne. Je l’ai entourée en doré.' },
] as const

/** Une carte postale par victoire : le ton change à mesure qu'il perd. */
export const DUEL_WON = [
  'Le compteur devait être mal réglé. J’en commande un autre.',
  'Bon. Mon équipe demande où tu achètes ton café. Je leur ai dit que ce n’était pas le sujet. Est-ce que c’est le sujet ?',
  'J’ai agrandi l’écran géant. Les gens l’ont regardé, puis ils sont allés rouler chez toi.',
  'Je suis venu voir, incognito. Ton gérant à la caisse m’a dit « bonjour, monsieur le directeur ».',
  'J’ai fait la piste bleue. Trois fois. C’était de l’espionnage, naturellement.',
  'Mes shapers ont pris des notes chez toi. Leur rapport tient en une ligne : « Ils font attention. »',
  'J’ai éteint l’écran géant hier soir. On entendait les grillons. Personne n’est parti.',
  'Huit défaites. J’ai encadré la dernière. Viens dimanche, je sers les burgers. J’ai enlevé les lasers et gardé les virages. Ton ami d’en face.',
]
export const DUEL_LOST = [
  'Victoire de Mega Ride ! J’ai fait imprimer des tee-shirts. Je t’en envoie un, taille « perdant ».',
  'Encore gagné. L’écran géant diffuse ton score en boucle. Avec de la musique.',
  'Gagné. Entre nous, j’étais inquiet jusqu’à jeudi.',
  'Je gagne, et mon équipe a applaudi poliment. Reviens plus fort, c’est moins drôle sinon.',
  'Victoire serrée. J’ai mal dormi toute la semaine. Toi aussi, j’espère.',
  ...MORE_LOST,
]

export interface Duel { kind: number; from: number; day: number; score: number; rival: number }
const IMG = 'histoires/directeur'
const num = (s: GameState, key: string) => {
  const v = s.content.counters['duel:' + key]
  return Number.isFinite(v) ? v : 0
}
const set = (s: GameState, key: string, v: number) => { s.content.counters['duel:' + key] = v }

export const duelWins = (s: GameState) => num(s, 'gagnes')
export const duelLosses = (s: GameState) => num(s, 'perdus')
/** La rivalité est finie : les matchs deviennent amicaux, et se comptent à part. */
export const friendly = (s: GameState) => duelWins(s) >= DUEL_WINS
export const friendWins = (s: GameState) => num(s, 'amis-gagnes')
export const friendLosses = (s: GameState) => num(s, 'amis-perdus')
const played = (s: GameState) => (friendly(s) ? friendWins(s) + friendLosses(s) : duelWins(s) + duelLosses(s))

/** Sa provocation de la semaine : elle change à chaque retour sur le même terrain. */
export function boast(s: GameState, kind: number) {
  const k = DUEL_KINDS[kind], round = played(s) / DUEL_KINDS.length
  return inTurn(friendly(s) ? FRIEND_BOASTS[kind] : [k.boast, ...MORE_BOASTS[k.id]], round)
}

type Day = GameState['history'][number]
const PURSE = 3, PEAK = 4
const value = (kind: number, h: Day) => (kind === 1 ? h.sat : kind === 2 ? h.revenue : kind === PURSE ? h.revenue / Math.max(1, h.riders) : h.riders)
/** Ce que Mega Ride refait de la veille, au pire et au mieux. La recette par visiteur bouge peu, et un seul grand jour compte sur sept : il y est moins gourmand. */
const REACH = (kind: number) => (kind === PURSE ? [0.93, 0.14] : kind === PEAK ? [0.78, 0.25] : [0.9, 0.45])
/** Forme de Mega Ride un jour donné, entre 0 et 1 : toujours la même pour un même jour, donc rien à sauvegarder. */
const form = (day: number) => { const x = Math.sin(day * 12.9898) * 43758.5453; return x - Math.floor(x) }
const copy = (kind: number, eve: Day, day: number, push: number) =>
  kind === 1 ? Math.min(96, eve.sat - 4 + 10 * form(day) + push) : value(kind, eve) * (REACH(kind)[0] + REACH(kind)[1] * form(day) + push / 100)

/** Le duel en cours et les deux scores, après `day` jours joués. */
export function duel(s: GameState): Duel | null {
  const from = num(s, 'debut')
  if (!from || s.totalDays < from || s.totalDays > from + DUEL_DAYS) return null
  const kind = Math.abs(Math.floor(num(s, 'terrain'))) % DUEL_KINDS.length
  const days = s.history.filter((h) => h.day >= from)
  let score = 0, rival = 0
  for (const h of days) {
    const eve = s.history[s.history.indexOf(h) - 1] ?? h
    const add = (sum: number, x: number) => (kind === PEAK ? Math.max(sum, x) : sum + x)
    score = add(score, value(kind, h))
    rival = add(rival, copy(kind, eve, h.day, duelWins(s)))
  }
  const by = kind === 1 || kind === PURSE ? Math.max(1, days.length) : 1 // la satisfaction et la recette par visiteur sont des moyennes
  rival /= by
  if (foiled(s, from)) rival = kind === 1 ? rival - PLOY_CUT / 2 : rival * (1 - PLOY_CUT / 100)
  return { kind, from, day: days.length, score: score / by, rival: Math.max(0, rival) }
}

function start(s: GameState) {
  const kind = played(s) % DUEL_KINDS.length
  set(s, 'debut', s.totalDays); set(s, 'terrain', kind); set(s, 'riposte', 0)
  const k = DUEL_KINDS[kind]
  if (friendly(s)) {
    s.news.push({ title: `Match amical : ${k.name}`, text: `« ${boast(s, kind)} » ${k.rule} Il a aussi un conseil à te demander${knowsWay(s) ? '.' : ' : Gestion, onglet Vie.'}`, img: 'histoires/burgers' })
    return
  }
  s.news.push({ title: `Duel de la semaine : ${k.name}`, text: `« ${boast(s, kind)} » ${k.rule} Une rumeur court sur son plan${knowsWay(s) ? '.' : ' : elle t’attend dans Gestion, onglet Vie.'}`, img: IMG, hint: !played(s) })
}

function finish(s: GameState, d: Duel) {
  const won = d.score >= d.rival
  if (friendly(s)) {
    count(s, won ? 'duel:amis-gagnes' : 'duel:amis-perdus')
    const said = won ? inTurn(FRIEND_WON, friendWins(s) - 1) : inTurn(FRIEND_LOST, friendLosses(s) - 1), pay = won ? FRIEND_GEMS.won : FRIEND_GEMS.lost
    s.gems += pay
    s.news.push({ title: won ? 'Match amical gagné' : 'Match amical : bravo à Mega Ride', text: `« ${said} » +${pay} gemme${pay > 1 ? 's' : ''}.`, img: 'histoires/burgers' })
    return
  }
  count(s, won ? 'duel:gagnes' : 'duel:perdus')
  const n = won ? duelWins(s) : duelLosses(s)
  const text = won ? DUEL_WON[Math.min(n, DUEL_WON.length) - 1] : inTurn(DUEL_LOST, n - 1)
  const last = won && n >= DUEL_WINS
  const gems = won ? (last ? DUEL_FINAL_GEMS : DUEL_GEMS) : 0
  s.gems += gems
  const title = last ? 'Mega Ride dépose les armes' : inTurn(won ? DUEL_UP : DUEL_DOWN, n - 1)
  const img = last ? 'histoires/burgers' : won ? 'histoires/victoire' : IMG
  s.news.push({ title, text: `« ${text} »${gems ? ` +${gems} gemmes.` : ''}`, img })
  addJournal(s, title, spoken(text), img)
}

/** Chaque matin, après la préparation des décisions. */
export function tickDuel(s: GameState) {
  const c = s.content
  if (c.seen.concurrent === undefined) {
    // tout le monde doit rencontrer Mega Ride : son arrivée ne dépend plus du hasard
    if (parkLevel(s) >= 5 && !c.flags['duel-annonce'] && c.dilemma !== 'concurrent' && c.dilemmaNext !== 'concurrent') {
      c.flags['duel-annonce'] = true
      c.followUps.push({ id: 'concurrent', day: s.totalDays + 1 })
    }
    return
  }
  const from = num(s, 'debut')
  if (from) {
    if (s.totalDays < from + DUEL_DAYS) return
    const d = duel(s)
    set(s, 'debut', 0)
    // un nouveau parc lancé en pleine semaine : le duel est oublié, sans vainqueur
    if (d && d.day >= DUEL_DAYS) finish(s, d)
    set(s, 'repos', s.totalDays + (friendly(s) ? FRIEND_REST : DUEL_REST))
    return
  }
  // l'histoire de Mega Ride peut aussi finir par ses décisions
  if (c.seen['rival-fin'] !== undefined) return
  if (s.totalDays < num(s, 'repos') || s.totalDays < c.seen.concurrent + 2 || !s.history.length) return
  start(s)
}
