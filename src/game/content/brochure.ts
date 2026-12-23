// Le dépliant de chaque montagne : quelqu'un du coin la présente, trois choses à y voir, et ce qui y change vraiment.
import type { WorldId } from '../data'

export interface Brochure { host: string; who: string; hello: string; sights: [img: string, caption: string][]; facts: string }
export const BROCHURES: Record<WorldId, Brochure> = {
  alpes: {
    host: 'Greta', who: 'Taille les pistes, et parfois les bavards',
    hello: 'Ici, on monte, on descend, et on mange du fromage entre les deux. Les vaches ont la priorité. Elles le savent.',
    sights: [['chamois', 'Les chamois, meilleurs que toi en montée'], ['marmottes', 'Les marmottes, qui sifflent les freinages'], ['refuge', 'Le refuge, où la soupe attend toujours']],
    facts: 'Une météo équilibrée, idéale pour commencer.',
  },
  canyon: {
    host: 'Silas', who: 'Parle peu, mais le vent répète',
    hello: 'Du rouge, du ciel, du silence. Et puis un pneu qui éclate. Prends de l’eau. Prends-en aussi pour moi.',
    sights: [['mustang', 'Le mustang qui regarde passer les vélos'], ['diligence', 'La diligence, première navette du pays'], ['motel', 'Le motel, et sa chouette à la réception']],
    facts: 'Jamais d’orage, et 15 % de visiteurs en plus.',
  },
  ile: {
    host: 'Tavita', who: 'Connaît chaque racine par son prénom',
    hello: 'Le volcan dort, la mer chante, la boue colle. Si tu tombes, tombe côté fleurs. Tout le monde fait comme ça.',
    sights: [['volcan', 'Le volcan, que l’on salue chaque matin'], ['tortue', 'La tortue, jamais pressée, toujours à l’heure'], ['baleines', 'Les baleines, qui applaudissent les sauts']],
    facts: 'Deux fois plus d’orages, mais 30 % de visiteurs en plus.',
  },
}
