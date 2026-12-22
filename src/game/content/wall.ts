// « Le mur des records » : à chaque rendez-vous, quatre membres de l'équipe ont laissé un record. Tout se déduit des meilleurs résultats du joueur.
import type { BuildingId } from '../data'
import type { GameState } from '../state'
import { encoreBest } from './encore'
import { leapBest } from './leap'
import { SKY, skyCount } from './sky'
import { STAFF } from './staff'
import { tidyBest } from './tidy'

export type RecordKind = 'saut' | 'rappel' | 'rangement' | 'ciel'
/** `at` : le résultat à atteindre ; `dare` : ce qui est écrit sous le record ; `beaten` : la réaction. */
export interface Mark { who: BuildingId; at: number; dare: string; beaten: string }
export const KINDS: Record<RecordKind, { name: string; best: (s: GameState) => number; say: (n: number) => string }> = {
  saut: { name: 'Le grand saut', best: leapBest, say: (n) => `un cri à ${n} sur 10` },
  rappel: { name: 'Le rappel', best: encoreBest, say: (n) => `${n} notes de suite` },
  rangement: { name: 'Le grand rangement', best: tidyBest, say: (n) => `${n} secondes d’avance` },
  ciel: { name: 'La séance du ciel', best: skyCount, say: (n) => `${n} constellations` },
}
export const WALL: Record<RecordKind, Mark[]> = {
  saut: [
    { who: 'cafe', at: 4, dare: 'J’ai sauté avec la tasse. Je n’ai pas crié, j’ai dit « mouais ».', beaten: 'Mouais. Chez nous, c’est un discours.' },
    { who: 'boutique', at: 6, dare: 'La manche gauche m’a déséquilibrée. C’est pourtant ma signature.', beaten: 'Bravo. Et ce maillot vous va, je le dis rarement.' },
    { who: 'ecole', at: 8, dare: 'Avant, j’avais peur de sauter. Maintenant, je regarde loin et je crie.', beaten: 'Tu as regardé plus loin que moi ! Je le raconte à tous mes élèves.' },
    { who: 'tyrolienne', at: 10, dare: 'Un dix, les yeux fermés, un soir où il n’y avait personne. Yolande peut le confirmer.', beaten: 'Dix aussi. Bien. On sautera ensemble, comme ça personne n’aura le vertige tout seul.' },
  ],
  rappel: [
    { who: 'caisse', at: 4, dare: 'Bonjour, un forfait, merci, bonne journée. Ça fait quatre notes, si on les chante.', beaten: 'Je le note au dos d’un ticket. Bonne journée. Non, vraiment, très bonne.' },
    { who: 'camping', at: 6, dare: 'Appris au coin du feu. Les grillons faisaient la basse.', beaten: 'Tu entres dans le livre de chansons. Page neuf. Il faut apporter une bûche.' },
    { who: 'musee', at: 7, dare: 'Sept notes. J’ai vérifié toute la nuit, elles sont authentiques.', beaten: 'Je conteste. Je vérifie. Je ne conteste plus.' },
    { who: 'glacier', at: 8, dare: 'Huit, comme la mélodie de mon camion. Je l’entends même en dormant.', beaten: 'Tu connais ma chanson par cœur ! Viens, je sonne la cloche pour toi.' },
  ],
  rangement: [
    { who: 'location', at: 5, dare: 'J’aurais fait mieux, mais j’ai donné un prénom à chaque jouet.', beaten: 'Tu as rangé Jean-Michel sans lui parler ? Le canard. Il s’en remettra.' },
    { who: 'photo', at: 15, dare: 'J’ai l’œil. J’ai aussi pris trente photos, cela m’a ralentie.', beaten: 'Je t’ai photographié au moment où tu dépassais mon temps. Tu tirais la langue.' },
    { who: 'ebike', at: 25, dare: 'Avec assistance électrique. Marius n’a rien vu. Enfin si.', beaten: 'Sans batterie ? Mais comment tu te recharges ?' },
    { who: 'spa', at: 32, dare: 'Sans un bruit. Les enfants ont cru que les jouets partaient seuls.', beaten: 'Plus vite que moi, et sans te faire mal au genou. Je suis admirative.' },
  ],
  ciel: [
    { who: 'lavage', at: 3, dare: 'Trois. La quatrième était une tache sur la lentille. Je l’ai nettoyée.', beaten: 'Turbo aussi regarde le ciel, tu sais. Très longtemps. Il a le temps.' },
    { who: 'snack', at: 6, dare: 'Six ! Et je leur trouve à toutes une forme de burger.', beaten: 'Ça mérite des frites. Je les range en forme de Grande Ourse.' },
    { who: 'hebergement', at: 9, dare: 'Depuis la chambre 12, on en voit neuf. C’est faux, mais tout le monde vérifie.', beaten: 'Plus de neuf ! Je vais devoir inventer une chambre 13.' },
    { who: 'atelier', at: SKY.length, dare: 'Toutes. Une étoile, ça ne grince pas. C’est très reposant, comme clientèle.', beaten: 'Toutes, toi aussi. On peut en parler le soir, si tu veux. Ou se taire, c’est bien aussi.' },
  ],
}
export const ALL_KINDS = Object.keys(WALL) as RecordKind[]
export const markName = (m: Mark) => STAFF[m.who]!.name
/** Le prochain record à égaler, ou rien si le mur est à toi. */
export const nextMark = (s: GameState, k: RecordKind) => WALL[k].find((m) => m.at > KINDS[k].best(s)) ?? null
/** Les records que ce résultat vient de faire tomber : `before` est le meilleur d'avant la partie. */
export const fallen = (s: GameState, k: RecordKind, before: number) => WALL[k].filter((m) => m.at > before && m.at <= KINDS[k].best(s))
export const wallDone = (s: GameState) => ALL_KINDS.reduce((n, k) => n + WALL[k].filter((m) => m.at <= KINDS[k].best(s)).length, 0)
