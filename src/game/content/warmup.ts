// L'écran de chargement : ce qui se passe au parc juste avant l'ouverture, puis un conseil utile.
import { WORLD_ID } from '../data'

/** Les préparatifs, vrais partout. */
export const WARMUP = [
  'On gonfle les pneus. Tous les pneus.',
  'On réveille la machine à café. Doucement, elle mord.',
  'On ratisse les virages dans le sens du poil.',
  'On compte les casques. Il y en a un de trop.',
  'On cherche la clé du local. Elle est sur la porte.',
  'On essuie les selles. Même celles qui n’ont rien demandé.',
  'On vérifie que la descente descend toujours.',
  'On range les cônes par ordre de caractère.',
  'On installe Papi Roger sur son banc.',
  'Marcel taille son crayon. Le deuxième aussi.',
  'On graisse les chaînes et on beurre les tartines. Pas l’inverse.',
  'On teste le tremplin. Quelqu’un devrait bientôt redescendre.',
  'On repeint la ligne d’arrivée, elle s’use à force d’être vue.',
  'On remet les fanions du bon côté du vent.',
  'On apprend les prénoms des habitués.',
  'On plie le plan du parc. On le déplie. On abandonne.',
  'On remplit les gourdes, puis on boit, puis on remplit.',
  'On répète le sourire du guichet.',
  'On met les pansements bien en vue, pour ne pas en avoir besoin.',
  'On accroche les dossards. Le 13 fait la tête.',
  'On demande au ciel ce qu’il compte faire.',
  'On ouvre la barrière. Elle grince juste, aujourd’hui.',
]
/** Et ce qui n'arrive que sur cette montagne. */
export const WARMUP_HERE: Record<string, string[]> = {
  alpes: [
    'On demande aux vaches de libérer la verte.',
    'On secoue les sapins, au cas où un drone serait resté.',
    'On sort les marmottes de la photo.',
    'On met le fromage au frais et les riders au chaud.',
    'On écoute l’écho. Il est à l’heure.',
    'On laisse passer un chamois. Il a priorité.',
  ],
  canyon: [
    'On balaie le désert. Il en reste un peu.',
    'On retourne les bottes avant de les enfiler.',
    'On met les gourdes à l’ombre. On cherche l’ombre.',
    'On salue le cactus de l’entrée. De loin.',
    'On règle la radio. Un coyote répond.',
    'On polit la roche rouge jusqu’à ce qu’elle soit rouge.',
  ],
  ile: [
    'On vérifie que le volcan dort. Il ronfle, c’est bon.',
    'On met des casques sous les cocotiers.',
    'On sort le sable des vélos. Il revient toujours.',
    'On demande la météo aux tortues. Réponse demain.',
    'On rend la palme d’hier à son propriétaire.',
    'On attend la marée. Elle a dit cinq minutes.',
  ],
}
/** Des conseils vrais, vérifiables dans le jeu. */
export const HINTS = [
  'Touche un rider sur la carte : il te dira ce qu’il pense du parc.',
  'Un cœur au-dessus d’une tête, c’est un habitué. Il a une histoire à finir.',
  'Un visage perplexe au-dessus d’une tête : ce visiteur a une question.',
  'Un visage souriant au-dessus d’une tête : ce groupe attend sa photo.',
  'Gestion, puis Vie : la liste de tout ce qui t’attend sur la carte.',
  'Un gérant récolte à ta place, même quand tu n’es pas là.',
  'Deux éléments bien choisis à la suite forment un combo.',
  'L’album se remplit tout seul. Pense à y prendre tes gemmes.',
  'Une piste entretenue fait moins de chutes et plus de sourires.',
  'Touche le rider qui vient de tomber : il a sûrement une excuse.',
]
const pick = (list: string[], seed: number) => list[((seed % list.length) + list.length) % list.length]
/** Le texte n° `turn` de ce chargement : préparatif d'ici, préparatif commun, conseil, et on recommence. */
export function warmupLine(seed: number, turn: number): { text: string; hint: boolean } {
  const here = WARMUP_HERE[WORLD_ID], n = seed + Math.floor(turn / 3)
  if (turn % 3 === 2) return { text: pick(HINTS, n), hint: true }
  return { text: pick((turn % 3 === 0) === (seed % 2 === 0) ? here : WARMUP, n), hint: false }
}
