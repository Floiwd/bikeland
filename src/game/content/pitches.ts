// Avant de bâtir : le futur gérant, ou quelqu'un que cela arrangerait, défend le bâtiment.
import type { BuildingId } from '../data'
import { STAFF } from './staff'

/** `by` : qui parle, quand le bâtiment n'a pas de gérant à lui. */
export const PITCHES: Partial<Record<BuildingId, { text: string; by?: string }>> = {
  cafe: { text: 'Donne-moi quatre murs et une prise. Le reste, c’est du café.' },
  location: { text: 'J’ai déjà les vélos. Ils sont dans mon salon. Aide-moi.' },
  snack: { text: 'J’entends des ventres d’ici. J’ai apporté ma poêle, au cas où.' },
  toilettes: { text: 'Je ne donnerai pas mon nom. Je ne donnerai pas de détails. Mais vite.', by: 'Un rider très droit' },
  atelier: { text: 'J’ai entendu une chaîne grincer. J’ai marché quatre kilomètres vers le bruit.' },
  boutique: { text: 'Les gens veulent emporter un morceau du parc. Vendons-leur plutôt un maillot.' },
  secours: { text: 'J’ai deux cents pansements et l’espoir de n’en utiliser aucun.', by: 'Une secouriste optimiste' },
  hebergement: { text: 'Un oreiller, une vue, un silence convenable. Je me charge du silence.' },
  ecole: { text: 'Je peux apprendre à n’importe qui. Enfin, sauf à ma mère. Elle m’apprend, elle.' },
  pumptrack: { text: 'Une bosse, un creux, une bosse. On tourne, on rit, on rate la navette. Exprès.', by: 'Trois ados essoufflés' },
  lavage: { text: 'Je vois toute cette boue et je n’en dors plus. Donne-moi un tuyau.' },
  camping: { text: 'Je plante une tente en quarante secondes. La replier, c’est un autre sujet.' },
  bureau: { text: 'Ton parc est formidable et personne ne le sait. J’ai fait un graphique.', by: 'Une stagiaire en marketing' },
  solaire: { text: 'Le soleil travaille tous les jours, sans contrat. Je dis juste ça.', by: 'Une électricienne' },
  parking2: { text: 'Je tourne depuis vingt minutes. Je commence à bien connaître ton entrée.', by: 'Un conducteur de van' },
  piquenique: { text: 'Nous avons les sandwichs, la nappe et le melon. Il manque un détail : la table.', by: 'Une famille debout' },
  ebike: { text: 'Le moteur aide, il ne juge pas. Moi non plus. Surtout dans les montées.' },
  parcenfants: { text: 'J’ai quatre ans et demi et mon vélo n’a pas de pédales. Je suis prêt.', by: 'Un pilote très court' },
  glacier: { text: 'Mon camion est garé juste derrière. Il fond un peu. Décide-toi !' },
  photo: { text: 'Hier, un saut magnifique. Personne pour le voir. J’y pense encore.' },
  airbag: { text: 'J’ai un nouveau saut. J’ai la rotation. Il me manque un endroit mou.', by: 'Un rider plein d’idées' },
  scene: { text: 'On répète dans un garage. Le voisin aimerait que l’on trouve autre chose.', by: 'Un groupe de quatre' },
  musee: { text: 'J’ai un grand-bi dans l’escalier. Ma femme propose : le musée, ou elle.' },
  resto: { text: 'Une terrasse. Une nappe blanche. Et un vélo qui passe au loin, sans klaxonner.' },
  tyrolienne: { text: 'C’est simple. Tu montes, tu regrettes, tu cries, tu remontes.' },
  observatoire: { text: 'Le jour, vous regardez vos roues. La nuit, laissez-moi vous montrer le reste.' },
  spa: { text: 'Leurs mollets me parlent. Ils demandent de l’eau chaude, et du calme.' },
  telecabine: { text: 'Nous ne roulons pas. Nous voulons la vue, une banquette et un biscuit.', by: 'Un club de promeneurs' },
}
export function pitchOf(id: BuildingId) {
  const p = PITCHES[id]
  return p ? { text: p.text, by: p.by ?? STAFF[id]?.name ?? '', face: STAFF[id] ? 'gerants/' + id : null } : null
}
