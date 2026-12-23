// Un pari perdu a coûté de la réputation : une belle journée dans les deux jours, et on en rit. La réputation perdue revient, jamais davantage.
import type { GameState } from '../state'
import { dilemmaById, type Outcome } from './dilemmas'
import { inTurn } from './returning'
import { count } from './state'

export const PARDON_DAYS = 2
export const PARDON_SAT = 80
const WHEN = 'pardon:jour:', DUE = 'pardon:rep:', DONE = 'pardon:gagnes'

/** Une fin heureuse par décision, vraie sur les trois montagnes. Toute décision dont le risque coûte de la réputation doit y être (testé). */
export const PARDONS: Record<string, string> = {
  inspecteur: 'L’inspectrice est revenue sans son bloc-notes, avec un casque à elle. Elle a rayé « axes d’amélioration » et elle a refait un tour.',
  foudre: 'Les vingt trempés de la dernière navette se sont retrouvés au soleil. Ils ont formé un club. Il faut avoir été mouillé pour entrer.',
  secheresse: 'L’amende est payée, et l’eau est comptée au seau. Le journal a publié la photo du seau. Il est très bien dessus.',
  secousse: 'Les tee-shirts sont devenus des chiffons d’atelier. Les plus fâchés sont venus en demander un, pour leur vélo.',
  'scene-programme': 'Pignon Fixe est revenu jouer sans prise, à midi, avec deux cuillères. Même ceux qui s’étaient plaints ont tapé du pied.',
  'spa-panne': 'Le client du bain froid est revenu avec un ami. Il ne lui a rien dit. On a entendu l’ami.',
  'snack-recette': 'L’industriel a déjeuné ici, sans contrat et sans cravate. Il a fini la sauce avec du pain. Il a dit : « Je comprends. »',
  'hotel-ronfleur': 'La chambre 7 a envoyé une carte : « J’ai enfin fait vérifier mon nez. Vous aviez raison. Je dors moins bien, mais seul. »',
  'ebike-batterie': 'Il est revenu avec une batterie pleine et des mollets neufs. Il a dit que c’était grâce à toi. Il l’a dit en souriant, presque.',
  'piste-gap': 'Les confirmés ont repassé le gap d’avant. Ils l’ont trouvé « juste bien ». Ils avaient encore des pansements.',
  crue: 'Deux des trois vélos sont revenus, posés sur un banc de sable. Le troisième a envoyé, dit-on, une carte postale.',
  cacao: 'Les trois volontaires sont retournés voir Célestine, avec des excuses et des gants. Elle a gardé les gants.',
  perroquet: 'Le perroquet a appris « pardon » et « bonne descente ». Il les dit dans le désordre, mais il les dit.',
  stagiaire: 'La vidéo de ta sieste a une suite : le parc, plein, et des gens contents. Elle est moins vue. Elle est plus belle.',
  'course-ornieres': 'Le virage a été refait, et les trois tombés l’ont inauguré ensemble. Le surnom est resté. Il fait rire, maintenant.',
  dernier3: 'Le micro est réparé. Honoré a pu finir sa phrase : « Je n’ai pas fait exprès. » Il a été applaudi pendant une minute.',
  aube: 'Le gris de l’autre matin a été raconté partout. Les vingt lève-tôt disent que c’était le plus beau gris de leur vie.',
}
const HINTS = [
  `Offre une belle journée aux riders d’ici deux jours (${PARDON_SAT} % de satisfaction) et on te le pardonnera.`,
  `Une journée à ${PARDON_SAT} % de satisfaction d’ici deux jours, et tout le monde en rira.`,
  `Cela se rattrape : ${PARDON_SAT} % de satisfaction sur l’une des deux prochaines journées, et l’affaire est oubliée.`,
]
/** Ouvre la porte de sortie d'un pari perdu, et dit comment la passer. Rien si la réputation n'a pas souffert. */
export function openPardon(s: GameState, id: string, out: Outcome, before: number): string | undefined {
  const lost = Math.round((before - s.reputation) * 10) / 10
  if (!PARDONS[id] || (out.rep ?? 0) >= 0 || lost <= 0) return
  s.content.counters[WHEN + id] = s.totalDays
  s.content.counters[DUE + id] = lost
  return inTurn(HINTS, s.content.counters['pardon:demandes'] = num(s.content.counters['pardon:demandes']) + 1)
}
const num = (n: unknown) => (typeof n === 'number' && Number.isFinite(n) ? n : 0)
/** Le matin : la journée d'hier a-t-elle fait oublier un pari perdu ? */
export function tickPardons(s: GameState) {
  const c = s.content.counters, sat = s.history.at(-1)?.sat ?? 0
  let told = false
  for (const id of Object.keys(PARDONS)) {
    if (c[WHEN + id] === undefined) continue
    const back = num(c[DUE + id]), late = s.totalDays - num(c[WHEN + id]) > PARDON_DAYS + 1
    // le jour du pari ne compte pas : il était déjà bien entamé
    const fine = sat >= PARDON_SAT && s.totalDays - num(c[WHEN + id]) >= 2
    if (!late && !(fine && !told)) continue
    if (!late && back > 0) {
      told = true
      s.reputation = Math.min(100, s.reputation + back)
      s.news.push({ title: 'Sans rancune', text: `${PARDONS[id]} +${back.toLocaleString('fr-FR')} réputation.`, img: dilemmaById(id)?.img ?? 'histoires/aube' })
      count(s, DONE)
    }
    delete c[WHEN + id]
    delete c[DUE + id]
  }
}
