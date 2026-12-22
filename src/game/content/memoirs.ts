// Les mémoires de Papi Roger : une page par tour du parc terminé (rounds.ts), vingt pages en cinq chapitres.
import type { GameState } from '../state'

export interface MemoirChapter { id: string; name: string; img: string; pages: string[] }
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
  { id: 'cahier', name: 'La dernière page du cahier', img: 'histoires/carnet', pages: [
    'J’ai continué le cahier. Mais je ne savais pas compter comme elle. J’ai mis quatre à tout le monde.',
    'Et ton parc a ouvert. J’ai vu descendre une gamine, tout de travers, morte de rire. Ma main a écrit sept. Toute seule.',
    'Depuis, je compte tes riders et je te lance des paris. Tu croyais que c’était pour les gemmes ? C’est pour remplir le cahier.',
    'Il restait une page. J’ai suivi ton tour depuis le banc : un bonjour à chacun, personne d’oublié. J’ai écrit dix. Simone aurait mis neuf, pour que tu reviennes demain.',
  ] },
]
export const MEMOIR_PAGES = MEMOIRS.flatMap((c) => c.pages)
/** Nombre de tours du parc terminés : autant de pages entendues. */
export const toursDone = (s: GameState) => { const n = s.content.counters.tours; return Number.isFinite(n) ? n : 0 }
export const chapterHeard = (s: GameState, id: string) => toursDone(s) >= (MEMOIRS.findIndex((c) => c.id === id) + 1) * 4
/** La page racontée au dernier tour ; null une fois le cahier fini. */
export function lastPage(s: GameState): { chapter: MemoirChapter; text: string; n: number } | null {
  const n = toursDone(s)
  return n > 0 && n <= MEMOIR_PAGES.length ? { chapter: MEMOIRS[Math.floor((n - 1) / 4)], text: MEMOIR_PAGES[n - 1], n } : null
}
