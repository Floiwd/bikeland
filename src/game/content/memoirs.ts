// Les mémoires de Papi Roger, puis les corrections de Marcel : une page par tour du parc terminé (rounds.ts), vingt pages chacun.
import type { GameState } from '../state'

export interface MemoirChapter { id: string; name: string; img: string; pages: string[]; marcel?: true }
/** La sauvegarde garde le nombre de tours faits : ajouter seulement à la fin, quatre pages par chapitre. */
export const MEMOIRS: MemoirChapter[] = [
  { id: 'poste', name: 'Le vélo de la poste', img: 'objets/cle', pages: [
    'J’ai eu mon premier vélo à douze ans. Il était à la poste. La poste, elle, ne le savait pas encore.',
    'Le facteur m’a rattrapé à pied. Il a dit : « Puisque tu vas si vite, finis la tournée. »',
    'J’ai porté le courrier tout l’été. Une seule lettre était pour moi : la facture du vélo.',
    'J’ai mis six ans à le payer. Le dernier jour, il n’avait plus de roue avant. Je l’ai ramené à la main, très fier.',
  ] },
  { id: 'marcel', name: 'L’homme du fossé', img: 'objets/harmonica', pages: [
    'Marcel, je l’ai rencontré dans un fossé. J’y étais déjà. Il m’a demandé si la place était prise.',
    'Il jouait de l’harmonica en roulant. Voilà pourquoi il était dans le fossé. Moi, je l’écoutais. Voilà pourquoi j’y étais.',
    'Nous avons acheté un tandem à deux. Chacun voulait être devant. Nous avons beaucoup tourné en rond.',
    'On a fini par partager : lui la roue avant, moi la roue arrière. Depuis, nous marchons côte à côte.',
  ] },
  { id: 'simone', name: 'La demoiselle du bal', img: 'objets/escarpin', pages: [
    'Un soir de bal, une demoiselle m’a dit : « Vous dansez comme on descend une côte. » Elle s’appelait Simone. Je n’ai jamais su freiner.',
    'Pour notre premier rendez-vous, je l’ai emmenée en haut d’une piste. Elle est partie sans moi. En bas, elle avait déjà commandé pour deux.',
    'Elle a téléphoné : « Vous êtes libre, demain ? » J’ai dit oui. Elle parlait de toute la vie. J’ai compris plus tard.',
    'On s’est mariés un samedi. Marcel gardait les alliances. Il les a cherchées jusqu’au dimanche.',
  ] },
  { id: 'banc', name: 'Le banc qui penche', img: 'histoires/vieuxbanc', pages: [
    'Simone voulait un banc pour regarder les gens descendre. J’en ai fabriqué un. Il penchait. Elle a dit : « Tant mieux, on sera obligés de se serrer. »',
    'Elle tenait un cahier et notait chaque rider sur dix. Des points pour le style, jamais pour la vitesse.',
    'Ma meilleure note, c’est quatre. Elle avait écrit à côté : « Pour le sourire, pendant la chute. »',
    'Et puis, un printemps, je suis monté sans elle. J’ai laissé sa place, à gauche. Marcel s’est assis à droite et n’a rien dit. C’est la seule fois de sa vie.',
  ] },
  { id: 'cahier', name: 'La dernière page du cahier', img: 'histoires/registre', pages: [
    'J’ai continué le cahier. Mais je ne savais pas compter comme elle. J’ai mis quatre à tout le monde.',
    'Et ton parc a ouvert. J’ai vu descendre une gamine, tout de travers, morte de rire. Ma main a écrit sept. Toute seule.',
    'Depuis, je compte tes riders et je te lance des paris. Tu croyais que c’était pour les gemmes ? C’est pour remplir le cahier.',
    'Il restait une page. J’ai suivi ton tour depuis le banc : un bonjour à chacun, personne d’oublié. J’ai écrit dix. Simone aurait mis neuf, pour que tu reviennes demain.',
  ] },
  { id: 'rectif', name: 'Première rectification', img: 'objets/lunettes', marcel: true, pages: [
    'Roger m’a prêté ses mémoires. J’ai pris un crayon rouge. Je suis Marcel, et il y a des choses à remettre d’aplomb.',
    'Page une. Le vélo de la poste n’était pas à la poste. Il était à mon père, le facteur. C’est moi qui l’avais laissé sans antivol.',
    'Page deux. Mon père n’a pas couru. Il avait un vélo de rechange. Il a laissé de l’avance à Roger, pour voir où il irait.',
    'Page quatre. Il a payé six ans, c’est vrai. Mon père mettait chaque pièce dans un pot. Il le lui a rendu le jour de son mariage.',
  ] },
  { id: 'fosse', name: 'Le vrai fossé', img: 'objets/harmonica', marcel: true, pages: [
    'Il écrit que l’on s’est rencontrés dans un fossé. Faux. On s’était croisés trois fois avant. Il ne regardait pas la route, il ne m’avait pas vu.',
    'La quatrième fois, j’ai choisi un fossé confortable et j’ai attendu. L’harmonica, c’était pour qu’il tourne la tête.',
    'Le tandem : il dit que nous tournions en rond. Il oublie que je pédalais à l’envers, pour rire. Il l’apprendra en lisant ceci.',
    'Et je ne marche pas à côté de lui parce que nous avons partagé le vélo. Je marche à côté de lui parce qu’il se perd.',
  ] },
  { id: 'bal', name: 'Ce soir-là, au bal', img: 'objets/accordeon', marcel: true, pages: [
    'Au bal, Simone m’avait demandé qui était le grand qui dansait comme une chaise pliante. J’ai dit : « Personne. » Elle a dit : « Présentez-moi. »',
    'J’aurais pu lui parler de moi. J’y ai pensé pendant une valse. Et puis Roger lui a marché sur le pied, et elle a ri comme personne.',
    'Les alliances, je ne les ai jamais perdues. Elles étaient dans ma poche. Roger tremblait. J’ai pensé qu’un dimanche lui laisserait le temps.',
    'J’ai joué à leur mariage. Une seule fausse note, à la fin. Simone l’a entendue. Elle m’a gardé une part de gâteau, sans rien demander.',
  ] },
  { id: 'consigne', name: 'La consigne de Simone', img: 'histoires/vieuxbanc', marcel: true, pages: [
    'Le banc penche parce que j’ai tenu la planche. Roger mesurait, je parlais. Simone a préféré le banc à toutes les chaises de la maison.',
    'Son dernier hiver, elle m’a fait venir. Elle m’a donné une consigne : « Contredisez-le une fois par jour. Sinon, il va s’éteindre. »',
    'Alors, chaque matin, je dis non. Qu’il va pleuvoir, que la télévision ne marchera jamais, que tu ne feras pas quarante riders. Il se lève, furieux.',
    'Il croit que j’ai mauvais caractère depuis onze ans. J’ai surtout une excellente mémoire et une promesse à tenir.',
  ] },
  { id: 'dix', name: 'La page d’à côté', img: 'objets/carte', marcel: true, pages: [
    'Le cahier de Simone a une page collée. Roger ne l’a jamais vue, il croit à une tache de confiture. C’est moi qui l’ai collée.',
    'Elle m’y avait noté, moi aussi. Sur dix. Neuf, avec ce mot : « Il lui manque un point pour ne m’avoir rien dit. J’avais compris. »',
    'J’ai décollé la page hier et je l’ai laissée ouverte sur le banc. Roger l’a lue. Il n’a rien dit. Il m’a tendu son crayon.',
    'Nous avons corrigé le neuf ensemble. Maintenant, à toi : prends le milieu du banc, il penche des deux côtés vers toi. Et demain, je dirai non à tout.',
  ] },
]
export const MEMOIR_PAGES = MEMOIRS.flatMap((c) => c.pages)
export const ROGER_PAGES = MEMOIRS.filter((c) => !c.marcel).length * 4
/** Où en est la page dans son cahier : celui de Roger, ou les corrections de Marcel. */
export const pageLabel = (n: number) => {
  const marcel = n > ROGER_PAGES, at = marcel ? n - ROGER_PAGES : n, of = marcel ? MEMOIR_PAGES.length - ROGER_PAGES : ROGER_PAGES
  return `${marcel ? 'Corrections de Marcel' : 'Mémoires de Papi Roger'}, page ${at} sur ${of}. ${at < of ? 'La suite au prochain tour.' : marcel ? 'Fin.' : 'Fin… sauf si Marcel a quelque chose à ajouter.'}`
}
/** Nombre de tours du parc terminés : autant de pages entendues. */
export const toursDone = (s: GameState) => { const n = s.content.counters.tours; return Number.isFinite(n) ? n : 0 }
/** Les corrections de Marcel ont leur propre compteur : qui faisait déjà plus de vingt tours les reprend à la première. Un tour de plus que de pages : c'est fini. */
const marcelTours = (s: GameState) => { const n = s.content.counters['tours-marcel']; return Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 0 }
export const marcelPages = (s: GameState) => Math.min(MEMOIR_PAGES.length - ROGER_PAGES, marcelTours(s))
const pagesHeard = (s: GameState) => Math.min(ROGER_PAGES, toursDone(s)) + marcelPages(s)
export const pagesLeft = (s: GameState) => MEMOIR_PAGES.length - pagesHeard(s)
export const chapterHeard = (s: GameState, id: string) => pagesHeard(s) >= (MEMOIRS.findIndex((c) => c.id === id) + 1) * 4
/** Un tour du parc de plus. */
export function countTour(s: GameState) {
  if (toursDone(s) >= ROGER_PAGES) s.content.counters['tours-marcel'] = Math.min(MEMOIR_PAGES.length - ROGER_PAGES + 1, marcelTours(s) + 1)
  s.content.counters.tours = toursDone(s) + 1
}
/** La page racontée au dernier tour ; null quand ce tour n'en a pas donné. */
export function lastPage(s: GameState): { chapter: MemoirChapter; text: string; n: number } | null {
  const n = toursDone(s) <= ROGER_PAGES ? toursDone(s) : marcelTours(s) ? ROGER_PAGES + marcelTours(s) : 0
  return n > 0 && n <= MEMOIR_PAGES.length ? { chapter: MEMOIRS[Math.floor((n - 1) / 4)], text: MEMOIR_PAGES[n - 1], n } : null
}
