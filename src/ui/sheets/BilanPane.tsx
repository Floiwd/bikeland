import { MONTHS, SEASON_DAYS, WEATHER } from '../../game/data'
import { seasonTheme } from '../../game/content/seasons'
import * as sim from '../../game/sim'
import { useEngine } from '../context'
import { icon, eur, WEATHER_ICON } from '../format'
import { Woes } from './Progression'
import { PBar } from '../common/PBar'
import { contentImg } from '../content/img'
import { fr } from '../content/text'
import { Dog } from '../content/Dog'
import { Duel } from '../content/Duel'
import { Gazette } from '../content/Gazette'
import { Guestbook } from '../content/Guestbook'
import { Journal } from '../content/Journal'

export function BilanPane() {
  const e = useEngine()
  const s = e.state
  const d = s.lastDay
  const hist = s.history.slice(-14)
  const max = Math.max(1, ...hist.map((h) => h.revenue))
  const ev = sim.eventDef(s)
  const theme = seasonTheme(s)
  return (
    <>
      <div className="season"><span className="muted">Jour {s.day}/{SEASON_DAYS}</span><PBar v={s.day / SEASON_DAYS} /></div>
      <div className="weather-row">
        <div><img src={icon(WEATHER_ICON[s.weather])} alt="" /><span>Aujourd’hui<br /><b>{WEATHER[s.weather].name}</b></span></div>
        <div><img src={icon(WEATHER_ICON[s.forecast])} alt="" /><span>Demain<br /><b>{WEATHER[s.forecast].name}</b></span></div>
      </div>
      {theme && <p className="event-box"><b>{theme.name}</b> · {theme.effect} toute la saison</p>}
      {ev && (
        <div className={'event-box' + (ev.scene ? ' with-scene' : '')}>
          {ev.scene && <img src={contentImg('histoires/' + ev.scene)} alt="" />}
          <p><b>{ev.name}</b> · {fr(ev.desc)}</p>
        </div>
      )}
      <Duel s={s} />
      <Dog engine={e} />
      <Woes />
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
          {hist.map((h, k) => (
            <div key={h.day} title={`J${h.day} : ${eur(h.revenue)}`}><i style={{ height: `${(h.revenue / max) * 100}%` }} /><span>{k % 2 === (hist.length - 1) % 2 ? h.day : ''}</span></div>
          ))}
        </div>
      )}
      <p className="muted">Attractivité : <b>{sim.attractiveness(s)}</b> · Satisfaction : <b>{Math.round(s.reputation)} %</b> · Record : <b>{eur(s.stats.bestDay)}</b></p>
      <Gazette s={s} />
      <Guestbook s={s} />
      <Journal s={s} />
    </>
  )
}
