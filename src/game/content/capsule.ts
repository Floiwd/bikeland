// La capsule : on enterre un objet et un mot sur le parc d'aujourd'hui, et on déterre le tout une saison plus tard.
// Lu par l'album : ne rien importer de la simulation. Tout nouvel objet va à la fin (compteurs par rang).
import { PISTES } from '../data'
import type { GameState } from '../state'
import { addJournal } from './state'

export interface Keepsake { name: string; img: string; put: string; out: string } // put : en l'enterrant ; out : une saison plus tard
export const KEEPSAKES: Keepsake[] = [
  { name: 'La photo de l’équipe', img: 'souvenirs/albumphoto', put: 'Tout le monde a souri. Sauf celui qui tenait le retardateur : on ne voit que ses jambes, en pleine course.', out: 'On a reconnu tout le monde, et surtout les coiffures. Les jambes en pleine course ont enfin été identifiées. Elles nient.' },
  { name: 'Une lettre à toi', img: 'souvenirs/lettre', put: 'Tu as écrit une page. Tu as barré trois phrases, tu en as remis deux, et tu as léché l’enveloppe un peu longtemps.', out: '« Si tu lis ceci, c’est que tu n’as pas oublié où on a creusé. Bravo. Bois un verre d’eau. Appelle quelqu’un que tu aimes. » Tu as fait les deux.' },
  { name: 'Un sandwich', img: 'objets/sandwich', put: 'Personne n’était d’accord. Tu as dit que c’était pour la science. Le snack a mis du papier double.', out: 'On a ouvert la boîte dehors, face au vent. La science a pris des notes, puis du recul. Le papier double, lui, est impeccable.' },
  { name: 'Une chaussette propre', img: 'objets/chaussette', put: 'Une seule. L’autre est restée dans ton tiroir, « pour qu’elles aient quelque chose à se raconter ».', out: 'Elles se sont retrouvées sur le séchoir. Personne n’a rien dit. Il a fallu une heure avant qu’on ose les plier.' },
  { name: 'Un double des clés', img: 'objets/cle', put: 'Une bonne idée, en cas de perte. Quelqu’un a demandé avec quoi on ouvrirait la capsule. On a tous regardé ailleurs.', out: 'On avait perdu toutes les autres depuis jeudi. L’équipe était dehors, avec une pelle et un très grand sourire.' },
  { name: 'Une montre à l’heure', img: 'objets/montre', put: 'Remontée à fond, réglée à la seconde. On l’a entendue sous la terre pendant deux jours. Le chien aussi.', out: 'Elle s’est arrêtée à midi pile, l’heure du déjeuner. L’équipe a trouvé ça très professionnel de sa part.' },
  { name: 'La chanson du moment', img: 'souvenirs/vinyle', put: 'Elle passe partout, tout le temps. On ne l’enterre pas pour s’en souvenir. On l’enterre.', out: 'Au premier refrain, tout le monde a soupiré. Au deuxième, tout le monde chantait. Elle est restée en tête jusqu’à jeudi.' },
  { name: 'Un casque trop petit', img: 'souvenirs/casque', put: 'Il n’allait plus à personne. Une petite fille a demandé s’il aurait poussé quand on le ressortirait.', out: 'Il n’a pas poussé. Elle, si. Elle l’a posé sur la tête de son petit frère. Il lui va parfaitement, pour encore une saison.' },
  { name: 'Un dessin d’enfant', img: 'souvenirs/dessin', put: 'Il montre le parc dans le futur. Il y a une fusée, un toboggan, et toi, avec une couronne et quatre bras.', out: 'On a comparé, dessin en main. Pas de fusée. Pas de toboggan. Quelqu’un t’a quand même fabriqué la couronne, en carton.' },
  { name: 'La selle la plus dure', img: 'souvenirs/selle', put: 'Votée à l’unanimité, debout. Personne ne pouvait plus s’asseoir. On l’a enterrée très profond.', out: 'Elle est toujours aussi dure. La terre autour, par contre, avait mal. On l’a remise au même endroit, par prudence.' },
  { name: 'Une tablette de chocolat', img: 'souvenirs/chocolat', put: 'Vingt-quatre carrés. On en a mangé un pour vérifier, puis deux. Il en reste dix-neuf. Les comptes sont à revoir.', out: 'Il en restait onze. La capsule n’avait pas été ouverte. L’enquête a duré tout l’après-midi, et le chocolat, quatre minutes.' },
  { name: 'La pelle qui a creusé', img: 'souvenirs/pelle', put: 'C’était symbolique et très beau. Il a fallu reboucher le trou à la main. On a réfléchi seulement après.', out: 'Il a fallu acheter une pelle pour récupérer la pelle. L’équipe propose d’enterrer la nouvelle. Tu as dit non. Tu y as pensé.' },
]
export const CAPSULE_FROM = 8 // premier jour où l'on propose d'enterrer
export const CAPSULE_DAYS = 28
export const CAPSULE_GEMS = 6
const K = 'capsule:'
const num = (s: GameState, k: string) => { const v = s.content.counters[K + k]; return Number.isFinite(v) ? Math.floor(v) : null }
const set = (s: GameState, k: string, n: number) => { s.content.counters[K + k] = n }
export const unearthed = (s: GameState, i: number) => (num(s, 'sortie:' + i) ?? 0) > 0
export const unearthedCount = (s: GameState) => KEEPSAKES.filter((_, i) => unearthed(s, i)).length
/** Jours avant de déterrer, 0 le jour venu, null si rien n'est enterré. */
export function capsuleWait(s: GameState): number | null {
  const day = num(s, 'jour')
  return day === null || day < 0 || !KEEPSAKES[num(s, 'objet') ?? -1] ? null : Math.max(0, Math.min(CAPSULE_DAYS, day + CAPSULE_DAYS - s.totalDays))
}
export const buried = (s: GameState): Keepsake | null => (capsuleWait(s) === null ? null : KEEPSAKES[num(s, 'objet')!])
/** Trois objets au choix : ceux qui n'ont jamais été déterrés d'abord. */
export function keepsakes(s: GameState): { i: number; item: Keepsake }[] {
  if (capsuleWait(s) !== null || s.totalDays < CAPSULE_FROM) return []
  const all = KEEPSAKES.map((item, i) => ({ i, item })), n = num(s, 'nombre') ?? 0
  const fresh = all.filter((x) => !unearthed(s, x.i)), old = all.filter((x) => unearthed(s, x.i))
  const turn = <T,>(l: T[]) => l.map((_, k) => l[(k + n * 2) % l.length])
  return [...turn(fresh), ...turn(old)].slice(0, 3)
}
/** Le parc en quatre nombres : ce qu'on écrit sur le mot glissé dans la boîte. */
const FACTS: { key: string; now: (s: GameState) => number; say: (n: number) => string; since: (d: number) => string }[] = [
  { key: 'riders', now: (s) => s.stats.riders, say: (n) => `${fmt(n)} rider${n > 1 ? 's' : ''} depuis l’ouverture`, since: (d) => `${fmt(d)} riders de plus` },
  { key: 'pistes', now: (s) => PISTES.filter((p) => s.pistes[p.id].open).length, say: (n) => `${n} piste${n > 1 ? 's' : ''}`, since: (d) => `${d} piste${d > 1 ? 's' : ''} de plus` },
  { key: 'equipe', now: (s) => Object.values(s.buildings).filter((b) => b.manager).length, say: (n) => (n ? `${n} gérant${n > 1 ? 's' : ''}` : 'aucun gérant'), since: (d) => `${d} gérant${d > 1 ? 's' : ''} de plus` },
  { key: 'prix', now: (s) => s.price, say: (n) => `un forfait à ${fmt(n)} €`, since: (d) => `${fmt(d)} € de plus sur le forfait` },
]
const fmt = (n: number) => Math.round(n).toLocaleString('fr-FR')
const join = (l: string[]) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} et ${l[l.length - 1]}` : l[0] ?? '')
export function bury(s: GameState, i: number): string | null {
  if (!keepsakes(s).some((x) => x.i === i)) return null
  set(s, 'jour', s.totalDays); set(s, 'objet', i); set(s, 'nombre', (num(s, 'nombre') ?? 0) + 1)
  for (const f of FACTS) set(s, f.key, f.now(s))
  return `${KEEPSAKES[i].put} Sur le mot, tu as écrit : « ${join(FACTS.map((f) => f.say(f.now(s))))}. »`
}
export function digUp(s: GameState): { item: Keepsake; note: string; since: string; gems: number } | null {
  if (capsuleWait(s) !== 0) return null
  const i = num(s, 'objet')!, item = KEEPSAKES[i]
  const grown = FACTS.map((f) => ({ f, d: Math.round(f.now(s) - (num(s, f.key) ?? 0)) })).filter((x) => x.d > 0)
  const note = `Sur le mot : « ${join(FACTS.map((f) => f.say(Math.max(0, num(s, f.key) ?? 0))))}. »`
  const since = grown.length ? `Depuis : ${join(grown.map((x) => x.f.since(x.d)))}.` : 'Depuis, tout a recommencé. C’était une bonne idée de l’écrire.'
  set(s, 'jour', -1); set(s, 'sortie:' + i, (num(s, 'sortie:' + i) ?? 0) + 1)
  s.gems += CAPSULE_GEMS
  addJournal(s, `Sorti de terre : ${item.name.charAt(0).toLowerCase()}${item.name.slice(1)}`, `${item.out} ${note} ${since}`, item.img)
  return { item, note, since, gems: CAPSULE_GEMS }
}
/** Le matin : l'idée, une seule fois, puis le jour où la boîte peut sortir. */
export function announceCapsule(s: GameState) {
  if (capsuleWait(s) === 0 && num(s, 'jour')! + CAPSULE_DAYS === s.totalDays) { s.news.push({ title: 'C’est le jour de la capsule !', text: 'Une saison sous terre. L’équipe attend avec des pelles et un gâteau. À déterrer dans Gestion, onglet Vie.', img: 'tresor/boite', hint: true }); return }
  if (num(s, 'annonce') !== null || !keepsakes(s).length) return
  set(s, 'annonce', s.totalDays)
  s.news.push({ title: 'Une boîte vide, et une idée', text: 'L’équipe veut enterrer quelque chose, et le ressortir dans une saison. Choisis quoi dans Gestion, onglet Vie.', img: 'tresor/boite', hint: true })
}
