// Entendu hier : la réclamation d'un rider pour chaque chose qui a déplu, telle qu'il l'a dite en partant.
import type { GameState } from '../state'
import { MORE_COMPLAINTS, MORE_NOTHING } from './daily2'

const FIRST: Record<string, string[]> = {
  'file:caisse': ['J’ai connu mon voisin de file. Je suis invité à son anniversaire.', 'J’étais jeune quand je suis entré dans cette file.', 'J’avais mon billet en main. Il a eu le temps de faire des plis.'],
  'file:navette': ['La navette est partie sans moi. Deux fois. À la troisième, elle m’a fait signe.', 'J’ai attendu si longtemps que mon vélo s’est assis.', 'On a chanté dans la file. On a fini par connaître les couplets.'],
  'file:telesiege': ['Le télésiège, je l’ai surtout vu passer.', 'J’ai compté les sièges. Il y en a plus que de places devant moi.', 'Avec mon voisin, on a parié sur l’heure du départ. On a perdu tous les deux.'],
  'file:teleski': ['La perche a servi tout le monde sauf moi. Je crois que c’est personnel.', 'J’ai eu le temps de refaire mes lacets. Et ceux des autres.', 'À force d’attendre la perche, je lui ai donné un prénom.'],
  'file:telecabine': ['J’ai vu passer quarante cabines. J’ai une préférée.', 'On était serrés dehors pour être serrés dedans.', 'La file faisait un virage. C’était le plus beau de ma journée.'],
  'manque:cafe': ['Pas un café à l’horizon. J’ai regardé très longtemps l’horizon.', 'J’ai descendu trois pistes en dormant. Il paraît que c’était propre.', 'Quelqu’un avait un thermos. Nous l’avons tous suivi.'],
  'manque:snack': ['J’ai mangé une pomme trouvée dans mon sac. Elle datait d’une autre saison.', 'Mon ventre a fait plus de bruit que mes freins.', 'J’ai proposé quinze euros pour un sandwich. Son propriétaire a refusé, la bouche pleine.'],
  'manque:toilettes': ['Je ne dirai rien. Je suis parti vite. Très vite.', 'J’ai battu mon record sur la descente. Ce n’était pas pour le sport.', 'J’ai demandé les toilettes. On m’a montré la vallée.'],
  'manque:atelier': ['Ma chaîne a sauté. Je suis rentré à pied, elle dans ma poche.', 'J’ai réparé avec un élastique et une prière. L’élastique a lâché en premier.', 'Mon vélo avait besoin d’un docteur. Il n’a eu que mes encouragements.'],
  'complet:cafe': ['Plus une chaise au café. J’ai bu debout, dans l’idée.', 'J’ai senti le café. C’était déjà quelque chose.', 'On m’a dit « cinq minutes ». Je ne sais pas de quelle planète.'],
  'complet:snack': ['Le snack était plein. Moi, non.', 'J’ai regardé quelqu’un finir ses frites. Il n’a pas levé les yeux.', 'J’ai fait la queue pour l’odeur.'],
  'complet:toilettes': ['Six personnes devant moi, et aucune ne plaisantait.', 'J’ai dansé devant la porte. On m’a jeté une pièce.', 'J’ai appris la patience. Je n’en voulais pas tant.'],
  'complet:atelier': ['Mon vélo a pris un numéro. Il attend encore d’être appelé.', 'Le mécano m’a souri de loin. Très loin.', 'Mon pneu était à plat, et l’atelier, plein. On aurait dû échanger.'],
  'complet:boutique': ['Impossible d’entrer dans la boutique. J’ai acheté avec les yeux.', 'J’ai essayé un maillot à travers la vitrine. Il m’allait.', 'Quelqu’un est sorti avec ma taille.'],
  chute: ['J’ai vu la piste de très près. Elle a un joli grain.', 'Je ne suis pas tombé, j’ai consulté un buisson.', 'Mon genou voudrait parler à un responsable.'],
  prix: ['À ce prix-là, je pensais repartir avec la montagne.', 'J’ai payé, puis j’ai mangé mes propres sandwichs, lentement.', 'Mon portefeuille est rentré plus léger que moi.'],
  meteo: ['Il a plu dans mes chaussures, puis dans mes poches, puis dans mon enthousiasme.', 'J’avais pris de la crème solaire. Elle a beaucoup ri.', 'Le ciel n’a pas été très professionnel.'],
  ennui: ['Je suis descendu, et voilà. J’attendais la suite.', 'Tout droit, puis tout droit. À la fin, un virage. J’ai pleuré de joie.', 'J’ai eu le temps de penser à mes impôts.'],
}
export const COMPLAINTS: Record<string, string[]> = Object.fromEntries(Object.entries(FIRST).map(([k, l]) => [k, [...l, ...MORE_COMPLAINTS[k]]]))
export const NOTHING_WRONG = [
  ...MORE_NOTHING,
  'Rien à signaler, les riders sont repartis contents.',
  'Rien. La boîte à réclamations contenait un merci et un bonbon.',
  'Personne ne s’est plaint. Un monsieur a essayé, puis il a souri.',
]
/** La phrase tourne de jour en jour, sans rien garder dans la sauvegarde. */
export const complaint = (s: GameState, key: string) => { const l = COMPLAINTS[key]; return l ? l[Math.abs(s.totalDays) % l.length] : '' }
export const nothingWrong = (s: GameState) => NOTHING_WRONG[Math.abs(s.totalDays) % NOTHING_WRONG.length]
