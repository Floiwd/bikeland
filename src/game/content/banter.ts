// Surpris à la pause : deux gérants de l'équipe discutent, et l'on entend une nouvelle conversation tous les deux jours.
import type { BuildingId } from '../data'
import type { GameState } from '../state'
import { isBuilt } from '../sim'

/** `lines` : les répliques, en commençant par le premier des deux. L'ordre et les identifiants sont libres : la sauvegarde garde l'identifiant. */
export interface Banter { id: string; who: [BuildingId, BuildingId]; lines: string[] }
export const BANTER: Banter[] = [
  { id: 'bonjour', who: ['caisse', 'cafe'], lines: ['Bonjour, un café, merci, bonne journée.', 'Maurice, tu n’es pas à la caisse. Tu peux t’asseoir.', 'Je sais. Je m’échauffe.'] },
  { id: 'brigitte', who: ['location', 'atelier'], lines: ['Tu peux regarder Brigitte ? Elle fait un bruit triste.', 'C’est la chaîne.', 'Et si c’était moral ?', 'Alors c’est la chaîne, et je lui parlerai.'] },
  { id: 'sauce', who: ['snack', 'cafe'], lines: ['Tu mets quoi dans ton café, pour qu’il soit aussi fort ?', 'Tu mets quoi dans ta sauce ?', 'Belle journée, non ?', 'Magnifique.'] },
  { id: 'jaune', who: ['boutique', 'caisse'], lines: ['Maurice, ce gris ne te rend pas justice.', 'C’est l’uniforme.', 'Je sais, c’est moi qui l’ai commandé. Je m’excuse, justement.'] },
  { id: 'cles', who: ['atelier', 'boutique'], lines: ['Quelqu’un a rangé mes clés par couleur.', 'Quel goût ! Le dégradé est parfait.', 'Josiane.', 'Je dis seulement que le bleu près du vert, il fallait oser.'] },
  { id: 'loin', who: ['ecole', 'photo'], lines: ['Je dis aux élèves de regarder loin.', 'Moi, je leur dis de regarder l’appareil.', 'C’est donc toi, les arbres.'] },
  { id: 'turbo', who: ['lavage', 'ecole'], lines: ['Turbo a fait un mètre vingt aujourd’hui.', 'Il regardait loin ?', 'Il regardait une salade.', 'C’est une façon de regarder loin.'] },
  { id: 'dodo', who: ['hebergement', 'camping'], lines: ['Chez moi, on dort sur un matelas à mémoire de forme.', 'Chez moi, c’est la terre qui a de la mémoire. Elle se souvient de chaque caillou.', 'Et les gens reviennent ?', 'Pour les cailloux, non. Pour les chansons.'] },
  { id: 'triche', who: ['ebike', 'location'], lines: ['Avoue, tu as essayé un e-bike en cachette.', 'Jamais. Brigitte l’aurait su.', 'Ta selle est encore chaude.', 'C’est le soleil. Il a pédalé longtemps.'] },
  { id: 'parfum', who: ['glacier', 'snack'], lines: ['Goûte. C’est mon nouveau parfum.', 'Ça ressemble à ma sauce.', 'C’est ta sauce.', 'Luigi, on ne sera plus jamais amis. Tu m’en remets une boule ?'] },
  { id: 'poussiere', who: ['musee', 'lavage'], lines: ['Ce cadre est couvert d’une poussière de 1912. N’y touchez pas !', 'Trop tard. Il est rouge, vous saviez ?', 'Rouge… Madame, vous venez de réécrire le chapitre trois.'] },
  { id: 'burger', who: ['resto', 'snack'], lines: ['Votre burger, je l’appellerais « pain tiède et son cœur de braise ».', 'Moi, je l’appelle « le numéro deux ».', 'Combien le vendez-vous ?', 'Quatre fois moins que votre phrase.'] },
  { id: 'vertige', who: ['tyrolienne', 'spa'], lines: ['Avant le grand saut, je leur dis de respirer.', 'Après, ils viennent chez moi, et je leur dis la même chose.', 'Entre les deux, ils ne respirent pas du tout.', 'Nous faisons un très beau métier.'] },
  { id: 'chut', who: ['spa', 'glacier'], lines: ['Luigi, ta cloche. Mes clients sursautent dans leur bain.', 'C’est la cloche de Nonna !', 'Deux coups, alors. Doux.', 'Nonna n’a jamais rien fait de doux. Mais pour toi, elle essaiera.'] },
  { id: 'nuit', who: ['camping', 'musee'], lines: ['Venez au feu, ce soir. On chante.', 'Je ne connais que des chants de 1890.', 'Combien de couplets ?', 'Trente et un. Il y a un vélo, une veuve et un évêque.', 'J’apporte du bois.'] },
  { id: 'douze', who: ['hebergement', 'resto'], lines: ['La chambre 12 demande une table avec vue.', 'Elles ont toutes la vue.', 'Je sais. Mais dites-leur que c’est la meilleure.', 'Archibald, vous êtes un artiste.'] },
  { id: 'prise', who: ['ebike', 'cafe'], lines: ['Je peux brancher une batterie derrière ton comptoir ?', 'Pourquoi faire ? Fais-lui boire un café.', 'Gaspard, c’est une batterie.', 'Justement. Je connais mon café.'] },
  { id: 'cadre', who: ['photo', 'musee'], lines: ['Un jour, mes photos seront dans ton musée.', 'Il faut attendre cent ans.', 'J’ai le temps. J’ai surtout une photo de toi sur le grand-bi.', 'On peut commencer par une petite vitrine.'] },
  { id: 'peur', who: ['tyrolienne', 'ecole'], lines: ['Comment fais-tu, avec ceux qui ont peur ?', 'Je leur dis que moi aussi.', 'Et ça marche ?', 'Ils me tiennent la main. Après, on ne sait plus trop qui rassure qui.'] },
  { id: 'housses', who: ['resto', 'boutique'], lines: ['Il me faudrait des housses de chaise couleur boue.', 'Boue du matin ou boue du soir ?', 'Il y a une différence ?', 'Asseyez-vous, Gontran. Cela risque d’être long.'] },
  { id: 'genou', who: ['spa', 'atelier'], lines: ['Mon genou grince quand il va pleuvoir.', 'Une goutte d’huile ?', 'C’est un genou, Édouard.', 'Une petite goutte, alors.'] },
  { id: 'monnaie', who: ['caisse', 'glacier'], lines: ['Une boule vanille. Voici l’appoint.', 'Maurice, pour toi, c’est offert.', 'Impossible. Ma caisse ne le supporterait pas.', 'Elle n’en saura rien.', 'Elle sait tout.'] },
]
export const BANTER_EVERY = 2 // jours entre deux conversations

const num = (s: GameState, key: string) => {
  const v = s.content.counters['pause:' + key]
  return Number.isFinite(v) ? v : 0
}
const there = (s: GameState, id: BuildingId) => s.buildings[id].manager && isBuilt(s, id)
/** Conversations déjà entendues, la plus récente d'abord. */
export const overheard = (s: GameState): Banter[] =>
  BANTER.filter((b) => num(s, b.id) > 0).sort((a, b) => num(s, b.id) - num(s, a.id))
export const isFresh = (s: GameState, b: Banter) => num(s, b.id) === s.totalDays

/** Le matin : une conversation inédite entre deux gérants présents, s'il y en a une. */
export function overhear(s: GameState, rnd: () => number = Math.random): Banter | null {
  const last = Math.max(0, ...BANTER.map((b) => num(s, b.id)))
  if (last && s.totalDays - last >= 0 && s.totalDays - last < BANTER_EVERY) return null
  const list = BANTER.filter((b) => !num(s, b.id) && b.who.every((id) => there(s, id)))
  if (!list.length) return null
  const b = list[Math.min(list.length - 1, Math.floor(rnd() * list.length))]
  s.content.counters['pause:' + b.id] = s.totalDays
  return b
}
