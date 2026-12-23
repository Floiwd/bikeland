import { claimable } from '../../game/objectives'
import { CHRONICLE_LEVEL, chronicleReady } from '../../game/content/chronicles'
import { albumsReady } from '../../game/content/album'
import { monthGoalReady } from '../../game/content/monthGoals'
import { storiesReady } from '../../game/content/stories'
import * as sim from '../../game/sim'
import { trophiesReady } from '../../game/progress'
import { useEngine } from '../context'
import { alerts } from '../alerts'
import { togglePanel, usePanel, type Panel } from '../panels'
import { NavBtn } from './NavBtn'

export function NavBar() {
  const s = useEngine().state
  const { panel } = usePanel()
  const sel = useEngine().selection
  const nObj = claimable(s) + (s.daily?.done && !s.daily.claimed ? 1 : 0) + trophiesReady(s) + albumsReady(s) + (sim.parkLevel(s) >= CHRONICLE_LEVEL && chronicleReady(s) ? 1 : 0)
  const urgent = alerts(s).filter((a) => a.level === 'urgent').length
  const items: [NonNullable<Panel>, string, string, number][] = [
    ['construire', 'construire', 'Construire', 0],
    ['pistes', 'pistes', 'Pistes', 0],
    ['gestion', 'gerant', 'Gestion', urgent + storiesReady(s) + Number(monthGoalReady(s))],
    ['objectifs', 'objectifs', 'Objectifs', nObj],
    ['menu', 'menu', 'Menu', 0],
  ]
  return (
    <nav className="bar" aria-label="Menu principal">
      {items.map(([id, ic, label, badge]) => <NavBtn key={id} ic={ic} label={label} on={!sel && panel === id} badge={badge} onClick={() => togglePanel(id)} />)}
    </nav>
  )
}
