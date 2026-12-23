// Suite de riderDay.ts : ce que l'on dit de chaque star quand elle est au parc, et deux phrases de plus par mois sur chaque montagne.
import type { WorldId } from '../data'

/** Trois phrases par star : on la reconnaît à ce qu'elle fait, pas seulement à son nom. */
export const STAR_SIGHTED: Record<string, [string, string, string]> = {
  star1: ['Léa Morin m’a doublé. J’ai vu son dos, puis plus rien du tout.', 'Léa Morin freine une seule fois par descente. J’ai demandé où. C’est au parking.', 'J’ai demandé un conseil à Léa Morin. Elle a dit « tout droit ». Il y avait un virage.'],
  star2: ['Gus Barbier m’a raconté sa chute de 1989. Nous sommes toujours dedans.', 'Gus Barbier a regardé mon saut. Il a hoché la tête. Je vis pour ce hochement.', 'Il paraît que Gus Barbier roule sans suspension. Ses genoux confirment.'],
  star3: ['Théo Rossi a fait un tour complet en l’air. Ensuite, il a rendu son devoir de maths.', 'Théo Rossi a dix-sept ans et vole. À dix-sept ans, je tombais du bus.', 'La mère de Théo Rossi ferme les yeux à chaque saut. On la prévient quand c’est fini.'],
  star4: ['Claire Vidal m’a dit bonjour en montée. Elle avait assez de souffle pour ajouter mon prénom.', 'Claire Vidal répare un pneu en quatre minutes. J’ai regardé. J’en ai mis quarante.', 'Claire Vidal a mangé une barre, plié l’emballage et gagné une minute.'],
  star5: ['Malik Diallo filme. J’ai rentré le ventre jusqu’au troisième virage.', 'Malik Diallo a caressé un virage relevé. Il a dit « lui, il a été aimé ».', 'Si je passe dans la vidéo de Malik Diallo, floutez ma réception.'],
  star6: ['Yuna Sato monte en souriant. J’ai essayé de sourire. J’ai gobé un moucheron.', 'Yuna Sato a fait trois tours. Je lace encore ma chaussure gauche.', 'Yuna Sato respire par le nez en pleine montée. Moi, je respire par tout.'],
  star7: ['Marguerite Lenoir a commencé l’an dernier. Elle m’a attendu en bas, très gentiment.', 'Marguerite Lenoir m’a offert un bonbon à la violette. J’ai fait ma meilleure descente.', '« À soixante-sept ans, j’ai le temps d’apprendre », dit Marguerite Lenoir. Elle apprend vite.'],
  star8: ['Capucine Petit a onze ans. Elle m’a corrigé la position des coudes. Elle avait raison.', 'Capucine Petit ne pédale jamais. Le vélo avance par respect.', 'J’ai voulu suivre Capucine Petit. Elle m’a proposé des petites roues.'],
  star9: ['Samuel Costa a pris l’intérieur sur quatre roues. J’ai pris une photo, elle est floue.', 'Samuel Costa freine plus tard que moi, tourne plus tôt que moi et rit plus fort.', 'J’ai demandé son secret à Samuel Costa. « Ne pas freiner. » Il m’a laissé avec ça.'],
  star10: ['Solveig Dahl arrive d’un autre pays. À vélo. Elle cherchait juste de l’eau.', 'Solveig Dahl a une petite cuillère et une carte. Je pars en week-end avec quatre valises.', 'Solveig Dahl trouve la piste « courte et charmante ». J’ai mis une heure.'],
  star11: ['Nour Haddad est debout sur un caillou, à l’arrêt, depuis cinq minutes. Le caillou est ravi.', 'Nour Haddad a écouté ma chaîne. Elle retarde de deux maillons, il paraît.', 'Nour Haddad avance de trois centimètres, avec plus de talent que moi en trois kilomètres.'],
  star12: ['Iñaki Etxeberria descend à l’oreille. Il m’a dit que ma roue arrière se plaignait.', 'Taisez-vous dans le virage, Iñaki Etxeberria écoute la piste. Elle a l’air bavarde.', 'Iñaki Etxeberria m’a reconnu à ma façon de freiner. Je ne sais pas si c’est un compliment.'],
  star13: ['Fatou Ndiaye m’a doublé en montée, un colis sous le bras. Le colis avait l’air frais, lui.', 'Fatou Ndiaye connaît déjà trois raccourcis. Je viens ici depuis deux ans, j’en connais un faux.', 'J’ai vu Fatou Ndiaye livrer un sandwich au départ de la piste. Il était encore chaud.'],
  star14: ['Wassim Belkacem est tombé, puis il a salué. J’ai applaudi avant de comprendre.', 'Wassim Belkacem jongle dans la file. Avec nos gants. Le mien est revenu en premier.', 'Wassim Belkacem trouve que deux roues, c’est beaucoup. Il m’en a proposé une.'],
}
/** Deux phrases de plus par mois, d'avril à octobre, dans l'ordre de MONTH_TALK. */
export const MORE_MONTH_TALK: Record<WorldId, [string, string][]> = {
  alpes: [
    ['Les marmottes se réveillent. Moi aussi, mais elles ont l’air plus en forme.', 'J’ai lavé mon vélo hier. Avril m’a répondu ce matin.'],
    ['Il y a des fleurs jusque dans les ornières. Je les contourne, et je tombe avec élégance.', 'Les veaux regardent passer les vélos. L’un d’eux prend des notes.'],
    ['Les foins sentent si bon que j’ai raté l’entrée du virage. Et la sortie.', 'Neuf heures du soir, et le soleil insiste. On en refait une ?'],
    ['Le glacier d’en face brille. Le glacier d’en bas aussi, il a une file de trente personnes.', 'J’ai croisé le Tour à la télé et mon beau-frère sur la bleue. Même maillot.'],
    ['L’orage est annoncé pour quatre heures. Les vaches sont déjà couchées, elles ont l’application.', 'J’ai mangé des myrtilles au bord de la piste. Ne regardez pas mes dents.'],
    ['On entend les cerfs, le soir. Au début, j’ai cru à un problème de freins.', 'Les troupeaux redescendent. J’ai été retardé par quatre cents brebis très polies.'],
    ['La première neige est sur la crête. Elle attend qu’on ait fini.', 'Il fait deux degrés. Je roule vite pour avoir chaud, et j’ai froid parce que je roule vite.'],
  ],
  canyon: [
    ['La rivière coule encore. J’en profite pour la traverser, elle, et pas l’inverse.', 'Le vent du matin sent la sauge. Le vent de midi sent mes chaussettes.'],
    ['Un lézard fait la course avec moi. Il prend l’intérieur à chaque fois.', 'Les soirées sont douces. Les épines, un peu moins.'],
    ['Je pars à six heures, je rentre à dix. À onze heures, même les lézards ont un chapeau.', 'Le guidon est tiède. Dans une heure, je mettrai des maniques.'],
    ['L’orage du soir approche. On le voit venir de si loin qu’on a eu le temps de goûter.', 'Mon bidon d’eau fraîche est devenu une tisane.'],
    ['Quarante degrés à l’ombre. Je cherche l’ombre depuis lundi.', 'Un vautour tourne au-dessus de moi. J’ai accéléré, pour le rassurer.'],
    ['La chaleur s’en va. Mes idées claires reviennent, l’une après l’autre.', 'Le ciel est si net que j’ai compté les cailloux de la mesa d’en face.'],
    ['Les peupliers de la rivière sont tout jaunes. On dirait qu’ils ont gardé le soleil.', 'Il gèle la nuit, il fait bon le jour. Mon sac contient les deux saisons.'],
  ],
  ile: [
    ['La mer est fraîche. J’y ai mis un pied, le vélo a dit non.', 'Les hibiscus s’ouvrent le matin. Je les salue en passant, casque bas.'],
    ['Le sable est chaud, la terre est rouge, mon maillot était blanc.', 'Un gecko dort sur ma selle. Je lui laisse encore cinq minutes.'],
    ['J’ai fait la piste, la plage, la piste. Il me manque seulement la sieste.', 'Le vent se lève à midi pile. On dirait qu’il a une montre.'],
    ['Les mangues tombent toutes seules. Je porte le casque même au goûter.', 'J’ai envoyé une carte postale au bureau. J’ai signé « à bientôt », sans préciser.'],
    ['L’eau est à vingt-huit degrés. L’air aussi. Je ne sais plus où je finis.', 'Les étoiles tombent dans la mer, le soir. J’ai regardé, il n’y a pas d’éclaboussures.'],
    ['Les averses ont repris. Elles durent le temps d’un ananas.', 'La forêt pousse si vite que j’ai cru m’être trompé de piste.'],
    ['Le volcan met un petit chapeau de nuages. Cela lui va bien.', 'Les touristes sont partis. Les crabes ont repris la route principale.'],
  ],
}
