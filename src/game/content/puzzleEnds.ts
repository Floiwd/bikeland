// « Le puzzle en bois » : à chaque collection de casse-tête terminée, un morceau offert par qui tient le bâtiment ; les huit réunis, le puzzle est complet.
// Lu par l'album : ne rien importer de la simulation. Tout nouveau casse-tête doit avoir son morceau (testé).
import type { BuildingId } from '../data'
import type { GameState } from '../state'
import { PUZZLES } from './puzzles'
import { addJournal } from './state'

export const PIECE_GEMS = 3
export const WHOLE_GEMS = 20
export interface WoodPiece { at: BuildingId; from: string; img: string; shows: string; text: string }
export const WOOD: WoodPiece[] = [
  { at: 'glacier', from: 'Luigi', img: 'gerants/glacier', shows: 'Un coin de ciel', text: '« Douze parfums, et aucun raté. Enfin, aucun raconté. » Il te tend un morceau de bois bleu. « Il était dans le camion quand je l’ai acheté. »' },
  { at: 'resto', from: 'Gontran', img: 'gerants/resto', shows: 'Une fenêtre éclairée', text: '« Douze tablées, et pas une chaise vide. » Sur un plateau d’argent, sous une cloche : un morceau de bois, avec une petite fenêtre peinte.' },
  { at: 'camping', from: 'Aristide', img: 'gerants/camping', shows: 'Un feu, tout petit', text: '« Le livre est plein. On l’a chanté en entier, ça nous a menés au petit déjeuner. » Il a trouvé ce morceau de bois dans le tas. Il n’a pas pu le brûler.' },
  { at: 'hebergement', from: 'Archibald', img: 'gerants/hebergement', shows: 'Une porte entrouverte', text: '« Le douzième coffre avait un double fond. » Dedans, un morceau de bois peint, enveloppé dans une serviette du Bellevue.' },
  { at: 'spa', from: 'Ondine', img: 'gerants/spa', shows: 'Un bout de rivière', text: 'Elle chuchote : « Quelqu’un l’a laissé dans le casier treize. Nous n’avons pas de casier treize. » Le bois est tiède, et sent l’eucalyptus.' },
  { at: 'solaire', from: 'Nestor', img: 'solaire', shows: 'Un demi-soleil', text: '« Il était posé derrière le dernier panneau, face au mur. Je l’ai retourné. Ça m’a semblé la moindre des choses. »' },
  { at: 'piquenique', from: 'Suzette', img: 'piquenique', shows: 'Une nappe à carreaux', text: '« C’est lui, la cale de la table. Depuis toujours. Tu n’en as plus besoin, et moi non plus. » Le dessous est usé, le dessus est peint.' },
  { at: 'bureau', from: 'Eugénie', img: 'bureau', shows: 'Trois lettres dorées', text: '« Classé à la lettre P. J’ai cherché pièce, puzzle, peinture. C’était sous plante. » Elle a déjà préparé le reçu.' },
]
export const WHOLE = {
  title: 'Le puzzle en bois est complet',
  text: 'Huit morceaux, trouvés à huit endroits, et ils s’emboîtent. C’est ton parc, vu d’en haut, peint il y a très longtemps, quand il n’y avait encore rien ici. Au dos, une phrase : « Il ne manquait que toi. »',
}
const key = (id: string) => 'morceau:' + id
const has = (s: GameState, id: string) => s.content.counters[key(id)] > 0
export const pieceGot = (s: GameState, at: string) => has(s, at)
export const piecesGot = (s: GameState) => WOOD.filter((x) => has(s, x.at)).length
export const wholeSeen = (s: GameState) => has(s, 'tout')
/** Le matin : au plus un morceau, puis, un autre jour, le puzzle entier. */
export function offerPiece(s: GameState) {
  const next = WOOD.find((x) => !has(s, x.at) && PUZZLES.some((p) => p.at === x.at && p.done(s) >= p.total)), c = s.content.counters
  if (next) {
    c[key(next.at)] = 1
    s.gems += PIECE_GEMS
    const title = `Un morceau de bois, par ${next.from}`
    s.news.push({ title, text: `${next.text} +${PIECE_GEMS} gemmes.`, img: next.img })
    addJournal(s, title, `${next.shows}. ${piecesGot(s)} morceau${piecesGot(s) > 1 ? 'x' : ''} sur ${WOOD.length}.`, next.img)
  } else if (piecesGot(s) === WOOD.length && !wholeSeen(s)) {
    c[key('tout')] = 1
    s.gems += WHOLE_GEMS
    s.news.push({ title: WHOLE.title, text: `${WHOLE.text} +${WHOLE_GEMS} gemmes.`, img: 'objets/carte' })
    addJournal(s, WHOLE.title, WHOLE.text, 'objets/carte')
  }
}
