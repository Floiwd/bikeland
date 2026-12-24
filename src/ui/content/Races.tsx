// Compétitions : choix du format et de la piste, championnat, parrainage et résultats.
import { Buy } from '../common/Buy'
import { useState } from 'react'
import { PISTES } from '../../game/data'
import type { GameState } from '../../game/state'
import type { Engine } from '../../game/engine'
import { COMPET_LEVEL, COMPET_TIERS } from '../../game/events'
import { proFace } from '../../game/content/autographs'
import { FORMATS, PROS, SPONSOR_COST, courseFit, formatOf, formatOpen, nextFormat, raceAllowed, standings } from '../../game/content/races'
import { POSTERS, tierWord } from '../../game/content/racePosters'
import { crownWords } from '../../game/content/crowns'
import { favourites } from '../../game/content/pronos'
import { markLabel, recordBoard } from '../../game/content/records'
import { parkTeam, teamRider } from '../../game/content/team'
import { Coach } from './Coach'
import { Prono } from './Prono'
import * as sim from '../../game/sim'
import { eur, icon } from '../format'
import { Face } from './Face'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

const pct = (n: number) => `${Math.round(n * 100)} %`

/** Format qui va le mieux aux pistes ouvertes : celui que la fiche propose d'abord. */
const bestFormat = (s: GameState) => {
  const fit = (id: string) => Math.max(-1, ...PISTES.filter((p) => !raceAllowed(s, p.id, id)).map((p) => courseFit(s, p.id, id)))
  return FORMATS.filter((x) => formatOpen(s, x)).map((x) => ({ id: x.id, fit: fit(x.id) })).reduce((a, b) => (b.fit > a.fit ? b : a)).id
}

export function Races({ engine: e }: { engine: Engine }) {
  const s = e.state
  const lvl = sim.parkLevel(s)
  const [format, setFormat] = useState<string>(() => bestFormat(s))
  const [picked, setPick] = useState('')
  const [choosing, setChoosing] = useState(false)
  if (lvl < COMPET_LEVEL) return (
    <>
      <h3 className="section" data-at="courses">Compétitions</h3>
      <p className="muted"><img className="inline" src={icon('cadenas')} alt="" /> Se débloque au niveau {COMPET_LEVEL}.</p>
    </>
  )
  const f = formatOf(format)
  const soon = nextFormat(s)
  const formats = FORMATS.filter((x) => formatOpen(s, x))
  const ok = PISTES.filter((p) => !raceAllowed(s, p.id, format)).sort((a, b) => courseFit(s, b.id, format) - courseFit(s, a.id, format))
  const pick = ok.some((p) => p.id === picked) ? picked : ok[0]?.id ?? ''
  const c = s.competition && !s.competition.done ? s.competition : null
  const cd = sim.competCooldown(s)
  const champ = s.content.championship
  const table = standings(s)
  const team = parkTeam(s)
  const board = recordBoard(s)
  return (
    <>
      <h3 className="section" data-at="courses">Compétitions</h3>
      {c ? (<>
        <div className="compet-card on">
          <b>{formatOf(c.format).name}, {COMPET_TIERS[c.tier].name.toLowerCase()}, sur {PISTES.find((p) => p.id === c.pisteId)?.name}</b>
          <span className="muted">{sim.competToday(s) ? 'C’est aujourd’hui ! Essais des pros à 10 h, finale en direct à 14 h 30, podium à 16 h.' : 'Prévue demain.'} Gains des sponsors estimés : {fr(eur(sim.competPrize(s)))}.</span>
        </div>
        <Prono engine={e} />
      </>) : cd > 0 ? (
        <p className="muted">Les équipes récupèrent : prochaine course possible dans {cd} jour{cd > 1 ? 's' : ''}.</p>
      ) : (
        <>
          <div className={'chips' + (formats.length > 8 ? ' race-lines' : '')}>
            {formats.map((x) => <button key={x.id} className={'pick' + (x.id === format ? ' on' : '')} onClick={() => setFormat(x.id)}>{x.name}</button>)}
          </div>
          <section className="poster">
            <img src={contentImg('histoires/' + POSTERS[f.id][0])} alt="" />
            <div>
              <h4>{f.name}</h4>
              <p>{fr(f.desc)}</p>
              <p className="poster-says">{fr(`« ${POSTERS[f.id][1]} »`)} <span className="muted">Le speaker</span></p>
            </div>
            <p className="poster-foot"><b>Tracé idéal :</b> {f.tip}. Les sponsors paieront mieux.</p>
            <div className="poster-pros"><b>À suivre :</b>{favourites(s, f.id).slice(0, 3).map((p) => <span key={p.name}><Face name={p.name} />{p.name.split(' ')[0]}</span>)}</div>
          </section>
          {soon && <p className="muted small">{fr(`Nouveau format dans ${soon.left} course${soon.left > 1 ? 's' : ''}.`)}</p>}
          {ok.length === 0 ? <p className="event-box">{f.lit ? 'Il te faut une piste éclairée, bleue, rouge ou noire.' : `Il te faut une piste ${f.levels.join(', ').replace(/, (?=[a-z]+$)/, ' ou ')} ouverte.`}</p> : (
            <>
              <div className="chips">
                {ok.map((p) => (
                  <button key={p.id} className={'pick' + (pick === p.id ? ' on' : '')} onClick={() => setPick(p.id)}>
                    <span className={'dot ' + p.level} />{p.name} · adaptée à {pct(courseFit(s, p.id, format))}
                  </button>
                ))}
              </div>
              {COMPET_TIERS.map((t, i) => (
                <div className="manager" key={t.name}>
                  <img src={icon('competition')} alt="" />
                  <p className="grow"><b>{t.name}</b><br /><span className="muted">{t.pros} pros · points ×{i + 1} · {lvl < t.level ? `niveau ${t.level}` : `gains ×${String(t.prize).replace('.', ',')}`}</span>{lvl >= t.level && <span className="small tier-word">{fr(tierWord(i, s.totalDays))}</span>}</p>
                  {!pick || lvl < t.level ? <button className="btn gold" disabled>{eur(t.cost)}</button> : <Buy tone="gold" cost={t.cost} onBuy={() => e.organizeCompetition(pick, i, format)} />}
                </div>
              ))}
            </>
          )}
        </>
      )}

      <h3 className="section">L’équipe du parc</h3>
      {team.length === 0 ? <p className="muted">Termine l’histoire d’un rider star : il ou elle courra ensuite sous tes couleurs.</p> : (
        <ul className="pros">
          {team.map((p) => (
            <li key={p.id}>
              <img className="team-face" src={contentImg('portraits/' + p.id)} alt="" />
              <div className="grow"><b>{p.name}</b><span className="muted">{p.note}</span>
                <span className="skills"><i className="flow">Flow {p.skill.flow}</i><i className="saut">Sauts {p.skill.saut}</i><i className="technique">Technique {p.skill.technique}</i></span></div>
            </li>
          ))}
        </ul>
      )}

      <h3 className="section">Championnat, saison {s.year}</h3>
      {table.length === 0 ? <p className="muted">Aucune course cette saison. Le premier au classement en octobre sera sacré champion du parc.</p> : (
        <ol className="standings">
          {table.slice(0, 5).map((x, i) => (
            <li key={x.name} className={x.name === champ.sponsored || teamRider(x.name) ? 'mine' : ''}><b>{i + 1}</b><Face name={x.name} /><span className="grow">{x.name}</span><span>{x.points} pts</span></li>
          ))}
        </ol>
      )}
      {champ.sponsored ? (
        <Coach engine={e} />
      ) : !choosing ? (
        <button className="btn ghost wide" onClick={() => setChoosing(true)}>Parrainer un coureur · {eur(SPONSOR_COST)}</button>
      ) : (
        <ul className="pros">
          {PROS.map((p) => (
            <li key={p.name}>
              <img className="team-face" src={contentImg(proFace(p.name)!)} alt="" loading="lazy" />
              <div className="grow"><b>{p.name}</b><span className="muted">{p.from}, {p.note}</span>
                <span className="skills"><i className="flow">Flow {p.skill.flow}</i><i className="saut">Sauts {p.skill.saut}</i><i className="technique">Technique {p.skill.technique}</i></span></div>
              <Buy cost={SPONSOR_COST} onBuy={() => { if (s.money < SPONSOR_COST) return; e.sponsorPro(p.name); setChoosing(false) }} />
            </li>
          ))}
        </ul>
      )}
      {champ.results.length > 0 && (
        <details className="help">
          <summary>Derniers résultats</summary>
          {champ.results.slice(0, 6).map((r, i) => <p key={i}><b>{r.format}, {r.piste}</b> (saison {r.year})<br />1. {r.podium[0]} · 2. {r.podium[1]} · 3. {r.podium[2]}{r.story && <><br /><span className="muted">{r.story}</span></>}</p>)}
        </details>
      )}
      {board.length > 0 && (
        <details className="help">
          <summary>Records des pistes</summary>
          {board.map((x) => (
            <p key={x.piste.id}><b>{x.piste.name}</b>
              {x.marks.map((m) => <span key={m.format}><br />{formatOf(m.format).name} : <b>{markLabel(m.format, m.value)}</b>, {m.name} (saison {m.year})</span>)}
            </p>
          ))}
        </details>
      )}
      {champ.palmares.length > 0 && (
        <details className="help">
          <summary>Palmarès</summary>
          {champ.palmares.map((r, i) => <p key={i}>{r.park && r.park > 1 ? `Parc n° ${r.park}, saison` : 'Saison'} {r.year} : <b>{r.name}</b>, {r.points} points{r.sponsored ? ', sous tes couleurs' : ''}{crownWords(r.name) && <><br /><span className="muted">{fr(`« ${crownWords(r.name)} »`)}</span></>}</p>)}
        </details>
      )}
    </>
  )
}
