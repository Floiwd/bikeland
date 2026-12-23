// Les deux premiers jours d'un parc : de petits moments qui suivent ce que fait le joueur, et présentent ceux qu'il reverra.
// Chaque montagne a les siens ; un parc relancé après une vente en a trois, différents d'une fois à l'autre.
import type { GameState } from '../state'
import { isBuilt } from '../sim'
import { BUILDINGS, WORLD_ID, type BuildingId, type WorldId } from '../data'
import { addJournal } from './state'

interface Moment { id: string; title: string; text: string; img: string; when: (s: GameState) => boolean }
const hour = (s: GameState) => s.time / 60
export const FIRST_MOMENTS: Moment[] = [
  { id: 'descente', title: 'La toute première descente', img: 'histoires/fillette', when: (s) => s.riders.some((r) => r.phase === 'riding'), text: 'Elle s’appelle Margaux et s’élance la première. On l’entend crier jusqu’à la caisse. De joie, après vérification.' },
  { id: 'element', title: 'Premier aménagement', img: 'histoires/virage2', when: (s) => Object.values(s.pistes).some((p) => p.slots.some(Boolean)), text: 'Trois riders le tâtent du bout de la chaussure, comme on choisit un melon. Ils hochent la tête tous les trois.' },
  { id: 'batiment', title: 'Le parc s’agrandit', img: 'histoires/randonneurs', when: (s) => (Object.keys(BUILDINGS) as BuildingId[]).some((b) => b !== 'caisse' && b !== 'navette' && isBuilt(s, b)), text: 'Une randonneuse demande si c’est un village. Pas encore, madame. Mais elle a déjà demandé l’heure du marché.' },
  { id: 'roger', title: 'Papi Roger pousse le portail', img: 'histoires/roger', when: (s) => hour(s) >= 11, text: '« Je roulais ici avant qu’il y ait des pistes. On visait entre les vaches. C’est bien, ce que tu fais. Je repasserai te dire ce qui ne va pas. »' },
  { id: 'midi', title: 'L’heure du pique-nique', img: 'histoires/sandwich', when: (s) => hour(s) >= 13 && hour(s) < 15 && !isBuilt(s, 'cafe') && !isBuilt(s, 'snack'), text: 'Trois riders ont sorti les chaises pliantes et un seul sandwich. Ils se passent le sandwich. Il ne leur manque qu’un café, et tout le reste.' },
  { id: 'facteur', title: 'Le facteur ralentit', img: 'histoires/facteurportail', when: (s) => s.totalDays === 2 && hour(s) >= 10, text: 'Il s’arrête devant l’entrée, regarde les pistes, soupire, et repart. Il fera cela tous les matins. Un jour, peut-être, il entrera.' },
]
type Telling = Record<string, Pick<Moment, 'title' | 'text' | 'img'>>
/** Les mêmes instants, racontés au canyon et sur l'île. */
export const ELSEWHERE: Record<Exclude<WorldId, 'alpes'>, Telling> = {
  canyon: {
    descente: { title: 'Première trace dans le rouge', img: 'histoires/ouvre-canyon-rouge', text: 'Un coyote l’a suivie jusqu’en bas, par curiosité. La poussière est retombée dix minutes après elle.' },
    element: { title: 'Le premier ouvrage du canyon', img: 'histoires/buissonsaut', text: 'Fini le matin, adopté par les virevoltants à midi. On les chasse au balai, ils reviennent en famille. Les riders, eux, trouvent que cela amortit.' },
    batiment: { title: 'De l’ombre, enfin', img: 'histoires/motel', text: 'Trois personnes sont entrées sans rien demander. Elles voulaient l’ombre. Elles sont restées pour le reste.' },
    roger: { title: 'Papi Roger a pris le car', img: 'histoires/roger', text: '« Vingt-deux heures de route, assis à côté d’un ventilateur. Je voulais voir si tu savais aussi le faire dans le sable. Je te dirai. »' },
    midi: { title: 'Midi, quarante degrés', img: 'histoires/canicule', text: 'Six riders mangent debout dans l’ombre d’un seul panneau. Ils tournent avec elle. Un café leur éviterait la géométrie.' },
    facteur: { title: 'Le courrier du désert', img: 'histoires/diligence', text: 'Le facteur livre une fois par semaine, en diligence. Il t’a remis une lettre adressée à « la personne qui a mis des vélos là ».' },
  },
  ile: {
    descente: { title: 'Première descente vers la mer', img: 'histoires/ouvre-ile-rouge', text: 'Un perroquet a répété son cri toute la matinée. Tout le village sait maintenant exactement à quel virage elle a eu peur.' },
    element: { title: 'Le premier ouvrage de l’île', img: 'histoires/perroquet', text: 'Construit le matin, colonisé par un perroquet à midi. Il ne s’écarte que pour ceux qui roulent bien.' },
    batiment: { title: 'Des murs, et un toit de palmes', img: 'histoires/ouvre-ile-foret', text: 'La doyenne a béni la porte avec de l’eau de mer. Puis elle a demandé où se trouvait la chaise la plus confortable.' },
    roger: { title: 'Papi Roger descend du bateau', img: 'histoires/roger', text: '« J’ai été malade tout le trajet, et je recommence demain s’il le faut. Montre-moi cette fameuse terre noire. »' },
    midi: { title: 'Déjeuner au cocotier', img: 'histoires/noixattente', text: 'Quatre riders attendent qu’une noix tombe. Une heure déjà. Un snack serait plus rapide, et moins dangereux.' },
    facteur: { title: 'Le courrier en pirogue', img: 'histoires/courrierpirogue', text: 'Six rameurs, une seule enveloppe. C’est un prospectus. Ils t’ont quand même félicité, et ils sont repartis en chantant.' },
  },
}
/** Après une vente : on arrive avec des habitudes, et des gens vous reconnaissent. Trois par parc, à tour de rôle. */
export const NEW_PARK: Moment[] = [
  { id: 'cle', title: 'La mauvaise clé', img: 'histoires/antivol', when: (s) => hour(s) >= 9.5, text: 'Tu as essayé d’ouvrir l’antivol du portail avec la clé de l’ancien parc. Trois fois. Elle ouvre pourtant très bien, là-bas.' },
  { id: 'reconnu', title: 'Des visages connus', img: 'histoires/vacanciers', when: (s) => hour(s) >= 12, text: 'Une famille roulait déjà dans ton parc d’avant. Le plus petit demande où sont passées les bosses. « Elles arrivent », répond sa mère.' },
  { id: 'soir', title: 'Le premier soir, encore', img: 'histoires/premiernuit', when: (s) => hour(s) >= 16, text: 'Tout est à refaire, et tu souris. La lumière baisse sur une montagne qui ne sait pas encore ce qui l’attend.' },
  { id: 'carton', title: 'Le carton oublié', img: 'histoires/maillots', when: (s) => hour(s) >= 9.5, text: 'Au fond du dernier carton : une pelle, une tasse ébréchée, et un dessin d’enfant qui te représente plus haut que la montagne.' },
  { id: 'carte', title: 'Un habitué a fait la route', img: 'histoires/habitues', when: (s) => hour(s) >= 12, text: 'Il a vendu son abonnement là-bas pour en prendre un ici. « Je ne suis pas fidèle à un parc. Je suis fidèle à la personne qui le tient. »' },
  { id: 'plan', title: 'Le vieux plan sur la table', img: 'histoires/maquette', when: (s) => hour(s) >= 16, text: 'Tu avais dit que tu ne referais pas les mêmes erreurs. Tu en as déjà coché deux. Les autres seront nouvelles, c’est promis.' },
  { id: 'camion', title: 'Le camion connaît la route', img: 'histoires/livreur', when: (s) => hour(s) >= 9.5, text: 'Le livreur a tout déposé au bon endroit sans demander. « Tu ranges toujours pareil », a-t-il dit. Tu as déplacé un carton, par principe.' },
  { id: 'question', title: 'La question de midi', img: 'histoires/fillette', when: (s) => hour(s) >= 12, text: 'Une petite voix demande : « C’est vous qui recommencez tout le temps ? » Tu dis oui. Elle réfléchit. « C’est comme moi avec les puzzles. »' },
  { id: 'lampe', title: 'Une lampe, une chaise', img: 'histoires/registre', when: (s) => hour(s) >= 16, text: 'Le bureau tient dans un carton. Tu as branché la lampe d’abord. Le reste peut attendre, mais pas la première page du carnet.' },
  { id: 'voisin', title: 'Le voisin s’est renseigné', img: 'histoires/surplus', when: (s) => hour(s) >= 9.5, text: 'Il a appelé tes anciens voisins. Ils ont parlé de bruit, de poussière, de rires, et de larmes le jour de ton départ. Il t’apporte de quoi manger.' },
  { id: 'casque', title: 'Le même casque', img: 'histoires/virage', when: (s) => hour(s) >= 12, text: 'Un casque rayé descend la première piste. Tu le reconnaîtrais entre mille. Son propriétaire te fait signe : « Je passais par hasard. » À quatre heures de route.' },
  { id: 'bruit', title: 'Le bruit qui manquait', img: 'histoires/premiernuit', when: (s) => hour(s) >= 16, text: 'Il y avait quelque chose de bizarre depuis ce matin. Puis une roue libre a chanté dans la pente, et tout est rentré dans l’ordre.' },
  { id: 'liste', title: 'La liste de l’équipe', img: 'histoires/equipe', when: (s) => hour(s) >= 9.5, text: 'Ils ont écrit ce qu’il ne faut surtout pas refaire. Il y a une ligne : « Rien. On refait tout. » Et une note : « Sauf la couleur du volet. »' },
  { id: 'pari', title: 'Les paris sont ouverts', img: 'histoires/terrasse', when: (s) => hour(s) >= 12, text: 'Sur le parking, on parie sur le temps qu’il te faudra. Le plus prudent a dit « une saison ». Les autres l’ont regardé avec pitié.' },
  { id: 'etoile', title: 'Une étoile de plus', img: 'histoires/maquette', when: (s) => hour(s) >= 16, text: 'Tu as accroché tes étoiles au-dessus du bureau, une par vente. De loin, cela commence à ressembler à une constellation. De près, à du scotch.' },
]
export const NEW_PARK_SHARE = 3
export const FIRST_DAYS = 2
export const FIRST_GAP = 75 // minutes du jeu entre deux moments
const LAST = 'premier-instant'

/** Appelé pendant la journée ; ne fait plus rien dès le troisième jour. */
export function firstDays(s: GameState) {
  const again = s.prestige.count > 0
  if (again ? s.year > 1 || s.day > FIRST_DAYS : s.totalDays > FIRST_DAYS) return
  const c = s.content, now = s.totalDays * 1440 + s.time
  if (now - (c.counters[LAST] ?? -FIRST_GAP) < FIRST_GAP) return
  const from = ((s.prestige.count - 1) * NEW_PARK_SHARE) % NEW_PARK.length
  const list = again ? NEW_PARK.slice(from, from + NEW_PARK_SHARE) : FIRST_MOMENTS
  const flag = (id: string) => (again ? `parc-${s.prestige.count}-${id}` : `premier-${id}`)
  const m = list.find((x) => !c.flags[flag(x.id)] && x.when(s))
  if (!m) return
  c.flags[flag(m.id)] = true
  c.counters[LAST] = now
  const told = !again && WORLD_ID !== 'alpes' ? ELSEWHERE[WORLD_ID][m.id] : m
  s.news.push({ title: told.title, text: told.text, img: told.img })
  addJournal(s, told.title, told.text, told.img)
}
