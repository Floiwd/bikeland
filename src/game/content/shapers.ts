// Le mot du shaper : sur chaque piste, la personne qui la taille dit ce qu'elle en pense, d'après son état réel.
import { PISTES, WORLD_ID, type WorldId } from '../data'
import type { GameState } from '../state'
import { pisteCombos } from '../sim'
import { MORE_SHAPER } from './shapers2'

export type TrailMood = 'vide' | 'usee' | 'pluie' | 'complete' | 'combo' | 'soignee' | 'nuit' | 'reste'
export const SHAPERS: Record<WorldId, { name: string; says: Record<TrailMood, [string, string]> }> = {
  alpes: {
    name: 'Greta',
    says: {
      vide: ['Une pente toute nue. J’ai déjà mal au dos, et j’ai hâte.', 'Donne-moi une pelle et un premier élément. Le reste viendra en parlant.'],
      usee: ['Il y a un trou dans le troisième virage. Je lui ai donné un prénom, il est là depuis trop longtemps.', 'Elle est fatiguée. Moi aussi, mais elle, on peut la réparer.'],
      pluie: ['La terre est parfaite aujourd’hui. Les gens rentrent, moi je sors.', 'Quand il pleut, la piste dit où elle a mal. Il suffit de suivre l’eau.'],
      complete: ['Plus une place. Je la regarde le soir, avec une tisane.', 'Celle-ci est finie. Enfin, finie. J’ai laissé ma pelle au bord, au cas où.'],
      combo: ['Tu as senti l’enchaînement ? J’ai déplacé quarante brouettes pour cette seconde-là.', 'Ces deux-là s’entendent bien. Je les avais mis côte à côte exprès.'],
      soignee: ['Lisse comme une joue de bébé. Une joue de bébé avec des cailloux.', 'J’ai passé le râteau à l’aube. On a presque envie de marcher à côté.'],
      nuit: ['Avec les lampes, chaque bosse a une ombre. J’ai dû vérifier que ce n’étaient pas des nouvelles.', 'La nuit, on entend mieux les pneus. C’est ma radio.'],
      reste: ['Il reste une place. J’ai une idée, puis une autre, puis je creuse.', 'Ce bout-là s’ennuie. Une pastille, un clic, et j’arrive avec la brouette.'],
    },
  },
  canyon: {
    name: 'Silas',
    says: {
      vide: ['Du rocher et du vent. La base est bonne, il manque la recette.', 'Rien dessus. Même mon ombre s’y ennuie.'],
      usee: ['La poussière a tout mangé. Je connais bien la poussière, elle a toujours faim.', 'J’ai retrouvé un virage. Il était deux mètres plus bas.'],
      pluie: ['Il pleut dans le désert. J’ai enlevé mon chapeau, par respect.', 'Dix minutes de pluie, et la terre redevient de la pâte. Vite, mon râteau.'],
      complete: ['Pleine comme un saloon un samedi. Et personne ne se bat.', 'Quarante ans de râteau. C’est la première dont je montre la photo.'],
      combo: ['Ça s’enchaîne comme une bonne blague. La chute en moins, si possible.', 'Le premier donne l’élan, le second fait l’intéressant. J’ai deux cousins comme ça.'],
      soignee: ['Ratissée ce matin. Un lézard l’a inaugurée, il a une belle trajectoire.', 'Pas une pierre de travers. J’en ai remis une, pour le naturel.'],
      nuit: ['Sous les lampes, le canyon devient violet. Je travaille plus lentement, exprès.', 'Un coyote vient regarder les nocturnes. Il ne paie pas. Je n’ai rien dit.'],
      reste: ['Il y a de la place. Dans le désert, on ne devrait jamais dire ça à un shaper.', 'Un endroit vide, là. J’y pose mon chapeau en attendant.'],
    },
  },
  ile: {
    name: 'Tavita',
    says: {
      vide: ['Du sable noir, et moi. On va bien s’amuser, tous les deux.', 'Pas encore de piste, mais déjà trois crabes. Je les compte comme public.'],
      usee: ['La mer n’est pas passée par là, je te jure. Ce sont les pneus.', 'Une racine est sortie dire bonjour. Je vais la recoucher gentiment.'],
      pluie: ['Averse tropicale ! On ne creuse plus, on nage. J’ai gardé la pelle, elle flotte mal.', 'Après la pluie, le sable noir brille. Personne ne roule, tout le monde regarde.'],
      complete: ['Tout y est. Ma mère est venue la voir, elle a applaudi chaque bosse.', 'J’ai planté une fleur au départ. C’est ma façon de signer.'],
      combo: ['Tu les entends crier ? C’est juste entre les deux éléments. J’adore cet endroit.', 'Un, puis deux, sans toucher les freins. J’en ai parlé à mon oncle, il a pleuré.'],
      soignee: ['Mon niveau à bulle dit que tout est parfait. Je l’ai embrassé.', 'Propre comme une plage à l’aube. Il y a même les petites traces d’oiseaux.'],
      nuit: ['Lampes en bas, étoiles en haut. Je me trompe parfois de sens.', 'La nuit, les crabes traversent aux endroits éclairés. Ils sont prudents.'],
      reste: ['Encore une place ! J’ai de quoi faire : trois bambous, du sable et beaucoup d’enthousiasme.', 'Ce creux attend quelque chose. Je lui ai promis que ce serait bientôt.'],
    },
  },
}
/** Ce qui frappe le plus sur cette piste aujourd'hui. L'usure passe avant tout le reste. */
export function trailMood(s: GameState, id: string): TrailMood {
  const p = s.pistes[id]
  const n = Math.max(0, Math.floor(s.totalDays))
  const filled = p.slots.filter(Boolean).length
  if (p.cond < 50) return 'usee'
  if (!filled) return 'vide'
  const moods: TrailMood[] = []
  if (s.weather === 'pluie' || s.weather === 'orage') moods.push('pluie')
  moods.push(filled === p.slots.length ? 'complete' : 'reste')
  if (pisteCombos(s, id).length) moods.push('combo')
  if (p.lit) moods.push('nuit')
  if (p.cond >= 95) moods.push('soignee')
  return moods[(n + PISTES.findIndex((x) => x.id === id)) % moods.length]
}
export function shaperWord(s: GameState, id: string) {
  const who = SHAPERS[WORLD_ID]
  const mood = trailMood(s, id)
  const lines = [...who.says[mood], ...MORE_SHAPER[WORLD_ID][mood]]
  // le rang de la piste décale la phrase : deux pistes dans le même état ne disent pas la même chose
  const n = Math.floor(Math.max(0, s.totalDays) / 2) + PISTES.findIndex((x) => x.id === id)
  return { name: who.name, img: 'shapers/' + WORLD_ID, text: lines[n % lines.length] }
}
