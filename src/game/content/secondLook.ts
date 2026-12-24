// Une star est repartie fâchée par une piste usée : si la piste est remise en état dans les trois jours, elle l'apprend, et elle change d'avis.
import { PISTES } from '../data'
import { STARS } from '../events'
import type { GameState } from '../state'
import { inTurn } from './returning'
import { count } from './state'

export const LOOK_DAYS = 3
export const LOOK_COND = 75
export const LOOK_REP = 3
const WHEN = 'recours:jour:', WHERE = 'recours:piste:', FIXED = 'recours:repare:', DONE = 'recours:gagnes', ASKED = 'recours:demandes'
/** Ce qui reste à faire, d'un avis à l'autre. */
const ASKS = [
  'Remets « {p} » en état d’ici trois jours : cela se saura.',
  'Il reste trois jours pour soigner « {p} » et faire changer cet avis.',
  'Un bon ratissage sur « {p} » avant trois jours, et la nouvelle ira vite.',
  'Trois jours pour réparer « {p} », et cet avis peut changer.',
]

/** Trois façons, pour chaque star, de dire qu'elle a changé d'avis. Toute nouvelle star doit y être (testé). */
export const SECOND_LOOKS: Record<string, [string, string, string]> = {
  star1: ['On m’a envoyé une vidéo : quelqu’un descend {p} sans lever le pied. J’efface ma note, et je règle mon chrono.', 'Réparée en trois jours. C’est un bon temps, même pour moi.', 'Un ami est passé sur {p}. Il a mis deux secondes de moins que moi. Je reviens, évidemment.'],
  star2: ['Il paraît que vous avez des mains, finalement. Je retire ce que j’ai dit. Pas tout, mais presque.', 'Un copain a roulé sur {p}. Il dit que c’est mieux qu’en 1993. Je vais devoir m’asseoir.', 'Vous l’avez réparée pour moi ? Non ? Dites oui, ça me fera ma semaine.'],
  star3: ['QUOI, c’est déjà réparé ?! J’ai prévenu tout le lycée. Même la prof de maths.', 'J’ai supprimé ma vidéo. J’en ai fait une autre, avec plus de cœurs. Et {p} au ralenti.', 'Mon cousin dit que sur {p}, ça vole tout seul maintenant. J’arrive. Enfin, samedi. J’ai cours.'],
  star4: ['Trois jours entre le constat et la réparation. C’est ainsi que l’on construit une grande piste.', 'J’ai demandé onze nouvelles photos. Je n’ai rien à entourer en rouge. C’est très agréable.', 'J’ai repris mon rapport sur {p}. J’ai barré la première page. Puis la deuxième.'],
  star5: ['J’ai mis une mise à jour sous la vidéo : « réparé ». C’est le commentaire le plus aimé.', 'Mon drone accepte de revenir. Il a posé une condition : filmer {p} en premier.', 'Avant, après. Deux images, aucun commentaire. Je n’avais jamais eu une vidéo aussi facile à monter.'],
  star6: ['Les deux débutantes sont retournées sur {p}, sans moi. Elles m’ont appelée d’en bas. Je crois que j’ai pleuré.', 'Vous nous avez écoutées. Le club a voté : on revient dimanche, avec des gâteaux.', 'On a relu votre piste mètre par mètre, par téléphone. Tout le monde a dit « oh ».'],
  star7: ['Devoir rendu en avance, propre, sans rature. Je remonte la note, et je le signale aux parents.', 'J’avais écrit « peut mieux faire ». Vous avez mieux fait. C’est rare, je le souligne deux fois.', '{p}, m’écrit-on, c’est maintenant une copie sans faute. Je vérifierai tout de même la ponctuation.'],
  star8: ['J’ai dit à mon père que c’était grâce à mon râteau. Il n’est pas encore arrivé, mais quand même.', 'Zéro trou ! J’ai recompté sur les photos. J’ai aussi demandé à ma petite sœur, elle compte jusqu’à zéro.', 'J’ai gagné mon pari : j’avais dit trois jours, mon frère avait dit jamais. Il me doit son dessert.'],
  star9: ['Trois chutes évitables, évitées. On ne remercie jamais les accidents qui n’arrivent pas. Moi, si.', 'Une équipe qui répare vite, je confierais ma vie à cette équipe. Et mon fauteuil, ce qui est plus rare.', 'Un collègue a contrôlé {p} hier. Il n’a rien trouvé. Il était presque déçu, vous le connaissez.'],
  star10: ['La nouvelle m’a rattrapée au deuxième col. J’ai fait demi-tour dans mon carnet : la page est réécrite.', 'J’ai déchiré ma page. Elle a servi à allumer un très bon feu. La nouvelle page restera.', 'Au refuge, quelqu’un racontait {p}, lisse comme un lac de Finlande. J’ai dit : « Je connais. »'],
  star11: ['Trois jours pour remettre un mécanisme à l’heure. Dans mon métier, on appelle cela de la politesse.', 'J’ai écouté l’enregistrement d’une descente sur {p}. Plus un cliquetis. J’ai encadré le silence.', 'Vous pouvez me rendre ma rustine, mon tournevis et ma mauvaise humeur. Vous n’en avez plus besoin.'],
  star12: ['Ma sœur m’a fait écouter {p} au téléphone. Ça ronronne. J’ai demandé à réentendre le virage.', 'Avant, elle toussait. Maintenant, elle chante. Et je m’y connais plus en chansons qu’en médecine.', 'Vous avez réparé sans prévenir, comme les gens bien. Mais moi, j’entends tout.'],
  star13: ['Livraison express : une excuse, signée de moi. Vous avez fait plus vite que mon meilleur trajet.', 'J’ai remis l’étoile. J’en ai glissé une autre dans le colis, elle ne pesait rien.', 'Une cliente passe tous les jours sur {p}. Elle dit que ses œufs arrivent entiers. Je signe.'],
  star14: ['On a fait disparaître les trous ! Sans foulard, sans fumée ! Je cherche encore le truc.', 'J’étais tombé quatre fois sur {p}. Mon élève, zéro. Il est vexé, il avait préparé un salut.', 'J’applaudis debout, puis sur les mains. C’est moins bruyant, mais c’est plus sincère.'],
}
const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : 0)

/** La star vient de repartir déçue par cette piste. Renvoie ce qu'il reste à faire, à ajouter à son avis. */
export function openLook(s: GameState, star: string, piste: string): string {
  const at = PISTES.findIndex((p) => p.id === piste)
  if (at < 0) return ''
  s.content.counters[WHEN + star] = s.totalDays
  s.content.counters[WHERE + star] = at
  delete s.content.counters[FIXED + at] // seule compte une réparation faite après l'avis
  const n = num(s.content.counters[ASKED])
  count(s, ASKED)
  return inTurn(ASKS, n).replace('{p}', PISTES[at].name)
}
/** Une piste vient d'être réparée : cela suffit à tenir parole, même si la journée l'use de nouveau. */
export function noteRepair(s: GameState, piste: string) {
  const at = PISTES.findIndex((p) => p.id === piste)
  if (STARS.some((x) => num(s.content.counters[WHEN + x.id]) && num(s.content.counters[WHERE + x.id]) === at)) s.content.counters[FIXED + at] = 1
}
/** Le matin : les pistes réparées à temps font changer d'avis, une star par jour ; les autres oublient. */
export function tickLooks(s: GameState) {
  const c = s.content.counters
  let told = false
  for (const star of STARS) {
    const since = num(c[WHEN + star.id])
    if (!since) continue
    const piste = PISTES[num(c[WHERE + star.id])], late = s.totalDays - since > LOOK_DAYS
    if (piste && !told && (s.pistes[piste.id].cond >= LOOK_COND || c[FIXED + num(c[WHERE + star.id])])) {
      const n = num(c[DONE])
      told = true
      s.reputation = Math.min(100, s.reputation + LOOK_REP)
      s.news.push({ title: `${star.name} change d’avis`, text: `« ${inTurn(SECOND_LOOKS[star.id], n).replace('{p}', piste.name)} » +${LOOK_REP} réputation.`, img: 'portraits/' + star.id })
      count(s, DONE)
    } else if (!late && piste) continue
    delete c[WHEN + star.id]
    delete c[WHERE + star.id]
  }
}
