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
export const giftImg = (i: number) => `noel/cadeau${i}`
/** La veille, le jour de Noël et le premier de l'an. */
const BIG: Record<number, number> = { 9: 8, 10: 15, 17: 8 }
export const giftGems = (i: number) => BIG[i] ?? GIFT_GEMS

export interface Holiday { month: number; day: number; name: string; img: string; text: string }
export const HOLIDAY_GEMS = 5
/** Dates vérifiées sur le calendrier des Nations unies (radio, eau, abeilles, océans, enseignants, poste, alimentation, toilettes, montagne, vie sauvage, poésie, livre, jazz, thé, astéroïdes, échecs, amitié, alphabétisation, paix, tourisme, télévision, bénévoles) et des sites spécialisés (chat, chien, câlins, gauchers, café). */
export const HOLIDAYS: Holiday[] = [
  { month: 1, day: 6, name: 'L’Épiphanie', img: 'objets/gateau', text: 'Quarante parts, une seule fève, et trois riders qui mâchent très lentement. La couronne va par-dessus le casque.' },
  { month: 2, day: 13, name: 'Journée mondiale de la radio', img: 'objets/talkie', text: 'Toute l’équipe a parlé dans les talkies avec une voix grave. On n’a rien compris, mais on a tout écouté.' },
  { month: 3, day: 14, name: 'Trois, un, quatre', img: 'objets/etoile', text: 'Le 14 du troisième mois : la fête du nombre pi. Ici, on le dit avec des roues. Elles étaient très émues.' },
  { month: 3, day: 22, name: 'Journée mondiale de l’eau', img: 'gue', text: 'On a rempli toutes les gourdes, puis on a remercié le robinet. Il a goutté, de joie sans doute.' },
  { month: 4, day: 22, name: 'Le jour de la Terre', img: 'histoires/terre', text: 'On l’a fêtée de près. Une centaine de riders l’ont même serrée dans leurs bras, surtout au troisième virage.' },
  { month: 5, day: 20, name: 'Journée mondiale des abeilles', img: 'histoires/essaim', text: 'Un casque jaune et noir est resté posé sur la barrière. À midi, il avait onze admiratrices.' },
  { month: 6, day: 8, name: 'Journée mondiale de l’océan', img: 'objets/coco', text: 'Quelqu’un est venu rouler en maillot de bain, avec un tuba. Il a trouvé qu’il y avait peu de fond.' },
  { month: 8, day: 8, name: 'Journée internationale du chat', img: 'objets/coucou', text: 'Le chat du voisin a été invité. Il est venu, il a regardé la fête, il s’est assis sur le programme.' },
  { month: 8, day: 26, name: 'Journée mondiale du chien', img: 'chien/calin', text: 'Descente ouverte aux chiens tenus en laisse, et aux maîtres aussi. Les plus sages n’étaient pas ceux que l’on croyait.' },
  { month: 10, day: 5, name: 'La fête des enseignants', img: 'histoires/minibus', text: 'Une maîtresse a descendu la verte pour la première fois. Vingt-quatre élèves lui ont mis une note. Elle a eu 19.' },
  { month: 10, day: 9, name: 'La journée de la poste', img: 'histoires/courrier', text: 'Le facteur a fait sa tournée par la piste bleue. Le courrier est arrivé en avance, et un peu froissé.' },
  { month: 10, day: 16, name: 'Journée mondiale de l’alimentation', img: 'objets/sandwich', text: 'Chacun a partagé son sandwich avec quelqu’un qu’il ne connaissait pas. Tout le monde a gagné au change, dit tout le monde.' },
  { month: 11, day: 19, name: 'Journée mondiale des toilettes', img: 'toilettes', text: 'Oui, elle existe. Une minute de silence a été observée, porte fermée. Puis quelqu’un a frappé.' },
  { month: 12, day: 11, name: 'Journée internationale de la montagne', img: 'histoires/aube', text: 'On lui a souhaité une bonne fête d’en bas, puis d’en haut. L’écho a dit merci. Enfin, il a dit « fête ».' },
  { month: 2, day: 2, name: 'C’est la Chandeleur', img: 'histoires/cuisine', text: 'Concours de crêpes au parc. La plus haute est retombée sur un moniteur. Il a demandé du sucre.' },
  { month: 2, day: 14, name: 'La Saint-Valentin', img: 'histoires/duo', text: 'Aujourd’hui, on descend à deux. Un monsieur est venu avec son vélo. On les a laissés tranquilles.' },
  { month: 3, day: 20, name: 'Le printemps est là', img: 'histoires/essaim', text: 'La première abeille a fait trois fois le tour de la caisse. Maurice lui a trouvé un tarif réduit.' },
  { month: 4, day: 1, name: 'La piste carrée', img: 'histoires/perroquet', text: 'Dès aujourd’hui, tous les virages seront à angle droit. Merci de votre compréhension. (Regarde la date.)' },
  { month: 5, day: 1, name: 'Un brin de muguet', img: 'histoires/benevoles', text: 'Chaque rider a reçu un brin. À l’arrivée, on a surtout récolté des tiges, et beaucoup de sourires.' },
  { month: 6, day: 3, name: 'Journée mondiale du vélo', img: 'histoires/sansmoteur', text: 'Le monde entier fête le vélo. Ici, on n’a rien changé au programme.' },
  { month: 6, day: 21, name: 'Fête de la musique', img: 'histoires/accordeon', text: 'Un accordéon à la caisse, une batterie à l’atelier. Le compresseur a eu un solo.' },
  { month: 7, day: 14, name: 'Le bal du 14 Juillet', img: 'histoires/artifice', text: 'Bal à la caisse, lampions sur les guidons. Maurice a valsé avec la caisse enregistreuse.' },
  { month: 8, day: 12, name: 'La nuit des étoiles filantes', img: 'histoires/nuitclaire', text: 'Quarante riders couchés dans l’herbe. Trente-huit vœux, deux ronflements.' },
  { month: 10, day: 31, name: 'Halloween au parc', img: 'histoires/halloween', text: 'Un squelette a battu le record de la bleue. Il n’avait rien à perdre, a-t-il dit.' },
  { month: 12, day: 6, name: 'La Saint-Nicolas', img: 'histoires/ane', text: 'Un monsieur barbu est passé avec un âne et des mandarines. L’âne a regardé les pistes et il a dit non.' },
  { month: 1, day: 21, name: 'La journée des câlins', img: 'histoires/cadenascoeur', text: 'Câlins gratuits à la caisse. Avec deux casques, ça fait surtout « toc ». On a recommencé, sans les casques.' },
  { month: 3, day: 3, name: 'Journée mondiale de la vie sauvage', img: 'histoires/fourmis', text: 'Quarante fourmis ont traversé la terrasse avec un sandwich. On a arrêté le service pour les laisser passer.' },
  { month: 3, day: 21, name: 'Journée mondiale de la poésie', img: 'histoires/poeme', text: 'Un rider a déclamé quatre vers au départ. À l’arrivée, il n’en restait que deux. Ils étaient très beaux.' },
  { month: 4, day: 23, name: 'Journée mondiale du livre', img: 'histoires/pageblanche', text: 'On a prêté des romans à la remontée. Trois riders ont refait un tour, juste pour finir leur chapitre.' },
  { month: 4, day: 30, name: 'Journée internationale du jazz', img: 'histoires/vieuxmusiciens', text: 'Deux musiciens ont improvisé tout l’après-midi. Les riders aussi, surtout dans les virages.' },
  { month: 5, day: 21, name: 'Journée internationale du thé', img: 'histoires/tasses', text: 'Thé offert à quatre heures. On a goûté à toutes les tasses. On a dormi à trois heures du matin.' },
  { month: 6, day: 30, name: 'Journée des astéroïdes', img: 'histoires/telescope', text: 'On a levé les yeux toute la soirée. Rien n’est tombé du ciel, sauf un gant. On cherche son propriétaire.' },
  { month: 7, day: 20, name: 'Journée mondiale des échecs', img: 'histoires/partiecartes', text: 'On n’avait pas d’échiquier. On a joué aux cartes, avec beaucoup de sérieux. Quelqu’un a dit « échec et mat ».' },
  { month: 7, day: 30, name: 'Journée internationale de l’amitié', img: 'histoires/comptoir', text: 'Des inconnus ont partagé une table. En partant, ils avaient un surnom chacun, et un rendez-vous dimanche.' },
  { month: 8, day: 13, name: 'La journée des gauchers', img: 'histoires/gants', text: 'Descente réservée aux gauchers. On a ouvert la boîte à gants perdus : il n’y a que des mains droites.' },
  { month: 9, day: 8, name: 'Journée de l’alphabétisation', img: 'histoires/carnet', text: 'Une grand-mère a lu le plan du parc à voix haute, du début à la fin. Elle apprend depuis mars. On a applaudi.' },
  { month: 9, day: 21, name: 'Journée internationale de la paix', img: 'histoires/deuxvoisins', text: 'Deux habitués ne se parlaient plus depuis un dépassement. Aujourd’hui, l’un a dit « après vous ».' },
  { month: 9, day: 27, name: 'Journée mondiale du tourisme', img: 'histoires/vieillecarte', text: 'Une famille cherchait la plage. Elle s’est trompée de carte. Elle est restée jusqu’à la fermeture.' },
  { month: 10, day: 1, name: 'Journée internationale du café', img: 'histoires/cafefort', text: 'Le café du jour était si fort que la cuillère a demandé un casque.' },
  { month: 11, day: 21, name: 'Journée mondiale de la télévision', img: 'histoires/film-ecran', text: 'Une équipe de télé devait venir. On s’est tous coiffés. C’était demain. On reste coiffés.' },
  { month: 12, day: 5, name: 'Journée des bénévoles', img: 'histoires/benevoles', text: 'Ils sont venus à six, avec leurs pelles et leur goûter. Le virage est neuf. Du goûter, il ne reste rien.' },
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
/** Le dimanche de Pâques d'une année (calcul grégorien), pour les fêtes qui se déplacent avec lui. */
export function easter(year: number): Date {
  const a = year % 19, b = Math.floor(year / 100), c = year % 100
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7
  const n = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114
  return new Date(year, Math.floor(n / 31) - 1, (n % 31) + 1)
}
/** `shift` : jours à partir du dimanche de Pâques. */
export const MOVABLE: { shift: number; name: string; img: string; text: string }[] = [
  { shift: -47, name: 'C’est Mardi gras', img: 'objets/masque', text: 'Tout le monde est venu déguisé. Une carotte a gagné le concours. On cherche encore qui était dedans.' },
  { shift: 0, name: 'Joyeuses Pâques', img: 'histoires/oeufs', text: 'Des œufs sont cachés le long de la verte. Les enfants en ont trouvé quarante. On en avait mis trente-six.' },
  { shift: 1, name: 'Le lundi du chocolat', img: 'histoires/oeufs', text: 'Les quatre œufs en trop ont été goûtés, par prudence. Ils étaient excellents. L’enquête est close.' },
]
export function holidayOf(now: Date): Pick<Holiday, 'name' | 'img' | 'text'> | null {
  const fixed = HOLIDAYS.find((h) => h.month === now.getMonth() + 1 && h.day === now.getDate())
  if (fixed) return fixed
  const e = easter(now.getFullYear())
  return MOVABLE.find((m) => { const d = new Date(e.getFullYear(), e.getMonth(), e.getDate() + m.shift); return d.getMonth() === now.getMonth() && d.getDate() === now.getDate() }) ?? null
}

const MONTH_NAMES = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']
const MOVABLE_DAYS: Record<number, string> = { [-47]: 'Un mardi de février ou de mars', 0: 'Un dimanche de mars ou d’avril', 1: 'Le lendemain de Pâques' }
type Feast = Pick<Holiday, 'name' | 'img' | 'text'>
const feastKey = (h: Feast) => 'fete:' + ('month' in h ? `${(h as Holiday).month}-${(h as Holiday).day}` : `paques${(h as (typeof MOVABLE)[number]).shift}`)
/** Le calendrier de l'album : les fêtes dans l'ordre de l'année, avec le jour où revenir. */
export const FEASTS = [
  ...[...HOLIDAYS].sort((a, b) => a.month - b.month || a.day - b.day).map((h) => ({ key: feastKey(h), feast: h as Feast, when: `${h.day === 1 ? '1er' : h.day} ${MONTH_NAMES[h.month - 1]}` })),
  ...MOVABLE.map((h) => ({ key: feastKey(h), feast: h as Feast, when: MOVABLE_DAYS[h.shift] })),
]
/** L'année où une fête a été vécue au parc pour la première fois, 0 sinon. */
export const feastYear = (s: GameState, key: string) => num(s, key)

/** Une fois par jour réel : l'arbre rappelle qu'il y a un paquet, ou la date du jour se fête. Rien pendant les deux premiers jours de jeu. */
export function greetDate(s: GameState, now: Date): boolean {
  if (s.totalDays < 3 || s.dayOver > 0 || num(s, 'vu') === stamp(now)) return false
  const h = holidayOf(now), gift = giftWaiting(s, now)
  if (!h && !gift) return false
  s.content.counters[K + 'vu'] = stamp(now)
  if (gift) s.news.push({ title: 'Un paquet sous l’arbre', text: 'L’équipe a décoré l’entrée du parc. Touche l’arbre sur la carte : il y a un cadeau par jour jusqu’au 3 janvier.' + (giftIndex(now) >= 7 ? ' Et dans Gestion, onglet Vie, on joue au Père Noël secret.' : ''), img: 'noel/ferme' })
  else if (h) {
    const key = feastKey(h), first = !FEASTS.some((f) => num(s, f.key) > 0)
    if (!num(s, key)) s.content.counters[K + key] = now.getFullYear()
    s.gems += HOLIDAY_GEMS
    s.news.push({ title: h.name, text: `${h.text} +${HOLIDAY_GEMS} gemmes.${first ? ' Cette date a rejoint le calendrier des fêtes, dans ton album.' : ''}`, img: h.img })
    addJournal(s, h.name, h.text, h.img)
  }
  return true
}
export function openGift(s: GameState, now: Date): { text: string; gems: number; img: string } | null {
  const i = giftIndex(now)
  if (i < 0 || !giftWaiting(s, now)) return null
  s.content.counters[K + 'cadeau'] = stamp(now)
  s.content.counters[K + 'vu'] = stamp(now)
  s.gems += giftGems(i)
  addJournal(s, i === 10 ? 'Joyeux Noël' : 'Un cadeau sous l’arbre', GIFTS[i], giftImg(i))
  return { text: GIFTS[i], gems: giftGems(i), img: giftImg(i) }
}
