// Les terrains ont un nom et un passé. Le lieu-dit est propre à chaque montagne, dans l'ordre de LOTS.
import { LOTS, WORLD_ID, type WorldId } from '../data'

type Place = [name: string, story: string]
export const PLACES: Record<WorldId, Place[]> = {
  alpes: [
    ['Le Pré à Ginette', 'Ginette y faisait sécher son linge. Elle vend, mais elle garde la corde.'],
    ['La Placette', 'On y dansait le 14 juillet. Le parquet est parti, l’envie est restée.'],
    ['Le Clos du Hérisson', 'Le propriétaire actuel est petit, piquant, et ne sort que la nuit.'],
    ['Le Virage de la Poste', 'La voiture de la poste y a perdu un sac en 1961. On reçoit encore des lettres.'],
    ['Le Champ Têtu', 'Trois charrues y ont cassé. Les vélos, eux, n’ont rien contre les cailloux.'],
    ['La Grange-qui-penche', 'La grange n’est plus là. Le terrain penche encore un peu, par fidélité.'],
    ['Le Lavoir', 'Toutes les nouvelles du village sont passées par ici, et toutes les chemises.'],
    ['Le Coin des Deux Frères', 'Ils se sont disputés trente ans pour ce bout de pré. Ils vendent ensemble, main dans la main.'],
    ['La Scierie', 'Si l’on creuse un peu, ça sent encore la planche fraîche.'],
    ['Le Jardin du Curé', 'Il y cultivait des poireaux et des secrets. Les poireaux étaient très bons.'],
    ['L’École buissonnière', 'Aucun bâtiment, aucune cloche. Juste l’endroit où l’on retrouvait les élèves.'],
    ['Le Pré aux Myosotis', 'Un amoureux y a semé des fleurs en forme de prénom. Il a changé d’avis à la troisième lettre.'],
    ['La Combe à Glace', 'Même en août, un gant de neige y traîne. Le glacier voudrait des nouvelles.'],
    ['L’Alpage d’en haut', 'Quatorze vaches y ont passé leurs étés. Elles en parlent encore, à leur manière.'],
    ['Le Replat du Berger', 'Le berger disait qu’on y dort mieux que chez soi. Sa femme a noté.'],
    ['La Dent creuse', 'Un creux entre deux rochers. L’écho y répond avec une seconde de réflexion.'],
    ['Le Chalet perdu', 'Il figure sur les cartes, mais personne ne l’a jamais trouvé. Le terrain, lui, est bien là.'],
    ['Le Balcon', 'Tout au bout, il n’y a que de l’air et une vue. Les deux sont compris dans le prix.'],
  ],
  canyon: [
    ['L’Ombre de Midi', 'Le seul endroit frais à l’heure du déjeuner. Les lézards avaient réservé.'],
    ['Le Vieux Corral', 'Le dernier cheval est parti en 1948. Il a laissé la barrière ouverte, exprès.'],
    ['La Station fermée', 'La pompe n’a plus servi depuis longtemps, mais quelqu’un essuie encore l’enseigne.'],
    ['Le Puits bavard', 'Jettes-y un mot, il en renvoie deux. L’un des deux n’est pas de toi.'],
    ['Le Ranch des Sept', 'Ils étaient sept associés et avaient six chaises. L’affaire n’a pas duré.'],
    ['Le Quai du Train absent', 'On a construit le quai, puis changé d’avis pour les rails. Un voyageur attend toujours.'],
    ['Le Champ de Boulons', 'Un avion y a perdu une pièce, un garagiste y a trouvé une vocation.'],
    ['La Table du Joueur', 'Ce terrain a changé de main onze fois, toujours aux cartes, toujours un mardi.'],
    ['La Mine de rien', 'On y a cherché de l’or pendant douze ans. Le nom est venu tout seul.'],
    ['Le Cactus couché', 'Il s’est penché une nuit de fête et n’a plus jamais voulu se relever.'],
    ['L’Hôtel sans portes', 'L’hôtel a été vendu porte par porte. Il en reste un paillasson : « Bienvenue ».'],
    ['Le Four solaire', 'Un cuistot y faisait cuire ses œufs sur une pierre. La pierre est comprise.'],
    ['Le Nid du Vautour', 'Il a déménagé trois rochers plus loin. Il surveille les travaux.'],
    ['La Marche du Géant', 'Un gradin de pierre haut comme une maison. Personne n’a trouvé la deuxième marche.'],
    ['L’Arche', 'Le vent y joue une seule note depuis des siècles. Elle est juste.'],
    ['Le Campement du Peintre', 'Il cherchait le bon rouge. Il est resté quarante ans, et il l’a presque eu.'],
    ['La Porte du Vent', 'Tiens ton chapeau. Une vingtaine d’autres attendent en bas.'],
    ['Le Bord du Monde', 'C’est ce qu’indiquait la première carte. La deuxième disait : « Attention à la marche. »'],
  ],
  ile: [
    ['La Case bleue', 'Repeinte chaque année par une tante différente. Aucune n’a acheté le même bleu.'],
    ['La Place du Tambour', 'Le tambour annonçait les mariages, les bateaux et les tartes à la banane.'],
    ['Le Jardin des Crabes', 'Ils traversent à dix-huit heures. Il faudra prévoir un passage.'],
    ['Le Hangar à Pirogues', 'Il en reste une, retournée. Une poule en a fait ses bureaux.'],
    ['La Cocoteraie', 'Il est conseillé de regarder en l’air. Les noix, elles, ne préviennent pas.'],
    ['L’Anse au Facteur', 'Le courrier arrivait à la nage, les jours de grande forme.'],
    ['Le Sable qui chante', 'Il couine sous les pieds. En rythme, si l’on marche bien.'],
    ['La Pension Fleurie', 'Trois chambres, cent plantes, une seule clé. Tout le monde dormait dehors, de toute façon.'],
    ['Le Terrain du Dimanche', 'On y jouait au ballon jusqu’à la nuit. Le ballon est peut-être encore dans l’arbre.'],
    ['La Vanilleraie', 'L’odeur est restée. Les visiteurs ralentissent sans savoir pourquoi.'],
    ['Le Rocher de la Sieste', 'Il est chaud, il est plat, il est à l’ombre à quatorze heures. Tout est dit.'],
    ['Le Bassin tiède', 'Le volcan s’occupe du chauffage. Il n’a jamais envoyé de facture.'],
    ['La Coulée douce', 'Une vieille lave s’est arrêtée ici, à deux pas d’une fleur. On dit qu’elle a hésité.'],
    ['La Vigie', 'De là-haut, on voyait venir les bateaux, les orages et les belles-mères.'],
    ['Le Jardin suspendu', 'Tout y pousse, même les manches de râteau.'],
    ['La Fumerolle', 'Un petit filet de vapeur, toujours au même endroit. Les anciens le saluent.'],
    ['La Forêt aux Oiseaux', 'Un perroquet y imite la sonnette d’un vélo. Il fait descendre tout le monde.'],
    ['Le Toit de l’Île', 'D’un côté le lever du soleil, de l’autre le coucher. Prévoir une chaise qui tourne.'],
  ],
}
const list = LOTS.filter((l) => !l.initial)
/** Nom et passé d'un terrain à vendre ; les emplacements de départ n'en ont pas. */
export const placeOf = (lotId: string, world: WorldId = WORLD_ID) => {
  const p = PLACES[world][list.findIndex((l) => l.id === lotId)]
  return p ? { name: p[0], story: p[1] } : null
}
/** Pendant le chantier, à lire en attendant. */
export const WORKSITE = [
  'Quelqu’un tient le plan à l’envers. Le mur, lui, est droit.',
  'La pause café dure depuis onze minutes. Elle avance bien.',
  'On entend un marteau, une chanson, puis « aïe », puis la même chanson.',
  'Le chef de chantier a compté les briques. Il en manque une. Il la tient.',
  'Dérouler le mètre, le laisser claquer, recommencer. C’est tout un métier.',
  'Un passant donne des conseils. On lui a confié une pancarte.',
  'La peinture est au deuxième pot. Le pinceau est au premier.',
  'La porte est posée. On l’ouvre et on la ferme, par plaisir.',
]
export const worksiteLine = (lotId: string, day: number) => WORKSITE[(Math.max(0, Math.floor(day)) + Math.max(0, list.findIndex((l) => l.id === lotId))) % WORKSITE.length]
