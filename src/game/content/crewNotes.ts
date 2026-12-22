// Le mot de l'équipe d'entretien : ce que ceux qui travaillent la nuit laissent au tableau pour le matin.
import { PISTES, WORLD_ID, type WorldId } from '../data'
import type { GameState } from '../state'
import { MORE_CREW } from './crewNotes2'

export type CrewMood = 'usee' | 'pluie' | 'impeccable' | 'nuit'
export const CREWS: Record<WorldId, { names: string; offer: string; says: Record<CrewMood, string[]> }> = {
  alpes: {
    names: 'Léonce et Marcelin',
    offer: 'On a nos pelles et un thermos.',
    says: {
      usee: ['{piste} : on a fait la moitié. L’autre moitié s’est défendue.', '{piste} : tout notre gravier y est passé. Il en faudra d’autre.', 'On a passé la nuit sur {piste}. La pente a gagné aux points.'],
      pluie: ['Pluie annoncée. On a ouvert les rigoles, elles chantent déjà.', 'On a creusé des saignées partout. L’eau sait où aller, elle a un plan.', 'Terre collante. Marcelin a perdu une botte. Si tu la vois, elle est gauche.'],
      impeccable: ['Rien à signaler. On a quand même signalé qu’il n’y avait rien.', 'Tout est lisse. On a remis trois cailloux, pour que cela fasse naturel.', 'Fini à deux heures. On a joué aux cartes. Léonce triche.'],
      nuit: ['Une chouette nous a suivis toute la nuit. Elle a l’air de connaître le métier.', 'Le renard a traversé juste après le râteau. Ce ne sont pas des traces, c’est une signature.', 'On a trouvé un gant, une pièce et un silence magnifique. On a rendu le gant.', 'Le virage du bas est comme neuf. Celui du haut est jaloux, on y retourne ce soir.'],
    },
  },
  canyon: {
    names: 'Ramona et Chico',
    offer: 'La nuit, il fait frais. On commence ?',
    says: {
      usee: ['{piste} : du sable partout. On en a sorti la moitié, le vent surveille le reste.', '{piste} : il reste des creux. Chico y a mangé son sandwich, bien à l’abri.', '{piste} : pas fini. On a manqué de nuit, pas de courage.'],
      pluie: ['De la pluie ! On a tassé la terre en chantant. Mal, mais fort.', 'L’eau a dessiné une nouvelle ligne. On l’a trouvée jolie, puis on l’a rebouchée.', 'La terre est enfin souple. Ramona a fait un virage d’un seul geste. Un seul.'],
      impeccable: ['Piste propre, ciel propre. On a balayé une étoile filante.', 'Tout est ratissé. Le premier lézard du matin aura les honneurs.', 'Rien à refaire. On a attendu le soleil, assis, comme des propriétaires.'],
      nuit: ['Un coyote a hurlé, Chico a répondu. Ils ont discuté une bonne heure.', 'On a délogé un scorpion du deuxième virage. Poliment. Avec une très longue pelle.', 'Trois virevoltants ont essayé la verte. Le plus gros a coupé au milieu.', 'Pleine lune : on a travaillé sans lampe. Les ombres faisaient équipe avec nous.'],
    },
  },
  ile: {
    names: 'Heiva et Tama',
    offer: 'Laisse-nous la clé, on s’occupe du reste.',
    says: {
      usee: ['{piste} : la jungle a repris un virage. On négocie.', '{piste} : pas fini. Les fougères poussent plus vite que Tama ne coupe.', '{piste} : une moitié est recousue, l’autre a encore des trous.'],
      pluie: ['Averse à trois heures. On a continué, on était déjà trempés.', 'Les rigoles débordaient. On a ouvert un passage, un crabe l’a pris en premier.', 'La terre noire colle aux bottes. On en a ramené un petit jardin chacun.'],
      impeccable: ['Tout est prêt. On a fini par un bain, la mer était à peine levée.', 'Pas une feuille sur la piste. Il en est tombé une pendant qu’on écrivait cela.', 'Travail terminé. Heiva a gravé un petit poisson quelque part. Cherche bien.'],
      nuit: ['Une noix de coco est tombée à un mètre. On porte le casque, maintenant.', 'Les crabes traversent la verte à minuit pile. On leur laisse la priorité.', 'On a entendu le volcan ronfler. Il dort sur le dos, c’est bon signe.', 'Le vent sentait la fleur toute la nuit. On a travaillé moins vite, exprès.'],
    },
  },
}

/** Une phrase par matin, d'après l'état réel des pistes et le ciel du jour. */
export function crewNote(s: GameState): { names: string; text: string } {
  const c = CREWS[WORLD_ID]
  if (!s.crew) return { names: c.names, text: c.offer }
  const open = PISTES.filter((p) => s.pistes[p.id].open)
  const worst = open.reduce((a, p) => (s.pistes[p.id].cond < s.pistes[a.id].cond ? p : a), open[0])
  const cond = s.pistes[worst.id].cond
  const n = s.totalDays
  const perfect = cond >= 97
  const mood: CrewMood = cond < 60 ? 'usee' : (s.weather === 'pluie' || s.weather === 'orage') ? 'pluie' : perfect && n % 2 === 0 ? 'impeccable' : 'nuit'
  const list = [...c.says[mood], ...MORE_CREW[WORLD_ID][mood]]
  // pistes parfaites : les deux listes alternent, on avance donc d'un cran tous les deux matins
  const text = list[(perfect ? Math.floor(n / 2) : n) % list.length]
  return { names: c.names, text: text.replace('{piste}', worst.name) }
}
