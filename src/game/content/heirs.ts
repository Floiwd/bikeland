// Les anciens parcs continuent sans le joueur : chacun a son repreneur, qui envoie quatre cartes postales.
import type { GameState } from '../state'
import { addJournal } from './state'

export interface Heir { name: string; about: string; img: string; cards: [string, string, string, string] }
export const HEIRS: Heir[] = [
  { name: 'Huguette', about: 'ancienne factrice, connaît tous les raccourcis', img: 'histoires/rep-colette', cards: [
    'J’ai gardé ton bureau tel quel. Sauf la chaise. Et le bureau.',
    'Les habitués demandent de tes nouvelles. Je dis que tu vas bien et que tu dors peu. J’ai deviné.',
    'J’ai rebaptisé un virage à ton nom. C’est celui où tout le monde freine trop tard.',
    'La saison est finie, les comptes sont bons, le café aussi. Tu peux arrêter de t’inquiéter. Moi, j’ai arrêté hier.',
  ] },
  { name: 'Basile et Prune', about: 'jumeaux, jamais d’accord', img: 'histoires/rep-jumeaux', cards: [
    'Tout va bien. (Basile) Tout va presque bien. (Prune)',
    'Nous avons peint la caisse. Une moitié en vert, l’autre en jaune. C’est un compromis.',
    'Prune voulait un saut, Basile voulait un pont. Il y a maintenant un saut par-dessus un pont.',
    'Nous sommes d’accord sur une chose : c’était une bonne idée de nous le confier. Prune précise qu’elle l’a pensé en premier.',
  ] },
  { name: 'Monsieur Anselme', about: 'comptable à la retraite, premier VTT à 63 ans', img: 'histoires/rep-anselme', cards: [
    'J’ai recompté les bornes en bois. Il en manque une. J’ai retrouvé un reçu à ton nom.',
    'J’ai descendu la bleue. Durée : quatorze minutes. Coût en pansements : deux euros dix.',
    'Bénéfice de la semaine : correct. Bénéfice sur le moral : je n’ai pas de colonne pour cela, j’en ai créé une.',
    'J’ai fermé le grand livre à dix-sept heures pour aller rouler. En quarante ans de carrière, cela ne m’était jamais arrivé.',
  ] },
  { name: 'Ingrid', about: 'shapeuse, parle surtout à la terre', img: 'histoires/rep-ingrid', cards: [
    'Terre bonne. Virages bons. Réunion du lundi supprimée.',
    'Il a plu trois jours. J’ai regardé l’eau couler. Elle avait raison, j’ai déplacé la piste.',
    'Un visiteur m’a demandé mon secret. J’ai montré la pelle. Il est reparti déçu, puis il est revenu avec une pelle.',
    'Ta première piste a une nouvelle ligne. Je ne l’ai pas dessinée : les riders l’ont trouvée. Viens la voir avant qu’ils la racontent mal.',
  ] },
  { name: 'Les Vernet', about: 'famille de six, dont quatre à la caisse', img: 'histoires/rep-vernet', cards: [
    'Nous avons emménagé au-dessus de l’atelier. Les enfants s’endorment au bruit de la clé à chocs.',
    'Le petit dernier a vendu quarante forfaits à lui seul. Il fait payer en bonbons. Nous corrigeons.',
    'Mamie Vernet teste les pistes le dimanche. Elle met des notes. Personne n’a encore eu la moyenne.',
    'Mamie a mis dix à ta piste bleue. Elle a pleuré un peu, nous aussi, et le petit a offert un bonbon à tout le monde.',
  ] },
  { name: 'Youssef', about: 'ancien guide, préfère les levers de soleil', img: 'histoires/rep-youssef', cards: [
    'J’ouvre à six heures. Personne ne vient avant neuf. Ce sont mes trois meilleures heures.',
    'Finalement, quelqu’un est venu à six heures. Nous n’avons rien dit. C’était parfait.',
    'Ils sont trente à l’aube, maintenant. Toujours sans parler. On entend seulement les roues libres.',
    'Ce matin, le soleil s’est levé juste dans l’axe de ta première piste. Je crois que tu l’avais fait exprès. Dis-moi que tu l’avais fait exprès.',
  ] },
]
/** Au deuxième parc confié à la même personne, d'autres nouvelles. Même ordre que HEIRS. */
export const LATER_CARDS: Heir['cards'][] = [
  ['Encore un parc ! J’ai prévenu mon vélo jaune. Il a grincé, donc il est d’accord.', 'J’ai distribué ton ancien courrier. Il y avait surtout des factures. Je les ai rendues à l’expéditeur.', 'Deux parcs, une seule casquette. Je la retourne quand je change de bureau.', 'J’ai compté mes kilomètres entre les deux parcs : c’est ma plus belle tournée. Et personne n’a de chien méchant.'],
  ['Deux parcs pour deux, enfin un partage juste ! (Basile) Je prends les deux. (Prune)', 'Chacun gère le sien. Nous nous appelons dix fois par jour pour dire que tout va mieux chez soi.', 'Prune a repeint la moitié du parc de Basile pendant la nuit. Basile avait fait pareil. Tout est à refaire, en pareil.', 'Nous avons échangé nos parcs pour une semaine. Chacun a trouvé que l’autre se débrouillait bien. Ne le répète à aucun des deux.'],
  ['Second établissement : j’ai dû acheter un second crayon. La dépense est justifiée en annexe.', 'J’ai pris la rouge. Durée : confidentielle. Pansements : amortis sur trois ans.', 'Un visiteur m’a appelé « le vieux monsieur qui va vite ». J’ai vérifié : les deux termes sont exacts.', 'Bilan des deux parcs réunis : j’ai perdu quatre kilos et trouvé onze amis. Je ne sais pas dans quel sens passer l’écriture.'],
  ['Autre terre. Plus sèche. On s’apprivoise.', 'Elle ne tenait pas. J’ai attendu la pluie. Elle tient.', 'On m’a proposé un bureau. J’y range les pelles.', 'Les deux parcs se ressemblent, dit-on. Non. Il y en a un qui aime les virages, et un qui aime les sauts. J’ai écouté, c’est tout.'],
  ['Nous avons dû agrandir la famille : une cousine tient la nouvelle caisse. Elle accepte aussi les biscuits.', 'Le petit dernier a formé son remplaçant. Il a cinq ans et des exigences.', 'Mamie note maintenant deux parcs. Elle les met en concurrence, et cela marche beaucoup trop bien.', 'Repas de famille entre les deux parcs, à mi-chemin, sur le bord de la route. Trois riders se sont arrêtés, et ils sont restés jusqu’au dessert.'],
  ['Ici, le soleil arrive par l’autre côté. J’ai déplacé ma tasse.', 'Le premier est venu à six heures moins dix. Il s’est excusé d’être en avance. J’avais fait la même chose.', 'J’ai demandé aux trente de l’autre parc de venir voir. Ils sont venus. Ils ont hoché la tête. Grand succès.', 'Je vois un lever dans chaque parc, un jour sur deux. Quand on me demande lequel je préfère, je réponds : demain.'],
]
export const CARD_EVERY = 5 // jours entre deux cartes, tous parcs confondus
export const CARD_GEMS = 2
export const LAST_CARD_GEMS = 8

const num = (s: GameState, key: string) => {
  const v = s.content.counters[key]
  return Number.isFinite(v) ? v : 0
}
export interface FormerPark { no: number; name: string | null; heir: Heir; cards: string[] }
/** Les parcs transmis, le plus récent d'abord. */
export const formerParks = (s: GameState): FormerPark[] =>
  Array.from({ length: Math.max(0, Math.min(60, Math.floor(s.prestige.count) || 0)) }, (_, i) => {
    const who = i % HEIRS.length, heir = Math.floor(i / HEIRS.length) % 2 ? { ...HEIRS[who], cards: LATER_CARDS[who] } : HEIRS[who]
    return { no: i + 1, name: s.content.yearbook.find((p) => p.park === i + 1 && p.name)?.name ?? null, heir, cards: heir.cards.slice(0, Math.max(0, num(s, `carte:${i + 1}`))) }
  }).reverse()
export const parkTitle = (p: FormerPark) => (p.name ? `« ${p.name} »` : p.no === 1 ? 'Ton premier parc' : `Ton parc n° ${p.no}`)

/** Le matin : une carte du parc qui a le moins écrit, le plus ancien en cas d'égalité. */
export function tickCards(s: GameState) {
  const waiting = formerParks(s).filter((p) => p.cards.length < p.heir.cards.length)
  if (!waiting.length) return
  // la première carte n'arrive pas le lendemain du départ
  if (!num(s, 'carte-jour')) { s.content.counters['carte-jour'] = s.totalDays; return }
  if (s.totalDays - num(s, 'carte-jour') < CARD_EVERY) return
  s.content.counters['carte-jour'] = s.totalDays
  const p = waiting.reduce((a, b) => (b.cards.length < a.cards.length || (b.cards.length === a.cards.length && b.no < a.no) ? b : a))
  const n = p.cards.length + 1
  s.content.counters[`carte:${p.no}`] = n
  const gems = n === p.heir.cards.length ? LAST_CARD_GEMS : CARD_GEMS
  s.gems += gems
  const title = `${parkTitle(p)} : des nouvelles`
  const text = `« ${p.heir.cards[n - 1]} » ${p.heir.name}`
  s.news.push({ title, text: `${text}. +${gems} gemmes.${n === p.heir.cards.length ? ' Une invitation t’attend dans Gestion, onglet Vie.' : ''}`, img: p.heir.img })
  addJournal(s, title, text, p.heir.img)
}
