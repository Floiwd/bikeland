// Le défi du jour vient de quelqu'un : Papi Roger parie, Marcel tient les comptes.
import type { GameState } from '../state'

/** Par défi : deux façons de le lancer (une par passage), puis le mot de Roger quand c'est gagné. */
export const DARES: Record<string, { dare: [string, string]; win: string }> = {
  riders: { dare: ['Je compte depuis mon banc. J’ai pris un deuxième crayon, au cas où tu m’étonnerais.', 'En 1974, il y avait plus de monde. C’était l’enterrement d’un cheval, mais il y avait du monde.'], win: 'J’ai usé les deux crayons. Marcel m’en a taillé un troisième.' },
  recette: { dare: ['Marcel dit que c’est impossible. Marcel disait la même chose de la télévision.', 'Fais sonner la caisse, que je l’entende d’ici. Je suis un peu sourd de cette oreille.'], win: 'Je l’ai entendue. Et des deux oreilles.' },
  services: { dare: ['Nourris-les, équipe-les, gâte-les. Un rider heureux a toujours les mains pleines.', 'J’ai moi-même pris un café. Considère cela comme un investissement.'], win: 'J’ai repris un café, pour fêter ça. Puis un autre, pour fêter le café.' },
  sat: { dare: ['Je veux voir des dents. En souriant, pas dans les virages.', 'Le premier qui râle, tu me l’envoies. Je lui raconterai mon service militaire.'], win: 'Même Marcel a souri. J’ai cru à une crampe.' },
  pistes: { dare: ['De mon temps, on ratissait à la main. D’accord, avec les mains de Marcel.', 'Une piste, c’est comme une moustache. Ça se soigne tous les jours.'], win: 'Belles comme ma moustache. Je pèse mes mots.' },
  forfaits: { dare: ['Un forfait, c’est une promesse avec un prix dessus. Vends des promesses.', 'J’ai gardé mon premier forfait. Il était écrit sur un ticket de tombola.'], win: 'Au guichet, on m’a demandé si je voulais une facture. J’ai dit : « Un autographe. »' },
  sourires: { dare: ['Regarde-les partir ce soir. S’ils se retournent, tu as gagné.', 'Marcel notera les visages. Il a un barème, il refuse de le montrer.'], win: 'Ils se sont retournés. Moi aussi, mais c’était mon cou.' },
  coffres: { dare: ['Un coffre plein, c’est un seau qui déborde. Fais ta tournée, comme le laitier.', 'J’ai prêté ma montre à Marcel. Il te dira quand passer. Elle retarde.'], win: 'Pas un sou par terre. Le laitier serait fier.' },
  travaux: { dare: ['Un jour sans marteau est un jour perdu. Demande à mes voisins.', 'Pose quelque chose de neuf. J’ai besoin d’un endroit où dire « c’était mieux avant ».'], win: 'C’est mieux qu’avant. Ne répète pas que j’ai dit ça.' },
  accueil: { dare: ['Des gens viennent de loin. Coiffe-toi, et cache Marcel.', 'Un groupe, c’est une seule personne avec beaucoup de sacs à dos. Soigne-la.'], win: 'Ils m’ont pris en photo avec eux. Je ne sais toujours pas qui c’était.' },
  reserver: { dare: ['Dis oui à quelqu’un pour demain. C’est comme ça que je me suis marié.', 'Le téléphone sonne, là. Ou c’est mon oreille. Va voir quand même.'], win: 'C’était bien le téléphone. J’en ai informé mon oreille.' },
  histoire: { dare: ['Quelqu’un viendra te demander ton avis. Décide. Le pire, c’est de dire « on verra ».', 'J’ai pris trois décisions dans ma vie. Deux étaient des gilets.'], win: 'Bien tranché. Moi, j’aurais dit l’inverse, puis j’aurais fait comme toi.' },
  averse: { dare: ['Il pleut ? Mais non. C’est le ciel qui trie les vrais.', 'Marcel a pris son parapluie. Je ne lui parle plus jusqu’à midi.'], win: 'Trempés, crottés, ravis. J’ai pardonné à Marcel, il partageait le parapluie.' },
  matin: { dare: ['Le monde appartient à ceux qui mettent leur réveil. Le mien a soixante ans.', 'À huit heures, j’étais déjà là. À neuf heures, je dormais, mais j’étais là.'], win: 'Tous là avant midi ! J’ai dû me réveiller pour les compter.' },
}
const num = (n: unknown) => (Number.isFinite(n) ? (n as number) : 0)
/** Ce que dit Roger sur la carte du défi : il lance, puis il reconnaît. */
export const rogerSays = (s: GameState) => {
  const d = s.daily && DARES[s.daily.id]
  if (!d) return null
  return s.daily!.done ? d.win : d.dare[Math.floor(num(s.totalDays) / 7) % 2]
}
