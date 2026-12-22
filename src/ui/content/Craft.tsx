// Le titre que l'équipe donne au joueur, à la fin d'une activité.
import { HARD, HARD_FROM, craftGoal, craftRank, craftWon, hardOpen, worth } from '../../game/content/crafts'
import type { PlayId } from '../../game/content/played'
import type { GameState } from '../../game/state'
import { haptic } from '../haptics'
import { fr } from './text'

export function Craft({ s, id, good, hard = false }: { s: GameState; id: PlayId; good: number; hard?: boolean }) {
  const won = craftWon(s, id, worth(good, hard))
  return won
    ? <p className="descent-title craft">{fr(`Nouveau titre : « ${won.title} »`)}<small>{fr(won.line)}</small>{HARD[id] && craftRank(s, id) === HARD_FROM && <small>{fr('Une version corsée t’attend sur la fiche du bâtiment.')}</small>}</p>
    : <p className="muted small">{fr(craftGoal(s, id))}</p>
}

/** Le bouton de la version corsée, sur la fiche du bâtiment. */
export function Hard({ s, id, onOpen }: { s: GameState; id: PlayId; onOpen: () => void }) {
  if (!hardOpen(s, id)) return null
  return (
    <div className="hard">
      <p className="muted small">{fr(`Version corsée : ${HARD[id]}. Mêmes gemmes, mais chaque réussite compte double pour ton titre.`)}</p>
      <button className="btn ghost" onClick={() => { haptic('light'); onOpen() }}>Version corsée</button>
    </div>
  )
}
