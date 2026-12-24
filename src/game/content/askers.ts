// « Une question ? » : chaque après-midi, un visiteur hésite sur la carte. Bien le renseigner demande de connaître son parc.
import { tip, tipWords } from './tips'
import { BUILDINGS, PISTES, WEATHER, type BuildingId, type Weather } from '../data'
import { isBuilt, pisteFun } from '../sim'
import type { GameState, Rider } from '../state'
import { MORE_ASKS } from './askers2'
import { count } from './state'

export const ASK_FROM = 1 // premier jour (compteur de jours)
export const ASK_HOUR = 13 * 60
export const ASK_GEMS = 2
/** L'annonce sur la carte, puis la question en grand : là, le visiteur a un prénom, la scène ne doit donc trancher ni son âge ni son genre. */
const ASK_HINTS = ['histoires/perdu-fleches', 'histoires/perdu-carte', 'histoires/perdu-petite', 'histoires/perdu-couple']
const ASK_SCENES = ['histoires/randonneurs', 'histoires/perdu-couple']
export const ASK_IMGS = [...ASK_HINTS, ...ASK_SCENES]
export const askImg = (s: GameState) => ASK_SCENES[Math.abs(s.totalDays) % ASK_SCENES.length]

/** `ok` : la bonne réponse. `no` : deux réponses à côté, toujours fausses quand la question est posée. */
interface Asked { ok: string; no: [string, string] }
export interface Ask { id: string; text: string; build: (s: GameState) => Asked | null; yes: string; miss: string }
export interface Question { id: string; text: string; options: string[]; right: number } // right : rang de la bonne réponse, fixé quand la question s'affiche

const open = (s: GameState) => PISTES.filter((p) => s.pistes[p.id].open)
const RANK = { verte: 0, bleue: 1, rouge: 2, noire: 3 } as Record<string, number>
/** Deux pistes ouvertes nettement différentes selon `score`, plus une réponse absurde ; sinon la question n'est pas posée. */
const between = (score: (s: GameState, id: string, level: string) => number, gap: number, silly: string) => (s: GameState): Asked | null => {
  const list = open(s).map((p) => ({ name: p.name, v: score(s, p.id, p.level) })).sort((a, b) => b.v - a.v)
  if (list.length < 2 || list[0].v - list[1].v < gap) return null
  return { ok: list[0].name, no: [list[list.length - 1].name, silly] }
}
const place = (b: BuildingId, no: [string, string]) => (s: GameState): Asked | null => (isBuilt(s, b) ? { ok: `${BUILDINGS[b].name}, c’est à deux pas`, no } : null)
const missing = (b: BuildingId, no: [string, string]) => (s: GameState): Asked | null => (isBuilt(s, b) ? null : { ok: 'Il n’y en a pas encore. Désolé, on y travaille', no })
const always = (ok: string, no: [string, string]) => (): Asked => ({ ok, no })
const SKY = Object.keys(WEATHER) as Weather[]

export const ASKS: Ask[] = [
  // connaître son parc
  { id: 'debut', text: 'Bonjour ! C’est ma toute première fois. Je commence par quelle piste ?', build: between((_s, _id, level) => -RANK[level], 1, 'N’importe laquelle, en fermant les yeux'), yes: 'Parfait. Je l’ai prise deux fois, et j’ai même lâché un sourire.', miss: 'Je l’ai essayée. Je crois que j’ai commencé par la fin.' },
  { id: 'dure', text: 'Je veux trembler des genoux. Laquelle est la plus difficile ?', build: between((_s, _id, level) => RANK[level], 1, 'La file du snack à midi'), yes: 'Mes genoux te remercient. Ils tremblent encore.', miss: 'J’ai bâillé à mi-pente. Poliment, mais j’ai bâillé.' },
  { id: 'fun', text: 'Il me reste une seule descente. Laquelle est la plus amusante ?', build: between((s, id) => pisteFun(s, id), 6, 'Celle du parking, elle a deux ralentisseurs'), yes: 'Tu avais raison. J’ai raté mon car, et je ne regrette rien.', miss: 'C’était bien. Mon ami a pris l’autre. Il en parle encore, et moi j’écoute.' },
  { id: 'usee', text: 'J’ai le dos fragile. Quelle piste vaut-il mieux éviter aujourd’hui ?', build: between((s, id) => 100 - s.pistes[id].cond, 8, 'Aucune, un dos, ça se remplace'), yes: 'Merci de ta franchise. Mon dos t’embrasse.', miss: 'J’ai évité la bonne. J’ai pris l’autre. Mon dos a tenu à te le dire.' },
  { id: 'prix', text: 'Je paie pour ma sœur. C’est combien, la journée ?', build: (s) => ({ ok: `${s.price} €`, no: [`${Math.max(1, Math.round(s.price * 0.6))} €`, `${Math.round(s.price * 1.5) + 1} €`] }), yes: 'Le compte est bon. Elle me remboursera, elle a dit « bientôt ».', miss: 'À la caisse, on a bien ri. Surtout la caisse.' },
  { id: 'demain', text: 'Je reste dormir dans le coin. Quel temps annonce-t-on demain ?', build: (s) => { const no = SKY.filter((w) => w !== s.forecast); return { ok: WEATHER[s.forecast].name, no: [WEATHER[no[s.totalDays % 3]].name, WEATHER[no[(s.totalDays + 1) % 3]].name] } }, yes: 'Je prépare mon sac en conséquence. Tu es mieux que ma grenouille.', miss: 'Tu es sûr ? L’affiche dit le contraire, et ma grenouille aussi.' },
  { id: 'chien', text: 'Ton chien m’a pris ma gourde. Comment s’appelle-t-il, que je négocie ?', build: (s) => (s.content.flags.mascotte ? { ok: 'Dérailleur', no: ['Pédalier', 'Patin'] } : null), yes: 'Il est venu tout de suite ! Il garde la gourde, mais il est venu.', miss: 'Il a tourné la tête, l’air vexé. La gourde s’éloigne.' },
  // savoir où sont les choses
  { id: 'faim', text: 'J’ai si faim que je trouve ce caillou appétissant. Où est-ce qu’on mange ?', build: place('snack', ['À l’atelier, demande la graisse', 'Au sommet, il y a des baies']), yes: 'Des frites ! De vraies frites ! Tu es une bonne personne.', miss: 'J’y suis allé. On m’a proposé une clé de douze.' },
  { id: 'pas-snack', text: 'On m’a parlé d’un snack. Il est de quel côté ?', build: missing('snack', ['Tout en haut, puis à gauche', 'Derrière l’arbre, il est petit']), yes: 'Merci de me l’avoir dit franchement. J’ai un sandwich de secours.', miss: 'J’ai cherché une heure. J’ai trouvé un arbre. Très digne, l’arbre.' },
  { id: 'casse', text: 'Mon vélo fait « krrr » quand je pédale. Et « krrr » quand je ne pédale pas. Qui peut m’aider ?', build: place('atelier', ['Chante plus fort que lui', 'Le bord de la piste, il va guérir']), yes: 'Il ne fait plus « krrr ». Il me manque un peu, ce « krrr ».', miss: 'Maintenant, il fait « krrr » et « bong ».' },
  { id: 'presse', text: 'C’est urgent. Très urgent. Les toilettes ?', build: place('toilettes', ['Après la prochaine descente', 'C’est une excellente question']), yes: 'Merci. Je ne peux pas m’étendre. Merci.', miss: 'Je te regarde. Je te regarde très fort. Je pars en courant.' },
  { id: 'cadeau', text: 'J’ai promis un souvenir à ma nièce. Où puis-je en trouver un ?', build: place('boutique', ['Ramasse un caillou et souris', 'Aux objets trouvés, sers-toi']), yes: 'Elle aura un maillot. Moi aussi. Et mon frère. Bref.', miss: 'Ma nièce a huit ans. Elle sait reconnaître une mauvaise idée.' },
  { id: 'cafe', text: 'Sans café, je suis un meuble. Où est-ce qu’on en sert ?', build: place('cafe', ['Dans la fontaine, si tu y crois', 'Au bout de la piste, à midi pile']), yes: 'Je redeviens quelqu’un. Bonjour, au fait !', miss: 'Je suis toujours un meuble. Un meuble qui a marché pour rien.' },
  // les bons usages de la montagne
  { id: 'tombe', text: 'Un rider est tombé juste devant moi, dans un virage. Que fallait-il faire ?', build: always('Se garer au bord, prévenir ceux qui arrivent, puis l’aider', ['Le doubler en saluant', 'S’arrêter au milieu, pour mieux voir']), yes: 'C’est ce que j’ai fait ! Il va bien. Il m’a offert un café.', miss: 'Le secouriste, derrière toi, vient de poser son sandwich.' },
  { id: 'double', text: 'Quelqu’un de plus rapide arrive dans mon dos. Je fais quoi ?', build: always('Garde ta ligne, et laisse passer dès que c’est large', ['Freine d’un coup, ça surprend', 'Change de côté plusieurs fois']), yes: 'Il m’a dit merci en passant. Tout le monde est poli, à cette vitesse.', miss: 'Nous avons fait connaissance de très près. Il s’appelle Bruno.' },
  { id: 'remonte', text: 'J’ai laissé tomber mes lunettes en haut de la piste. Je remonte comment ?', build: always('À pied, par le côté, jamais sur la piste', ['En roulant à contresens, vite', 'Au milieu, pour être bien vu']), yes: 'Je les ai retrouvées. Un rider les portait déjà, elles lui allaient bien.', miss: 'J’ai croisé beaucoup de monde. Vraiment beaucoup. De face.' },
  { id: 'pneus', text: 'Le terrain est gras. Mes pneus, je les gonfle comment ?', build: always('Un peu moins, ils accrochent mieux', ['À fond, ils flotteront', 'Avec de l’eau, par solidarité']), yes: 'Je colle à la piste ! La piste aussi me colle, mais dans le bon sens.', miss: 'J’ai fait un très long virage. Il n’est pas fini.' },
  { id: 'freins', text: 'On me dit de moins freiner. Alors, quand est-ce que je freine ?', build: always('Avant le virage, puis tu relâches dedans', ['Au milieu du virage, d’un coup', 'En bas, quand tout est fini']), yes: 'Le virage m’a recraché tout droit, propre et content. Magique.', miss: 'J’ai suivi ton conseil. Le buisson s’en souvient.' },
  { id: 'casque', text: 'Mon casque a pris un gros choc, mais il n’a rien, je crois. Je le garde ?', build: always('Change-le, un choc suffit à l’user', ['Tourne-le, l’autre côté est neuf', 'Garde-le, il est habitué']), yes: 'Tu as raison. Je garde l’ancien pour y mettre une plante.', miss: 'Ma mère, au téléphone, a crié. Je n’avais même pas composé le numéro.' },
  { id: 'regard', text: 'Je fonce toujours dans ce que je veux éviter. C’est normal ?', build: always('Regarde où tu veux aller, pas l’obstacle', ['Ferme les yeux juste avant', 'Regarde ta roue, elle sait']), yes: 'J’ai regardé la sortie, et je suis sorti ! C’est de la sorcellerie.', miss: 'L’arbre et moi, on se tutoie, maintenant.' },
  ...MORE_ASKS,
]
const key = (id: string) => 'question:' + id
const DAY = 'question-jour'
const TOLD = 'question-annonce'
const last = (s: GameState, id: string) => { const v = s.content.counters[key(id)]; return Number.isFinite(v) ? v : -1 }
export const wellTold = (s: GameState) => { const v = s.content.counters['questions-bonnes']; return Number.isFinite(v) ? v : 0 }
export const askToday = (s: GameState) => s.totalDays >= ASK_FROM && s.content.counters[DAY] !== s.totalDays

/** Un visiteur de l'après-midi hésite, tant que personne ne l'a renseigné aujourd'hui. */
export function welcomeAsker(s: GameState, r: Rider) {
  if (s.time < ASK_HOUR || !askToday(s) || r.regular || r.star || r.pro || r.book || r.night) return
  if (s.riders.some((x) => x.asks && x.phase !== 'gone')) return
  r.asks = true
  r.runsLeft = 8
  const c = s.content.counters
  // Un rappel par jour au plus : il peut passer plusieurs visages perplexes dans le même après-midi.
  if (Number.isFinite(c[DAY]) || c[TOLD] === s.totalDays || !tip(s, 'question')) return
  c[TOLD] = s.totalDays
  s.news.push({ ...tipWords(s, 'question'), img: ASK_HINTS[Math.abs(s.totalDays) % ASK_HINTS.length], hint: true })
}
export const isAsking = (s: GameState, r: Rider) => !!r.asks && askToday(s)

/** La question du jour : jamais posée d'abord, sinon la plus ancienne. L'ordre des réponses change avec le jour. */
function today(s: GameState): { ask: Ask; built: Asked } {
  const list = ASKS.flatMap((ask) => { const built = ask.build(s); return built ? [{ ask, built }] : [] })
  const from = s.totalDays % list.length
  return [...list.slice(from), ...list.slice(0, from)].reduce((a, x) => (last(s, x.ask.id) < last(s, a.ask.id) ? x : a))
}
export function question(s: GameState): Question {
  const { ask, built } = today(s), options: string[] = [...built.no]
  const right = (s.totalDays * 2 + 1) % 3
  options.splice(right, 0, built.ok)
  return { id: ask.id, text: ask.text, options, right }
}
export function answer(s: GameState, q: Question, choice: number): { good: boolean; text: string; right: string } | null {
  if (!askToday(s) || !q.options[choice]) return null
  const ask = ASKS.find((x) => x.id === q.id)!, right = q.options[q.right], good = choice === q.right
  s.content.counters[DAY] = s.totalDays
  s.content.counters[key(q.id)] = s.totalDays
  if (good) { s.gems += ASK_GEMS; count(s, 'questions-bonnes') }
  return { good, right, text: good ? ask.yes : ask.miss }
}
