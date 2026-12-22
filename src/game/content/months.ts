// Le mois qui commence : ce qu'il change sur la montagne, et l'affluence à en attendre.
import { MONTHS, MONTH_DEMAND, WORLD_ID, type WorldId } from '../data'
import { monthIndex } from '../sim'
import type { GameState } from '../state'

/** Sept mois par montagne : une image, le texte des saisons impaires, celui des saisons paires. */
export const MONTH_TALES: Record<WorldId, [string, string, string][]> = {
  alpes: [
    ['histoires/neige', 'La neige recule d’un mètre par jour. Les riders avancent d’autant.', 'Le dernier bonhomme de neige porte un casque. Il tient bon jusqu’à midi.'],
    ['histoires/chamois', 'Les chamois ont eu des petits. Ils passent en travers des pistes, et personne n’ose klaxonner.', 'L’herbe pousse si vite qu’on l’entend. Les vaches montent demain, en fanfare.'],
    ['histoires/aube', 'Il fait jour à cinq heures. Certains le savent, et ils sont déjà là.', 'La mer de nuages est revenue sous le parc. On vend le café face au large.'],
    ['histoires/artifice', 'Vacances ! La vallée se remplit, les glacières aussi.', 'Le village répète son feu d’artifice. Une fusée d’essai a réveillé tout le camping, qui a applaudi.'],
    ['histoires/moustiques', 'Le mois où tout le monde est là. Même les moustiques ont pris des congés ici.', 'Les soirées sont longues, les files aussi. On a sorti des chaises, et un accordéon.'],
    ['histoires/champignons', 'Les enfants sont à l’école. Les grands-parents roulent enfin tranquilles, un panier au guidon.', 'Un coin à cèpes a été trouvé près de la bleue. L’information est démentie par trois personnes souriantes.'],
    ['histoires/melezes', 'Les mélèzes ont tout mis sur le jaune. Pendant deux semaines, la montagne fait sa propre publicité.', 'Il gèle la nuit, il fait doux à midi. On roule en gants, puis en manches courtes, puis en gants.'],
  ],
  canyon: [
    ['histoires/crue', 'Les pluies d’avril ont réveillé la rivière. Elle s’étire, elle déborde un peu, elle s’excuse.', 'La terre rouge colle aux pneus. Tout le monde repart avec un peu du canyon.'],
    ['histoires/desert', 'Le désert fleurit. Cela dure dix jours, et chacun prétend avoir vu la première fleur.', 'Un cactus a fleuri devant la caisse. Il a sa barrière, et ses admirateurs.'],
    ['histoires/buse', 'Les petites buses apprennent à voler au-dessus de la rouge. On échange des regards de débutants.', 'Le vent a tourné au sud. Il sent la sauge et la crème solaire.'],
    ['histoires/canicule', 'Quarante degrés à l’ombre. Il manque surtout l’ombre.', 'On roule tôt, on dort à midi, on reroule tard. Le lézard, lui, n’a rien changé.'],
    ['histoires/montgolfieres', 'Les ballons sont de retour. À six heures, le ciel est plus encombré que le parking.', 'Le mois des grandes tablées et des petites nuits. La glace fond avant d’être commandée.'],
    ['histoires/diligence', 'La chaleur lâche prise. La vieille diligence ressort, et exige la priorité.', 'Les soirs raccourcissent, les histoires au coin du feu s’allongent.'],
    ['histoires/chili', 'La cantine passe au chili d’automne. Il réchauffe d’abord, il interroge ensuite.', 'La lumière devient dorée à quatre heures. Les photographes courent, les riders posent.'],
  ],
  ile: [
    ['histoires/alizes', 'Les alizés se lèvent. Ils poussent dans la montée, on ne leur demande pas pourquoi.', 'Le vent a volé trois chapeaux ce matin. Il en a rendu deux.'],
    ['histoires/baleines', 'Les baleines passent au large. Au quatrième virage, tout le monde freine, et ce n’est pas pour le virage.', 'Un baleineau saute depuis ce matin. Les enfants lui donnent des notes.'],
    ['histoires/cascade', 'Les pluies ont gonflé la cascade. Elle parle plus fort que les moniteurs.', 'Les mangues tombent toutes seules. Les casques servent donc deux fois.'],
    ['histoires/bateau', 'Trois bateaux par jour, des vélos jusque sur le toit. Bonnes vacances à tous.', 'Le port affiche complet. Un voilier s’est garé devant chez la doyenne, qui l’a noté.'],
    ['histoires/crabes', 'Les crabes descendent à la mer, et ils ne regardent pas avant de traverser.', 'Toute l’île est dehors. Le soir, on ne sait plus si l’on entend la mer ou les tambours.'],
    ['histoires/cacao', 'C’est la récolte du cacao. Toute la piste verte sent le goûter.', 'Les visiteurs repartent, les pêcheurs reviennent rouler. Ils parlent peu et passent très bien.'],
    ['histoires/lanternes', 'La nuit tombe tôt. L’île allume ses lanternes, et le volcan fait comme si c’était son idée.', 'La mer est encore chaude, les pistes sont vides. Les gens d’ici appellent ce mois « le nôtre ».'],
  ],
}
export const monthPull = (m: number) => {
  const p = Math.round((MONTH_DEMAND[m] - 1) * 100)
  return p ? `Affluence du mois : ${p > 0 ? '+' : '−'}${Math.abs(p)} %.` : 'Affluence du mois : normale.'
}
export const monthTale = (s: GameState) => {
  const m = monthIndex(s)
  const t = MONTH_TALES[WORLD_ID][m]
  return { name: MONTHS[m], img: t[0], text: t[s.year % 2 ? 1 : 2], pull: monthPull(m) }
}
/** Le matin où le mois change. Le tout premier jour d'un parc a déjà ses propres présentations. */
export function announceMonth(s: GameState) {
  if (s.day <= 1 ? s.year <= 1 : monthIndex(s) === monthIndex({ ...s, day: s.day - 1 })) return
  const t = monthTale(s)
  s.news.push({ title: `${t.name} commence`, text: `${t.text} ${t.pull}`, img: t.img })
}
