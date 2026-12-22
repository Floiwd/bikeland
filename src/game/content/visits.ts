// Une fois ses quatre cartes envoyées, un repreneur t'invite : tu choisis ce que tu apportes, et la visite se raconte.
import { HEIRS, formerParks, parkTitle, type FormerPark, type Heir } from './heirs'
import type { GameState } from '../state'
import { addJournal } from './state'

export interface Visit { pick: string; title: string; text: string }
/** Dans l'ordre des repreneurs : deux cadeaux possibles, deux visites. */
export const VISITS: Record<string, { ask: string; ways: [Visit, Visit] }> = {
  Huguette: { ask: 'Passe quand tu veux. Je t’attends depuis mardi, mais sans insister.', ways: [
    { pick: 'Une vraie lettre, avec un timbre', title: 'La dernière tournée d’Huguette', text: 'Huguette a enfourché son vélo jaune, a fait le tour du parc, puis t’a remis ta propre lettre en main propre. « Signe ici. » Elle ne l’a lue qu’après la fermeture. Elle est maintenant encadrée au-dessus de la caisse.' },
    { pick: 'Une chaise pour ton ancien bureau', title: 'La chaise revient au bureau', text: 'Huguette a essayé la chaise, a hoché la tête, puis l’a mise dehors, face à la piste. « Un bureau, c’est là où l’on travaille. » Vous y avez travaillé tout l’après-midi, chacun son tour, sans rien faire.' },
  ] },
  'Basile et Prune': { ask: 'Viens dimanche. (Basile) Viens samedi. (Prune)', ways: [
    { pick: 'Un pot de peinture bleue', title: 'Le troisième pot', text: 'Basile voulait repeindre la moitié verte, Prune la moitié jaune. Le bleu a fini sur la porte, exactement au milieu. C’est la première chose de ce parc sur laquelle personne n’a voté.' },
    { pick: 'Un tandem', title: 'Le tandem des jumeaux', text: 'Deux guidons, un seul avis possible. Ils ont pris le premier virage en se disputant et le dernier en riant. Depuis, les réunions se font en roulant. Elles durent quatre minutes.' },
  ] },
  'Monsieur Anselme': { ask: 'Votre visite est inscrite au budget, à la ligne « joies diverses ».', ways: [
    { pick: 'La borne en bois qui manquait', title: 'Le compte est bon', text: 'Tu l’avais gardée en souvenir. Monsieur Anselme l’a posée, a recompté toutes les bornes à voix haute, puis s’est tu un long moment. « Le compte est bon. » Il a dû essuyer ses lunettes. Pour la poussière, a-t-il précisé.' },
    { pick: 'Un grand livre tout neuf', title: 'Une colonne de plus', text: 'Il a tracé les colonnes à la règle : recettes, dépenses, moral. Ta visite est inscrite dans la troisième. Le total déborde sur la page suivante, et il a refusé de corriger.' },
  ] },
  Ingrid: { ask: 'Viens. Prends des bottes.', ways: [
    { pick: 'Un sac de terre de ton parc', title: 'De la terre pour Ingrid', text: 'Ingrid l’a sentie, l’a émiettée, puis a souri, ce qui est rare. Elle en a mis dans un seul virage. Elle ne dit pas lequel. Les riders affirment qu’ils le sentent, et ils désignent tous un virage différent.' },
    { pick: 'Une pelle gravée à son nom', title: 'La pelle d’Ingrid', text: 'Elle l’a pesée dans sa main, puis elle t’en a tendu une autre. Vous avez refait la réception de ta première piste jusqu’au soir. Vous avez échangé onze mots. Elle a dit que c’était une longue conversation.' },
  ] },
  'Les Vernet': { ask: 'Nous avons mis une assiette de plus. Le petit dernier te réserve son tabouret.', ways: [
    { pick: 'Un kilo de bonbons', title: 'La caisse déborde', text: 'Le petit dernier a compté : cela fait deux cents forfaits à vie. La négociation a duré tout le repas. Vous êtes d’accord sur trois, plus un tour de caisse sous sa surveillance. Il a trouvé que tu rendais bien la monnaie.' },
    { pick: 'Des genouillères pour Mamie', title: 'Mamie Vernet descend', text: 'Mamie les a enfilées par-dessus sa jupe et t’a demandé de suivre. Tu as suivi, de loin. À l’arrivée, elle t’a mis sept sur dix. Toute la famille a applaudi : elle n’avait jamais noté quelqu’un si haut du premier coup.' },
  ] },
  Youssef: { ask: 'Viens à l’aube. Il n’y a rien à préparer.', ways: [
    { pick: 'Un thermos de café', title: 'Deux tasses à l’aube', text: 'Vous avez regardé le soleil se lever sans dire un mot. Au bout d’une heure, Youssef a dit : « Voilà. » Tu cherches encore ce que tu pourrais ajouter.' },
    { pick: 'Rien, juste ton vélo', title: 'La première descente du jour', text: 'Trente riders, aucune parole, le bruit des roues libres. Youssef t’a fait signe de passer devant. En bas, tout le monde a posé une main sur ton épaule, puis chacun est parti travailler.' },
  ] },
}
export const VISIT_GEMS = 5

const num = (s: GameState, key: string) => {
  const v = s.content.counters[key]
  return Number.isFinite(v) ? v : 0
}
/** La visite faite dans ce parc, ou null. */
export const visitDone = (s: GameState, p: FormerPark): Visit | null => VISITS[p.heir.name].ways[num(s, `visite:${p.no}`) - 1] ?? null
/** On est invité après la dernière carte, une seule fois par parc. */
export const invited = (s: GameState, p: FormerPark) => p.cards.length >= p.heir.cards.length && !visitDone(s, p)
/** L'album : quelle visite a déjà été vécue, chez qui. */
export const visitKey = (h: Heir, way: number) => `${HEIRS.findIndex((x) => x.name === h.name)}-${way}`
export const visited = (s: GameState, key: string) => num(s, `visite-chez:${key}`) > 0

export function payVisit(s: GameState, no: number, way: number): { visit: Visit; gems: number } | null {
  const p = formerParks(s).find((x) => x.no === no)
  const visit = p && VISITS[p.heir.name].ways[way]
  if (!p || !visit || !invited(s, p)) return null
  s.content.counters[`visite:${no}`] = way + 1
  s.content.counters[`visite-chez:${visitKey(p.heir, way)}`] = 1
  s.gems += VISIT_GEMS
  addJournal(s, `${parkTitle(p)} : ${visit.title}`, visit.text, p.heir.img)
  return { visit, gems: VISIT_GEMS }
}
