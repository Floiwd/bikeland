// Les champions qui défient le patron : certains jours, l'un des dix-huit coureurs pose un temps sur « Ta descente ».
import type { GameState } from '../state'
import { AUTOGRAPHS } from './autographs'
import { cleanDescents } from './descent'
import { REMATCH } from './rematch'

/** `margin` : secondes laissées au-dessus du temps parfait. Sous 1,9, la moindre hésitation coûte la victoire. */
export interface Rival { margin: number; dare: string; beaten: string; wins: string }
export const RIVALS: Record<string, Rival> = {
  noa: { margin: 2.2, dare: 'J’ai fait un temps tout à fait moyen. Exactement moyen. Essaie.', beaten: 'Tu as été plus régulier que moi. Je vais m’asseoir. Régulièrement.', wins: 'Je n’ai rien fait de spécial. C’est toute la méthode.' },
  jules: { margin: 3.4, dare: 'J’ai fini dans l’abreuvoir, mais quel temps avant l’abreuvoir !', beaten: 'Battu ! Je demande la revanche, une serviette et un sandwich.', wins: 'J’ai gagné ? Vraiment ? Attends, je le note avant de l’oublier.' },
  ines: { margin: 1.6, dare: 'J’ai pris la ligne des cailloux. Ils m’ont laissée passer.', beaten: 'Les cailloux ont changé de camp. Je leur parlerai.', wins: 'Tu les évites. Moi, je les remercie. Ça fait une seconde.' },
  sam: { margin: 2.6, dare: 'J’ai poussé fort. La piste a un peu bougé, je crois. Désolé.', beaten: 'Bravo ! Je te serre la main. Doucement. Voilà. Ça va ?', wins: 'Je n’ai presque pas poussé, promis. Un petit peu à la fin.' },
  lou: { margin: 3.6, dare: 'Deux chutes et un joli chrono quand même. Imagine sans !', beaten: 'Même sans tomber, tu as l’air content. C’est louche, mais bravo.', wins: 'Je suis tombé après la ligne. Le timing, c’est tout.' },
  matteo: { margin: 1.4, dare: 'Zéro coup de frein. Zéro. J’ai fermé les yeux pour ne pas être tenté.', beaten: 'Tu as freiné ? Et tu m’as battu ? Il faut que j’appelle ma mère.', wins: 'Tu as freiné. Je l’ai senti d’ici. Les freins, ça s’entend.' },
  ava: { margin: 0.8, dare: 'Trois centimètres d’écart sur toute la descente. J’ai fait mieux, mais il y avait une feuille.', beaten: 'Ta trajectoire était propre au centimètre. J’ai vérifié à genoux.', wins: 'Tu étais à onze centimètres de la ligne, au deuxième passage. Voilà.' },
  kenji: { margin: 2.8, dare: 'J’ai fait la dernière partie à l’envers. Le chrono, lui, tourne à l’endroit.', beaten: 'Tu l’as faite à l’endroit ? Original. J’y penserai.', wins: 'À l’envers, on ne voit pas la peur arriver. Elle te regarde partir.' },
  rafa: { margin: 2.4, dare: 'J’étais fatigué avant de partir. Après aussi. Entre les deux, ça allait.', beaten: 'Je ne lâche pas. Je serai encore là demain. Et sûrement ce soir.', wins: 'J’ai gagné dans les trois derniers mètres. C’est là que j’habite.' },
  elsa: { margin: 0.9, dare: 'J’ai récité la piste en roulant. Il y a une faute d’orthographe au troisième virage.', beaten: 'Tu la connais mieux que moi. Mieux que Bernard, même.', wins: 'Bernard m’a aidée. C’est le virage de gauche. Vous devriez parler.' },
  tom: { margin: 3.2, dare: 'Mon départ était parfait. Le reste était une piste.', beaten: 'J’étais devant ! Pendant trois secondes, mais devant !', wins: 'J’ai tout gagné au départ, puis j’ai fait durer.' },
  maya: { margin: 3.8, dare: 'C’est mon premier défi ! Si je gagne, je peux garder le dossard ?', beaten: 'Perdre contre le patron, c’est déjà une histoire à raconter. Merci !', wins: 'J’ai gagné ? J’ai gagné ! Je peux emprunter ton téléphone ?' },
  bjorn: { margin: 1.5, dare: 'Fait. Trop sec. Bon temps.', beaten: 'Bien.', wins: 'Avec de la boue, l’écart aurait été plus beau.' },
  zelie: { margin: 2.5, dare: 'J’ai tenu la note du premier virage jusqu’en bas. Un la. À toi !', beaten: 'Tu as roulé sans chanter, et c’était juste quand même. Chapeau.', wins: 'Tu respires au mauvais moment. Sur le vélo aussi, il y a des silences.' },
  dario: { margin: 3, dare: 'J’ai salué quatre fois, et regarde ce temps. Sans saluer, je serais déjà demain.', beaten: 'Tu gagnes, je salue. Chacun son métier.', wins: 'Magnifique, non ? Je parle de moi. Toi aussi, tu étais bien.' },
  naomi: { margin: 1.3, dare: 'Je te laisse une toute petite chance. Elle fait la taille d’un pneu.', beaten: 'Battue d’un pneu. C’est exactement ce que je fais aux autres.', wins: 'Je gagne de peu. C’est plus poli, et ça te fera revenir.' },
  pablo: { margin: 3.1, dare: 'Je suis parti en retard. J’ai dit bonjour à tout le monde. Puis j’ai roulé.', beaten: 'Derrière toi, on voit bien le paysage. Je reviendrai.', wins: 'J’avais le temps. Il m’en reste, tu en veux ?' },
  solene: { margin: 2, dare: 'J’ai resserré une planche au milieu de la descente. Sans descendre du vélo.', beaten: 'Ton vélo grince un peu, et tu m’as battue avec. Donne, je répare.', wins: 'Vingt-huit secondes de réparation, et je gagne. J’aurais dû faire les deux roues.' },
}
export const RIVAL_GEMS = 2
export const RIVAL_EVERY = 3 // un jour sur trois, à partir du premier sans-faute
const key = (id: string) => 'battu:' + id
export const isBeaten = (s: GameState, id: string) => Number.isFinite(s.content.counters[key(id)])
export const rivalsBeaten = (s: GameState) => AUTOGRAPHS.filter((a) => isBeaten(s, a.id)).length
/** Une revanche se joue sans la moindre hésitation : c'est le même écart que contre le shaper, au plus. */
export const REMATCH_MARGIN = 1.2
export const REMATCH_FROM = 3 // champions battus avant la première revanche
/** Le champion du jour : ceux que l'on n'a jamais battus, et, un défi sur trois, la revanche de l'un des battus. */
export type RivalToday = Rival & { id: string; name: string; again: boolean }
export function rivalToday(s: GameState): RivalToday | null {
  const day = Math.abs(s.totalDays)
  if (day % RIVAL_EVERY || !cleanDescents(s)) return null
  const left = AUTOGRAPHS.filter((a) => !isBeaten(s, a.id)), won = AUTOGRAPHS.filter((a) => isBeaten(s, a.id)), n = day / RIVAL_EVERY
  const again = !left.length || (won.length >= REMATCH_FROM && n % 3 === 2)
  // une revanche sur trois défis : on compte en revanches, sinon les mêmes champions reviendraient toujours
  const a = again ? won[(left.length ? Math.floor(n / 3) : n) % won.length] : left[n % left.length], r = RIVALS[a.id]
  return { id: a.id, name: a.name, again, ...r, ...(again && { ...REMATCH[a.id], margin: Math.min(r.margin, REMATCH_MARGIN) }) }
}
export function beat(s: GameState, id: string) { s.content.counters[key(id)] = (isBeaten(s, id) ? s.content.counters[key(id)] : 0) + 1; s.gems += RIVAL_GEMS }
