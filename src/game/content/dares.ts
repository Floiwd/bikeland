// Le défi du jour vient de quelqu'un : Papi Roger parie, Marcel tient les comptes.
import type { GameState } from '../state'
import { MORE_DARES } from './dares2'
import { LAST_DARES } from './dares3'
import { inTurn } from './returning'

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
  bonjour: { dare: ['Dis bonjour. Avec la main, pas avec le klaxon. J’en connais un qui confond.', 'De mon temps, on saluait même les gens que l’on n’aimait pas. Surtout eux.'], win: 'Ils se sont tous retournés. L’un d’eux m’a salué, moi. Je n’avais rien fait.' },
  cliche: { dare: ['J’ai vu une bête, là-haut. Marcel dit que c’était une souche. Rapporte une preuve.', 'Approche doucement. Respire par le nez. Moi, je sifflote, et je n’ai jamais rien vu.'], win: 'Une vraie bête ! Marcel présente ses excuses à la souche.' },
  trouvaille: { dare: ['Il y a quelque chose au bord d’une piste. Je ne dis pas quoi, je ne dis pas où, je ne sais plus.', 'Ouvre l’œil. J’ai trouvé un dentier comme ça, en 1981. Il m’allait.'], win: 'Voilà donc où c’était ! Ce n’est pas à moi, mais je suis content pour l’objet.' },
  habitue: { dare: ['Il y a quelqu’un qui revient tout le temps. Non, pas moi. Va lui dire bonjour.', 'Cherche un cœur au-dessus d’un casque. À mon époque, il fallait deviner.'], win: 'Tu as écouté, c’est bien. Moi, on m’écoute surtout quand je m’en vais.' },
  mascotte: { dare: ['Ce chien t’attend depuis ce matin. Moi aussi, mais lui, il remue la queue.', 'Un chien, ça ne juge pas. Marcel, si. Va plutôt voir le chien.'], win: 'Il s’est endormi sur mes pieds. Je ne peux plus bouger. Tout va bien.' },
  lecon: { dare: ['Transmets ce que tu sais. Et si tu ne sais pas, dis-le avec assurance.', 'J’ai appris à rouler tout seul. Cela se voit encore, dans les virages.'], win: 'Bonne leçon. J’ai pris des notes, au cas où je m’y remettrais.' },
  'chez-cafe': { dare: ['Le café doit fumer jusqu’au soir. Marcel en est à quatre, il aide comme il peut.', 'Un bon café réveille. Un très bon café fait revenir.'], win: 'J’ai le cœur qui bat comme en 1962. C’est le café. Ou l’émotion.' },
  'chez-snack': { dare: ['La descente creuse. Et la montée. Et l’attente. Remplis-moi tout ça.', 'Je tiens la file du snack. Personne ne double un homme avec une canne.'], win: 'Plus une frite. J’ai fini la dernière, par devoir.' },
  'chez-boutique': { dare: ['Vends-leur des gants. On ne rentre jamais avec les deux.', 'J’ai acheté un maillot à la boutique. Il est fluo. Marcel ne me perd plus.'], win: 'Ils sont tous repartis avec un sac. Même celui qui venait demander l’heure.' },
}
const num = (n: unknown) => (Number.isFinite(n) ? (n as number) : 0)
const SEEN = 'defi-vu:', DAY = 'defi-jour:'
/** Un défi vient d'être tiré : on compte ses passages. */
export function noteDare(s: GameState, id: string) {
  s.content.counters[SEEN + id] = num(s.content.counters[SEEN + id]) + 1
  s.content.counters[DAY + id] = s.totalDays
}
/** Le même défi ne revient pas avant quatre jours. */
export const freshDare = (s: GameState, id: string) => { const d = s.content.counters[DAY + id]; return !Number.isFinite(d) || s.totalDays - d >= 4 }
/** Ce que dit Roger sur la carte du défi : il lance, puis il reconnaît. */
export const rogerSays = (s: GameState) => {
  const d = s.daily && DARES[s.daily.id]
  if (!d) return null
  const { id, done } = s.daily!, more = MORE_DARES[id], last = LAST_DARES[id]
  // chaque passage du même défi a son mot, qui reste le même toute la journée
  const turn = num(s.content.counters[SEEN + id]) - 1
  return done ? inTurn([d.win, ...more.win, ...last.win], turn) : inTurn([...d.dare, ...more.dare, ...last.dare], turn)
}
