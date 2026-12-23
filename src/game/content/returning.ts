// Les rendez-vous qui reviennent à date fixe : la fête, le duel, l'inspecteur et les partenaires ne se répètent plus d'une fois sur l'autre.
import type { ContractKind } from '../contracts'
import { WORLD_ID, type WorldId } from '../data'

/** Chaque montagne commence les listes ailleurs : la même partie sur une autre carte ne relit pas les mêmes phrases aux mêmes jours. */
export const HEAD_START = ({ alpes: 0, canyon: 2, ile: 3 } satisfies Record<WorldId, number>)[WORLD_ID]
/** Le jour qui choisit les questions d'une activité : au même jour de parc, chaque montagne a les siennes. Pour compter les jours, garder `s.totalDays`. */
export const drawDay = (s: { totalDays: number }) => Math.abs(Math.floor(s.totalDays)) + HEAD_START * 37
/** La phrase d'un rang donné, en boucle ; un rang abîmé compte pour le premier. */
export const inTurn = <T>(list: readonly T[], n: number): T => list[((Number.isFinite(n) && n > 0 ? Math.floor(n) : 0) + HEAD_START) % list.length]

/** Les provocations suivantes de Mega Ride, par terrain de duel (la première est dans duel.ts). */
export const MORE_BOASTS: Record<'riders' | 'sat' | 'revenue' | 'panier' | 'pic', string[]> = {
  panier: [
    'J’ai mis un distributeur à côté du distributeur. Au cas où l’on aurait soif d’avoir faim.',
    'Un visiteur est reparti avec trois casquettes. Il n’a qu’une tête. C’est ça, le commerce.',
    'J’ai inventé le supplément « sans supplément ». Il se vend très bien. Fais mieux.',
    'Mes prix finissent tous par quatre-vingt-dix-neuf. Même l’heure de la fermeture.',
  ],
  pic: [
    'J’ai loué un projecteur qui écrit mon nom dans le ciel. Il manque un nuage. J’attends mon jour.',
    'Mon grand jour est prêt : fanfare, confettis, discours. Surtout discours.',
    'Il suffit d’un jour. J’ai réservé tous les cars de la région. Enfin, j’ai laissé des messages.',
    'J’ai commandé un gâteau pour mille personnes. Il en faut mille, maintenant. Une semaine, ça ira ?',
  ],
  riders: [
    'J’ai agrandi mon parking. Il est vide, mais il est très grand. Une semaine pour le remplir.',
    'Mon compteur de visiteurs a un nouvel écran. Il affiche aussi le tien, pour t’encourager à pleurer.',
    'Cette fois, je compte aussi les accompagnateurs, les bébés et un monsieur perdu. Prépare-toi.',
    'J’offre un porte-clés à chaque visiteur. J’en ai commandé dix mille. Il faut m’aider à perdre, vite.',
  ],
  sat: [
    'J’ai formé mon équipe au sourire. Deux personnes ont une crampe. On commence quand tu veux.',
    'J’ai installé un bouton vert et un bouton rouge à la sortie. Le rouge est débranché.',
    'Mes visiteurs sont si contents qu’ils ne disent plus rien. C’est bien ce que cela veut dire, non ?',
    'J’ai demandé à ma mère de noter mon parc. Elle a mis sept. Sept ! Cette semaine, je vise le huit.',
  ],
  revenue: [
    'J’ai doublé le prix du burger. Et enlevé le pain. C’est ça, la gestion.',
    'Mon comptable a pris des vacances en voyant ton nom. Je compte tout seul, et je compte gagner.',
    'J’ai une nouvelle tirelire en forme de moi. Elle est lourde. Enfin, elle le sera dimanche.',
    'Le perdant paie les cafés. Je bois des cafés très longs, avec des noms compliqués.',
  ],
}
export const MORE_LOST = [
  'J’ai gagné ! Le trophée est un burger en plâtre. Quelqu’un a déjà essayé de le manger.',
  'Victoire. Mon discours durait vingt minutes. Il restait deux personnes, dont le technicien.',
  'Gagné, et sans tricher. Enfin, presque. Enfin, disons que j’ai gagné.',
  'Ton parc était plein quand je suis passé. Je ne comprends pas comment j’ai fait. Toi non plus ?',
  'Je gagne la semaine. Ma mère demande quand même si on peut venir rouler chez toi dimanche.',
]

/** Verdicts du Guide, de zéro à trois sapins : cinq éditions de plus par note. */
export const MORE_VERDICTS: string[][] = [
  ['Le potentiel est là. Il est bien caché, mais il est là.', 'J’ai rangé mon stylo doré. Il attendra la prochaine fois.', 'Une page blanche, c’est aussi une promesse.', 'On m’a dit « revenez quand ce sera fini ». C’est noté.', 'Mon vélo a eu un avis. Je le garde pour nous trois.'],
  ['Une bonne adresse, à dire à ses amis. Aux vrais.', 'J’étais venu pour une heure. J’ai rappelé pour décaler le dîner.', 'Un sapin, bien droit, bien planté. Il ne demande qu’un voisin.', 'Rien de tape-à-l’œil, et plusieurs raisons de sourire.', 'J’ai fait semblant de partir, pour refaire une descente.'],
  ['J’ai garé la voiture pour la matinée. Elle y est encore.', 'À deux doigts du sommet. J’ai regardé les doigts longtemps.', 'Deux sapins, et j’ai cherché le troisième sous le siège.', 'On vient pour les pistes, on reste pour tout le reste.', 'Mon rapport comptait trop d’adjectifs. J’en ai retiré la moitié, à regret.'],
  ['J’ai demandé s’il y avait une chambre. Puis s’il y avait un poste.', 'Trois sapins. J’ai vérifié mon calcul, puis je l’ai encadré.', 'Mon stylo est tombé en panne d’encre au mot « remarquable ».', 'Je suis censé rester neutre. Je le serai demain.', 'Une adresse que l’on aimerait garder pour soi. Trop tard, c’est imprimé.'],
]
/** Un second mot par critère du Guide et par note, une édition sur deux. */
export const MORE_WORDS: Record<string, [string, string, string]> = {
  accueil: ['J’ai croisé un monsieur heureux. Il partait.', 'On m’a dit bonjour avant que je le demande.', 'Un inconnu m’a tapé dans la main. J’y pense encore.'],
  pistes: ['La piste m’a rendu un plombage que je croyais perdu.', 'Quelques bosses qui n’étaient pas au programme, vite oubliées.', 'Le râteau est passé juste avant moi. J’ai presque voulu descendre à pied.'],
  plaisir: ['En bas, j’ai demandé où commençait la piste.', 'Mon cœur a accéléré. J’ai vérifié : ce n’était pas le café.', 'J’ai perdu mon carnet dans un virage. Je ne l’ai pas cherché tout de suite.'],
  variete: ['J’ai reconnu chaque mètre. Même les suivants.', 'De quoi raconter, avec un ou deux silences.', 'Chaque virage m’a posé une question différente.'],
  table: ['Le repas du jour était un chewing-gum. Le mien.', 'On mange, on est content, on essuie le guidon.', 'J’ai dû desserrer mon casque d’un cran.'],
  securite: ['La trousse de secours était un mouchoir. Propre, il est vrai.', 'Quelqu’un veille, et cela se sent.', 'L’équipe connaissait mon groupe sanguin avant mon prénom.'],
}
/** L'annonce du matin : {x} est la tenue de l'inspecteur. */
export const INSPECTOR_HERE = [
  'Le Guide des Sentiers note le parc ce soir. On dit que l’inspecteur porte {x}.',
  'Quelqu’un prend des notes en roulant. La caisse a remarqué {x}, et un crayon derrière l’oreille.',
  'Le Guide des Sentiers est de retour, incognito. Incognito, mais avec {x}.',
  'Un visiteur a demandé la marque du savon. C’est l’inspecteur du Guide, sûr et certain : {x}.',
  'Deux clients parient sur l’inspecteur du Guide. Leur seul indice : {x}.',
  'L’inspecteur du Guide a réservé sous le nom de « Personne ». Il porte {x}.',
]

/** L'annonce des préparatifs de la fête : {x} est le public, en minuscules. */
export const PARTY_NEAR = [
  'Tu reçois {x}.',
  'On a retrouvé les guirlandes. Il faut maintenant les démêler. Au programme : {x}.',
  'Sur la liste des invités, une seule ligne : {x}.',
  'L’équipe sort les tables. Trois sont bancales, comme d’habitude. Cette fois, c’est pour {x}.',
  'Les lampions sont dépoussiérés, les voisins sont prévenus. On attend {x}.',
  'Tout le monde a une idée pour la soirée, et aucune ne va avec les autres. Les invités : {x}.',
]

/** Un contrat manqué : deux autres réactions par partenaire. */
export const MORE_MISS: Record<ContractKind, [string, string]> = {
  riders: ['Bernadette plie un dépliant en cocotte. « Il servira autrement. Rien ne se perd, dans un garage. »', 'Bernadette a gardé la voiture dehors, au cas où. « La prochaine fois, je fais rentrer les portières. »'],
  recette: ['Gonzague raye une ligne, à la règle. « Le cochon ne vous en veut pas. Il me l’a fait savoir. »', 'Gonzague regarde sa montre, puis le contrat. « Nous dirons que c’était un exercice. »'],
  satisfaction: ['Constance décolle sa moustache. « On reprend au début. Je mettrai la barbe. »', 'Constance ferme son carnet. « J’ai quand même souri quatre fois. C’est écrit, page neuf. »'],
  groupes: ['Fabio serre tout le monde dans ses bras, longtemps. « Un contrat, cela se rate à deux, mon ami ! »', 'Fabio range sa chemise à fleurs. « Ce n’est rien ! J’ai déjà vendu la suite ! »'],
  courses: ['Zazie récupère ses autocollants un par un. « Je les recolle dès que ça roule. »', 'Zazie gribouille un cadre au dos du contrat. « Tu vois, il a servi à quelque chose. »'],
  sentiers: ['Ursule remet son chapeau. « Un sentier ne se fait pas en un jour. Celui-ci non plus. »', 'Athéna tourne la tête, d’un côté puis de l’autre. « Elle réfléchit », dit Ursule. « Moi, je reviendrai. »'],
}
