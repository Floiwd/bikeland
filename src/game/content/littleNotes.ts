// Les petits mots : quand les six histoires des habitués sont finies, ils s'écrivent. La pluie a effacé le nom : à toi de deviner pour qui c'est.
// Lu par l'album : ne rien importer de sim ici.
import { WORLD_ID, type WorldId } from '../data'
import { REGULARS, regularDay, regularToday, storiesDone, type Regular } from './regulars'
import type { GameState } from '../state'
import { addJournal } from './state'

/** `text` : le mot, sans nom ; `back` : ce que répond la personne à qui il était destiné. */
export interface LittleNote { from: string; to: string; text: string; back: string }
/** Deux mots écrits par chacun, deux reçus par chacun (testé). */
export const ALL_NOTES: Record<WorldId, LittleNote[]> = {
  alpes: [
    { from: 'firmin', to: 'kevin', text: 'J’ai trouvé quelque chose de rayé au fond de ma boîte à chambres à air. C’est propre, et c’est tout seul.', back: 'Ce n’est pas la mienne. C’est la dixième ! Quelqu’un, quelque part, a froid à un pied.' },
    { from: 'odette', to: 'wanda', text: 'J’ai mis des miettes de côté pour ton juge. Il m’a mal notée la dernière fois, mais je ne suis pas rancunière.', back: 'Il a eu les miettes et il n’a rien dit. C’est sa façon d’être ému.' },
    { from: 'wanda', to: 'firmin', text: 'Quelle heure est-il, exactement ? Mon canard veut commencer sa leçon à l’heure juste, et il ne fait confiance qu’à toi.', back: 'J’ai répondu dix heures seize. Lucien a répondu dix-sept. Le canard attend qu’on se mette d’accord.' },
    { from: 'ulysse', to: 'perle', text: 'J’ai trouvé un coin où l’on entend la mer. Il n’y a pas la mer. Il te reste un peu de blanc pour le noter ?', back: 'J’y suis allée. C’était la ventilation du snack. Je l’ai noté quand même, au crayon bleu.' },
    { from: 'perle', to: 'ulysse', text: 'L’endroit où tu cherches tes paroles est libre le mardi. J’y ai dessiné deux chaises.', back: 'On y a chanté les tarifs au coucher du soleil. Quelqu’un a acheté un forfait en pleurant.' },
    { from: 'kevin', to: 'odette', text: 'J’ai fait la rouge avec ton paquet dans le sac, comme demandé. Quatre virages, une chute à gauche. C’est assez mélangé ?', back: 'La chute à gauche, voilà ce qui manquait ! J’ai corrigé la recette.' },
    { from: 'firmin', to: 'odette', text: 'Lucien et moi, nous passons toujours par ici au moment où ça sort du four. Ce n’est pas un hasard. Nous chronométrons.', back: 'Je m’en doutais. J’avais fait deux parts de plus. Ils avaient apporté des assiettes, les coquins.' },
    { from: 'odette', to: 'kevin', text: 'Je t’ai tricoté une paire. J’ai cousu un petit bouton pour que l’une ne se cache plus dans l’autre.', back: 'Elles sont rayées ! Je n’ose pas les mettre. Je les ai accrochées avec les anciennes. Ça fait une famille.' },
    { from: 'wanda', to: 'ulysse', text: 'Il me faut une musique de dix-huit secondes. Pas dix-sept : j’ai progressé. Avec un couac à la fin, pour le jury.', back: 'Elle en a tenu dix-neuf ! J’ai dû improviser un accord de plus. Le sixième. Je suis épuisé.' },
    { from: 'ulysse', to: 'firmin', text: 'On a écrit une chanson sur deux amis et une chambre à air. Trente et un couplets, un par année. Viens avec lui.', back: 'Lucien a pleuré au deuxième couplet. Moi au premier. Pour une fois, j’étais en avance.' },
    { from: 'perle', to: 'wanda', text: 'Je note chaque semaine l’endroit où ta roue avant retombe. Il recule, il recule… Il va bientôt sortir de ma feuille.', back: 'C’est fait, il est sorti ! Perle a collé une deuxième feuille. Le canard a signé dans la marge.' },
    { from: 'kevin', to: 'perle', text: 'Je suis tombé dans un endroit que tu n’as pas encore dessiné. Très joli, très mou. Je t’y emmène ?', back: 'J’ai écrit “mou”. C’est le premier endroit du parc que l’on conseille de découvrir par accident.' },
  ],
  canyon: [
    { from: 'earl', to: 'cole', text: 'Tonnerre s’est sauvé dans la pente, hier soir. Je l’avais mal attaché. Si ça recommence, tiens-toi prêt avec ta corde.', back: 'Attrapé du premier coup. Il m’a regardé avec ses deux pédales. Earl lui a fait la morale.' },
    { from: 'juanita', to: 'earl', text: 'Mon passager voudrait essayer une autre monture. La tienne accepterait, s’il y a une carotte au bout ?', back: 'Tonnerre a dit oui. Il a avancé très droit. On avait mis un coussin. Pour lui, pas pour moi.' },
    { from: 'virgil', to: 'rosa', text: 'La petite et moi, nous jouons ce soir au soleil couchant. Il faudrait garder ce moment. Une seule fois suffira.', back: 'J’ai attendu la fin du morceau. J’ai appuyé sur le sol. La note, pas la terre.' },
    { from: 'mabel', to: 'juanita', text: 'Objet : transport d’une plante sans ceinture. Je veux bien fermer les yeux, si elle refleurit avant dimanche.', back: 'Pedro a refleuri samedi. Il n’a jamais eu d’ennuis avec la justice, il n’allait pas commencer.' },
    { from: 'cole', to: 'mabel', text: 'J’ai attrapé un sandwich qui n’était pas à moi. Je préfère me dénoncer. Dans la case du motif, tu peux écrire “jambon”.', back: 'Amende : un sandwich. Il l’a payée en le lançant. Je l’ai rattrapé au vol. J’ai encore mes réflexes.' },
    { from: 'rosa', to: 'virgil', text: 'J’ai photographié une roue au rayon tordu. Quand je regarde l’image, j’entends quelque chose. C’est normal ?', back: 'C’est normal. Je l’ai accrochée au-dessus de mon lit. Depuis, je me réveille juste.' },
    { from: 'earl', to: 'mabel', text: 'Ce matin, j’ai descendu toute la piste sans crier “ho”. Je voudrais que ce soit noté quelque part, avec un tampon.', back: 'Noté, tamponné, encadré. J’ai mis “circonstance embellissante”. Ça n’existe pas, maintenant si.' },
    { from: 'juanita', to: 'cole', text: 'Frein est resté coincé en haut du rocher. Personne ne veut le prendre dans ses bras. Toi, tu peux faire ça de loin.', back: 'Un cactus au bout d’un lasso, c’est comme un ballon. Mais on court beaucoup plus vite.' },
    { from: 'virgil', to: 'earl', text: 'Tu me prêtes la gauche, samedi ? J’ai un concert, et elle sonne presque juste. Surtout quand ton pied n’est pas dedans.', back: 'Il a joué de ma botte devant quarante personnes. J’étais au premier rang, en chaussette, très fier.' },
    { from: 'mabel', to: 'rosa', text: 'Il me faut un portrait officiel pour le bureau. Prends ton temps. Mais je te préviens : le flou, c’est deux tartes.', back: 'Elle a souri juste avant la pose. J’ai appuyé là. Elle a voulu me mettre une amende, puis elle a vu la photo.' },
    { from: 'cole', to: 'virgil', text: 'J’ai lancé vers le fond du canyon, et j’ai remonté un petit bout de métal qui fait un drôle de bruit. C’est à toi ?', back: 'C’était ma note ! Toutes ces années au fond, et elle sonne faux. Je l’ai donnée à la petite. Elle préfère sa roue.' },
    { from: 'rosa', to: 'juanita', text: 'Sur douze de mes trente-six photos neuves, on voit une fleur rose et une main dans un gant épais. Je te les donne ?', back: 'Il les a toutes mises dans le salon. Pedro fait semblant de ne pas les voir. Il se tient plus droit.' },
  ],
  ile: [
    { from: 'tino', to: 'raoul', text: 'Ma mère livre aussi en altitude, maintenant. Ne bouge surtout pas de là-haut. Elle visera l’ombre.', back: 'Elle a visé l’ombre. J’étais dans l’ombre. Très frais. Finalement, j’ai bougé.' },
    { from: 'hina', to: 'vaimiti', text: 'Il nous reste un drap rouge de la laverie, immense et très léger. Il paraît que rouge, ça veut dire “tout va bien”.', back: 'Il a volé toute la matinée. C’est la plus grande bonne nouvelle jamais envoyée d’ici.' },
    { from: 'nahele', to: 'hina', text: 'J’ai trouvé une chemise à fleurs au fond, près du récif. Avant de la rendre à quelqu’un, je préfère te demander.', back: 'Elle n’est pas à nous. Alors nous la portons, un jour chacun, pour que quelqu’un la reconnaisse.' },
    { from: 'oceane', to: 'tino', text: 'Vingt personnes en silence là-haut, par cette chaleur, et pas une goutte. Tu saurais monter sans faire de bruit ?', back: 'Vingt noix, vingt pailles, pas un mot. Une dame m’a remercié avec les sourcils.' },
    { from: 'raoul', to: 'nahele', text: 'J’ai une question de souffle. Quand on crie pendant toute la descente, à quel moment est-ce qu’on reprend de l’air ?', back: 'Je lui ai dit : avant. On s’est entraînés. Il crie maintenant jusqu’au parking.' },
    { from: 'vaimiti', to: 'oceane', text: 'De là-haut, mon cerf-volant a vu passer une tache jaune. Elle avait l’air pressée, et un peu distraite. C’est à toi ?', back: 'C’était Bernard ! En retard, mais on ne sait pas à quoi. Je l’ai mis dans l’étude, page neuf.' },
    { from: 'tino', to: 'hina', text: 'Un jus renversé sur ma mère, un autre sur moi. Tu connais bien la laverie, je crois ? Nous sommes devant.', back: 'On a tout lavé ensemble. Leurs habits sont ressortis bleus, comme les nôtres. On dirait une équipe.' },
    { from: 'hina', to: 'raoul', text: 'Mon pêcheur et moi, nous cherchons comment ne rien faire de tout un dimanche. Il paraît que tu as une théorie.', back: 'J’en ai trois. La meilleure : on ne fait rien, mais à deux. Je leur ai prêté la chaise longue.' },
    { from: 'nahele', to: 'tino', text: 'Au fond du lagon, j’ai croisé une noix avec une paille. Elle remontait toute seule. Est-ce que je te dois quelque chose ?', back: 'C’était un essai de service en profondeur. La première gorgée est offerte. La deuxième est salée.' },
    { from: 'oceane', to: 'vaimiti', text: 'Il me faut un signal pour mes vingt compteurs. Quelque chose de haut, de coloré, et qui n’effraie pas les poissons.', back: 'On a pris le jaune. Maintenant, il veut enfin dire quelque chose : “Regarde bien, c’est beau.”' },
    { from: 'raoul', to: 'oceane', text: 'Depuis ma chaise, j’ai compté ceux qui crient : quarante-deux. Et ceux qui se taisent : douze. Ça irait, pour l’université ?', back: 'Je l’ai mis en annexe. C’est la page la plus lue. L’université demande s’il peut recompter.' },
    { from: 'vaimiti', to: 'nahele', text: 'Un de mes rubans a coulé près de la bouée. Pour l’attraper, il faudrait ne pas respirer pendant une minute.', back: 'Quarante secondes ! Un poisson jaune était en train de l’essayer. Il ne lui allait pas.' },
  ],
}
/** Quand tous les mots sont arrivés, les six invitent leur facteur. */
export const NOTES_END: Record<WorldId, { title: string; text: string; img: string }> = {
  alpes: { title: 'La table des six', img: 'histoires/banquet', text: 'Ils ont mis une table face à la montagne : un gâteau bien secoué, un canard au milieu, une carte en guise de nappe et des chaussettes au dossier des chaises. Il est dix heures dix-sept. On n’attendait plus que toi.' },
  canyon: { title: 'La table des six', img: 'histoires/chili', text: 'Il y avait du chili pour tout le monde, une carotte pour Tonnerre et une chaise pour Pedro. Mabel t’a remis une contravention : « Trop de courrier bien livré. » Tout le monde l’avait signée. Rosa a pris une seule photo.' },
  ile: { title: 'Le chemin des six', img: 'histoires/lanternes', text: 'Ils ont posé des lanternes jusqu’en haut, et quelqu’un avait compté les pas. Il y avait des noix fraîches, un parasol en pleine nuit et un cerf-volant jaune. Personne n’a rien fait d’autre que regarder. C’était parfait.' },
}
export const NOTES = ALL_NOTES[WORLD_ID]
export const NOTE_GEMS = 3, NOTE_MISS_GEMS = 1, NOTES_END_GEMS = 10

const num = (s: GameState, k: string) => { const v = s.content.counters[k]; return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0 }
export const noteKey = (i: number) => 'mot:' + i // 1 : remis, 2 : remis du premier coup
export const noteSent = (s: GameState, i: number) => num(s, noteKey(i)) > 0
export const notesSent = (s: GameState) => NOTES.filter((_, i) => noteSent(s, i)).length
export const who = (id: string) => REGULARS.find((x) => x.id === id)!

/** Le mot que l'habitué du jour veut faire passer : son rang, ou -1. */
export function noteToday(s: GameState): number {
  if (storiesDone(s) < REGULARS.length) return -1
  const x = regularToday(s)
  return x ? NOTES.findIndex((n, i) => n.from === x.id && !noteSent(s, i)) : -1
}
/** Trois destinataires possibles, jamais celui qui écrit. Toujours les mêmes pour un même mot. */
export function noteChoices(i: number): Regular[] {
  const n = NOTES[i], others = REGULARS.filter((x) => x.id !== n.from && x.id !== n.to)
  const list = [others[i % others.length], others[(i + 1 + (i % 3)) % others.length]]
  list.splice((i * 2 + (i > 5 ? 1 : 0)) % 3, 0, who(n.to))
  return list
}
export interface Delivery { note: LittleNote; ok: boolean; gems: number; end: boolean }
export function deliver(s: GameState, i: number, id: string): Delivery | null {
  if (i < 0 || i !== noteToday(s)) return null
  const note = NOTES[i], ok = id === note.to, c = s.content.counters
  c[noteKey(i)] = ok ? 2 : 1
  c[regularDay] = s.totalDays
  const end = notesSent(s) >= NOTES.length
  const gems = (ok ? NOTE_GEMS : NOTE_MISS_GEMS) + (end ? NOTES_END_GEMS : 0)
  s.gems += gems
  if (end) { const e = NOTES_END[WORLD_ID]; addJournal(s, e.title, e.text, e.img) }
  return { note, ok, gems, end }
}
