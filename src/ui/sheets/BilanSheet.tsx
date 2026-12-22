import { MONTHS, SEASON_DAYS, WEATHER } from '../../game/data'
import * as sim from '../../game/sim'
import { useEngine } from '../context'
import { icon, eur, WEATHER_ICON } from '../format'
import { Sheet } from '../common/Sheet'
import { Guestbook } from '../content/Guestbook'
import { Journal } from '../content/Journal'
import { PBar } from '../common/PBar'

export function BilanSheet({ onClose }: { onClose: () => void }) {
  const e = useEngine()
  const s = e.state
  const d = s.lastDay
  const hist = s.history.slice(-14)
  const max = Math.max(1, ...hist.map((h) => h.revenue))
  const ev = sim.eventDef(s)
  return (
    <Sheet title="Bilan" sub={`Saison ${s.year} · ${MONTHS[sim.monthIndex(s)]}`} img={icon('bilan')} onClose={onClose}>
      <div className="season"><span className="muted">Jour {s.day}/{SEASON_DAYS}</span><PBar v={s.day / SEASON_DAYS} /></div>
      <div className="weather-row">
        <div><img src={icon(WEATHER_ICON[s.weather])} alt="" /><span>Aujourd’hui<br /><b>{WEATHER[s.weather].name}</b></span></div>
        <div><img src={icon(WEATHER_ICON[s.forecast])} alt="" /><span>Demain<br /><b>{WEATHER[s.forecast].name}</b></span></div>
      </div>
      {ev && <p className="event-box"><b>{ev.name}</b> · {ev.desc}</p>}
      <table className="stats">
        <tbody>
          <tr><th></th><th>Aujourd’hui</th><th>Hier</th></tr>
          <tr><td>Riders</td><td>{s.today.riders}</td><td>{d?.riders ?? '–'}</td></tr>
          <tr><td>Forfaits</td><td>{eur(s.today.forfaits)}</td><td>{d ? eur(d.forfaits) : '–'}</td></tr>
          <tr><td>Services</td><td>{eur(s.today.services)}</td><td>{d ? eur(d.services) : '–'}</td></tr>
          <tr><td>Perdu (coffres pleins)</td><td>{eur(s.today.lost)}</td><td>{d ? eur(d.lost) : '–'}</td></tr>
        </tbody>
      </table>
      {hist.length > 0 && (
        <div className="chart" aria-label="Recette des derniers jours">
          {hist.map((h) => (
            <div key={h.day} title={`J${h.day} : ${eur(h.revenue)}`}><i style={{ height: `${(h.revenue / max) * 100}%` }} /><span>{h.day}</span></div>
          ))}
        </div>
      )}
      <p className="muted">Attractivité : <b>{sim.attractiveness(s)}</b> · Satisfaction : <b>{Math.round(s.reputation)} %</b> · Record : <b>{eur(s.stats.bestDay)}</b></p>
      <Guestbook s={s} />
      <Journal s={s} />
    </Sheet>
  )
}
