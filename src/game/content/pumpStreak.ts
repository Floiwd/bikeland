// La plus longue série de creux réussis au pumptrack, d'un jour à l'autre, et Capucine qui ne supporte pas de la perdre.
import type { GameState } from '../state'
import { addJournal } from './state'

const num = (s: GameState, k: string) => { const v = s.content.counters['pump-' + k]; return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0 }
export const streak = (s: GameState) => num(s, 'serie')
export const bestStreak = (s: GameState) => num(s, 'record')
/** Les séries de Capucine, onze ans, championne : elle en annonce une plus longue à chaque fois qu'on la bat. */
export const CAPUCINE: { at: number; gems: number; dare: string; beaten: string }[] = [
  { at: 10, gems: 3, dare: 'Moi, j’ai fait dix creux de suite. En mangeant une pomme. Bats ça !', beaten: 'Dix ? Pff. La pomme me gênait. Je recommence sans pomme.' },
  { at: 18, gems: 3, dare: 'Sans pomme : dix-huit. Trois tours entiers. J’ai même fait coucou à papa.', beaten: 'C’est papa qui m’a déconcentrée. Il a fait coucou aussi.' },
  { at: 30, gems: 5, dare: 'Trente ! Et j’ai dormi au milieu. Dans mon lit, mais la série compte toujours.', beaten: 'Trente et quelques ? Tu as dormi aussi ? C’est de la triche. Non ? Bon.' },
  { at: 54, gems: 5, dare: 'Cinquante-quatre. J’ai perdu ma dent à cinquante-trois. Je n’ai pas arrêté.', beaten: 'Je te donne la dent. Mais juste en prêt. Je la reprends quand je te bats.' },
  { at: 100, gems: 10, dare: 'Cent. Personne ne peut faire cent. Même moi, je n’ai pas fait cent. Chut.', beaten: 'CENT ! J’ai tout compté ! Quand j’aurai mon parc, tu pourras y travailler. Au balai.' },
]
/** La prochaine série à battre, ou rien quand Capucine n'a plus d'argument. */
export const nextDare = (s: GameState) => CAPUCINE[num(s, 'capucine')] ?? null
export interface StreakNews { now: number; best: number; record: boolean; beaten: (typeof CAPUCINE)[number] | null }
/** Ajoute une partie : les creux 1 à `total`, réussis s'ils sont dans `hits`. */
export function addStreak(s: GameState, hits: number[], total: number): StreakNews {
  const before = bestStreak(s)
  let now = streak(s), best = before
  for (let n = 1; n <= total; n++) {
    now = hits.includes(n) ? now + 1 : 0
    best = Math.max(best, now)
  }
  s.content.counters['pump-serie'] = now
  s.content.counters['pump-record'] = best
  const dare = nextDare(s), beaten = dare && best >= dare.at ? dare : null
  if (beaten) {
    s.content.counters['pump-capucine'] = num(s, 'capucine') + 1
    s.gems += beaten.gems
    addJournal(s, `${beaten.at} creux de suite`, `Capucine : « ${beaten.beaten} »`, 'portraits/star8')
  }
  return { now, best, record: best > before, beaten }
}
