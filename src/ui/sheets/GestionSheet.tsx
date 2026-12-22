import { useEffect, useRef } from 'react'
import { MONTHS } from '../../game/data'
import * as sim from '../../game/sim'
import { haptic } from '../haptics'
import { useEngine } from '../context'
import { icon } from '../format'
import { Sheet } from '../common/Sheet'
import { closePanel, setTab, usePanel, type GestionTab } from '../panels'
import { FluxPane } from './FluxPane'
import { ForfaitsPane } from './ForfaitsPane'
import { BilanPane } from './BilanPane'
import { EventsPane } from './EventsPane'

const TABS: { id: GestionTab; label: string; ic: string; Pane: () => React.ReactNode }[] = [
  { id: 'flux', label: 'Flux', ic: 'riders', Pane: FluxPane },
  { id: 'forfaits', label: 'Forfaits', ic: 'forfait', Pane: ForfaitsPane },
  { id: 'courses', label: 'Courses', ic: 'competition', Pane: EventsPane },
  { id: 'bilan', label: 'Bilan', ic: 'bilan', Pane: BilanPane },
]

export function GestionSheet() {
  const s = useEngine().state
  const { tab } = usePanel()
  const { Pane } = TABS.find((t) => t.id === tab)!
  const top = useRef<HTMLDivElement>(null)
  useEffect(() => { top.current?.parentElement?.scrollTo(0, 0) }, [tab])
  return (
    <Sheet title="Gestion du parc" sub={`Saison ${s.year} · ${MONTHS[sim.monthIndex(s)]} · jour ${s.day}`} img={icon('gerant')} onClose={closePanel}
      tabs={
        <div className="tabs" role="tablist">
          {TABS.map((t) => (
            <button key={t.id} role="tab" aria-selected={t.id === tab} className={t.id === tab ? 'on' : ''} onClick={() => { haptic('light'); setTab(t.id) }}>
              <img src={icon(t.ic)} alt="" />{t.label}
            </button>
          ))}
        </div>
      }>
      <div ref={top} />
      <Pane />
    </Sheet>
  )
}
