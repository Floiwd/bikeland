// Ce que l'on voit en touchant un aménagement de piste ou le parking : une petite scène, jamais deux fois la même de suite.
import { WORLD_ID, elementById, type WorldId } from '../data'
import { GLANCES_HERE } from './glancesHere'

export const ELEMENT_GLANCES: Record<string, string[]> = {
  virage: ['Quelqu’un le reprend. Il dit que c’est pour vérifier.', 'La trace est nette, sauf une qui sort tout droit.'],
  bosses: ['On entend « houp, houp, houp, aïe ».', 'Une gourde est restée sur la troisième.'],
  passerelle: ['Tout le monde fixe la planche. C’est l’erreur.', 'Un rider la traverse à pied, l’air très occupé.'],
  table: ['Deux amis débattent de la hauteur atteinte. Il y a un mètre d’écart.', 'Une trace de pneu en plein milieu. Il visait le bout.'],
  rockgarden: ['Un caillou a été repeint en rouge. C’est lui, le coupable.', 'On y descend vite, ou on y descend longtemps.'],
  stepdown: ['Un petit silence, puis « youhou ».', 'La réception est lisse. Le départ, plein de traces de frein.'],
  northshore: ['Le bois craque un peu. Il commente.', 'Quelqu’un compte les planches pour ne pas regarder en bas.'],
  wallride: ['Il y a une trace de pneu très haute. Personne n’a avoué.', 'Le mur a gardé un peu de peinture d’un vélo bleu.'],
  drop: ['Six riders attendent. Chacun laisse poliment passer l’autre.', 'Un panneau dit « facile ». Écrit à la main, sans signature.'],
  gap: ['On prend son élan. On prend aussi sa respiration.', 'Au milieu, dans l’herbe, une chaussure.'],
  gue: ['Une éclaboussure, un cri, des excuses.', 'Une chaussette sèche sur un caillou voisin.'],
  baleine: ['Un petit lui a dit bonjour en passant.', 'On glisse dessus sans pédaler. C’est très bien élevé.'],
  racines: ['Ça tremble, ça tressaute, ça ressort par l’autre bout.', 'Une sonnette tinte toute seule.'],
  tunnel: ['Un « ouhouh » entre d’un côté. Deux en sortent.', 'Il y fait frais. Quelqu’un y a mangé son sandwich.'],
  bascule: ['Elle penche d’un côté. Elle réfléchit. Elle penche de l’autre.', 'Clac. Suivant.'],
  hip: ['On part à droite, on arrive à gauche, on fait semblant d’avoir voulu.', 'Un photographe attend. Lui aussi penche.'],
  escalier: ['Clac, clac, clac, clac, ouf.', 'Une dent de pédale brille entre deux marches.'],
  spirale: ['Un rider en sort, l’air content, dans la mauvaise direction.', 'On tourne tellement qu’on se croise.'],
  rampe: ['Elle est plus grande vue d’en haut. Beaucoup plus.', 'Un rider remonte sa selle, la rebaisse, la remonte.'],
  rondin: ['Il est poli par mille pneus. Il a l’air fier.', 'Quelqu’un s’est assis dessus. Mauvaise idée, bonne vue.'],
  bol: ['On y tourne en rond, et on trouve cela magnifique.', 'Trois riders, un seul sens. Enfin, en théorie.'],
  quarter: ['Il monte, il s’arrête, il redescend. Il recommence.', 'Des traces de mains tout en haut. Belle altitude.'],
  dalle: ['Elle est tiède au toucher. On s’y attarde.', 'Les pneus y chantent une seule note, très longue.'],
  pont: ['Il balance un peu. Les genoux aussi.', 'Un rider salue le vide. On ne sait jamais.'],
  arete: ['Du vide à gauche, du vide à droite, un sourire au milieu.', 'La trace fait la largeur d’un pneu. D’un seul.'],
  tremplin: ['Trente centimètres de vol. Trois minutes de récit.', 'Un petit le refait pour la neuvième fois.'],
  toboggan: ['On descend, et l’estomac arrive juste après.', 'Une main levée dépasse. Puis l’autre. Puis un casque.'],
  cascade: ['On y entre sec. C’est tout ce qu’on peut dire.', 'Un rider en ressort coiffé.'],
}
export const PARKING_GLANCES = [
  'Un vélo sur le toit, un autre dans le coffre, un troisième sur les genoux.',
  'Un autocollant : « Je freine dans les descentes. Rarement. »',
  'Quelqu’un dort au volant, casque sur la tête. Il est prêt.',
  'Quatre portières ouvertes, trois sandwichs, un pneu qu’on regonfle.',
  'Un papa cherche la clé. Elle est sur le toit de la voiture.',
  'Un rider se change derrière une serviette. Le vent s’en mêle.',
  'Quelqu’un a écrit « lave-moi » dans la poussière. Puis « non, laisse ».',
  'Un coffre est plein de pièces détachées. Il y a peut-être un vélo entier.',
]
export const LOCAL_PARKING: Record<WorldId, string[]> = {
  alpes: ['Une bouillotte sur le tableau de bord, et des skis oubliés depuis l’hiver.', 'Une cloche pend au rétroviseur. On l’entend arriver de loin.', 'Le pare-brise porte trois vignettes de tunnel et une feuille de mélèze.'],
  canyon: ['Le volant brûle. Quelqu’un conduit avec des gants de cuisine.', 'Un pick-up a plus de poussière que de peinture.', 'Un virevoltant attend entre deux voitures. Il est bien garé.'],
  ile: ['Du sable sur les sièges, un collier de fleurs au rétroviseur.', 'Une noix de coco est tombée sur un capot. Elle a signé.', 'Une planche de surf dépasse de la fenêtre. Un vélo dépasse de l’autre.'],
}
const PARKED = [...LOCAL_PARKING[WORLD_ID], ...PARKING_GLANCES]
const turns: Record<string, number> = {} // le temps d'une partie : rien dans la sauvegarde
const next = (key: string, list: string[]) => list[(turns[key] = (turns[key] ?? -1) + 1) % list.length]

export const parkingGlance = () => next('parking', PARKED)
export function elementGlance(id: string): string {
  const el = elementById(id), list = [...(ELEMENT_GLANCES[id] ?? []), GLANCES_HERE[WORLD_ID][id]].filter(Boolean)
  return `${el.name}, +${el.fun} de fun.${list.length ? ' ' + next(id, list) : ''}`
}
