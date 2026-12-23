// « Les dossiers mélangés », au bureau : la photocopieuse a mélangé les lettres. Trois mots du métier à remettre dans l'ordre.
// Lu par l'album : ne rien importer de la simulation. Les mots se jouent par trois : une nouvelle série de trois va à la fin de WORDS.
import type { GameState } from '../state'
import { addJournal } from './state'

export const FILE_SIZE = 3 // mots par dossier
export const FILE_REST = 3 // jours entre deux dossiers
export const FILE_GEMS = { alone: 2, helped: 1 }
/** `clue` : ce que c'est, sans dire le mot ; `note` : ce qu'Eugénie a écrit dans la marge. */
export interface Word { word: string; img: string; clue: string; note: string }
export const WORDS: Word[] = [
  { word: 'Selle', img: 'souvenirs/selle', clue: 'On la baisse avant de descendre, on la remonte pour pédaler.', note: 'Dossier classé debout.' },
  { word: 'Virage', img: 'virage', clue: 'On y entre lentement, on en sort vite. L’inverse est plus long à expliquer.', note: 'Voir aussi : secours.' },
  { word: 'Forfait', img: 'caisse', clue: 'Le papier qui ouvre la remontée. On le cherche toujours dans la dernière poche.', note: 'Le mien est dans la plante.' },
  { word: 'Frein', img: 'atelier', clue: 'Il y en a deux. On s’en sert avant le virage, plutôt que dedans.', note: 'J’en voudrais un pour le lundi.' },
  { word: 'Racine', img: 'racines', clue: 'Elle traverse la piste sans demander, et elle glisse dès qu’il a plu.', note: 'Était là avant nous. A gagné le procès.' },
  { word: 'Balise', img: 'balises', clue: 'Elle dit par où passe la piste, et de quelle couleur elle est.', note: 'La seule du parc qu’on écoute vraiment.' },
  { word: 'Chaîne', img: 'location', clue: 'Elle relie les pédales à la roue arrière, et réclame un peu d’huile.', note: 'Tache sur ce dossier : pièce à conviction.' },
  { word: 'Tremplin', img: 'tremplin', clue: 'Il monte, il s’arrête, et le rider continue.', note: 'Demande d’agrandissement reçue. Onze fois.' },
  { word: 'Épingle', img: 'spirale', clue: 'Un virage si serré que la piste revient presque sur elle-même.', note: 'Rangé avec les trombones, par erreur.' },
  { word: 'Moyeu', img: 'ebike', clue: 'Au centre de la roue. C’est lui qui cliquette quand on ne pédale plus.', note: 'J’en entends un, là. Il est midi, il rentre.' },
  { word: 'Ornière', img: 'histoires/ornieres', clue: 'Un sillon creusé par les roues, où toutes les roues suivantes retombent.', note: 'Comme mes habitudes.' },
  { word: 'Drainage', img: 'chantier', clue: 'L’art de faire sortir l’eau de la piste avant qu’elle ne la creuse.', note: 'Le plus beau mot du dossier, disent les shapers.' },
  { word: 'Jante', img: 'atelier', clue: 'Le cercle rigide qui porte le pneu.', note: 'Une est accrochée au mur. Elle sert de pendule.' },
  { word: 'Passerelle', img: 'passerelle', clue: 'Un chemin de planches, au-dessus de ce qu’on préfère éviter.', note: 'Trois signatures, une planche.' },
  { word: 'Télésiège', img: 'siege', clue: 'On s’assoit, on lève les roues, et la montagne descend.', note: 'Meilleur bureau du parc. Pas de prise.' },
  { word: 'Rayon', img: 'location', clue: 'Fin et bien tendu, il relie le centre de la roue à son bord. Il a beaucoup de frères.', note: 'À ne pas confondre avec celui des fromages.' },
  { word: 'Réception', img: 'airbag', clue: 'L’endroit où l’on retombe. En pente, elle est bien plus douce.', note: 'Aussi le nom de mon bureau. Même problème.' },
  { word: 'Signaleur', img: 'secours', clue: 'Au bord de la course, avec un drapeau et un sifflet. Il voit tout, il dit l’essentiel.', note: 'Bénévole. Payé en sandwichs.' },
  { word: 'Pédalier', img: 'ebike', clue: 'L’axe, les bras et la roue dentée que les pieds font tourner.', note: 'Tourne en rond, avance quand même.' },
  { word: 'Rondin', img: 'rondin', clue: 'Un morceau de tronc en travers. On lève la roue avant, puis on espère pour l’autre.', note: 'A déposé une plainte.' },
  { word: 'Peloton', img: 'arrivee', clue: 'Ceux qui roulent ensemble, les uns derrière les autres.', note: 'Même chose à la machine à café.' },
  { word: 'Potence', img: 'atelier', clue: 'La courte pièce qui tient le guidon.', note: 'Le nom fait peur. La pièce est très gentille.' },
  { word: 'Dévers', img: 'arete', clue: 'Quand le sol penche sur le côté, en travers de la pente.', note: 'Dossier penché. Je le redresse le matin.' },
  { word: 'Dossard', img: 'depart', clue: 'Un numéro dans le dos ou sur le guidon, le jour de la course.', note: 'Le treize est toujours pris en premier.' },
  { word: 'Fourche', img: 'location', clue: 'Elle tient la roue avant et avale les chocs.', note: 'Mange plus que moi.' },
  { word: 'Trajectoire', img: 'piste-rouge', clue: 'La ligne que l’on choisit de suivre. La meilleure est rarement la plus courte.', note: 'J’en ai changé en 1998. Bien fait.' },
  { word: 'Chronomètre', img: 'objets/montre', clue: 'Il démarre au départ, s’arrête à l’arrivée, et ne console personne.', note: 'Réponse à tout, ami de personne.' },
  { word: 'Cassette', img: 'atelier', clue: 'L’empilement de roues dentées, à l’arrière. Rien à voir avec la musique.', note: 'J’ai quand même essayé de l’écouter.' },
  { word: 'Compression', img: 'bosses', clue: 'Au creux du terrain, quand tout devient lourd d’un coup.', note: 'C’est aussi ce que fait le budget.' },
  { word: 'Shaper', img: 'chantier', clue: 'Qui construit les pistes à la pelle, et les regarde vivre le soir.', note: 'Laisse de la terre sur mes dossiers. Pardonné.' },
  { word: 'Dérailleur', img: 'chien/casque', clue: 'Il fait passer la chaîne d’une roue dentée à l’autre. C’est aussi le nom d’un bon chien.', note: 'Le chien a signé en bas de page.' },
  { word: 'Gravité', img: 'drop', clue: 'Elle fait descendre tout le monde, gratuitement, depuis toujours.', note: 'Notre plus ancienne associée. Aucun contrat.' },
  { word: 'Podium', img: 'podium', clue: 'Trois marches, et une vue très différente selon la marche.', note: 'Je monte dessus pour changer l’ampoule.' },
  { word: 'Plaquette', img: 'atelier', clue: 'Elle pince le disque pour ralentir la roue. Elle s’use, c’est son métier.', note: 'Dévouée. Remplacée. Remerciée.' },
  { word: 'Amortisseur', img: 'ebike', clue: 'Le ressort de l’arrière. Il transforme les cailloux en souvenirs.', note: 'J’en veux un pour ma chaise.' },
  { word: 'Rider', img: 'rider1', clue: 'Qui monte assis, descend debout, et recommence.', note: 'Dossier le plus épais. Mon préféré.' },
]
export const FILES = Math.floor(WORDS.length / FILE_SIZE)
const K = 'dossier-'
const num = (s: GameState, k: string) => { const v = s.content.counters[K + k]; return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0 }
export const filesDone = (s: GameState) => num(s, 'nb')
export const wordKnown = (s: GameState, i: number) => i < filesDone(s) * FILE_SIZE
export const wordsKnown = (s: GameState) => Math.min(WORDS.length, filesDone(s) * FILE_SIZE)
export const officeHere = (s: GameState) => Object.values(s.lots).some((l) => l.building === 'bureau' && l.buildLeft <= 0)
export const fileWait = (s: GameState) => { const d = s.content.counters[K + 'jour']; return Number.isFinite(d) ? Math.max(0, Math.min(FILE_REST, d + FILE_REST - s.totalDays)) : 0 }

/** En capitales, sans accent : ce qui est écrit sur les lettres. */
export const plain = (w: string) => w.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase()
/** Les lettres mélangées, jamais dans le bon ordre. */
export function jumble(word: string, salt = 0): string[] {
  const right = plain(word)
  let seed = [...right].reduce((n, c) => (Math.imul(n, 31) + c.charCodeAt(0)) >>> 0, 17 + salt)
  for (;;) {
    const list = [...right]
    for (let i = list.length - 1; i > 0; i--) { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; const j = (seed >>> 8) % (i + 1);[list[i], list[j]] = [list[j], list[i]] }
    if (list.join('') !== right) return list
  }
}
export const fileNow = (s: GameState): Word[] => { const at = (filesDone(s) % FILES) * FILE_SIZE; return WORDS.slice(at, at + FILE_SIZE) }
export interface Filed { gems: number; first: boolean; words: Word[] }
/** Le dossier est rangé. `helped` : une lettre au moins a été soufflée. */
export function closeFile(s: GameState, answers: string[], helped: boolean): Filed | null {
  const words = fileNow(s)
  if (!officeHere(s) || fileWait(s) > 0 || answers.length !== words.length || words.some((w, i) => plain(w.word) !== answers[i])) return null
  const n = filesDone(s), first = n < FILES, gems = helped ? FILE_GEMS.helped : FILE_GEMS.alone
  s.content.counters[K + 'nb'] = n + 1
  s.content.counters[K + 'jour'] = s.totalDays
  s.gems += gems
  if (first) addJournal(s, 'Au bureau, un dossier de moins', `Eugénie a noté dans la marge de « ${words[0].word} » : ${words[0].note}`, 'bureau')
  return { gems, first, words }
}
