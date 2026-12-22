// Le titre que l'équipe donne au joueur, à la fin d'une activité.
import { craftGoal, craftWon } from '../../game/content/crafts'
import type { PlayId } from '../../game/content/played'
import type { GameState } from '../../game/state'
import { fr } from './text'

export function Craft({ s, id, good }: { s: GameState; id: PlayId; good: number }) {
  const won = craftWon(s, id, good)
  return won
    ? <p className="descent-title craft">{fr(`Nouveau titre : « ${won.title} »`)}<small>{fr(won.line)}</small></p>
    : <p className="muted small">{fr(craftGoal(s, id))}</p>
}
