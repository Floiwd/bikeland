// Les stages : chaque niveau de formation d'un gérant est un vrai stage, avec un nom et un compte rendu.
// À mi-parcours et au bout, le gérant dit ce qu'il en retient.
import type { BuildingId } from '../data'
import type { GameState } from '../state'
import { STAFF } from './staff'

/** Un stage par niveau, dans l'ordre : nom, puis compte rendu. Une phrase doit convenir à tous les gérants. */
export const COURSES: [string, string][] = [
  ['Dire bonjour avant dix heures', 'Deux jours pour un mot. Il est désormais très bien dit.'],
  ['Compter vite, rendre juste', 'La calculatrice a pris sa retraite. Elle le vit bien.'],
  ['Sourire par temps de pluie', 'Exercice pratique dehors, sans parapluie. Tout le monde a réussi, sauf le ciel.'],
  ['Dire non gentiment', 'Le formateur a demandé une prolongation. On la lui a refusée, avec un café.'],
  ['Ranger la réserve les yeux fermés', 'Rien de cassé. Retrouvé au passage : un gant, une clé, un sandwich historique.'],
  ['Écouter une histoire de chute jusqu’au bout', 'Quarante minutes, trois ralentis mimés, aucun soupir. Mention très bien.'],
  ['Prévoir la foule avant qu’elle arrive', 'Le secret tient en deux mots : regarder dehors.'],
  ['Parler aux vélos', 'Au début, on se sent bête. À la fin, un vélo avait l’air d’accord.'],
  ['Former les autres', 'Première leçon donnée à trois saisonniers. Deux ont pris des notes, le troisième a applaudi.'],
  ['Grand oral devant toute l’équipe', 'Silence, puis ovation. Le diplôme est encadré, un peu de travers.'],
]
/** Ce que le gérant en dit : au cinquième stage, puis au dernier. */
export const COURSE_WORDS: Partial<Record<BuildingId, [string, string]>> = {
  caisse: ['J’ai appris à rendre la monnaie sans regarder. Depuis, je regarde les gens.', 'Un diplôme, à mon âge. Je l’ai posé à côté du tiroir. Il ferme mieux.'],
  cafe: ['On m’a appris à faire mousser le lait. Je faisais mousser le lait avant l’école.', 'Le jury a repris un café. Puis un autre. J’ai compris que c’était gagné.'],
  location: ['Maintenant je devine la taille du cadre à la façon de marcher.', 'Diplômé ! Je l’ai dit à tous les vélos, un par un.'],
  snack: ['Le formateur voulait une recette écrite. J’ai écrit : « goûter ».', 'J’ai nourri le jury pendant l’oral. Ce n’était pas interdit.'],
  atelier: ['J’ai corrigé deux erreurs dans le manuel. Au crayon, par politesse.', 'Dix stages. Je sais enfin nommer ce que mes mains faisaient toutes seules.'],
  boutique: ['On m’a appris à vendre. Moi, je préfère conseiller. Ça vend plus.', 'Le diplôme va très bien avec le mur. J’ai essayé trois cadres.'],
  hebergement: ['J’ai suivi le cours sur les oreillers. J’avais des remarques.', 'Le jury a dormi ici. La note est tombée après la grasse matinée.'],
  ecole: ['C’est bizarre d’être l’élève. J’ai levé la main tout le temps.', 'J’ai eu mon diplôme et mes élèves m’ont fait une haie d’honneur. En draisienne.'],
  lavage: ['Il y a donc un sens pour frotter. Trente ans que je frotte dans les deux.', 'Le diplôme est plastifié. Je l’ai demandé. Ici, tout finit mouillé.'],
  camping: ['J’ai monté une tente en silence. Il paraît que c’était l’exercice.', 'Le jury est venu avec des sardines. Pas les bonnes. On a bien mangé quand même.'],
  ebike: ['J’ai appris à expliquer une batterie sans perdre personne. Presque personne.', 'Chargé à cent pour cent. C’est ce que j’ai dit au jury. Ils ont ri, je crois.'],
  glacier: ['Le cours parlait de deux boules par cornet. J’ai quitté la salle, puis je suis revenu.', 'Le jury a fondu avant la glace.'],
  photo: ['On m’a dit de cadrer plus large. J’ai reculé jusque dans le ruisseau.', 'Sur la photo du diplôme, tout le monde a les yeux ouverts. C’est mon vrai diplôme.'],
  musee: ['J’ai pris le cahier du stage pour la collection. Vitrine quatre.', 'Un jour, ce diplôme sera ancien. J’ai déjà préparé l’étiquette.'],
  resto: ['On m’a conseillé d’alléger la carte. J’ai pris un papier plus fin.', 'Le jury a demandé la recette. J’ai demandé la note.'],
  tyrolienne: ['Le stage était au sol. J’ai trouvé ça un peu bas.', 'Je suis arrivé à l’oral par le câble. Ils avaient laissé la fenêtre ouverte.'],
  observatoire: ['J’ai suivi les cours du soir. Forcément.', 'Ils m’ont donné une étoile. Je leur ai demandé laquelle.'],
  spa: ['Pendant l’exercice de respiration, le formateur s’est endormi. J’ai pris ça pour un oui.', 'Le jury est entré tendu et ressorti en peignoir.'],
}
export const nextCourse = (lvl: number) => COURSES[lvl]?.[0] ?? ''
/** Message après un stage : `lvl` est le niveau qui vient d'être atteint. */
export function courseDone(s: GameState, b: BuildingId): string {
  const lvl = s.buildings[b].mlv
  const c = COURSES[lvl - 1]
  return c ? `${STAFF[b]?.name ?? 'L’équipe'}, « ${c[0]} » : ${c[1]}` : 'Gérant formé'
}
/** La phrase du gérant sur sa fiche, dès le cinquième stage. */
export const courseWord = (b: BuildingId, lvl: number) => (lvl >= COURSES.length ? COURSE_WORDS[b]?.[1] : lvl >= 5 ? COURSE_WORDS[b]?.[0] : '') ?? ''
