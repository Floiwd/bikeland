// Le mois qui commence : ce qu'il change sur la montagne, et l'affluence à en attendre.
import { MONTH_TITLES } from './headlines'
import { MORE_MONTH_TALES } from './months2'
import { inTurn } from './returning'
import { MONTHS, MONTH_DEMAND, WORLD_ID, type WorldId } from '../data'
import { monthIndex } from '../sim'
import type { GameState } from '../state'

/** Sept mois par montagne : une image, puis quatre textes, un par saison jouée ; quatre autres suivent dans months2.ts (un nouveau parc ou une nouvelle année en commence une). */
export const MONTH_TALES: Record<WorldId, [string, string, string, string, string][]> = {
  alpes: [
    ['histoires/neige', 'La neige recule d’un mètre par jour. Les riders avancent d’autant.', 'Le dernier bonhomme de neige porte un casque. Il tient bon jusqu’à midi.', 'On retrouve sous la neige ce qu’on y avait perdu : deux gants, une pelle et le panneau « Ouvert ».', 'Les ruisseaux ont pris les raccourcis. Les riders demandent s’ils ont payé leur forfait.'],
    ['histoires/chamois', 'Les chamois ont eu des petits. Ils passent en travers des pistes, et personne n’ose klaxonner.', 'L’herbe pousse si vite qu’on l’entend. Les vaches montent demain, en fanfare.', 'Le premier pique-nique de l’année a eu lieu. Le vent a mangé les serviettes.', 'Les moutons sont montés hier. Ils connaissent mieux le tracé que nous.'],
    ['histoires/aube', 'Il fait jour à cinq heures. Certains le savent, et ils sont déjà là.', 'La mer de nuages est revenue sous le parc. On vend le café face au large.', 'Les foins sont coupés. Toute la montagne sent la tisane.', 'Le lac est à treize degrés. Un club entier affirme qu’elle est bonne.'],
    ['histoires/artifice', 'Vacances ! La vallée se remplit, les glacières aussi.', 'Le village répète son feu d’artifice. Une fusée d’essai a réveillé tout le camping, qui a applaudi.', 'Les volets du village sont tous ouverts. Même ceux de la maison qu’on croyait vide.', 'Il y a des tentes jusque derrière l’église. Le curé a mis une affiche : « Messe à vélo tolérée. »'],
    ['histoires/moustiques', 'Le mois où tout le monde est là. Même les moustiques ont pris des congés ici.', 'Les soirées sont longues, les files aussi. On a sorti des chaises, et un accordéon.', 'L’orage passe chaque jour à dix-sept heures. Il est plus ponctuel que la navette.', 'Les myrtilles sont mûres. On reconnaît les gourmands à la couleur de leurs gants.'],
    ['histoires/champignons', 'Les enfants sont à l’école. Les grands-parents roulent enfin tranquilles, un panier au guidon.', 'Un coin à cèpes a été trouvé près de la bleue. L’information est démentie par trois personnes souriantes.', 'Le brouillard dort dans la vallée et se lève tard. Les riders ont pris le même rythme.', 'Le cerf chante la nuit. Il chante faux, mais personne n’ose aller le lui dire.'],
    ['histoires/melezes', 'Les mélèzes ont tout mis sur le jaune. Pendant deux semaines, la montagne fait sa propre publicité.', 'Il gèle la nuit, il fait doux à midi. On roule en gants, puis en manches courtes, puis en gants.', 'Les marmottes font leurs réserves sous la terrasse. Il manque déjà deux gaufres.', 'Première neige sur le sommet. Elle a fondu à midi, juste le temps d’inquiéter tout le monde.'],
  ],
  canyon: [
    ['histoires/crue', 'Les pluies d’avril ont réveillé la rivière. Elle s’étire, elle déborde un peu, elle s’excuse.', 'La terre rouge colle aux pneus. Tout le monde repart avec un peu du canyon.', 'Les nuits sont encore froides. Le matin, le cactus porte une petite couronne de givre.', 'On a retrouvé une piste de dinosaure sous la boue. Elle descend mieux que la nôtre.'],
    ['histoires/desert', 'Le désert fleurit. Cela dure dix jours, et chacun prétend avoir vu la première fleur.', 'Un cactus a fleuri devant la caisse. Il a sa barrière, et ses admirateurs.', 'Les abeilles ont repris le travail. Elles ont la priorité à tous les virages.', 'Un tapis de fleurs jaunes couvre le plateau. On roule sur le côté, sur la pointe des pneus.'],
    ['histoires/buse', 'Les petites buses apprennent à voler au-dessus de la rouge. On échange des regards de débutants.', 'Le vent a tourné au sud. Il sent la sauge et la crème solaire.', 'Les tortues traversent le parking. Comptez vingt minutes, et un peu d’admiration.', 'L’ombre de la falaise se loue presque. Elle arrive à quinze heures, elle est attendue.'],
    ['histoires/canicule', 'Quarante degrés à l’ombre. Il manque surtout l’ombre.', 'On roule tôt, on dort à midi, on reroule tard. Le lézard, lui, n’a rien changé.', 'Le thermomètre de la caisse s’est arrêté à quarante-cinq. Par principe, dit-il.', 'On a fait cuire un œuf sur une pierre. Puis douze. La cantine s’inquiète.'],
    ['histoires/montgolfieres', 'Les ballons sont de retour. À six heures, le ciel est plus encombré que le parking.', 'Le mois des grandes tablées et des petites nuits. La glace fond avant d’être commandée.', 'Un orage a duré quatre minutes. Tout le monde est sorti dessous, les bras ouverts.', 'Les nuits sont pleines d’étoiles filantes. On manque de vœux, on refait les mêmes.'],
    ['histoires/diligence', 'La chaleur lâche prise. La vieille diligence ressort, et exige la priorité.', 'Les soirs raccourcissent, les histoires au coin du feu s’allongent.', 'Les camping-cars sont repartis. Le silence est revenu, et il a gardé les bonnes places.', 'Un vent frais descend du plateau. On a revu des manches longues, avec émotion.'],
    ['histoires/chili', 'La cantine passe au chili d’automne. Il réchauffe d’abord, il interroge ensuite.', 'La lumière devient dorée à quatre heures. Les photographes courent, les riders posent.', 'Les peupliers de la rivière sont devenus jaunes tous ensemble, sans prévenir personne.', 'Le lézard cherche les pierres chaudes. Il a choisi la terrasse, puis la table six.'],
  ],
  ile: [
    ['histoires/alizes', 'Les alizés se lèvent. Ils poussent dans la montée, on ne leur demande pas pourquoi.', 'Le vent a volé trois chapeaux ce matin. Il en a rendu deux.', 'Les frégates sont revenues. Elles planent au-dessus du parc sans payer, avec beaucoup de classe.', 'Les filets sèchent sur les barrières du départ. On démarre en les contournant, et en saluant.'],
    ['histoires/baleines', 'Les baleines passent au large. Au quatrième virage, tout le monde freine, et ce n’est pas pour le virage.', 'Un baleineau saute depuis ce matin. Les enfants lui donnent des notes.', 'La mer est si claire qu’on voit l’ombre des bateaux. Et le téléphone d’un visiteur.', 'Une baleine a soufflé juste pendant le discours du maire. Elle a été applaudie.'],
    ['histoires/cascade', 'Les pluies ont gonflé la cascade. Elle parle plus fort que les moniteurs.', 'Les mangues tombent toutes seules. Les casques servent donc deux fois.', 'Il pleut dix minutes à onze heures, tous les jours. On appelle cela la pause.', 'Les fougères ont pris un mètre. La piste verte n’a jamais aussi bien porté son nom.'],
    ['histoires/bateau', 'Trois bateaux par jour, des vélos jusque sur le toit. Bonnes vacances à tous.', 'Le port affiche complet. Un voilier s’est garé devant chez la doyenne, qui l’a noté.', 'Il y a des cartes postales plein la boîte. La doyenne les lit toutes avant de les poster.', 'Le glacier a inventé un parfum « virage relevé ». C’est de la mangue, avec du suspense.'],
    ['histoires/crabes', 'Les crabes descendent à la mer, et ils ne regardent pas avant de traverser.', 'Toute l’île est dehors. Le soir, on ne sait plus si l’on entend la mer ou les tambours.', 'Il fait chaud jusque dans la mer. On roule à l’aube, avec les coqs et les pêcheurs.', 'Un concours de châteaux de sable a été gagné par un crabe. Il s’était installé dedans.'],
    ['histoires/cacao', 'C’est la récolte du cacao. Toute la piste verte sent le goûter.', 'Les visiteurs repartent, les pêcheurs reviennent rouler. Ils parlent peu et passent très bien.', 'Les tortues pondent la nuit sur la plage. Tout le monde rentre sur la pointe des pieds.', 'La grande houle est arrivée. Du haut de la piste, on l’entend compter les rochers.'],
    ['histoires/lanternes', 'La nuit tombe tôt. L’île allume ses lanternes, et le volcan fait comme si c’était son idée.', 'La mer est encore chaude, les pistes sont vides. Les gens d’ici appellent ce mois « le nôtre ».', 'Le volcan fume un peu, le matin. Les anciens disent qu’il prend son café.', 'Les bateaux dorment au port. Leurs équipages, eux, ont pris un forfait à la semaine.'],
  ],
}
export const monthPull = (m: number) => {
  const p = Math.round((MONTH_DEMAND[m] - 1) * 100)
  return p ? `Affluence du mois : ${p > 0 ? '+' : '−'}${Math.abs(p)} %.` : 'Affluence du mois : normale.'
}
export const monthTale = (s: GameState) => {
  const m = monthIndex(s)
  const [img, ...first] = MONTH_TALES[WORLD_ID][m]
  const told = [...first, ...MORE_MONTH_TALES[WORLD_ID][m]], n = told.length
  return { name: MONTHS[m], img, text: told[(((s.year - 1 + s.prestige.count) % n) + n) % n], pull: monthPull(m) }
}
/** Le matin où le mois change. Le tout premier jour d'un parc a déjà ses propres présentations. */
export function announceMonth(s: GameState) {
  if (s.day <= 1 ? s.year <= 1 : monthIndex(s) === monthIndex({ ...s, day: s.day - 1 })) return
  const t = monthTale(s)
  s.news.push({ title: inTurn(MONTH_TITLES, s.year - 1 + s.prestige.count + monthIndex(s)).replace('{x}', t.name), text: `${t.text} ${t.pull}`, img: t.img })
}
