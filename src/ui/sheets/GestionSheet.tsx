import { monthGoalReady } from '../../game/content/monthGoals'
import { roundsReady } from '../../game/content/rounds'
import { ployOf } from '../../game/content/ploys'
import { useEffect, useRef } from 'react'
import { MONTHS } from '../../game/data'
import * as sim from '../../game/sim'
import { useEngine } from '../context'
import { icon } from '../format'
import { alerts } from '../alerts'
import { storiesReady } from '../../game/content/stories'
import { Sheet } from '../common/Sheet'
import { Tabs } from '../common/Tabs'
import { closePanel, setTab, usePanel, type GestionTab } from '../panels'
import { FluxPane } from './FluxPane'
import { ForfaitsPane } from './ForfaitsPane'
import { BilanPane } from './BilanPane'
import { ViePane } from './ViePane'
import { hasDog, caredToday } from '../../game/content/dog'
import { preparing, programReady } from '../../game/content/festival'
import { hosting } from '../../game/content/hosting'
import { lessonWaiting } from '../../game/content/pupils'
import { claimWaiting } from '../../game/content/monitors'
import { EventsPane } from './EventsPane'

const TABS: { id: GestionTab; label: string; ic: string; Pane: () => React.ReactNode }[] = [
  { id: 'flux', label: 'Flux', ic: 'riders', Pane: FluxPane },
  { id: 'forfaits', label: 'Forfaits', ic: 'forfait', Pane: ForfaitsPane },
  { id: 'courses', label: 'Agenda', ic: 'calendrier', Pane: EventsPane },
  { id: 'vie', label: 'Vie', ic: 'sat-bon', Pane: ViePane },
  { id: 'bilan', label: 'Bilan', ic: 'bilan', Pane: BilanPane },
]

export function GestionSheet() {
  const s = useEngine().state
  const { tab, at } = usePanel()
  const waiting = Number(roundsReady(s)) + Number(hasDog(s) && !caredToday(s)) + Number(lessonWaiting(s) || claimWaiting(s)) + Number(!!hosting(s)?.scene) + Number(preparing(s) && !programReady(s)) + Number(ployOf(s)?.picked === null) // ce qui attend un geste dans Vie
  // la pastille « Gestion » de la barre du bas se retrouve sur l'onglet concerné
  const badges: Partial<Record<GestionTab, number>> = { flux: alerts(s).filter((a) => a.level === 'urgent').length, courses: storiesReady(s), vie: waiting, bilan: Number(monthGoalReady(s)) }
  const { Pane } = TABS.find((t) => t.id === tab)!
  const top = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const body = top.current?.parentElement
    const goal = at && body?.querySelector<HTMLElement>(`[data-at="${at}"]`)
    body?.scrollTo(0, goal ? goal.getBoundingClientRect().top - body.getBoundingClientRect().top + body.scrollTop - 8 : 0)
  }, [tab, at])
  return (
    <Sheet title="Gestion du parc" sub={`Saison ${s.year} · ${MONTHS[sim.monthIndex(s)]} · jour ${s.day}`} img={icon('gerant')} onClose={closePanel}
      tabs={<Tabs items={TABS.map((t) => ({ ...t, badge: badges[t.id] }))} value={tab} onChange={setTab} />}>
      <div ref={top} />
      <Pane />
    </Sheet>
  )
}
