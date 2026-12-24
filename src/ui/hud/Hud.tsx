import { LEVEL_XP, MONTHS, OPEN_MIN, WEATHER, levelOf } from '../../game/data'
import { STARS } from '../../game/events'
import * as sim from '../../game/sim'
import { haptic } from '../haptics'
import { useEngine } from '../context'
import { WEATHER_ICON, clock, icon, satIcon } from '../format'
import { openPanel } from '../panels'
import { MoneyChip } from './MoneyChip'

export function Hud() {
  const e = useEngine()
  const s = e.state
  const lvl = levelOf(s.xp)
  const lo = LEVEL_XP[lvl - 1] ?? 0
  const hi = LEVEL_XP[lvl] ?? lo + 1
  const pct = Math.min(1, (s.xp - lo) / (hi - lo))
  const day = Math.min(1, Math.max(0, (s.time - OPEN_MIN) / (sim.closeMin(s) - OPEN_MIN)))
  const ev = sim.eventDef(s)
  const go = (f: () => void) => () => { haptic('light'); f() }
  return (
    <header className="hud">
      <div className="hud-row">
        <button className="level" onClick={go(() => openPanel('objectifs'))} aria-label={`Niveau ${lvl}, ${Math.round(pct * 100)} % vers le suivant`}
          style={{ background: `conic-gradient(var(--accent) ${pct * 360}deg, rgba(40, 24, 6, .55) 0)` }}>
          <span>{lvl}</span>
        </button>
        <MoneyChip money={s.money} />
        <button className="chip gems" aria-label={`${s.gems} gemmes`} onClick={go(() => openPanel('gestion', 'forfaits', 'gemmes'))}><img src={icon('gemme')} alt="" />{s.gems}</button>
      </div>
      <div className="hud-row small">
        <button className="chip day" onClick={go(() => openPanel('gestion', 'bilan'))} aria-label={`${WEATHER[s.weather].name}, ${MONTHS[sim.monthIndex(s)]}, jour ${s.day}, ${clock(s.time)}`}>
          <img src={icon(sim.isNight(s) ? 'nuit' : WEATHER_ICON[s.weather])} alt="" />
          <span className="day-txt">J{s.day} · {clock(s.time)}<i className="day-bar"><i style={{ width: `${day * 100}%` }} /></i></span>
        </button>
        <button className="chip" onClick={go(() => openPanel('gestion', 'flux'))} aria-label={`${sim.visitors(s)} riders au parc, satisfaction ${Math.round(s.reputation)} %`}>
          <img src={satIcon(s.reputation)} alt="" />{Math.round(s.reputation)} %
          <img src={icon('riders')} alt="" />{sim.visitors(s)}
        </button>
        <div className="chip speed" role="group" aria-label="Vitesse du jeu">
          <button className={e.paused ? 'on' : ''} aria-label={e.paused ? 'Reprendre' : 'Mettre en pause'} aria-pressed={e.paused} onClick={go(() => e.setPaused(!e.paused))}>
            <i className={e.paused ? 'ic-play' : 'ic-pause'} />
          </button>
          <button aria-label={`Vitesse ×${e.speed}, changer`} onClick={go(() => { if (e.paused) e.setPaused(false); else e.setSpeed(e.speed === 1 ? 2 : e.speed === 2 ? 4 : 1) })}>×{e.speed}</button>
        </div>
      </div>
      <div className="hud-tags">
        {e.paused && <div className="tagchip pause">Jeu en pause</div>}
        {sim.competToday(s) && <button className="tagchip compet" onClick={go(() => openPanel('gestion', 'courses'))}>Jour de course !</button>}
        {s.starToday && <button className="tagchip star" onClick={go(() => e.findStar())}>Star : {STARS.find((x) => x.id === s.starToday)?.name}</button>}
        {ev && <button className="tagchip event" onClick={go(() => e.retellEvent())}>{ev.name}</button>}
        {s.boost > 0 && <div className="tagchip boost">Campagne pub · {s.boost} j</div>}
      </div>
    </header>
  )
}
