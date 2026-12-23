// Le facteur des cartes postales.
import { parkLevel, worldLevels } from '../sim'
import type { GameState } from '../state'
import { CARD_EVERY, CARD_FROM, CARD_GEMS, CARD_LEVEL, FIRST_CARDS, PENPALS, POSTCARDS, cardSays, cardsFrom, num, penName } from './postcards'
import { addJournal } from './state'

/** Chaque matin : une carte de temps en temps, de la montagne qui a le moins écrit. */
export function tickPostcards(s: GameState, levels = worldLevels()) {
  if (parkLevel(s) < CARD_LEVEL || s.totalDays < Math.max(CARD_FROM, num(s, 'carte-postale'))) return
  const ready = PENPALS.filter((w) => cardsFrom(s, w) < (levels[w] ? POSTCARDS[w].length : FIRST_CARDS)).sort((a, b) => cardsFrom(s, a) - cardsFrom(s, b))
  if (!ready.length) return
  const w = ready[0], n = cardsFrom(s, w), card = POSTCARDS[w][n], c = s.content.counters
  c['carte-postale:' + w] = n + 1
  c['carte-postale'] = s.totalDays + CARD_EVERY
  s.gems += CARD_GEMS
  s.news.push({ title: `Une carte de ${penName(w)}`, text: cardSays(card), img: 'histoires/' + card.img })
  addJournal(s, `${penName(w)} : ${card.title}`, cardSays(card), 'histoires/' + card.img)
}
