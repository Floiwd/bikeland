// Le résultat du jour de chaque activité de bâtiment : combien de bonnes réponses sur trois.
import type { GameState } from '../state'

export const NOTE = { atelier: 'diagnostic-jour', snack: 'coup-de-feu-jour', secours: 'secours-jour', photo: 'cliche-jour', lavage: 'boue-jour', musee: 'frise-jour', pumptrack: 'pump-jour' }
export type PlayId = keyof typeof NOTE
export const keepNote = (s: GameState, id: PlayId, good: number) => { s.content.counters['note:' + id] = good }
export function playedNote(s: GameState, id: PlayId): number | null {
  const good = s.content.counters['note:' + id]
  return s.content.counters[NOTE[id]] === s.totalDays && Number.isFinite(good) ? good : null
}
