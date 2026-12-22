// Le calendrier du vrai monde : un arbre et un cadeau par jour pendant les fêtes, et un clin d'œil à quelques dates de l'année.
// La simulation n'en dépend pas : c'est le moteur qui passe la date du jour.
import type { GameState } from '../state'
import { addJournal } from './state'

/** Un cadeau par jour réel, du 15 décembre au 3 janvier, dans l'ordre. */
export const GIFTS: string[] = [
  'Un bonnet. Il a deux trous pour les oreilles et un troisième, on ne sait pas pour quoi.',
  'Des chaussettes de VTT. Elles sont propres. Profites-en, cela ne se reproduira pas.',
  'Un sachet de vis. Il en manquera une. Il en manque toujours une.',
  'Une carte de vœux de Mega Ride : « Bonne année quand même. »',
  'Un pain d’épices en forme de vélo. La roue avant n’a pas passé la matinée.',
  'Une sonnette. Toute l’équipe l’a essayée. Toute la journée.',
  'Le cadeau de Papi Roger : une photo dédicacée de Papi Roger.',
  'Une boule à neige avec le parc dedans. Quand on la secoue, les riders tombent.',
  'Une lampe frontale. Dérailleur l’a déjà enterrée, elle éclaire les taupes.',
  'C’est la veille de Noël. Sous le papier, il y a un mot de toute l’équipe : « On ferme tard, on rentre ensemble. »',
  'Joyeux Noël ! Le père Noël a laissé son traîneau au parking et il a pris un forfait. Il descend très droit, très vite, en riant.',
  'Les restes de la bûche. Le snack la sert en burger. Personne n’a osé dire non.',
  'Un pull tricoté par Mme Perrin. Il gratte, il est magnifique, il descend jusqu’aux genoux.',
  'Un puzzle de mille pièces de la piste bleue. Il manque le troisième virage. Comme en vrai, quand il pleut.',
  'Un carnet neuf pour les bonnes résolutions. Quelqu’un a déjà écrit : « Freiner plus tard. »',
  'Une guirlande de pneus. C’est l’atelier qui l’a faite. C’est lourd, une guirlande de pneus.',
  'Des cotillons pour ce soir. Interdiction d’en mettre dans la soufflerie. Trop tard.',
  'Bonne année ! La première trace de l’an neuf est pour toi. L’équipe a tenu les autres riders par le sac.',
  'Une galette. Tu as la fève. Non, c’est un écrou.',
  'Le dernier paquet : la boîte vide de tous les autres. Le chien a trouvé que c’était le meilleur.',
]
const FIRST = [11, 15] as const // 15 décembre (mois comptés à partir de 0)
export const GIFT_GEMS = 3
/** La veille, le jour de Noël et le premier de l'an. */
const BIG: Record<number, number> = { 9: 8, 10: 15, 17: 8 }
export const giftGems = (i: number) => BIG[i] ?? GIFT_GEMS

export interface Holiday { month: number; day: number; name: string; img: string; text: string }
export const HOLIDAY_GEMS = 5
export const HOLIDAYS: Holiday[] = [
  { month: 2, day: 2, name: 'C’est la Chandeleur', img: 'histoires/cuisine', text: 'Concours de crêpes au parc. La plus haute est retombée sur un moniteur. Il a demandé du sucre.' },
  { month: 2, day: 14, name: 'La Saint-Valentin', img: 'histoires/duo', text: 'Aujourd’hui, on descend à deux. Un monsieur est venu avec son vélo. On les a laissés tranquilles.' },
  { month: 3, day: 20, name: 'Le printemps est là', img: 'histoires/essaim', text: 'La première abeille a fait trois fois le tour de la caisse. Maurice lui a trouvé un tarif réduit.' },
  { month: 4, day: 1, name: 'La piste carrée', img: 'histoires/perroquet', text: 'Dès aujourd’hui, tous les virages seront à angle droit. Merci de votre compréhension. (Regarde la date.)' },
  { month: 5, day: 1, name: 'Un brin de muguet', img: 'histoires/benevoles', text: 'Chaque rider a reçu un brin. À l’arrivée, on a surtout récolté des tiges, et beaucoup de sourires.' },
  { month: 6, day: 3, name: 'Journée mondiale du vélo', img: 'histoires/sansmoteur', text: 'Le monde entier fête le vélo. Ici, on n’a rien changé au programme.' },
  { month: 6, day: 21, name: 'Fête de la musique', img: 'histoires/concert', text: 'Un accordéon à la caisse, une batterie à l’atelier. Le compresseur a eu un solo.' },
  { month: 7, day: 14, name: 'Le bal du 14 Juillet', img: 'histoires/artifice', text: 'Bal à la caisse, lampions sur les guidons. Maurice a valsé avec la caisse enregistreuse.' },
  { month: 8, day: 12, name: 'La nuit des étoiles filantes', img: 'histoires/telescope', text: 'Quarante riders couchés dans l’herbe. Trente-huit vœux, deux ronflements.' },
  { month: 10, day: 31, name: 'Halloween au parc', img: 'histoires/halloween', text: 'Un squelette a battu le record de la bleue. Il n’avait rien à perdre, a-t-il dit.' },
  { month: 12, day: 6, name: 'La Saint-Nicolas', img: 'histoires/ane', text: 'Un monsieur barbu est passé avec un âne et des mandarines. L’âne a regardé les pistes et il a dit non.' },
]
const K = 'fetes-reel:'
const num = (s: GameState, k: string) => { const v = s.content.counters[K + k]; return Number.isFinite(v) ? v : 0 }
const stamp = (d: Date) => d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate()

/** Le numéro du cadeau du jour, ou -1 hors des fêtes. */
export function giftIndex(now: Date): number {
  const y = now.getMonth() < 6 ? now.getFullYear() - 1 : now.getFullYear()
  const days = Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(y, FIRST[0], FIRST[1])) / 864e5)
  return days >= 0 && days < GIFTS.length ? days : -1
}
export const giftWaiting = (s: GameState, now: Date) => giftIndex(now) >= 0 && num(s, 'cadeau') !== stamp(now)
export const holidayOf = (now: Date) => HOLIDAYS.find((h) => h.month === now.getMonth() + 1 && h.day === now.getDate()) ?? null

/** Une fois par jour réel : l'arbre rappelle qu'il y a un paquet, ou la date du jour se fête. Rien pendant les deux premiers jours de jeu. */
export function greetDate(s: GameState, now: Date): boolean {
  if (s.totalDays < 3 || s.dayOver > 0 || num(s, 'vu') === stamp(now)) return false
  const h = holidayOf(now), gift = giftWaiting(s, now)
  if (!h && !gift) return false
  s.content.counters[K + 'vu'] = stamp(now)
  if (gift) s.news.push({ title: 'Un paquet sous l’arbre', text: 'L’équipe a décoré l’entrée du parc. Touche l’arbre sur la carte : il y a un cadeau par jour jusqu’au 3 janvier.' + (giftIndex(now) >= 7 ? ' Et dans Gestion, onglet Vie, on joue au Père Noël secret.' : ''), img: 'noel/ferme' })
  else if (h) {
    s.gems += HOLIDAY_GEMS
    s.news.push({ title: h.name, text: `${h.text} +${HOLIDAY_GEMS} gemmes.`, img: h.img })
    addJournal(s, h.name, h.text, h.img)
  }
  return true
}
export function openGift(s: GameState, now: Date): { text: string; gems: number } | null {
  const i = giftIndex(now)
  if (i < 0 || !giftWaiting(s, now)) return null
  s.content.counters[K + 'cadeau'] = stamp(now)
  s.content.counters[K + 'vu'] = stamp(now)
  s.gems += giftGems(i)
  addJournal(s, i === 10 ? 'Joyeux Noël' : 'Un cadeau sous l’arbre', GIFTS[i], i === 10 ? 'noel/bonhomme' : 'noel/ouvert')
  return { text: GIFTS[i], gems: giftGems(i) }
}
