// Dédicaces : chaque coureur qui monte sur le podium signe une carte et laisse un mot au parc.
import type { GameState } from '../state'
import { addJournal } from './state'

export interface Autograph { id: string; name: string; note: string } // id : nom du portrait dans art/coureurs
export const AUTOGRAPHS: Autograph[] = [
  { id: 'noa', name: 'Noa Lambert', note: 'Signé à 16 h 04, comme prévu.' },
  { id: 'jules', name: 'Jules Ferrand', note: 'Aujourd’hui c’était tout. Demain, on verra pour rien.' },
  { id: 'ines', name: 'Inès Caron', note: 'Vos rochers sont très polis. Je leur ai dit bonjour un par un.' },
  { id: 'sam', name: 'Sam Okafor', note: 'Désolé pour la pédale. Et pour l’autre pédale.' },
  { id: 'lou', name: 'Lou Garnier', note: 'La tache en bas à droite, c’est votre deuxième virage. Je vous le rends.' },
  { id: 'matteo', name: 'Matteo Bruni', note: 'Très beau parc. Je l’ai vu un peu vite.' },
  { id: 'ava', name: 'Ava Lindqvist', note: 'Votre ligne d’arrivée penche de deux centimètres. J’aime bien.' },
  { id: 'kenji', name: 'Kenji Mori', note: 'La figure n’a pas encore de nom. Vous pouvez choisir.' },
  { id: 'rafa', name: 'Rafa Ortiz', note: 'Je n’ai pas lâché. Le feutre non plus, il est resté collé.' },
  { id: 'elsa', name: 'Elsa Brun', note: 'J’ai donné un prénom à chaque virage. Le troisième s’appelle Gérard.' },
  { id: 'tom', name: 'Tom Ricard', note: 'Départ parfait. Le reste aussi, pour une fois.' },
  { id: 'maya', name: 'Maya Petit', note: 'Ma première dédicace ! Est-ce que je signe devant ou derrière ?' },
  { id: 'bjorn', name: 'Björn Halvorsen', note: 'Bon parc. Un peu sec.' },
  { id: 'zelie', name: 'Zélie Moreau', note: 'Votre forêt chante juste. Le refrain est dans le grand virage.' },
  { id: 'dario', name: 'Dario Conti', note: 'À la dame au manteau rouge : oui, c’est vous que je saluais.' },
  { id: 'naomi', name: 'Naomi Clarke', note: 'Un pneu d’avance suffit. Le reste, c’est du gaspillage.' },
  { id: 'pablo', name: 'Pablo Reyes', note: 'Je suis parti dernier. La vue était magnifique, il y avait tout le monde.' },
  { id: 'solene', name: 'Solène Dubois', note: 'J’ai resserré trois boulons de votre podium. De rien.' },
]
export const SIGN_GEMS = 2

/** Nombre de podiums de ce coureur chez nous depuis sa première dédicace. */
export const signed = (s: GameState, id: string): number => {
  const v = s.content.counters['dedicace:' + id]
  return Number.isFinite(v) ? v : 0
}
export const autographs = (s: GameState) => AUTOGRAPHS.filter((a) => signed(s, a.id) > 0)
export const proFace = (name: string) => {
  const a = AUTOGRAPHS.find((x) => x.name === name)
  return a && 'coureurs/' + a.id
}

/** Après la remise des prix : les nouveaux venus sur le podium signent leur carte. Une seule annonce, quel que soit leur nombre. */
export function signPodium(s: GameState, podium: string[]) {
  const fresh: Autograph[] = []
  for (const name of podium) {
    const a = AUTOGRAPHS.find((x) => x.name === name)
    if (!a) continue
    if (!signed(s, a.id)) fresh.push(a)
    s.content.counters['dedicace:' + a.id] = signed(s, a.id) + 1
  }
  if (!fresh.length) return
  const gems = fresh.length * SIGN_GEMS
  s.gems += gems
  const first = fresh[0]
  const others = fresh.slice(1).map((x) => x.name).join(' et ')
  const title = `Carte signée : ${first.name}`
  s.news.push({ title, text: `« ${first.note} »${others && ` ${others} aussi ${fresh.length > 2 ? 'ont' : 'a'} signé.`} Album, page Dédicaces : +${gems} gemmes.`, img: 'coureurs/' + first.id })
  addJournal(s, title, `« ${first.note} »`, 'coureurs/' + first.id)
}
