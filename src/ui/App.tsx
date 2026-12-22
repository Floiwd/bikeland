import { useState } from 'react'
import { LEVEL_XP, MONTHS, WEATHER, levelOf } from '../game/data'
import { claimable } from '../game/objectives'
import { STARS } from '../game/events'
import { CHRONICLE_LEVEL, chronicleReady } from '../game/content/chronicles'
import { storiesReady } from '../game/content/stories'
import * as sim from '../game/sim'
import { useEngine } from './context'
import { icon, eur, clock, WEATHER_ICON, satIcon } from './format'
import { GameCanvas } from './GameCanvas'
import { NavBtn } from './hud/NavBtn'
import { MoneyChip } from './hud/MoneyChip'
import { Toast, ComboPop, Banner } from './hud/Notifications'
import { DayEnd } from './hud/DayEnd'
import { ElementWheel } from './sheets/ElementWheel'
import { BuildingSheet } from './sheets/BuildingSheet'
import { LotSheet, ConstruireSheet } from './sheets/LotSheet'
import { PisteSheet, PistesSheet } from './sheets/PistesSheet'
import { ForfaitsSheet } from './sheets/ForfaitsSheet'
import { BilanSheet } from './sheets/BilanSheet'
import { ObjectifsSheet } from './sheets/ObjectifsSheet'
import { EventsSheet } from './sheets/EventsSheet'
import { MenuSheet } from './sheets/MenuSheet'
import { Decision } from './content/Decision'

export type Panel = null | 'construire' | 'pistes' | 'forfaits' | 'bilan' | 'objectifs' | 'menu' | 'events'

export default function App() {
  const e = useEngine()
  const s = e.state
  const [panel, setPanel] = useState<Panel>(null)
  const sel = e.selection
  const open = (p: Panel) => { e.select(null); setPanel(panel === p ? null : p) }
  const close = () => setPanel(null)
  const lvl = levelOf(s.xp)
  const lo = LEVEL_XP[lvl - 1] ?? 0
  const hi = LEVEL_XP[lvl] ?? lo + 1
  const pct = Math.min(1, (s.xp - lo) / (hi - lo))
  const ev = sim.eventDef(s)
  const nObj = claimable(s) + (s.daily?.done && !s.daily.claimed ? 1 : 0) + (lvl >= CHRONICLE_LEVEL && chronicleReady(s) ? 1 : 0)

  return (
    <div className="app">
      <GameCanvas />

      <header className="hud">
        <div className="hud-row">
          <MoneyChip money={s.money} />
          <button className="chip gems" onClick={() => open('forfaits')}><img src={icon('gemme')} alt="" />{s.gems}</button>
          <button className="level" onClick={() => open('objectifs')} aria-label={`Niveau ${lvl}`}
            style={{ background: `conic-gradient(var(--accent) ${pct * 360}deg, rgba(255,255,255,.35) 0)` }}>
            <span>{lvl}</span>
          </button>
        </div>
        <div className="hud-row small">
          <div className="chip"><img src={icon(WEATHER_ICON[s.weather])} alt={WEATHER[s.weather].name} />{MONTHS[sim.monthIndex(s)]} · J{s.day}</div>
          <div className="chip"><img src={icon('horloge')} alt="" />{clock(s.time)}</div>
          <div className="chip"><img src={satIcon(s.reputation)} alt="Satisfaction" />{Math.round(s.reputation)} %</div>
          <div className="chip"><img src={icon('riders')} alt="Riders" />{s.riders.length}</div>
          <button className="chip speed" onClick={() => e.setSpeed(e.speed === 1 ? 2 : e.speed === 2 ? 4 : 1)}>×{e.speed}</button>
        </div>
        {(ev || s.boost > 0 || sim.competToday(s) || s.starToday) && (
          <div className="hud-row small">
            {sim.competToday(s) && <div className="tagchip compet">Jour de course !</div>}
            {s.starToday && <div className="tagchip star">Star : {STARS.find((x) => x.id === s.starToday)?.name}</div>}
            {ev && <div className="tagchip event">{ev.name}</div>}
            {s.boost > 0 && <div className="tagchip boost">Campagne pub · {s.boost} j</div>}
          </div>
        )}
      </header>

      <nav className="bar">
        <NavBtn ic="construire" label="Construire" on={panel === 'construire'} onClick={() => open('construire')} />
        <NavBtn ic="pistes" label="Pistes" on={panel === 'pistes'} onClick={() => open('pistes')} />
        <NavBtn ic="forfait" label="Forfaits" on={panel === 'forfaits'} onClick={() => open('forfaits')} />
        <NavBtn ic="competition" label="Courses" on={panel === 'events'} onClick={() => open('events')} badge={(s.starToday && s.stars[s.starToday]?.day === s.totalDays ? 1 : 0) + storiesReady(s)} />
        <NavBtn ic="bilan" label="Bilan" on={panel === 'bilan'} onClick={() => open('bilan')} />
        <NavBtn ic="objectifs" label="Objectifs" on={panel === 'objectifs'} onClick={() => open('objectifs')} badge={nObj} />
        <NavBtn ic="menu" label="Menu" on={panel === 'menu'} onClick={() => open('menu')} />
      </nav>

      {sel?.type === 'slot' && <ElementWheel sel={sel} />}
      {sel?.type === 'building' && <BuildingSheet id={sel.id} />}
      {sel?.type === 'piste' && <PisteSheet id={sel.pisteId} />}
      {sel?.type === 'lot' && <LotSheet id={sel.lotId} />}
      {!sel && panel === 'construire' && <ConstruireSheet onClose={close} />}
      {!sel && panel === 'pistes' && <PistesSheet onClose={close} />}
      {!sel && panel === 'forfaits' && <ForfaitsSheet onClose={close} />}
      {!sel && panel === 'bilan' && <BilanSheet onClose={close} />}
      {!sel && panel === 'events' && <EventsSheet onClose={close} />}
      {!sel && panel === 'objectifs' && <ObjectifsSheet onClose={close} />}
      {!sel && panel === 'menu' && <MenuSheet onClose={close} />}

      {s.dayOver > 0 && s.lastDay && <DayEnd />}

      {e.welcome && (
        <div className="modal">
          <div className="card">
            <img className="card-ico" src={icon('gerant')} alt="" />
            <h2>Bon retour !</h2>
            <p>Pendant ton absence ({Math.round(e.welcome.seconds / 60)} min), tes gérants ont encaissé</p>
            <p className="big">{eur(e.welcome.gain)}</p>
            <button className="btn gold wide" onClick={() => e.dismissWelcome()}>Récupérer</button>
          </div>
        </div>
      )}

      <Decision engine={e} hidden={!!sel || !!panel || s.dayOver > 0} />
      <ComboPop />
      <Banner />
      <Toast />
    </div>
  )
}
