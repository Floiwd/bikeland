// Les carnets de l'atelier et du poste de secours : chaque bonne réponse y reste, avec son explication, rangée par chapitre.
// Seulement des identifiants : objectives.ts lit ce fichier, qui ne doit rien importer de la simulation.
// Toute nouvelle panne et tout nouveau geste doivent être dans un chapitre, et un seul (testé).
import type { GameState } from '../state'

export interface Chapter { name: string; ids: string[]; full: string } // full : le mot une fois le chapitre complet
export const NOTEBOOKS: Record<'atelier' | 'secours', { name: string; chapters: Chapter[] }> = {
  atelier: {
    name: 'Le carnet de l’atelier',
    chapters: [
      { name: 'Transmission', ids: ['chaine', 'patte', 'indexation', 'butee', 'chaineseche', 'rouelibre', 'galet', 'maillon', 'plateau', 'gaine'], full: 'Tu entends une chaîne sèche avant même qu’elle arrive au parking. C’est un don, et un peu une malédiction.' },
      { name: 'Freins', ids: ['purge', 'disque', 'plaquettes', 'gras', 'etrier', 'glacage', 'rodage', 'liquide'], full: 'Tout ce qu’il faut pour s’arrêter. Beaucoup de gens ne lisent ce chapitre qu’après.' },
      { name: 'Roues et pneus', ids: ['pincement', 'epine', 'preventif', 'rayon', 'moyeu', 'pneuusure', 'surgonfle', 'claquepneu', 'valve', 'axe'], full: 'C’est rond, ça roule, et maintenant tu sais pourquoi. La roue te remercie.' },
      { name: 'Suspensions', ids: ['fourche', 'detente', 'jointfourche', 'talonne', 'bielle'], full: 'De l’air, de l’huile et de la patience. La recette marche aussi avec les clients.' },
      { name: 'Guidon et selle', ids: ['direction', 'potence', 'cintre', 'poignee', 'selle', 'tigetele', 'nezselle'], full: 'Tout ce que l’on tient, et tout ce qui nous tient. Les vis, on les serre au couple, pas au caractère.' },
      { name: 'Pédalier et moteur', ids: ['boitier', 'pedale', 'manivelle', 'batterie', 'aimant'], full: 'La pédale gauche se visse à l’envers. Si tu ne retiens qu’une chose de ta vie ici, prends celle-là.' },
    ],
  },
  secours: {
    name: 'Le carnet de secours',
    chapters: [
      { name: 'On appelle le 15', ids: ['saigne', 'casque', 'gorge', 'chaleur', 'baton', 'inconscient', 'arret', 'etouffe', 'convulsion', 'serpent', 'allergie', 'sourire', 'poitrine'], full: 'Le chapitre que j’espère ne jamais te voir ouvrir. Relis-le quand même, de temps en temps.' },
      { name: 'Chutes et chocs', ids: ['nez', 'dent', 'tete', 'cheville', 'clavicule', 'eraflure', 'echarde'], full: 'Tout le parc a déjà figuré dans ce chapitre. Certains y ont leur propre page.' },
      { name: 'Ceux qui mordent, ceux qui piquent', ids: ['tique', 'dard', 'chien'], full: 'Ils étaient là avant nous. On soigne, on rince, et on leur laisse le passage.' },
      { name: 'Les coups de mou', ids: ['brulure', 'oeil', 'fringale', 'biscuit', 'pale', 'asthme', 'crampe'], full: 'S’asseoir, respirer, attendre un peu. La moitié de mon métier tient dans ce chapitre.' },
    ],
  },
}
export type NotebookId = keyof typeof NOTEBOOKS
const K = 'appris:'
export const isLearnt = (s: GameState, fault: string) => Number.isFinite(s.content.counters[K + fault])
const pages = (id: NotebookId) => NOTEBOOKS[id].chapters.flatMap((c) => c.ids)
/** Les pages écrites et le total. */
export const notebook = (s: GameState, id: NotebookId): [number, number] => { const all = pages(id); return [all.filter((x) => isLearnt(s, x)).length, all.length] }
/** Une bonne réponse : vrai si la page est nouvelle. */
export function learn(s: GameState, fault: string): boolean {
  if (isLearnt(s, fault)) return false
  s.content.counters[K + fault] = s.totalDays
  return true
}
