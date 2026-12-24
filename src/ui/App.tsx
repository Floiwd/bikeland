import './textsize'
import './ghostclick'
import { APP_ICON } from './format'
import { useEngine } from './context'
import { GameCanvas } from './GameCanvas'
import { closePanel, usePanel } from './panels'
import { Hud } from './hud/Hud'
import { MiniMap } from './hud/MiniMap'
import { NavBar } from './hud/NavBar'
import { Tracker } from './hud/Tracker'
import { Banner, ComboPop, Toast } from './hud/Notifications'
import { DayEnd } from './hud/DayEnd'
import { LevelUp } from './hud/LevelUp'
import { Welcome } from './hud/Welcome'
import { Tutorial, useTutorial } from './hud/Tutorial'
import { ElementWheel } from './sheets/ElementWheel'
import { ElementSheet } from './sheets/ElementSheet'
import { BuildingSheet } from './sheets/BuildingSheet'
import { ConstruireSheet, LotSheet } from './sheets/LotSheet'
import { PisteSheet, PistesSheet } from './sheets/PistesSheet'
import { GestionSheet } from './sheets/GestionSheet'
import { ObjectifsSheet } from './sheets/ObjectifsSheet'
import { MenuSheet } from './sheets/MenuSheet'
import { HuntBar } from './content/Treasure'
import { RaceBar } from './content/RaceBar'
import { isLive } from '../game/content/raceLive'
import { Asking } from './content/Asking'
import { LittleNote } from './content/LittleNote'
import { Tailored } from './content/Tailored'
import { Descent } from './content/Descent'
import { Orders } from './content/Orders'
import { Mud } from './content/Mud'
import { Photos } from './content/Photos'
import { Timeline } from './content/Timeline'
import { Pump } from './content/Pump'
import { Sky } from './content/Sky'
import { Leap } from './content/Leap'
import { Encore } from './content/Encore'
import { Tidy } from './content/Tidy'
import { Parcel } from './content/Parcel'
import { Freewheel } from './content/Freewheel'
import { Repairs } from './content/Repairs'
import { Decision } from './content/Decision'

export default function App() {
  const e = useEngine()
  const s = e.state
  const { panel } = usePanel()
  const sel = e.selection
  const free = !sel && !panel
  const teaching = useTutorial()

  return (
    <div className="app">
      <GameCanvas />
      <Hud />
      {free && !teaching && <MiniMap />}
      {free && !teaching && s.dayOver <= 0 && (e.hunting ? <HuntBar engine={e} /> : isLive(s) ? <RaceBar engine={e} /> : <Tracker />)}
      <NavBar />

      {sel?.type === 'slot' && (s.pistes[sel.pisteId].slots[sel.slot] && !sel.replace ? <ElementSheet key={sel.pisteId} pisteId={sel.pisteId} slot={sel.slot} /> : <ElementWheel sel={sel} />)}
      {sel?.type === 'building' && <BuildingSheet id={sel.id} />}
      {sel?.type === 'piste' && <PisteSheet id={sel.pisteId} />}
      {sel?.type === 'lot' && <LotSheet key={sel.lotId} id={sel.lotId} want={sel.want} />}
      {!sel && panel === 'construire' && <ConstruireSheet onClose={closePanel} />}
      {!sel && panel === 'pistes' && <PistesSheet onClose={closePanel} />}
      {!sel && panel === 'gestion' && <GestionSheet />}
      {!sel && panel === 'objectifs' && <ObjectifsSheet onClose={closePanel} />}
      {!sel && panel === 'menu' && <MenuSheet onClose={closePanel} />}

      {free && s.dayOver > 0 && s.lastDay && <DayEnd />}
      <Decision engine={e} hidden={!free || teaching || s.dayOver > 0} />
      {s.dayOver <= 0 && <Asking engine={e} />}
      {s.dayOver <= 0 && <LittleNote engine={e} />}
      {s.dayOver <= 0 && <Tailored engine={e} />}
      {s.dayOver <= 0 && <Descent engine={e} />}
      {s.dayOver <= 0 && <Repairs engine={e} />}
      {s.dayOver <= 0 && <Orders engine={e} />}
      {s.dayOver <= 0 && <Photos engine={e} />}
      {s.dayOver <= 0 && <Timeline engine={e} />}
      {s.dayOver <= 0 && <Pump engine={e} />}
      {s.dayOver <= 0 && <Sky engine={e} />}
      {s.dayOver <= 0 && <Leap engine={e} />}
      {s.dayOver <= 0 && <Encore engine={e} />}
      {s.dayOver <= 0 && <Tidy engine={e} />}
      {s.dayOver <= 0 && <Parcel engine={e} />}
      {s.dayOver <= 0 && <Freewheel engine={e} />}
      {s.dayOver <= 0 && <Mud engine={e} />}
      <Tutorial />
      {free && s.dayOver <= 0 && !e.welcome && e.levelUp && <LevelUp up={e.levelUp} />}
      <Welcome />

      <ComboPop />
      <Banner />
      <Toast />
      <div className="rotate"><img src={APP_ICON} alt="" /><b>Tourne ton téléphone</b><span>BikeLand se joue en portrait.</span></div>
    </div>
  )
}
