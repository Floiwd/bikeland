// Le carnet de Dérailleur : une fois par jour, on s'occupe de la mascotte. Bien la comprendre l'attache plus vite, et elle apprend des tours.
import type { GameState } from '../state'
import { SECRET, SECRET_GEMS, secretPages, type SecretPage } from './dogSecret'
import { drawDay } from './returning'
import { addJournal } from './state'

export type Care = 'jouer' | 'nourrir' | 'caresser' | 'promener'
export const CARES: { id: Care; label: string; img: string; mood: string; good: string[]; other: string }[] = [
  { id: 'jouer', label: 'Lancer la balle', img: 'balle', mood: 'Il fixe la balle, puis toi, puis la balle.', good: ['Vingt-deux lancers. Il en demande vingt-trois.', 'Il l’a rattrapée au vol. Trois riders ont applaudi, un quatrième a perdu sa trajectoire.', 'La balle est tombée dans le bac de lavage. Dérailleur aussi, une seconde plus tard.'], other: 'Il ramène la balle par politesse. Il pensait à autre chose.' },
  { id: 'nourrir', label: 'Remplir la gamelle', img: 'gamelle', mood: 'Il est assis à côté de sa gamelle, comme devant une vitrine.', good: ['Vide en neuf secondes. Il vérifie dessous, au cas où.', 'Il a mangé, puis il a posé la gamelle sur tes pieds.', 'Il a tout fini, y compris l’étiquette du sac.'], other: 'Il goûte du bout des dents. Le snack est passé avant toi.' },
  { id: 'caresser', label: 'Lui faire un câlin', img: 'calin', mood: 'Tête sur les pattes, grands yeux. Il a dû rater un virage.', good: ['Il a soupiré si fort que la caisse a levé la tête.', 'Il s’est endormi sur ta chaussure. Tu as annulé ta réunion.', 'Dix minutes de câlin. La file de la navette attendait son tour.'], other: 'Il accepte deux caresses, puis regarde ostensiblement ailleurs.' },
  { id: 'promener', label: 'Faire le tour du parc', img: 'laisse', mood: 'Il a la laisse dans la gueule et tourne en rond devant la porte.', good: ['Tour complet, huit connaissances saluées, un écureuil sermonné.', 'Il t’a montré un raccourci. Il y avait un sandwich au bout.', 'Il a inspecté chaque virage. Avis favorable, sauf pour le troisième.'], other: 'Il avance de dix mètres, s’assoit, et te regarde faire le tour.' },
]
export interface Trick { at: number; name: string; img: string; text: string }
export const TRICKS: Trick[] = [
  { at: 3, name: 'Donner la patte', img: 'patte', text: 'Il la donne à tout le monde, et surtout à ceux qui mangent.' },
  { at: 8, name: 'Rapporter les gants', img: 'gant', text: 'Il rapporte tous les gants perdus. Certains n’étaient pas encore perdus.' },
  { at: 15, name: 'Porter le casque', img: 'casque', text: 'Il refuse de sortir sans. Trois adolescents, honteux, sont allés chercher le leur.' },
  { at: 24, name: 'Sauter les bosses', img: 'saut', text: 'Il passe la table sans élan. Les juges lui ont donné neuf et demi : il a mangé le dixième.' },
  { at: 35, name: 'Secouriste', img: 'secours', text: 'Il apporte les pansements avant même que les riders tombent. C’est un peu vexant.' },
  { at: 48, name: 'Donner l’arrivée', img: 'drapeau', text: 'Il agite le drapeau à damier au bon moment, une fois sur deux.' },
  { at: 62, name: 'Voyager en remorque', img: 'remorque', text: 'Il monte dans la remorque, met ses lunettes et attend qu’on pédale.' },
  { at: 80, name: 'Tenir sur une planche', img: 'planche', text: 'Personne ne le lui a appris. Il a regardé les autres et il a haussé les épaules.' },
]
export const TRICK_GEMS = 5
export const GOOD_CARE = 2 // points de complicité quand on a compris ce qu'il voulait, 1 sinon

const num = (s: GameState, key: string) => {
  const v = s.content.counters['chien:' + key]
  return Number.isFinite(v) ? v : 0
}
export const hasDog = (s: GameState) => !!s.content.flags.mascotte
export const dogBond = (s: GameState) => num(s, 'lien')
export const learned = (s: GameState) => TRICKS.filter((t) => t.at <= dogBond(s))
export const secretsRead = (s: GameState) => Math.min(num(s, 'secret'), SECRET.length)
export const caredToday = (s: GameState) => num(s, 'jour') === s.totalDays
/** Son envie du jour : elle change chaque matin, sans suivre un ordre qu'on pourrait apprendre par cœur. */
export const dogMood = (s: GameState) => {
  const x = Math.sin(drawDay(s) * 78.233) * 43758.5453
  return CARES[Math.floor((x - Math.floor(x)) * CARES.length)]
}
export function careDog(s: GameState, id: Care): { text: string; right: boolean; trick?: Trick; page?: SecretPage; gems?: number } | null {
  const care = CARES.find((c) => c.id === id)
  if (!care || !hasDog(s) || caredToday(s)) return null
  const right = dogMood(s).id === id
  const before = dogBond(s)
  s.content.counters['chien:jour'] = s.totalDays
  s.content.counters['chien:lien'] = before + (right ? GOOD_CARE : 1)
  const trick = TRICKS.find((t) => t.at > before && t.at <= dogBond(s))
  if (trick) {
    s.gems += TRICK_GEMS
    addJournal(s, `Dérailleur a appris un tour : ${trick.name.charAt(0).toLowerCase()}${trick.name.slice(1)}`, trick.text, 'chien/' + trick.img)
  }
  // après le huitième tour, son secret, un chapitre à la fois (une vieille sauvegarde très complice les rattrape un par un)
  const read = Math.min(num(s, 'secret'), SECRET.length), page = !trick && secretPages(dogBond(s)) > read ? SECRET[read] : undefined
  const gems = page ? (read === SECRET.length - 1 ? TRICK_GEMS : SECRET_GEMS) : 0
  if (page) {
    s.content.counters['chien:secret'] = read + 1
    s.gems += gems
    addJournal(s, `Le secret de Dérailleur : ${page.title.charAt(0).toLowerCase()}${page.title.slice(1)}`, page.text, 'chien/' + page.img)
  }
  return { page, gems, text: right ? care.good[s.totalDays % care.good.length] : care.other, right, trick }
}

/** Dérailleur se présente une fois à tout le monde, sans attendre le hasard. */
export function scheduleDog(s: GameState) {
  const c = s.content
  if (s.totalDays < 6 || c.flags['chien-annonce'] || c.seen.chien !== undefined || c.dilemma === 'chien' || c.dilemmaNext === 'chien') return
  c.flags['chien-annonce'] = true
  c.followUps.push({ id: 'chien', day: s.totalDays + 1 })
}
