import type { GameState, Rider } from '../state'
import { AUTOGRAPHS } from './autographs'

/** Les coureurs reconnus sur la carte les jours de compétition : un mot à la première rencontre, puis trois phrases à eux. */
export const RACER_GEMS = 1
export const RACER_TALK: Record<string, { hello: string; lines: string[] }> = {
  noa: { hello: 'Noa Lambert. Reconnaissance à 10 h 02, pause à 10 h 40, bonjour à maintenant. Bonjour.', lines: ['Trois passages, trois fois le même temps. Je suis content, mais à l’intérieur.', 'Je bois une gorgée tous les quatre virages. Ne me parle pas au quatrième.', 'On me dit de me lâcher. J’ai prévu un créneau pour ça, en août.'] },
  jules: { hello: 'Jules Ferrand ! Aujourd’hui, je gagne ou je finis dans l’abreuvoir. J’ai pris une serviette.', lines: ['Mon plan tient en un mot. Je l’ai oublié.', 'La deuxième place, c’est joli, mais je ne sais pas où la ranger.', 'J’ai essayé la prudence, une fois. Je me suis endormi.'] },
  ines: { hello: 'Inès Caron. Montre-moi tes cailloux. Tous. Même les timides.', lines: ['Un rocher ne ment jamais. Il pique, mais il est franc.', 'J’ai un caillou porte-bonheur. Il pèse quatre kilos.', 'Les pistes lisses me rendent nerveuse. On ne sait pas ce qu’elles cachent.'] },
  sam: { hello: 'Sam Okafor. Je serre la main doucement, promis. J’ai déjà cassé un guidon ce matin.', lines: ['J’ai changé de chaîne. L’autre a démissionné.', 'Je pousse fort, et la montagne recule un peu. C’est mon impression.', 'Ma mère voulait que je fasse du piano. Nous n’avons plus de piano.'] },
  lou: { hello: 'Lou Garnier ! J’ai de la terre dans les dents, donc c’est une bonne journée.', lines: ['Je suis tombé deux fois. La deuxième, j’ai salué.', 'Le secret, c’est de sourire avant de tomber. Après, on n’a pas toujours le choix.', 'J’aime bien ton virage. Je l’ai vu sous tous les angles, surtout de dessous.'] },
  matteo: { hello: 'Matteo Bruni, piacere ! On m’a montré les freins. Très jolis. Très neufs.', lines: ['Freiner, c’est douter avec les doigts.', 'J’ai doublé quelqu’un. C’était peut-être mon ombre.', 'On me dit que ton parc a une belle vue. Je demanderai à quelqu’un.'] },
  ava: { hello: 'Ava Lindqvist. J’ai mesuré ta ligne de départ. Elle fait quatre mètres et deux centimètres. C’est généreux.', lines: ['Je passe toujours sur la même feuille morte. Elle commence à s’user.', 'La trajectoire idéale fait onze centimètres de large. Le reste, c’est du décor.', 'Mon pneu est à un bar soixante-deux. À soixante-trois, je rentre chez moi.'] },
  kenji: { hello: 'Kenji Mori. J’ai inventé quelque chose cette nuit. Il me faut un saut, et peut-être un matelas.', lines: ['Je l’ai faite à l’envers. Elle est mieux à l’envers.', 'Un juge a demandé comment ça s’appelle. J’ai répondu : « Attendez la fin. »', 'Je dessine mes figures dans la purée. Au restaurant, on me regarde.'] },
  rafa: { hello: 'Rafa Ortiz. Je suis arrivé à pied, mon car était en panne. J’ai porté le vélo. Et le car, un peu.', lines: ['Je n’abandonne pas. Même un café froid, je le finis.', 'La dernière ligne droite commence au départ.', 'On m’a dit « c’est fini » trois fois ce matin. Je suis encore là.'] },
  elsa: { hello: 'Elsa Brun. Je connais déjà tes virages. Je leur ai dit que tu prenais soin d’eux.', lines: ['Celui de gauche s’appelle Bernard. Il est un peu serré, mais il a bon cœur.', 'Je récite la piste avant de dormir. Je m’endors toujours avant l’arrivée.', 'Un virage qu’on tutoie ne vous jette jamais dehors.'] },
  tom: { hello: 'Tom Ricard, roi du départ. Regarde bien les trois premières secondes. Ensuite, tu peux parler à ton voisin.', lines: ['Je pars tellement bien que je devrais m’arrêter là.', 'Je m’entraîne aux feux rouges. En voiture, les gens n’aiment pas.', 'J’ai mené pendant cent mètres. Il faudrait des pistes de cent mètres.'] },
  maya: { hello: 'Maya Petit ! C’est ma première grande saison. Est-ce que je dois te vouvoyer ? Bon. Salut !', lines: ['J’ai mon nom sur une affiche ! Mal écrit, mais sur une affiche !', 'J’ai demandé un autographe à une concurrente. Elle m’en a demandé un aussi. On a rougi.', 'Je note tout. « Ne pas s’excuser en doublant. » C’est souligné.'] },
  bjorn: { hello: 'Björn. Beau parc. Il pleut quand ?', lines: ['Le soleil me gêne. On voit trop bien les autres.', 'Chez moi, on dit : « Pas de boue, pas de course. » Chez moi, on parle peu.', 'J’ai arrosé mes pneus. Ça m’a détendu.'] },
  zelie: { hello: 'Zélie Moreau ! Si tu entends chanter, ne bouge pas : c’est moi, et j’arrive vite.', lines: ['Virage à gauche, couplet. Virage à droite, refrain. Les épingles, c’est de l’opéra.', 'J’ai perdu la voix en 2019. J’ai fini douzième. Je ne prends plus de risques.', 'Le public connaît les paroles. Il chante faux, mais il chante fort.'] },
  dario: { hello: 'Dario Conti, ciao ! Mets-toi là, au bord. Quand je saute, je te fais signe. Avec les deux mains.', lines: ['Une main pour le guidon, une main pour le public. Les grands jours, zéro pour le guidon.', 'J’ai salué un arbre. Il était très élégant.', 'Un saut sans personne pour regarder, c’est juste un trajet.'] },
  naomi: { hello: 'Naomi Clarke. Je ne gagne jamais de beaucoup. C’est plus poli.', lines: ['Un pneu d’avance. Aujourd’hui, j’ai pris un pneu un peu plus gros.', 'Je garde des forces. Je ne sais pas pour quoi, mais je les garde.', 'À l’arrivée, je tends la roue. Tout mon talent est là : j’ai une roue polie.'] },
  pablo: { hello: 'Pablo Reyes. Je pars toujours dernier : comme ça, je rencontre tout le monde.', lines: ['Je dis bonjour en doublant. Ça les occupe.', 'J’ai le temps. J’ai toujours le temps, jusqu’au moment où je ne l’ai plus.', 'Être derrière, c’est voir où les autres se trompent.'] },
  solene: { hello: 'Solène Dubois. J’ai mes outils, ton portail grinçait, il ne grince plus. Enchantée.', lines: ['J’ai réparé le vélo de Jules. Il ne le sait pas. Il dit qu’il se sent en forme.', 'Une crevaison, c’est vingt-huit secondes. Vingt-six, si on ne me regarde pas.', 'J’ai toujours une clé de cinq sur moi. Même en robe.'] },
}

/** Les coureurs d'une même course se suivent : chacun a donc son nom. */
export const racerOf = (r: Pick<Rider, 'id'>) => AUTOGRAPHS[r.id % AUTOGRAPHS.length]
/** La première rencontre avec ce coureur, une seule fois par partie ; ensuite, il parle comme tout le monde. */
export function meetRacer(s: GameState, r: Rider): string | null {
  const id = racerOf(r).id, key = 'coureur:' + id
  if (Number.isFinite(s.content.counters[key])) return null
  s.content.counters[key] = s.totalDays
  s.gems += RACER_GEMS
  return RACER_TALK[id].hello
}
export const racersMet = (s: GameState) => AUTOGRAPHS.filter((a) => Number.isFinite(s.content.counters['coureur:' + a.id])).length
