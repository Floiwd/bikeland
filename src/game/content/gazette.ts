// La gazette locale : une édition par semaine, écrite d'après ce qui s'est vraiment passé au parc.
import { CRAFT_NEWS, PLAYS, craftRank } from './crafts'
import { descents, freshWin } from './descent'
import { ECHO_NEWS } from './echoes'
import { ECHO_NEWS_2 } from './echoes2'
import { MORE_SAGA, MORE_UNES } from './gazette3'
import { LOCAL_UNES, STORY_UNES } from './gazette4'
import { LOCAL_SAGA } from './gazetteFar'
import { decisionTold } from './recall'
import { SAGAS } from './sagaEchoes'
import { caseName, lastCase } from './detective'
import { LOCALS, chaptersOf } from './regulars'
import { PISTES, WORLD_ID, type WorldId } from '../data'
import { caredFor } from './care'
import type { GameState } from '../state'
import { goodTrails } from './goodTrails'
import { inTurn } from './returning'
import { fairPrice, isBuilt, pisteFun } from '../sim'
import { species } from './animals'
import { featsDone } from './feats'
import { surprisesFound } from './surprises'
import { tripsSeen } from './trips'
import { nightsSeen } from './nights'
import { excusesHeard } from './excuses'
import { partyReport, lower } from './festival'
import { guideReport } from './guide'
import { graduates } from './pupils'
import { count, type JournalEntry } from './state'
import { cluesFound, hunt, treasureDone } from './treasure'

export interface Issue {
  no: number
  day: number
  title: string // la une
  lead: string
  img: string
  story: string // l'autre article, vide s'il n'y a rien à raconter
  saga: string // la petite annonce à suivre
  ad: string
  tip: string // l'horoscope du rider
}
const KEEP = 12
export const GAZETTE: Record<WorldId, { name: string; motto: string }> = {
  alpes: { name: 'L’Écho des Cimes', motto: 'Le journal qui monte, puis qui redescend' },
  canyon: { name: 'Le Crotale enchaîné', motto: 'Toute la poussière, rien que la poussière' },
  ile: { name: 'La Gazette du Lagon', motto: 'Parfois livrée sèche' },
}
export const gazette = GAZETTE[WORLD_ID]

const n = (x: number) => Math.round(x).toLocaleString('fr-FR')
const open = (s: GameState) => PISTES.filter((p) => s.pistes[p.id].open)
/** Une bonne piste par semaine, à tour de rôle. */
const best = (s: GameState) => inTurn(goodTrails(s), s.totalDays / 7)
const worst = (s: GameState) => open(s).reduce((a, p) => (s.pistes[p.id].cond < s.pistes[a.id].cond ? p : a))

/** Les chiffres de la semaine, et ceux d'avant pour comparer. */
function week(s: GameState) {
  const sum = (h: GameState['history']) => ({ days: h.length, riders: h.reduce((a, d) => a + d.riders, 0), sat: h.length ? h.reduce((a, d) => a + d.sat, 0) / h.length : 0 })
  const now = s.history.slice(-7)
  const before = s.history.slice(-14, -7)
  const top = now.reduce((a, d) => (d.riders > a.riders ? d : a))
  return { ...sum(now), top, before: before.length === 7 ? sum(before) : null }
}
type Week = ReturnType<typeof week>
interface Angle { id: string; img: string; weight: number; when: (s: GameState, w: Week) => boolean; title: (s: GameState, w: Week) => string; lead: (s: GameState, w: Week) => string }

/** Ce qui date de moins d'une semaine, d'après un compteur de jour. */
const lately = (s: GameState, key: string) => { const d = s.content.counters[key]; return Number.isFinite(d) && s.totalDays - d >= 0 && s.totalDays - d <= 7 }
/** Cette décision s'est présentée dans la semaine. */
const told = (s: GameState, id: string) => { const d = s.content.seen[id]; return Number.isFinite(d) && s.totalDays - d >= 0 && s.totalDays - d <= 7 }
const party = (s: GameState) => (lately(s, 'fete:jour') ? partyReport(s) : null)
const note = (s: GameState) => (lately(s, 'guide:jour') ? guideReport(s) : null)

/** Les unes possibles : la plus parlante passe d'abord, et on évite de répéter une une récente. */
export const ANGLES: Angle[] = [
  { id: 'nom', img: 'histoires/panneau', weight: 14, when: (s) => !!s.content.parkName && s.totalDays - (s.content.counters['nom-jour'] ?? -99) <= 7, title: (s) => `Il s’appelle « ${s.content.parkName} »`, lead: () => 'Le panneau est peint, le village en parle. Le facteur cherche encore le bon casier, et trois voisins assurent que l’idée venait d’eux.' },
  { id: 'boom', img: 'histoires/brocante', weight: 9, when: (_s, w) => !!w.before && w.riders > w.before.riders * 1.5, title: () => 'Mais d’où viennent tous ces gens ?', lead: (_s, w) => `${n(w.riders)} visiteurs cette semaine, contre ${n(w.before!.riders)} la précédente. Le boulanger a fermé à dix heures, faute de pain, et de force.` },
  { id: 'hausse', img: 'histoires/vacanciers', weight: 5, when: (_s, w) => !!w.before && w.riders > w.before.riders * 1.15, title: () => 'Le parc grandit, le parking transpire', lead: (_s, w) => `Avec ${n(w.riders)} visiteurs en sept jours, la fréquentation monte encore. Notre envoyé spécial cherche toujours sa voiture.` },
  { id: 'baisse', img: 'histoires/parkingvide', weight: 7, when: (_s, w) => !!w.before && w.riders < w.before.riders * 0.8, title: () => 'Semaine calme : on a entendu un oiseau', lead: (_s, w) => `Seulement ${n(w.riders)} visiteurs, contre ${n(w.before!.riders)} la semaine d’avant. L’oiseau, interrogé, se dit satisfait.` },
  { id: 'adore', img: 'histoires/debutantes', weight: 5, when: (_s, w) => w.sat >= 85, title: () => 'Ils repartent avec le sourire, et c’est louche', lead: (_s, w) => `${n(w.sat)} % de satisfaction moyenne. Notre rédaction a cherché un mécontent pendant deux jours. Il s’était trompé de parc.` },
  { id: 'grogne', img: 'histoires/critique', weight: 8, when: (_s, w) => w.sat < 55, title: () => 'Ça râle en bas des pistes', lead: (_s, w) => `La satisfaction plafonne à ${n(w.sat)} %. Le livre d’or a dû être remplacé : le précédent était rempli de points d’exclamation.` },
  { id: 'usee', img: 'histoires/ornieres', weight: 7, when: (s) => s.pistes[worst(s).id].cond < 45 && !caredFor(s, worst(s).id, 1), title: (s) => `${worst(s).name} : la piste qui secoue`, lead: (s) => `État mesuré par nos soins : ${n(s.pistes[worst(s).id].cond)} %. Un lecteur y a perdu un plombage, et retrouvé celui de l’an dernier.` },
  { id: 'nickel', img: 'histoires/benevoles', weight: 3, when: (s) => open(s).every((p) => s.pistes[p.id].cond > 88 || caredFor(s, p.id, 1)), title: () => 'Pistes : on pourrait manger dessus', lead: () => 'Un lecteur a essayé, avec une tartine. Il recommande la confiture, et déconseille le deuxième virage.' },
  { id: 'cher', img: 'histoires/inventaire', weight: 6, when: (s) => s.price > fairPrice(s) * 1.2, title: (s) => `${n(s.price)} € la journée : le débat du comptoir`, lead: () => 'Les uns trouvent cela trop cher, les autres aussi, mais ils y retournent. Le patron du café se frotte les mains.' },
  { id: 'donne', img: 'histoires/surplus', weight: 5, when: (s) => s.price < fairPrice(s) * 0.8, title: (s) => `À ${n(s.price)} €, est-ce encore un prix ?`, lead: () => 'Des familles viennent de loin pour vérifier que ce n’est pas une faute de frappe. Notre imprimeur, vexé, dément.' },
  { id: 'sans-wc', img: 'histoires/file', weight: 7, when: (s) => !isBuilt(s, 'toilettes'), title: () => 'Toilettes : l’enquête qui presse', lead: () => 'Toujours rien à l’horizon. Les buissons du bas de la piste ont lancé une pétition.' },
  { id: 'sans-snack', img: 'histoires/frigo', weight: 5, when: (s) => !isBuilt(s, 'snack'), title: () => 'Où manger au parc ? Nulle part.', lead: () => 'Notre critique gastronomique a noté sa propre barre de céréales. Deux étoiles, pour la vue.' },
  { id: 'coqueluche', img: 'histoires/virageune', weight: 4, when: (s) => pisteFun(s, best(s).id) >= 60, title: (s) => `${best(s).name}, la piste dont tout le monde parle`, lead: () => 'À la boulangerie, chez le coiffeur, et même pendant le discours du maire. Surtout pendant le discours du maire.' },
  { id: 'grande-journee', img: 'histoires/mareecasques', weight: 3, when: (_s, w) => w.top.riders > (w.riders / w.days) * 1.4, title: (_s, w) => `${n(w.top.riders)} visiteurs en une seule journée`, lead: () => 'Un témoin parle d’« une marée de casques ». Un autre parle surtout de sa place dans la file.' },
  { id: 'chantier', img: 'histoires/travaux', weight: 5, when: (s) => Object.values(s.lots).some((l) => l.buildLeft > 0), title: () => 'Ça construit, ça construit', lead: () => 'Un nouveau bâtiment sort de terre. Six retraités surveillent les travaux depuis la barrière et ne sont pas d’accord avec la grue.' },
  { id: 'noire', img: 'histoires/secours', weight: 3, when: (s) => open(s).some((p) => p.level === 'noire'), title: () => 'Nous avons essayé la noire', lead: () => 'Notre journaliste sportif l’a descendue pour vous. L’article paraîtra dès qu’il aura retrouvé l’usage de ses mains.' },
  // ce que le joueur a fait cette semaine dans l'onglet Vie
  { id: 'fete', img: 'fetes/lendemain', weight: 12, when: (s) => party(s)?.score === 3, title: () => 'La fête du parc : nous avons des preuves', lead: (s) => `Nos photographes recevaient ${lower(party(s)?.guests.name ?? 'Tout le monde')}. Les photos sont floues, le photographe dansait. Un tuba attend toujours son propriétaire.` },
  { id: 'fete-calme', img: 'fetes/plate', weight: 9, when: (s) => (party(s)?.score ?? 3) < 2, title: () => 'La fête du parc : on s’est couchés tôt', lead: () => 'Ambiance feutrée, piste de danse très propre. Notre envoyé spécial a fini ses mots croisés. Il recommande de mieux écouter les invités la prochaine fois.' },
  { id: 'guide-haut', img: 'guide/sapin3', weight: 12, when: (s) => note(s)?.sapins === 3, title: () => 'Trois sapins ! Le maire a pleuré', lead: () => 'La note maximale du Guide des Sentiers. Le maire a pleuré, la fanfare a joué, puis le maire a pleuré à cause de la fanfare.' },
  { id: 'guide-bas', img: 'guide/inspecteur', weight: 7, when: (s) => note(s)?.sapins === 0, title: () => (WORLD_ID === 'alpes' ? 'Zéro sapin : la forêt se dit vexée' : 'Zéro sapin : le Guide garde les siens'), lead: () => 'Le Guide des Sentiers n’a rien accordé. ' + (WORLD_ID === 'alpes' ? '« Il y en a pourtant quarante mille autour », fait remarquer un bûcheron.' : '« Il n’en pousse pas un seul par ici », fait remarquer un habitué. « Il aurait pu en apporter. »') },
  { id: 'tresor', img: 'tresor/carte', weight: 8, when: (s) => lately(s, 'tresor:jour') && !treasureDone(s), title: () => 'Carte au trésor : le village sort les pelles', lead: (s) => `${n(cluesFound(s))} morceau${cluesFound(s) > 1 ? 'x' : ''} sur ${hunt.riddles.length}. La quincaillerie n’a plus une pelle en rayon. Le trou de la place du marché n’a rien donné, à part une fuite d’eau.` },
  { id: 'tresor-fin', img: 'tresor/pelle', weight: 14, when: (s) => lately(s, 'tresor:jour') && treasureDone(s), title: () => 'Le trésor est retrouvé, on rebouche les trous', lead: () => 'Tout le village affirme qu’il savait depuis le début. Le musée agrandit sa vitrine. Quarante-deux pelles d’occasion sont à vendre.' },
  { id: 'eleve', img: 'eleves/suzon-diplome', weight: 6, when: (s) => graduates(s).length > 0 && lately(s, 'eleve:jour'), title: () => 'On apprend à tout âge, surtout à tomber', lead: (s) => `Le parc a déjà formé ${graduates(s).map((p) => p.name).join(', ')}. La liste d’attente compte un pharmacien, deux religieuses et un chat, inscrit par erreur.` },
  { id: 'faune', img: 'souvenirs/appareil', weight: 5, when: (s) => species(s).length >= 4 && lately(s, 'animal-jour'), title: () => 'La faune locale demande un droit à l’image', lead: (s) => `${n(species(s).length)} espèces déjà photographiées au parc. L’une d’elles pose désormais de profil, toujours le même, et refuse le flash.` },
  { id: 'megaride', img: 'histoires/victoire', weight: 6, when: (s) => (s.content.counters['duel:gagnes'] ?? 0) > 0, title: () => 'Mega Ride : « Nous n’avons pas perdu, nous avons partagé »', lead: () => 'Le directeur du parc voisin a commenté sa défaite pendant quarante minutes. Notre dictaphone a demandé une pause.' },
  // toujours possibles
  { id: 'comptoir', img: 'histoires/comptoir', weight: 1, when: () => true, title: () => 'Le café du parc, ce lieu de pouvoir', lead: () => 'C’est là, entre deux tartines, que se décide l’avenir des virages. Nous y avons passé la semaine, par pure conscience professionnelle.' },
  { id: 'direct', img: 'histoires/roger', weight: 9, when: (s) => s.totalDays - (s.content.counters['direct:jour'] ?? -99) <= 7, title: () => 'Papi Roger au micro : la sono a survécu', lead: (s) => `La finale commentée en direct a réveillé trois villages. ${s.content.championship.results[0]?.podium[0] ?? 'Le vainqueur'} a gagné, dit-on. Personne n’a entendu le nom, Roger criait.` },
  { id: 'excuses', img: 'histoires/photochute', weight: 4, when: (s) => excusesHeard(s) >= 3, title: () => 'Chutes : ce n’était jamais leur faute', lead: (s) => `Le parc tient un livre des excuses. ${excusesHeard(s)} pages déjà. Les animaux du secteur ont pris un avocat.` },
  { id: 'riposte', img: 'histoires/directeur', weight: 6, when: (s) => (s.content.counters['duel:dejoues'] ?? 0) > 0, title: () => 'Mega Ride : un plan génial, encore raté', lead: () => 'Le directeur parle d’une fuite. Son stagiaire a tout raconté à la boulangerie, à la poste, puis à la boulangerie.' },
  { id: 'farfelus', img: 'histoires/critique', weight: 5, when: (s) => featsDone(s) >= 2, title: (s) => `${featsDone(s)} records, et un notaire épuisé`, lead: () => '« J’ai fait dix ans d’études pour compter des tutus », confie l’homme de loi. Il précise que ce sont ses meilleures années.' },
  { id: 'surprises', img: 'surprises/canard', weight: 5, when: (s) => surprisesFound(s) >= 3, title: () => 'Mais qui pose tout ça ?', lead: (s) => `${surprisesFound(s)} objets ramassés au bord des pistes. La gendarmerie n’a pas de piste. Le parc, si, et c’est bien le problème.` },
  { id: 'voyages', img: 'voyages/ligurie', weight: 5, when: (s) => tripsSeen(s) >= 2, title: () => 'Ils sont partis à trois, ils reviennent avec onze histoires', lead: (s) => `${tripsSeen(s)} destinations au compteur du minibus du club. Le compteur, lui, est resté bloqué quelque part après la première.` },
  { id: 'nuits', img: 'histoires/nuit', weight: 5, when: (s) => nightsSeen(s) >= 2, title: () => 'Que font-ils là-haut, le soir ?', lead: () => 'Des lumières, des rires, un accordéon. Notre journaliste est monté vérifier à dix-neuf heures. Il n’a pas rendu son article.' },
  { id: 'nuits2', img: 'nuits/pleinelune', weight: 5, when: (s) => nightsSeen(s) >= 10, title: () => 'La montagne ne ferme pas, elle baisse la lumière', lead: (s) => `${nightsSeen(s)} soirées déjà racontées dans le carnet du parc. Notre journaliste a demandé un horaire de nuit. Le journal a demandé un journaliste de jour.` },
  { id: 'parrain', img: 'histoires/maillots', weight: 7, when: (s) => !!s.content.championship.sponsored && (s.content.counters['coach:place'] ?? 0) > 0, title: (s) => `Dans la roue de ${s.content.championship.sponsored}`, lead: () => 'Notre journaliste a suivi une séance d’entraînement aux couleurs du parc. Il a tenu quatre minutes, dont trois à lacer ses chaussures.' },
  { id: 'manuel', img: 'histoires/minibus', weight: 1, when: () => true, title: () => 'Le vélo entre au programme de l’école', lead: () => 'Lecture, calcul, dérapage. Les parents demandent des cours du soir. Les enfants proposent de les donner.' },
  { id: 'meteo', img: 'histoires/buse', weight: 1, when: () => true, title: () => 'Météo : nous nous excusons pour samedi', lead: () => 'Nous avions annoncé un grand soleil. Notre spécialiste regardait la mauvaise fenêtre. Il a été changé de bureau.' },
  { id: 'statue', img: 'histoires/plaque', weight: 1, when: () => true, title: () => 'Une statue pour l’inventeur de la pause', lead: () => 'La souscription est ouverte. Le sculpteur s’est arrêté à mi-hauteur, par respect pour le sujet.' },
  { id: 'chronique-genou', img: 'histoires/secours', weight: 1, when: () => true, title: () => 'La chronique du genou', lead: () => 'Le gauche sent la pluie, le droit sent le vent. Le docteur du village envisage de remplacer la station météo.' },
  { id: 'formats', img: 'histoires/sprint', weight: 4, when: (s) => (s.content.counters.races ?? 0) >= 3, title: (s) => `${n(s.content.counters.races ?? 0)} courses, et toujours pas de perdant`, lead: () => 'Tous les coureurs battus ont une explication. Nous les publierons dans un numéro spécial, en trois volumes.' },
  { id: 'gadoue', img: 'histoires/teinturiere', weight: 4, when: (s) => (s.content.counters.races ?? 0) >= 15, title: () => 'Gadoue : la teinturière demande une trêve', lead: () => 'Elle a rendu quarante maillots de la même couleur. Leurs propriétaires se les sont échangés sans rien dire.' },
  { id: 'refrain', img: 'histoires/pumpages', weight: 4, when: (s) => (s.content.counters.races ?? 0) >= 28, title: () => 'Le Refrain : la chanson que le village ne supporte plus', lead: () => 'Sept fois le même obstacle, sept fois « hop ». Le boulanger le chante en pétrissant, et sa femme a demandé un deuxième lit.' },
  { id: 'saluts', img: 'histoires/duo', weight: 4, when: (s) => (s.content.counters.saluts ?? 0) >= 30, title: () => 'Ici, on vous dit bonjour, et on le pense', lead: (s) => `Déjà ${n(s.content.counters.saluts ?? 0)} riders salués en personne. Certains redescendent exprès pour l’être une deuxième fois.` },
  { id: 'fresque', img: 'histoires/fresque', weight: 4, when: (s) => told(s, 'piste-fresque'), title: () => 'Un mur, un oiseau, zéro contravention', lead: () => 'La fresque du wallride attire les curieux. « Je la comprends mieux à trente à l’heure », assure un critique d’art, casque sur la tête.' },
  { id: 'cadenas', img: 'histoires/cadenas', weight: 4, when: (s) => told(s, 'piste-cadenas'), title: () => 'L’amour pèse deux cents kilos', lead: () => 'Le pont suspendu a été pesé, avec ses cadenas. Un plongeur propose de remonter les clés du ravin. Certains couples ont refusé.' },
  { id: 'rocher', img: 'histoires/rocher', weight: 4, when: (s) => told(s, 'piste-rocher'), title: () => 'Affaire du rocher : un suspect très bien fleuri', lead: () => 'Il pesait quatre-vingt-dix kilos et répondait au nom de Gérard. Ses proches, une trentaine de cailloux, attendent son retour.' },
  { id: 'chauves', img: 'histoires/chauves', weight: 4, when: (s) => told(s, 'piste-chauves'), title: () => 'Elles vivent la tête en bas et ne se plaignent pas', lead: () => 'Les chauves-souris du tunnel ont été recensées : onze, toutes de bonne humeur. Notre reporter a crié une fois. Il s’en excuse.' },
  { id: 'telescope', img: 'histoires/nuitclaire', weight: 3, when: (s) => isBuilt(s, 'observatoire'), title: () => 'La Lune, vue du parc : « Des virages intéressants »', lead: () => 'Depuis l’ouverture de l’observatoire, les shapers veulent tous copier le même cratère. Il fait quatre-vingts kilomètres de large.' },
  { id: 'cascade', img: 'histoires/arcenciel', weight: 3, when: (s) => PISTES.some((p) => s.pistes[p.id].open && s.pistes[p.id].slots.includes('cascade')), title: () => 'Propres avant même la station de lavage', lead: () => 'Le passage sous la cascade rend les vélos impeccables pendant onze secondes. Puis vient la terre. Les riders se disent comblés.' },
  { id: 'lucette', img: 'histoires/tirefesses2', weight: 5, when: (s) => told(s, 'saga-lucette4'), title: () => 'Lucette, 87 ans, reprend du service', lead: () => 'Le tire-fesses de 1958 tourne à nouveau. « Ne vous retournez pas », répète-t-elle à chacun. Tout le monde se retourne. Elle sourit.' },
  { id: 'dolores', img: 'histoires/radiopirate2', weight: 5, when: (s) => told(s, 'saga-radio4'), title: () => 'Radio Coyote : cinquante ans d’antenne, un auditeur', lead: () => 'Ils sont désormais des centaines. Dolores continue d’annoncer la météo de 1974. Nos services météo ont demandé à la rencontrer.' },
  { id: 'teva', img: 'histoires/bouteille2', weight: 5, when: (s) => told(s, 'saga-bouteille4'), title: () => 'Il a traversé la mer pour une pente', lead: () => 'Teva a descendu sa première piste, puis l’a remontée à pied pour vérifier. Il confirme : « Elle penche vraiment. »' },
  { id: 'firmin', img: 'objets/montre', weight: 5, when: (s) => chaptersOf(s, 'firmin') >= 5, title: () => 'Ils avaient rendez-vous il y a trente et un ans', lead: () => 'L’un lisait 10 h 17, l’autre 17 h 10. Firmin et Lucien se sont enfin trouvés en bas des pistes. L’horloger du village parle d’« un cas très instructif ».' },
  { id: 'odette', img: 'objets/gateau', weight: 5, when: (s) => chaptersOf(s, 'odette') >= 5, title: () => 'Le gâteau qui se prépare en descendant', lead: () => 'La recette d’Odette commence par « Prendre un vélo ». Trois lecteurs l’ont essayée. Deux gâteaux sont arrivés, et tous les lecteurs.' },
  { id: 'wanda', img: 'objets/canard', weight: 5, when: (s) => chaptersOf(s, 'wanda') >= 5, title: () => 'Roue arrière : un canard entre au jury', lead: () => 'Dix-sept secondes pour Wanda, et un arbitre en plastique que personne n’ose contester. La fédération réfléchit. Le canard flotte.' },
  { id: 'ulysse', img: 'objets/ukulele', weight: 5, when: (s) => chaptersOf(s, 'ulysse') >= 5, title: () => 'La grille des tarifs, en do majeur', lead: () => 'Chaque mardi, Ulysse et sa complice chantent les prix du parc dans la file. On vient de loin, et on repart avec le tarif réduit dans la tête.' },
  { id: 'perle', img: 'objets/carte', weight: 5, when: (s) => chaptersOf(s, 'perle') >= 5, title: () => 'La carte des endroits où il ne se passe rien', lead: () => 'Perle y a mis des cailloux, un banc et un silence. La mairie voulait y ajouter la mairie. Perle a répondu qu’elle passerait écouter.' },
  { id: 'kevin', img: 'objets/chaussette', weight: 5, when: (s) => chaptersOf(s, 'kevin') >= 5, title: () => 'La chaussette rayée est retrouvée, fin des recherches', lead: () => 'Elle était dans l’autre. Les neuf chaussettes confiées à Loris cherchent toujours leur propriétaire. Se présenter au bureau, avec le pied.' },
  ...LOCALS.map((x): Angle => ({ id: x.id, img: x.img, weight: 5, when: (s) => chaptersOf(s, x.id) >= 5, title: () => x.une.title, lead: () => x.une.lead })),
  ...PLAYS.map((id): Angle => ({ id: 'metier-' + id, img: id, weight: 4, when: (s) => craftRank(s, id) >= 3, title: () => CRAFT_NEWS[id].title, lead: () => CRAFT_NEWS[id].lead })),
  { id: 'patron-champion', img: 'histoires/victoire', weight: 6, when: (s) => !!freshWin(s), title: (s) => `La direction du parc bat ${freshWin(s)} au chrono`, lead: () => 'Le chronomètre a été vérifié, puis pesé, puis vérifié. « Je connaissais un peu la piste », a déclaré le vainqueur, qui en est propriétaire.' },
  { id: 'patron-roule', img: 'histoires/virage', weight: 3, when: (s) => descents(s) >= 3 && lately(s, 'descente-jour'), title: () => 'Mais qui est ce rider qui a les clés du portail ?', lead: () => 'On aperçoit chaque jour ou presque la même silhouette, à lire le terrain comme un journal. Notre journal, justement, l’a reconnue : c’est la direction. Elle roule. Et elle range derrière elle.' },
  ...ECHO_NEWS,
  ...ECHO_NEWS_2,
  ...SAGAS.map((x): Angle => ({ id: 'saga-' + x.id, img: x.une.img, weight: 4, when: x.when, title: () => x.une.title, lead: () => x.une.lead })),
  { id: 'enquete-ok', img: 'histoires/moustache', weight: 6, when: (s) => !!lastCase(s, 7)?.solved, title: (s) => `« ${caseName(s)} » : l’affaire est résolue`, lead: () => 'La direction du parc a trouvé avant la gendarmerie, qui n’était pas au courant. Hippolyte, détective du dimanche, parle d’une « belle collaboration ». Il tenait la loupe.' },
  { id: 'enquete-non', img: 'histoires/moustache', weight: 4, when: (s) => lastCase(s, 7)?.solved === false, title: (s) => `« ${caseName(s)} » : la vérité éclate enfin`, lead: () => 'Le parc a cherché, puis Hippolyte a expliqué. « Je le savais depuis le début », dit-il. Son carnet, que nous avons vu, contient surtout une recette de soupe.' },
  { id: 'mystere', img: 'histoires/gants', weight: 1, when: () => true, title: () => 'Le mystère du gant gauche', lead: () => 'Pourquoi ne perd-on jamais que le gauche ? Le bureau des objets trouvés en compte quarante et un. L’enquête continue.' },
  { id: 'dictionnaire', img: 'histoires/registre', weight: 1, when: () => true, title: () => 'Parlez-vous le rider ?', lead: () => '« Ça passe » signifie « je n’ai pas regardé ». « Petite montée » signifie « prends à manger ». Notre lexique complet, à découper.' },
  { id: 'sondage', img: 'histoires/randonneurs', weight: 1, when: () => true, title: () => 'Sondage : 100 % des riders ont mal quelque part', lead: () => 'Parmi eux, 94 % reviennent le lendemain. Les 6 % restants sont revenus le soir même.' },
  { id: 'chien', img: 'histoires/chien', weight: 1, when: (s) => !!s.content.flags.mascotte, title: () => 'Dérailleur élu personnalité de la semaine', lead: () => 'Le chien du parc devance le maire de deux cents voix. Il a accepté son prix, puis l’a enterré derrière l’atelier.' },
]

/** Une petite annonce à suivre, semaine après semaine, puis on recommence avec une autre histoire. */
export const SAGA = [
  'PERDU gant gauche, bleu, près de la navette. Grande valeur sentimentale. Écrire à Paulin.',
  'TROUVÉ gant gauche, bleu. J’en avais justement perdu un droit. Écrire à Rosalie.',
  'À ROSALIE. C’est bien le mien. Il sent maintenant la lavande. Comment faites-vous ? Paulin.',
  'À PAULIN. C’est un secret de famille. Je vous le rends samedi, en bas de la verte, à dix heures. Rosalie.',
  'À ROSALIE. J’étais en bas de la verte. Il y avait trois cents personnes. Quel casque portiez-vous ? Paulin.',
  'À PAULIN. Le vert. Je suis restée jusqu’à midi. J’ai gardé le gant, il commençait à pleuvoir. Rosalie.',
  'À ROSALIE. Samedi prochain, je serai celui qui n’a qu’un gant. Paulin.',
  'À PAULIN. Vous roulez très mal d’une main. J’ai beaucoup ri. Samedi prochain ? Rosalie.',
  'CHERCHONS tandem d’occasion, bon état, freins indispensables. Rosalie et Paulin.',
  'REMERCIEMENTS à la personne du tandem. Nous avons tourné à gauche tous les deux, mais pas au même moment. R. et P.',
  'Rosalie et Paulin ont la joie d’annoncer leur mariage. Tenue correcte, casque obligatoire, gants dépareillés.',
  'À VENDRE tandem, un seul tour, à cause d’un heureux événement. Cherchons plutôt une remorque. R. et P.',
  // deuxième histoire : le nain de jardin de M. Bouvier
  'DISPARU nain de jardin, bonnet rouge, air sérieux. Récompense. M. Bouvier, 4, chemin du Lavoir.',
  'REÇU une carte postale signée de mon nain. Il est au départ de la rouge. Il dit qu’il va bien. M. Bouvier.',
  'AU NAIN. Rentre, les géraniums te demandent. M. Bouvier.',
  'REÇU une photo : il porte maintenant un casque. Au moins, il est prudent. M. Bouvier.',
  'À CELUI QUI PROMÈNE MON NAIN. Il s’enrhume. Il y a une petite écharpe sur ma boîte aux lettres. M. Bouvier.',
  'L’écharpe a disparu. Merci. M. Bouvier.',
  'REÇU une photo du nain dans la navette, côté fenêtre. Il n’a jamais eu l’air aussi content. M. Bouvier.',
  'CHERCHE vélo d’occasion, taille homme, soixante-dix-huit ans. J’ai envie de voir ce qu’il voit. M. Bouvier.',
  'AU NAIN. J’ai fait la verte ce matin. Je t’ai cherché partout. J’ai trouvé des amis. M. Bouvier.',
  'RETROUVÉ ! Il m’attendait sur le banc du bas, avec son casque et une gaufre. M. Bouvier.',
  'À CELUI QUI L’A PROMENÉ. Reprenez-le quand vous voulez. Moi aussi, d’ailleurs. M. Bouvier.',
  'À DONNER géraniums, à qui saura leur parler. Le nain et moi sommes en descente jusqu’à dimanche. M. Bouvier.',
  // troisième histoire : la boîte à livres
  'QUI a posé une boîte à livres en haut de la bleue ? Il n’y a qu’un livre dedans, sur les poules. La navette.',
  'RENDEZ le livre sur les poules. Je n’avais pas fini. Une lectrice.',
  'LE LIVRE est revenu. Il manque la page 112. Quelqu’un sait-il ce que fait la poule ? Une lectrice.',
  'À LA LECTRICE. La poule s’en va. Je n’ai pas supporté, j’ai arraché la page. Pardon. Un rider.',
  'AU RIDER. Où va-t-elle ? Une lectrice.',
  'À LA LECTRICE. Page 113, elle traverse la route. Personne ne dit pourquoi. Un rider.',
  'NOUS SOMMES quarante à lire ce livre. Merci de noter votre page au crayon, et de cesser de raconter la fin. La navette.',
  'L’AUTEURE du livre est venue au parc. Elle ne savait pas qu’elle avait des lecteurs. Elle a pleuré, puis elle a pris la bleue. La navette.',
  'L’AUTEURE écrit une suite. La poule a un vélo. Une lectrice, très émue.',
  'LA BOÎTE À LIVRES est pleine. Nous en posons une deuxième. Elle ne contient qu’un livre, sur les canards. La navette.',
  // quatrième histoire : la cloche du maire
  'DISPARUE cloche de la mairie, bronze, quatre-vingts kilos. Le village vit sans heure depuis lundi. Le maire.',
  'NOUS CHERCHONS quelqu’un de très fort, ou quatre personnes moyennes. La gendarmerie.',
  'DEPUIS que la cloche a disparu, je dors très bien. Ce n’est pas un aveu. Un voisin de la mairie.',
  'ENTENDU un « dong » en bas de la rouge, à midi. Puis un autre, à midi cinq. Un rider inquiet.',
  'LE « DONG » vient d’un vélo. Il passe trop vite pour qu’on l’arrête. Très bon pilote. La gendarmerie.',
  'À CELUI QUI ROULE AVEC MA CLOCHE. Comment freinez-vous ? Sincèrement. Le maire.',
  'AU MAIRE. Je ne freine pas. J’avais demandé une sonnette au magasin, on m’a dit « prenez plus gros ». Le pilote.',
  'AU PILOTE. Rendez-la et je vous offre une sonnette normale, et la médaille du village. Le maire.',
  'LA CLOCHE est revenue. Elle sonne l’heure, la demie, et chaque fois que quelqu’un gagne au parc. Le maire.',
  'JE NE DORS PLUS, mais je connais tous les résultats. Un voisin de la mairie.',
  ...MORE_SAGA,
]
const HERE = LOCAL_SAGA[WORLD_ID] ?? []
/** Les feuilletons dans l'ordre de ce parc : ceux du pays d'abord, ou à la fin si la gazette paraissait déjà. */
export const serials = (s: GameState) => (s.content.counters['gazette:pays'] === 1 ? [...HERE, ...SAGA] : [...SAGA, ...HERE])
/** Chaque montagne commence les petites annonces et l'horoscope ailleurs dans la liste. */
const SHIFT: Record<WorldId, number> = { alpes: 0, canyon: 11, ile: 22 }
export const ADS = [
  'VENDS vélo de course, jamais servi en descente, jamais servi en montée non plus.',
  'CHERCHE partenaire de VTT, niveau moyen, pour pouvoir gagner.',
  'ÉCHANGE home-trainer contre n’importe quoi qui roule vraiment.',
  'DONNE conseils de pilotage. Beaucoup. Ma femme n’en veut plus.',
  'PERDU l’équilibre, mardi, dans le troisième virage. Si vous avez des photos, merci de les détruire.',
  'VENDS casque taille S. Il était censé m’aller.',
  'COURS de réparation de crevaison. Prévoir trois heures, un clou et de la patience.',
  'LOUE chambre avec vue sur les pistes et sur un voisin qui commente.',
  'TROUVÉ chaussure droite sur le toit de la navette. Nous sommes inquiets pour la suite.',
  'CHERCHE le monsieur qui a dit « suivez-moi, je connais ». Nous sommes rentrés jeudi.',
  'VENDS compteur de vélo. Ses chiffres sont vexants.',
  'À DONNER chaton très calme, élevé au bord d’une piste rouge. Plus rien ne l’étonne.',
  'REMPLACE selle dure par selle confortable. Urgent. Vraiment.',
  'CHERCHE témoins de mon saut de samedi. Personne ne me croit.',
  'VENDS remorque enfant. L’enfant a dix-neuf ans.',
  'RECHERCHE recette du cookie du snack. Offre en échange celle de ma grand-mère, qui n’est pas au courant.',
  'ATELIER de respiration avant départ de piste rouge. On inspire, on expire, on y va quand même.',
  'PERDU la notion du temps, dimanche. Ne pas rapporter.',
  'VENDS trottinette. J’ai compris.',
  'CHERCHE maison près du parc, trois chambres, garage pour onze vélos.',
  'VENDS tente deux places. Nous étions deux. Une chèvre aussi.',
  'CHERCHE professeur de patience. Répondre vite.',
  'PERDU pari contre ma fille de six ans. Cherche tutu, taille XXL.',
  'ÉCHANGE belle-mère très gentille contre place dans la navette de neuf heures.',
  'VENDS carte du parc dessinée de mémoire. Quelques surprises.',
  'CHERCHE groupe de musique pour encourager mon mari dans la montée. Durée : longue.',
  'TROUVÉ dentier au bas de la rouge. Il sourit encore.',
  'LOUE mon jardin aux riders fatigués. Hamac, citronnade, silence de ma part.',
  'VENDS réveil. Il gagne toujours.',
  'CHERCHE traducteur pour comprendre mon mécanicien.',
  'DONNE cours de chute. Vingt ans d’expérience, aucun jour de repos.',
  'RECHERCHE le nom de la personne qui m’a dit « belle trajectoire » en 1998.',
]
export const TIPS = [
  'BÉLIER. Vous foncerez. Le virage aussi.',
  'TAUREAU. Une longue montée vous attend. La poche arrière gauche cache un biscuit.',
  'GÉMEAUX. Vous hésiterez entre deux trajectoires et prendrez la troisième.',
  'CANCER. Restez près du sol. Vous y arriverez sans effort.',
  'LION. On vous regardera sauter. Fermez la bouche, il y a des moucherons.',
  'VIERGE. Votre vélo est impeccable. Il pleuvra jeudi.',
  'BALANCE. L’équilibre reviendra, juste après la passerelle.',
  'SCORPION. Un piqué dans la descente. Ou une guêpe.',
  'SAGITTAIRE. Visez loin. Freinez avant.',
  'CAPRICORNE. Vous monterez sans vous plaindre. Vos amis se plaindront pour vous.',
  'VERSEAU. Gourde pleine, cœur léger. Attention à l’inverse.',
  'POISSONS. Le gué vous appelle. Ne répondez pas.',
  'BÉLIER. Vous arriverez premier à la buvette, et c’est bien là l’essentiel.',
  'TAUREAU. On vous proposera un raccourci. Prenez un sandwich.',
  'GÉMEAUX. L’un de vous voudra la bleue, l’autre la rouge. Prenez deux vélos.',
  'CANCER. Vous reculerez pour mieux sauter. Puis vous reculerez encore.',
  'LION. Votre casque cache vos cheveux. Le monde s’en remettra.',
  'VIERGE. Vous compterez vos rayons. Il en manque un. Il n’en manque pas.',
  'BALANCE. Vous pèserez le pour, le contre, et votre sac. Trop lourd.',
  'SCORPION. Un vieil ennemi vous tendra la main. Prenez-la, vous êtes dans le fossé.',
  'SAGITTAIRE. Votre selle est trop basse depuis mars. Tout s’explique.',
  'CAPRICORNE. Le sommet vous appartient. La navette est fermée.',
  'VERSEAU. Averse localisée. Localisée sur vous.',
  'POISSONS. Vous nagerez dans le bonheur, puis dans la flaque du quatrième virage.',
]

/** Un journaliste ne dit ni « je » ni « tu » : hors des guillemets, ces phrases-là ont été écrites pour la direction, pas pour les lecteurs. */
export const toldByPaper = (text: string) => !/(^|[^a-zà-ÿ])(je|tu|toi|ton|ta|tes|moi|mon|ma|mes)(?![a-zà-ÿ])|(^|[^a-zà-ÿ])[jt]’/i.test(text.replace(/«[^»]*»/g, ''))
const STORY_MAX = 420
/** Le fait illustré de la semaine, raconté au journal du parc. La suite d'une décision est précédée de ce qui l'avait posée : le lecteur n'y était pas. */
export function weekStory(s: GameState, since: number): string {
  const told = s.content.journal.filter((j) => j.day >= since && /^(histoires|portraits|fetes|tresor|eleves|animaux|guide)\//.test(j.img ?? '') && typeof j.text === 'string' && toldByPaper(j.text))
  const say = (j: JournalEntry, before = '') => `${j.title}${/[!?…]$/.test(j.title) ? '' : '.'} ${before}${j.text}`
  for (const j of told) {
    const d = decisionTold(j)
    if (!d) return say(j)
    const full = say(j, d.asked + ' ')
    if (toldByPaper(d.asked) && full.length <= STORY_MAX) return full
  }
  return told[0] ? say(told[0]) : ''
}

const shown = (s: GameState, id: string) => { const x = s.content.counters['une-fois-' + id]; return Number.isFinite(x) && x > 0 ? x : 0 }
/** Le titre et l'article d'un sujet : à chaque retour, la version suivante. */
export function article(s: GameState, w: Week, a: Angle, times: number): [string, string] {
  const all = [null, ...(MORE_UNES[a.id] ?? STORY_UNES[a.id] ?? LOCAL_UNES[a.id] ?? [])], pick = all[times % all.length]
  if (!pick) return [a.title(s, w), a.lead(s, w)]
  const words: Record<string, () => string> = {
    piste: () => (a.id === 'usee' ? worst(s) : best(s)).name, n: () => n(w.riders), sat: () => n(w.sat), top: () => n(w.top.riders),
    courses: () => n(s.content.counters.races ?? 0), affaire: () => caseName(s) ?? 'L’affaire', rival: () => freshWin(s) || 'Le champion',
  }
  const fill = (t: string) => t.replace(/\{(\w+)\}/g, (_, k) => words[k]())
  return [fill(pick[0]), fill(pick[1])]
}

/** Chaque début de semaine. Renvoie l'édition, ou null s'il n'y a pas encore de quoi écrire. */
export function writeGazette(s: GameState, rnd: () => number = Math.random): Issue | null {
  if (s.day % 7 !== 1 || s.history.length < 5) return null
  const c = s.content
  const w = week(s)
  const recent = (a: Angle) => s.totalDays - (c.seen['une-' + a.id] ?? -99) < 28
  const list = ANGLES.filter((a) => a.when(s, w))
  const fresh = list.filter((a) => !recent(a))
  const from = fresh.length ? fresh : list
  // une une déjà parue pèse moins : ce que le lecteur n'a jamais lu passe d'abord
  const pull = (a: Angle) => a.weight / (1 + shown(s, a.id)) ** 2
  let k = rnd() * from.reduce((a, x) => a + pull(x), 0)
  const angle = from.find((a) => (k -= pull(a)) <= 0) ?? from[0]
  const [title, lead] = article(s, w, angle, shown(s, angle.id))
  count(s, 'une-fois-' + angle.id)
  c.seen['une-' + angle.id] = s.totalDays
  const no = c.counters.gazette ?? 0
  if (!no) c.counters['gazette:pays'] = 1
  const saga = serials(s), shift = SHIFT[WORLD_ID]
  count(s, 'gazette')
  const issue: Issue = {
    no: no + 1, day: s.totalDays, title, lead, img: angle.img,
    story: weekStory(s, s.totalDays - 7),
    saga: saga[no % saga.length], ad: ADS[(no * 7 + shift) % ADS.length], tip: TIPS[(no + shift) % TIPS.length],
  }
  c.gazette = [issue, ...c.gazette].slice(0, KEEP)
  return issue
}
