// « Ta descente » : une fois par jour, le patron descend sa propre piste. À chaque élément, un indice dit quelle allure choisir.
import { PISTES, STYLE, WORLD_ID, type Style } from '../data'
import type { GameState } from '../state'
import { AUTOGRAPHS } from './autographs'
import { ENCOUNTERS, type Encounter } from './encounters'
import { AGAIN } from './encounters2'
import { MORE_CLUES, MORE_FINISH, MORE_OUTCOMES } from './descentWords'
import { RIDDLES } from './ideas'
import { RIVAL_GEMS, beat, rivalToday, type RivalToday } from './rivals'
import { SHAPERS } from './shapers'
import { addJournal } from './state'
import { tip } from './tips'

/** Trois allures par style, de la plus douce à la plus vive. */
export const LINES: Record<Style, [string, string, string]> = {
  flow: ['Freiner avant, rouler large', 'Laisser filer, sans freiner ni pédaler', 'Pédaler dedans, à fond'],
  saut: ['Prendre le chemin d’à côté', 'Un petit saut, bien rond', 'Envoyer, le plus loin possible'],
  technique: ['Au pas, un pied prêt à se poser', 'Au rythme, le regard loin devant', 'Vite, sans laisser le vélo réfléchir'],
}
/** Les indices, par style puis par allure juste. Aucun ne parle du ciel : le temps change, pas eux. */
export const CLUES: Record<Style, [string[], string[], string[]]> = {
  flow: [
    ['Des traces de freinage partout, et un gant au milieu.', 'Un rider ramasse ses lunettes juste à la sortie.', 'La terre est couverte de petites billes de gravier.', 'Un panneau tout neuf : « Doucement, travaux hier ».', 'Quelqu’un remonte à pied, son vélo sur l’épaule.'],
    ['La trace est nette, régulière, ni creusée ni élargie.', 'Le rider devant toi n’a touché à rien, et il sourit.', 'La pente fait exactement ce qu’il faut.', 'Une feuille morte glisse dans la ligne, sans se presser.', 'L’équipe a balayé ce matin. On entend les pneus ronronner.'],
    ['Ça remonte un peu à la sortie. Le rider devant toi s’est arrêté net.', 'Le sol est mou : tout ce qui traîne s’y enfonce.', 'Une longue relance t’attend derrière. Trois riders la finissent en poussant.', 'Tu arrives bien trop lentement. Une dame à pied te double.', 'Un ancien te crie : « Des jambes ! Il faut des jambes ! »'],
  ],
  saut: [
    ['Un ruban rouge barre l’appel. Quelqu’un répare la réception.', 'Un rider est assis dans la réception. Il refait son lacet.', 'La réception est pleine de flaques de boue. Un casque y flotte.', 'L’appel a perdu un gros morceau cette nuit.', 'Le secouriste est déjà là. Il a sorti son thermos et une chaise.'],
    ['La réception est courte, puis ça tourne tout de suite.', 'Un rider vient d’aller trop loin. Il est dans le buisson, il va bien.', 'Une branche dépasse, haut, là où passent les grands sauts.', 'L’appel est propre, la réception aussi. Mais elle est toute petite.', 'Une petite de huit ans vient de le faire, sans se presser. Parfait.'],
    ['La réception est loin, très loin. Trois riders sont tombés trop court.', 'Longue ligne droite avant, longue pente après. Personne en vue.', 'Un photographe est couché dans l’herbe, tout au bout de la réception.', 'La réception a été reculée de deux mètres ce matin.', 'Le début de la réception est tout cabossé. La fin est intacte.'],
  ],
  technique: [
    ['Ça brille. Ça glisse, donc.', 'Le rider devant toi vient de poser le pied. Puis la main. Puis tout.', 'L’équipe a laissé un seau en plein milieu.', 'Un chat traverse. Il ne compte pas accélérer.', 'Une pièce a bougé depuis hier. On ne sait pas encore laquelle.'],
    ['Tout est sec, tout est droit. Il suffit de ne pas regarder ses pieds.', 'Une ligne claire, usée par ceux qui savent.', 'Quelqu’un a peint une petite flèche, loin devant : « Regarde ici ».', 'Le rider devant toi passe comme on descend au marché.', 'Rien ne bouge, rien ne presse. La sortie est bien visible.'],
    ['Ceux qui ralentissent restent plantés au milieu. Il y en a deux.', 'Des creux partout. À petite vitesse, la roue tombe dans chacun.', 'Un vieux moniteur fait de grands gestes : « Plus vite, ça passe tout seul ! »', 'Un vélo est coincé, debout, sans personne dessus. Il manquait d’élan.', 'Ça tangue dès qu’on s’attarde. Un rider y est depuis midi.'],
  ],
}
/** Ce qui arrive, selon l'écart : trop prudent (de peu, de beaucoup), juste, trop vif (de peu, de beaucoup). */
export type Outcome = 'juste' | 'mou' | 'arret' | 'chaud' | 'chute' | 'rate'
export const OUTCOMES: Record<Exclude<Outcome, 'rate'>, string[]> = {
  juste: ['Parfait. Tu regardes si quelqu’un a vu. Personne. C’est toujours comme ça.', 'Pile la bonne allure. Le vélo te remercie d’un petit clic.', 'Impeccable. Tu en ferais bien un poster.', 'Exactement ça. Un rider derrière toi a dit « ah, d’accord ».', 'Propre. Même ta sonnette a retenu son souffle.', 'Bien lu ! La piste te parle, et tu l’écoutes.'],
  mou: ['Ça passe, mais tu as donné du temps au paysage.', 'Un peu sage. Une trottinette t’a demandé pardon en passant.', 'Tu avais de la marge. Elle est restée derrière.', 'Prudent. Ta mère serait fière, le chrono moins.', 'Ça roule, comme un dimanche. Or on est chronométré.'],
  arret: ['Plus d’élan du tout. Tu finis en poussant, l’air de vérifier la piste.', 'Tu t’arrêtes au beau milieu. Tu fais semblant de téléphoner.', 'Zéro kilomètre-heure. Un papillon s’est posé sur le guidon.', 'Tu repars à pied, puis à vélo, puis à pied.'],
  chaud: ['Oh là. Les deux roues ont eu un avis différent. Tu les as réconciliées.', 'Grosse frayeur, petit écart. Tu ris un peu trop fort.', 'Tu as rattrapé ça avec le genou, l’épaule et la chance.', 'Tu sors large, tu salues l’herbe, tu reviens.', 'Ça passe, mais ton cœur est arrivé avant toi.'],
  chute: ['Par terre. Rien de cassé, sauf l’allure. Tu notes de l’écrire sur un panneau.', 'Roulade complète, réception assise. Un enfant met neuf sur dix.', 'Tu y as laissé un gant, une gourde et un peu de dignité.', 'Le vélo a continué sans toi. Il avait de l’avance.', 'Tu embrasses ta propre piste. Elle a un goût de terre bien tamisée.'],
}
/** Les secondes perdues, dans le même ordre. */
export const LOST: Record<Outcome, number> = { juste: 0, mou: 1.9, arret: 5.2, chaud: 2.4, chute: 8.7, rate: 3.6 }
/** Le mot de la fin : sans faute, presque, et à revoir. */
export const FINISH: [string[], string[], string[]] = [
  ['Pas une hésitation. {shaper} regarde son chrono, le secoue, puis te serre la main.', '{shaper} demande si tu cherches du travail. Tu en as déjà un : tout ceci.', 'Le bruit court que le patron roule bien. Le patron ne dément pas.', '{shaper} n’a rien dit. Pour qui connaît {shaper}, c’est énorme.', 'Des riders t’attendent en bas pour te demander la ligne.'],
  ['À une hésitation du temps de {shaper}. Une toute petite. On ne parlera que d’elle.', '{shaper} lève le pouce, presque droit.', 'Très joli. {shaper} a regardé ailleurs au bon moment.', 'Encore une fois et c’est la bonne, dit {shaper}. Demain, donc.'],
  ['Le principal, c’est de finir. {shaper} a prévu une brosse pour la terre.', 'Tu connais maintenant la piste de très près.', '{shaper} rappelle qu’il suffit de lire le terrain. Toi, tu l’as goûté.', 'Un petit t’a dit : « Moi aussi, au début. » Il a six ans.', 'Tu proposes de mettre l’arrivée un peu plus haut. {shaper} refuse.'],
]
for (const k of Object.keys(CLUES) as Style[]) CLUES[k].forEach((l, i) => l.push(...MORE_CLUES[k][i]))
for (const k of Object.keys(OUTCOMES) as (keyof typeof OUTCOMES)[]) OUTCOMES[k].push(...MORE_OUTCOMES[k])
FINISH.forEach((l, i) => l.push(...MORE_FINISH[i]))
/** Une ligne au matin, les premières fois : qui n'ouvre pas la fiche d'une piste ne saurait pas que l'on peut y rouler. */
export function inviteDescent(s: GameState) {
  if (s.totalDays < 2 || descents(s)) return
  const p = PISTES.find((x) => canDescend(s, x.id))
  if (p && tip(s, 'descente')) s.news.push({ title: 'Et si tu descendais ?', text: `Ton vélo t’attend au départ. Dans Pistes, ouvre la fiche « ${p.name} » et touche « Rouler ».`, img: 'shapers/' + WORLD_ID, minor: true })
}
export const DESCENT_GEMS = [3, 2, 1]
export const DESCENT_MAX = 5 // passages, pour rester sous la minute
export const DESCENT_MIN = 2
const DAY = 'descente-jour'
const num = (s: GameState, k: string) => { const v = s.content.counters[k]; return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0 }
export const descents = (s: GameState) => num(s, 'descente-n')
export const cleanOn = (s: GameState, id: string) => num(s, 'descente-or:' + id)
export const cleanDescents = (s: GameState) => PISTES.reduce((n, p) => n + cleanOn(s, p.id), 0)
export const hasMet = (s: GameState, img: string) => num(s, 'rencontre:' + img) > 0
/** Ce que l'on devient à force de sans-faute sur une même piste. */
export const PILOT: [at: number, title: string, line: string][] = [
  [1, 'Connaît le chemin', 'Tu sais où ça tourne. Tes bras, eux, l’apprennent encore.'],
  [3, 'Connaît les cailloux', 'Tu les évites sans les regarder. Certains le prennent mal.'],
  [6, 'Salue les cailloux', 'Un petit signe à chacun, en passant. Le gros du milieu t’aime bien.'],
  [10, 'Salué par les cailloux', 'Des riders attendent que tu passes pour apprendre. Tu fais semblant de ne pas les voir.'],
  [20, 'Fait partie du paysage', 'Sur le plan du parc, quelqu’un t’a dessiné juste à côté du point d’eau.'],
]
export const pilotRank = (s: GameState, id: string) => PILOT.filter(([at]) => cleanOn(s, id) >= at).length
export const descentDone = (s: GameState) => s.content.counters[DAY] === s.totalDays

/** `meet` : une rencontre a ses propres réponses, sans allure. */
/** La descente du jour, pour ceux qui en parlent. */
export function lastDescent(s: GameState): { medal: 0 | 1 | 2; piste: string } | null {
  const p = PISTES[num(s, 'descente-piste')], medal = num(s, 'descente-medaille')
  return descentDone(s) && p && medal <= 2 ? { medal: medal as 0 | 1 | 2, piste: p.name } : null
}
/** Le dernier champion battu, s'il l'a été dans la semaine. */
export function freshWin(s: GameState): string | null {
  const day = s.content.counters['champion-battu']
  return Number.isFinite(day) && s.totalDays >= day && s.totalDays - day <= 7 ? (AUTOGRAPHS[num(s, 'champion-qui')]?.name ?? null) : null
}

export interface Passage { meet?: Encounter; img: string; name: string; clue: string; lines: [string, string, string]; right: number }
/** Hasard stable : la même piste, le même jour, pose les mêmes passages. */
const pick = (n: number, size: number) => { const x = Math.sin(n * 12.9898) * 43758.5453; return Math.min(size - 1, Math.floor((x - Math.floor(x)) * size)) }

export function descent(s: GameState, id: string): Passage[] {
  const t = PISTES.findIndex((p) => p.id === id), st = s.pistes[id]
  if (t < 0 || !st?.open) return []
  const els = st.slots.filter((x): x is string => !!x && !!RIDDLES[x])
  const day = Math.abs(s.totalDays), from = day % (Math.max(0, els.length - DESCENT_MAX) + 1)
  const run = els.slice(from, from + DESCENT_MAX).map((element, i): Passage => {
    const style = STYLE[element], right = pick(day * 7 + t * 31 + i * 13 + 1, 3), clues = CLUES[style][right]
    const the = RIDDLES[element][0]
    return { img: element, name: the.charAt(0).toUpperCase() + the.slice(1), clue: clues[(day + i) % clues.length], lines: LINES[style], right }
  })
  if (run.length < DESCENT_MIN) return run
  // une rencontre par descente, jamais au départ ; une piste après l'autre, chaque animal revient tous les huit jours
  const list = ENCOUNTERS[WORLD_ID], met = list[(day + t * 3) % list.length]
  // un animal déjà croisé se souvient du patron : ses trois scènes se suivent, une réussite après l'autre
  const scene = num(s, 'rencontre:' + met.img) % 3, meet = scene ? { ...met, ...AGAIN[met.img.slice(met.img.indexOf('/') + 1)][scene - 1] } : met
  run.splice(1 + pick(day * 5 + t * 17 + 3, run.length - 1), 0, { meet, img: meet.img, name: meet.name, clue: meet.clue, lines: meet.lines, right: meet.right })
  return run
}
export const canDescend = (s: GameState, id: string) => !descentDone(s) && descent(s, id).length >= DESCENT_MIN

export function outcome(right: number, choice: number): Outcome {
  const gap = choice - right
  return gap === 0 ? 'juste' : gap === -1 ? 'mou' : gap < 0 ? 'arret' : gap === 1 ? 'chaud' : 'chute'
}
export const judge = (p: Passage, choice: number): Outcome => (p.meet ? (choice === p.right ? 'juste' : 'rate') : outcome(p.right, choice))
export function outcomeText(s: GameState, p: Passage, choice: number, i: number): string {
  const kind = judge(p, choice)
  if (p.meet) return kind === 'juste' ? p.meet.good : p.meet.bad
  const list = OUTCOMES[kind as Exclude<Outcome, 'rate'>]
  return list[(Math.abs(s.totalDays) + i) % list.length]
}

/** « À fond » : dès trois sans-faute au parc, quelques secondes pour lire et choisir. Mêmes gemmes, mais un sans-faute compte double sur la piste. */
export const FAST_FROM = 3
export const FAST_SECONDS = 9
export const fastOpen = (s: GameState) => cleanDescents(s) >= FAST_FROM
/** Trop tard : la piste choisit, et jamais bien. */
export const hesitate = (p: Passage) => (p.right ? 0 : 1)

export interface Result { time: number; shaper: number; name: string; medal: 0 | 1 | 2; gems: number; text: string; first: boolean; title: string | null; img: string; won: boolean }
/** Fin de la descente : le chrono, la médaille et les gemmes. Rien si le jour est déjà pris ou si la descente n'est pas finie. */
export function finishDescent(s: GameState, id: string, choices: number[], run = descent(s, id), rival: RivalToday | null = rivalToday(s), fast = false): Result | null {
  if (descentDone(s) || run.length < DESCENT_MIN || choices.length !== run.length || choices.some((c) => ![0, 1, 2].includes(c))) return null
  const all = run.map((p, i) => judge(p, choices[i])), lost = all.reduce((n, o) => n + LOST[o], 0)
  const t = PISTES.findIndex((p) => p.id === id), perfect = 38 + t * 5.3 + run.length * 6.4
  const faults = all.filter((o) => o !== 'juste').length
  const medal = faults === 0 ? 0 : faults === 1 && lost < 5 ? 1 : 2
  const c = s.content.counters, name = SHAPERS[WORLD_ID].name
  c[DAY] = s.totalDays
  c['descente-n'] = descents(s) + 1
  c['descente-medaille'] = medal; c['descente-piste'] = t
  const first = medal === 0 && !cleanOn(s, id), before = pilotRank(s, id)
  if (medal === 0) c['descente-or:' + id] = cleanOn(s, id) + (fast ? 2 : 1)
  run.forEach((p, i) => { if (p.meet && all[i] === 'juste') c['rencontre:' + p.meet.img] = num(s, 'rencontre:' + p.meet.img) + 1 })
  const rank = pilotRank(s, id), title = rank > before ? PILOT[rank - 1] : null
  // une seule hésitation suffit à laisser la victoire au shaper ; un champion a sa propre marge
  const won = lost < (rival?.margin ?? 1.2)
  s.gems += DESCENT_GEMS[medal]
  if (rival && won) { beat(s, rival.id); c['champion-battu'] = s.totalDays; c['champion-qui'] = AUTOGRAPHS.findIndex((a) => a.id === rival.id) }
  const gems = DESCENT_GEMS[medal] + (rival && won ? RIVAL_GEMS : 0)
  const words = FINISH[medal], text = rival ? `${rival.name.split(' ')[0]} : « ${won ? rival.beaten : rival.wins} »` : words[Math.abs(s.totalDays) % words.length].replaceAll('{shaper}', name)
  if (first) addJournal(s, `Première descente sans faute : ${PISTES[t].name}`, `Le patron a battu le temps de ${name}. ${name} demande à voir la vidéo.`, 'shapers/' + WORLD_ID)
  return { time: perfect + lost, shaper: perfect + (rival?.margin ?? 1.2), name: rival ? rival.name.split(' ')[0] : name, img: rival ? 'coureurs/' + rival.id : 'shapers/' + WORLD_ID, won, medal, gems, text, first, title: title && title[1] }
}
