// Le carnet de nuit : quand une piste éclairée reste ouverte le soir, il se passe parfois quelque chose que le jour ne voit pas.
import type { GameState } from '../state'
import { PISTES, WORLD_ID, type WorldId } from '../data'
import { addJournal } from './state'
import { NIGHTS_AGAIN, WHITE_NIGHT } from './nightsAgain'

/** `clear` : seulement par ciel dégagé, `rain` : seulement sous la pluie. `name` sert de titre à l'annonce et à la carte. */
export interface Night { id: string; name: string; img: string; text: string; clear?: boolean; rain?: boolean; world?: WorldId }
export const ALL_NIGHTS: Night[] = [
  { id: 'frontale', name: 'La dernière lampe', img: 'histoires/nuit', text: 'Une seule lampe descend encore, très lentement. En bas, trois amis applaudissent chaque virage. C’était sa première nocturne.' },
  { id: 'bougies', name: 'La descente aux lanternes', img: 'histoires/lanterneguidon', text: 'Quelqu’un a accroché une lanterne à son guidon. Puis un autre. À vingt heures, la piste ressemblait à une guirlande qui rit.' },
  { id: 'etoiles', name: 'La dame au télescope', img: 'histoires/telescope', clear: true, text: 'Elle s’installe au bord de la piste et prête son télescope à qui passe. Un rider a vu Saturne. Il a oublié de redescendre.' },
  { id: 'guitare', name: 'Trois accords', img: 'histoires/guitare', clear: true, text: 'Il ne connaît que trois accords. Autour du feu, personne n’en demandait un quatrième.' },
  { id: 'bal', name: 'Le bal improvisé', img: 'histoires/accordeon', text: 'L’accordéon répétait, la file attendait. La file a dansé. Maurice a encaissé en rythme.' },
  { id: 'film', name: 'Le film muet', img: 'histoires/cinema', clear: true, text: 'Le son est tombé en panne à la première minute. Le public a fait les voix. Le méchant avait l’accent du village.' },
  { id: 'thermos', name: 'Le club du thermos', img: 'histoires/premiernuit', text: 'Quatre inconnus se sont assis sur le même tronc pour souffler. Une heure plus tard, ils avaient un nom de club et un trésorier.' },
  { id: 'soupe', world: 'alpes', name: 'La soupe de minuit moins cinq', img: 'histoires/refuge', text: 'La gardienne du refuge a laissé la porte ouverte et la marmite pleine. Le parc fermait à vingt et une heures. La soupe, non.' },
  { id: 'ondes', world: 'canyon', name: 'Une chanson pour personne', img: 'histoires/radiopirate', clear: true, text: 'Une radio inconnue a passé un vieux slow. Deux riders ont dansé sur le parking. À la fin, la voix a dit : « Bien joué, les deux. »' },
  { id: 'tambours', world: 'ile', name: 'Les tambours de la plage', img: 'histoires/lanternes', clear: true, text: 'On les entend depuis le sommet. Les riders pédalent en rythme sans le savoir. En bas, tout le monde arrive sur le temps fort.' },
  { id: 'feu', name: 'Le feu d’artifice d’à côté', img: 'histoires/artifice', text: 'Le village tirait son feu d’artifice. Tous les riders se sont arrêtés au même virage. On l’appelle le balcon, depuis.' },
  { id: 'hibou', name: 'Le passager', img: 'nuits/hibou', text: 'Un hibou s’est posé sur le guidon à l’arrêt du haut. Il a regardé la piste, puis le rider, puis la piste. Il est reparti sans un mot, et sans payer son forfait.' },
  { id: 'filantes', name: 'Vingt-trois vœux', img: 'nuits/filantes', clear: true, text: 'Ils se sont allongés dans l’herbe pour compter les étoiles filantes. Vingt-trois. Tous ont fait le même vœu : que la navette attende.' },
  { id: 'herisson', name: 'Priorité au piéton', img: 'nuits/herisson', text: 'Un hérisson traversait la piste, dans la lumière des lampes. Il a pris onze minutes. Personne n’a sonné. Il a salué, ou il a éternué.' },
  { id: 'pleinelune', name: 'Lampes éteintes', img: 'nuits/pleinelune', clear: true, text: 'La lune était si claire qu’ils ont éteint leurs lampes. Chacun roulait derrière son ombre. Pour une fois, elle allait plus vite que tout le monde.' },
  { id: 'lucioles', name: 'La passerelle aux lucioles', img: 'nuits/lucioles', text: 'Les lucioles s’étaient donné rendez-vous sur la passerelle. Une enfant a tendu la main. Elle est rentrée sans rien dire, le poing entrouvert, et vide.' },
  { id: 'boulanger', name: 'La fournée du soir', img: 'nuits/boulanger', text: 'Le boulanger s’était trompé d’heure et avait cuit pour le matin. Il est monté avec sa camionnette. Il se trompe désormais tous les mois, exprès.' },
  { id: 'saxo', name: 'Le saxophone du télésiège', img: 'nuits/saxo', clear: true, text: 'Il répète là-haut, parce que ses voisins ont demandé qu’il répète loin. La montagne renvoie chaque note. Elle joue un peu mieux que lui.' },
  { id: 'veillee', name: 'La panne de courant', img: 'nuits/veillee', rain: true, text: 'L’orage a coupé la lumière de l’atelier. Un mécano a fini la réparation à la bougie. Le client a demandé si l’ambiance était en supplément.' },
  { id: 'guinguette', name: 'Une valse sous les ampoules', img: 'nuits/guinguette', clear: true, text: 'Cinquante-deux ans de mariage, et jamais dansé dehors. Ils ont posé les vélos contre un poteau. La file d’attente a tenu la mesure avec les pieds.' },
  { id: 'biches', name: 'Les abonnés silencieux', img: 'nuits/biches', text: 'Une famille entière, debout au milieu de la piste éclairée. Le cerf a regardé les riders comme on regarde des gens qui entrent sans frapper. Ils se sont excusés.' },
  { id: 'hamac', name: 'Dernière montée manquée', img: 'nuits/hamac', clear: true, text: 'Il voulait fermer les yeux cinq minutes, casque sur la tête. On l’a réveillé à la fermeture. Il a demandé si la piste était ouverte. Elle l’était, le lendemain.' },
  { id: 'fildor', name: 'Le fil d’or', img: 'nuits/fildor', rain: true, text: 'La brume est montée d’un coup après l’averse. Ils sont descendus l’un derrière l’autre, chacun suivant la lampe d’avant. D’en bas, on aurait dit que la montagne se recousait.' },
  { id: 'antenne', name: 'La voix de vingt heures', img: 'histoires/radio', text: 'La radio locale a dédié une chanson « à ceux qui descendent encore ». Toute la file a levé la main.' },
]
/** Celles que l'on peut vivre sur cette montagne. */
export const NIGHTS = ALL_NIGHTS.filter((n) => !n.world || n.world === WORLD_ID)
export const NIGHT_HOUR = 19 * 60
export const NIGHT_CHANCE = 0.4
export const NIGHT_CHANCE_STARS = 0.7 // avec un observatoire
export const NIGHT_GEMS = 2
const DAY = 'nuit-jour'
// comme hasNight de sim.ts, sans l'importer : les objectifs lisent ce fichier, et sim.ts lit les objectifs
const lit = (s: GameState) => PISTES.some((p) => s.pistes[p.id].open && s.pistes[p.id].lit)

export const hasSeenNight = (s: GameState, id: string) => (s.content.counters['nuit:' + id] ?? 0) > 0
export const nightsSeen = (s: GameState) => NIGHTS.filter((n) => hasSeenNight(s, n.id)).length

export const nightAgain = (s: GameState, id: string) => (s.content.counters['nuit2:' + id] ?? 0) > 0
export const nightsAgain = (s: GameState) => NIGHTS.filter((n) => nightAgain(s, n.id)).length

const chance = (s: GameState) => (Object.values(s.lots).some((l) => l.building === 'observatoire' && l.buildLeft <= 0) ? NIGHT_CHANCE_STARS : NIGHT_CHANCE)

/** Une fois par soirée, à 19 h, si le parc est encore ouvert. */
export function nightMoment(s: GameState, rnd: () => number = Math.random): Night | null {
  const c = s.content.counters
  if (s.time < NIGHT_HOUR || s.dayOver > 0 || c[DAY] === s.totalDays || !lit(s)) return null
  c[DAY] = s.totalDays
  const clear = s.weather === 'soleil' || s.weather === 'nuageux'
  const fits = (n: Night) => (clear || !n.clear) && (!clear || !n.rain)
  const again = nightsSeen(s) >= NIGHTS.length // tout est vécu : chaque soirée revient une fois, la plus ancienne d'abord
  if (again && nightsAgain(s) >= NIGHTS.length) {
    if (c['nuit2:fin'] || !clear) return null
    return tell(s, { id: 'fin', name: WHITE_NIGHT.name, img: WHITE_NIGHT.img, text: WHITE_NIGHT.text }, 'nuit2:', WHITE_NIGHT.gems)
  }
  const list = NIGHTS.filter((n) => fits(n) && !(again ? nightAgain(s, n.id) : hasSeenNight(s, n.id)))
  // la première nocturne a toujours son histoire
  if (!list.length || (nightsSeen(s) > 0 && rnd() >= chance(s))) return null
  if (again) {
    const n = list.reduce((a, x) => (c['nuit:' + x.id] < c['nuit:' + a.id] ? x : a))
    return tell(s, { ...n, ...NIGHTS_AGAIN[n.id] }, 'nuit2:')
  }
  return tell(s, list[Math.min(list.length - 1, Math.floor(rnd() * list.length))], 'nuit:')
}
function tell(s: GameState, n: Night, key: string, gems = NIGHT_GEMS): Night {
  s.content.counters[key + n.id] = Math.max(1, s.totalDays)
  s.gems += gems
  s.news.push({ title: n.name, text: `${n.text} +${gems} gemmes.`, img: n.img })
  addJournal(s, n.name, n.text, n.img)
  return n
}
