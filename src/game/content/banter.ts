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
  { id: 'minibus', who: ['caisse', 'location'], lines: ['Le minibus du club est parti ce matin.', 'Ils ont pris Brigitte ?', 'Non. Elle a fait signe par la fenêtre.', 'C’est tout elle.'] },
  { id: 'mousse', who: ['cafe', 'photo'], lines: ['Regarde, j’ai dessiné un vélo dans la mousse.', 'On dirait des lunettes.', 'Je sais.', 'Ne bouge pas, je la prends. Je l’appellerai « Lunettes à la montagne ».'] },
  { id: 'jamais-chaud', who: ['snack', 'glacier'], lines: ['Avec moi, ils ont trop chaud. Avec toi, ils ont trop froid.', 'On devrait se mettre côte à côte.', 'On est côte à côte, Luigi.', 'Alors tout va bien.'] },
  { id: 'escargot', who: ['atelier', 'lavage'], lines: ['Votre escargot a dormi dans ma boîte à outils.', 'Turbo aime l’ordre.', 'Il a laissé une trace sur la clé de douze.', 'C’est sa signature. Vous pouvez la faire encadrer.'] },
  { id: 'taille', who: ['boutique', 'spa'], lines: ['Tu crois qu’on peut dire à un client que ce maillot est trop petit ?', 'Je leur dis de respirer. En général, ils comprennent tout seuls.', 'Et si le bouton part ?', 'Alors c’est toi qui respires.'] },
  { id: 'oreiller', who: ['hebergement', 'spa'], lines: ['On m’a volé un oreiller.', 'Il est ici. Un champion dort dessus depuis hier.', 'Faut-il le réveiller ?', 'L’oreiller, non. Il l’a bien mérité.'] },
  { id: 'arbre', who: ['ecole', 'lavage'], lines: ['Un élève a regardé si loin qu’il a raté le virage.', 'Je sais. J’ai lavé le virage. Il en avait partout.', 'Il va bien ?', 'Très bien. Il demande s’il peut le rater encore une fois.'] },
  { id: 'insomnie', who: ['camping', 'cafe'], lines: ['Tes clients viennent chez moi à six heures. Ils n’ont pas dormi.', 'C’était la chanson aux trente couplets.', 'Elle est belle ?', 'Les vingt premiers, oui.'] },
  { id: 'quatorze', who: ['ebike', 'atelier'], lines: ['La batterie du 14 boude encore.', 'Tu lui as parlé ?', 'Tous les soirs.', 'Essaie d’écouter.', 'Édouard, c’est très beau. Et le fusible était mort.'] },
  { id: 'cloche', who: ['glacier', 'caisse'], lines: ['Quand je sonne, tu pourrais annoncer le parfum du jour ?', 'Bonjour, un forfait, vanille, merci, bonne journée.', 'C’est parfait. Ne change rien.'] },
  { id: 'chute-digne', who: ['photo', 'boutique'], lines: ['Le monsieur de la chute veut un tirage géant.', 'Pour son salon ?', 'Pour son bureau. Il est directeur.', 'Alors il lui faut aussi une cravate. J’en ai une couleur gravier.'] },
  { id: 'grand-bi', who: ['musee', 'location'], lines: ['Personne ne louera jamais le grand-bi.', 'Il a un prénom ?', 'C’est une pièce de musée, Titouan.', 'Il a une tête à s’appeler Edmond.', '… Edmond. Pourquoi pas.'] },
  { id: 'bougies', who: ['resto', 'ebike'], lines: ['Damien, pourriez-vous couper le courant ce soir, dix minutes ?', 'Une panne ?', 'Un anniversaire.', 'Je débranche tout, sauf la 14. Elle a peur du noir.'] },
  { id: 'crier', who: ['tyrolienne', 'camping'], lines: ['Désolé pour les cris de cet après-midi.', 'Quels cris ? On a cru que c’était la chorale.', 'C’était un directeur.', 'Belle voix. Dis-lui de venir au feu, ce soir.'] },
  { id: 'silence', who: ['spa', 'camping'], lines: ['Vous chantez faux, le soir. Je vous entends d’ici.', 'On peut chanter moins fort.', 'Surtout pas. Mes clients s’endorment au troisième couplet. Je l’ai mis dans la brochure.'] },
  { id: 'ardoise', who: ['caisse', 'resto'], lines: ['Votre menu a une faute. « Truite au bleu du ciel. »', 'Ce n’est pas une faute, c’est une vision.', 'Et le prix ?', 'Aussi.'] },
  { id: 'frites', who: ['snack', 'ecole'], lines: ['Tes élèves mangent avant ou après la leçon ?', 'Avant, ils ont peur. Après, ils ont faim.', 'Et pendant ?', 'Pendant, il y en a un qui a des frites dans la poche. Il freine mieux.'] },
  { id: 'poussette', who: ['atelier', 'cafe'], lines: ['On m’a apporté une poussette à réparer.', 'Et alors ?', 'Alors elle descend très bien. J’ai ajouté un frein.', 'Et le bébé ?', 'Il veut une suspension.'] },
  { id: 'trois-fois', who: ['tyrolienne', 'caisse'], lines: ['Je vérifie chaque harnais trois fois.', 'Je compte la caisse trois fois.', 'Et si la troisième fois, c’est différent ?', 'On recommence. Tu ne fais pas ça, toi ?', 'Maurice, tu devrais essayer le spa.'] },
  { id: 'chambre-photo', who: ['hebergement', 'photo'], lines: ['Il me faudrait une photo de la vue, pour la chambre sans fenêtre.', 'Quelle saison ?', 'Les quatre. Je les changerai le matin.', 'Archibald, je vous fais un prix. Et je viendrai voir l’automne.'] },
  { id: 'etiquette', who: ['musee', 'boutique'], lines: ['Un visiteur a pris votre maillot pour une pièce de 1920.', 'Et vous l’avez détrompé ?', 'Il a payé l’entrée une deuxième fois, pour le revoir.', 'Alors laissez-le là. Et relevez un peu la manche gauche.'] },
  { id: 'dernier', who: ['lavage', 'location'], lines: ['Il me reste un vélo à laver. Il n’a pas de propriétaire.', 'Il est de quelle couleur ?', 'Marron. Attends… Rouge. Attends… C’est Brigitte.', 'Elle était partie seule ?', 'Elle a l’air contente, en tout cas.'] },
  { id: 'lune', who: ['observatoire', 'caisse'], lines: ['Maurice, combien pour aller sur la Lune ?', 'Forfait journée ou demi-journée ?', 'Il faut trois jours.', 'Alors prenez l’abonnement.'] },
  { id: 'fromage', who: ['observatoire', 'snack'], lines: ['Un enfant m’a dit que la Lune était en fromage.', 'Quel fromage ?', 'Je n’ai pas demandé.', 'C’est pourtant la première question à poser.'] },
  { id: 'lumiere', who: ['observatoire', 'camping'], lines: ['Votre feu me cache la moitié d’Orion.', 'Laquelle ?', 'Les pieds.', 'On ne fera donc griller que le haut.'] },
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
