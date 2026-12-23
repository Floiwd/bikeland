import { useState } from 'react'
import { earners } from '../flow'
import { goTo } from '../goto'
import { BUILDINGS, MONTHS, SEASON_DAYS, WEATHER } from '../../game/data'
import { seasonTheme } from '../../game/content/seasons'
import * as sim from '../../game/sim'
import { useEngine } from '../context'
import { icon, eur, sprite, WEATHER_ICON } from '../format'
import { Woes } from './Progression'
import { PBar } from '../common/PBar'
import { contentImg } from '../content/img'
import { bulletin } from '../../game/content/bulletin'
import { eventEffects } from '../../game/content/eventEffects'
import { monthTale } from '../../game/content/months'
import { MONTH_GEMS, daysLeft, monthGoal } from '../../game/content/monthGoals'
import { Reasons } from '../content/Reasons'
import { fr } from '../content/text'

/** Ce que chaque bâtiment a encaissé, du plus au moins rentable. */
function Earners() {
  const e = useEngine()
  const s = e.state
  const [all, setAll] = useState(false)
  const yesterday = !!s.lastDay
  const list = earners(s)
  const total = list.reduce((a, x) => a + x.sum, 0)
  const tills = sim.fullTills(s, 0)
  const waiting = tills.reduce((a, id) => a + s.buildings[id].pending, 0)
  const shown = all ? list : list.slice(0, 5)
  return (
    <>
      {waiting >= 1 && (
        <div className="manager">
          <img src={icon('argent')} alt="" />
          <p className="grow"><b>{eur(waiting)} dans les coffres</b><br /><span className="muted">{tills.length > 1 ? `${tills.length} bâtiments sans gérant` : BUILDINGS[tills[0]].name}</span></p>
          <button className="btn gold" onClick={() => e.collectAll()}>Récolter</button>
        </div>
      )}
      {total < 1 ? <p className="muted">Rien d’encaissé pour l’instant : les premiers riders arrivent.</p> : (
        <>
          <p className="muted small">{yesterday ? 'Recette d’hier' : 'Recette du jour'}, bâtiment par bâtiment. Touche une ligne pour l’améliorer.</p>
          <ul className="rows">
            {shown.map(({ id, sum }) => (
              <li key={id}>
                <button className="row-btn" onClick={() => goTo(e, { to: 'building', id })}>
                  <img src={sprite(id)} alt="" />
                  <span className="grow">
                    <span className="split"><b>{id === 'caisse' ? 'Caisse (forfaits)' : BUILDINGS[id].name}</b><em>{eur(sum)}</em></span>
                    <PBar v={sum / list[0].sum} />
                    <span className="muted">{Math.round((sum / total) * 100)} % de la recette</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {list.length > 5 && <button className="btn ghost wide" onClick={() => setAll(!all)}>{all ? 'Voir moins' : `Voir les ${list.length} bâtiments`}</button>}
        </>
      )}
    </>
  )
}

export function BilanPane() {
  const e = useEngine()
  const s = e.state
  const d = s.lastDay
  const hist = s.history.slice(-14)
  const max = Math.max(1, ...hist.map((h) => h.revenue))
  const ev = sim.eventDef(s)
  const theme = seasonTheme(s)
  const sky = bulletin(s)
  const month = monthTale(s)
  const project = monthGoal(s)
  const left = daysLeft(s)
  return (
    <>
      <div className="season"><span className="muted">Jour {s.day}/{SEASON_DAYS}</span><PBar v={s.day / SEASON_DAYS} /></div>
      <div className="weather-row">
        <div><img src={icon(WEATHER_ICON[s.weather])} alt="" /><span>Aujourd’hui<br /><b>{WEATHER[s.weather].name}</b></span></div>
        <div><img src={icon(WEATHER_ICON[s.forecast])} alt="" /><span>Demain<br /><b>{WEATHER[s.forecast].name}</b></span></div>
      </div>
      <div className="event-box calm with-scene">
        <img src={contentImg(sky.img)} alt="" />
        <p><b>{sky.name}</b>, {sky.about}<br />{fr(`« ${sky.line} »`)}</p>
      </div>
      <div className="event-box calm with-scene">
        <img src={contentImg(month.img)} alt="" />
        <p><b>{month.name}</b> · {fr(month.text)}<br /><b>{fr(month.pull)}</b></p>
      </div>
      {project && (
        <div className={'project' + (project.paid ? ' paid' : '')}>
          <div className="grow">
            <b>Projet du mois : {fr(project.name)}</b>
            <span>{fr(project.paid ? project.done : project.why)}</span>
            {!project.paid && <><span className="muted">{fr(project.ask)}</span><PBar v={project.value / project.goal} /></>}
            <span className="muted">{project.paid ? 'Réussi. Le prochain arrive avec le mois suivant.' : `${project.value.toLocaleString('fr-FR')} / ${project.goal.toLocaleString('fr-FR')} · ${left > 1 ? `encore ${left} jours` : 'dernier jour'} · ${MONTH_GEMS} gemmes`}</span>
          </div>
          {project.reached && !project.paid && <button className="btn gold" onClick={() => e.claimMonth()}>Prendre</button>}
        </div>
      )}
      {theme && <p className="event-box"><b>{theme.name}</b> · {theme.effect} toute la saison</p>}
      {ev && (
        <div className={'event-box' + (ev.scene ? ' with-scene' : '')}>
          {ev.scene && <img src={contentImg('histoires/' + ev.scene)} alt="" />}
          <p><b>{ev.name}</b> · {fr(ev.desc)}{eventEffects(ev) && <><br /><b>{fr(eventEffects(ev))}</b></>}</p>
        </div>
      )}
      <Reasons s={s} />
      <Woes />
      <h3 className="section" data-at="argent">D’où vient l’argent</h3>
      <Earners />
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
      <p className="muted">Attractivité : <b>{sim.attractiveness(s)}</b> · Satisfaction : <b>{Math.round(s.reputation)} %</b> · Record : <b>{eur(s.stats.bestDay)}</b></p>
    </>
  )
}
