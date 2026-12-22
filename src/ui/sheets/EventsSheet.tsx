import { useState } from 'react'
import { PISTES } from '../../game/data'
import { COMPET_LEVEL, COMPET_PISTE_OK, COMPET_TIERS, STARS, STAR_LEVEL, STAR_PERK } from '../../game/events'
import * as sim from '../../game/sim'
import { useEngine } from '../context'
import { ART, icon, eur } from '../format'
import { Sheet } from '../common/Sheet'
import { StarStory } from '../content/StarStory'

export function EventsSheet({ onClose }: { onClose: () => void }) {
  const e = useEngine()
  const s = e.state
  const lvl = sim.parkLevel(s)
  const eligible = PISTES.filter((p) => s.pistes[p.id].open && COMPET_PISTE_OK.includes(p.level))
  const [pick, setPick] = useState(eligible[eligible.length - 1]?.id ?? '')
  const c = s.competition && !s.competition.done ? s.competition : null
  const cd = sim.competCooldown(s)
  return (
    <Sheet title="Courses et stars" sub="Organise des compétitions, accueille les riders stars." img={icon('competition')} onClose={onClose}>
      <h3 className="section">Compétitions</h3>
      {lvl < COMPET_LEVEL ? (
        <p className="muted"><img className="inline" src={icon('cadenas')} alt="" /> Se débloque au niveau {COMPET_LEVEL}.</p>
      ) : c ? (
        <div className="compet-card on">
          <b>{COMPET_TIERS[c.tier].name} sur {PISTES.find((p) => p.id === c.pisteId)?.name}</b>
          <span className="muted">{sim.competToday(s) ? 'C’est aujourd’hui ! Départ des pros à 10 h, podium à 16 h.' : 'Prévue demain.'} Gains des sponsors estimés : {eur(sim.competPrize(s))}.</span>
        </div>
      ) : (
        <>
          <p className="muted">Une course attire du monde (billets spectateurs en plus), et les sponsors paient selon le fun de la piste : soigne tes combos !{cd > 0 && ` Prochaine course possible dans ${cd} jour(s).`}</p>
          {eligible.length === 0 ? <p className="muted">Ouvre une piste bleue, rouge ou noire.</p> : (
            <div className="chips">
              {eligible.map((p) => (
                <button key={p.id} className={'pick' + (pick === p.id ? ' on' : '')} onClick={() => setPick(p.id)}>
                  <span className={'dot ' + p.level} />{p.name} · fun {sim.pisteFun(s, p.id)}
                </button>
              ))}
            </div>
          )}
          {COMPET_TIERS.map((t, i) => (
            <div className="manager" key={t.name}>
              <img src={icon('competition')} alt="" />
              <p className="grow"><b>{t.name}</b><br /><span className="muted">{t.pros} pros · gains ×{String(t.prize).replace('.', ',')} · {lvl < t.level ? `niveau ${t.level}` : 'disponible'}</span></p>
              <button className="btn gold" disabled={!pick || lvl < t.level || cd > 0 || s.money < t.cost} onClick={() => e.organizeCompetition(pick, i)}>{eur(t.cost)}</button>
            </div>
          ))}
        </>
      )}
      <h3 className="section">Riders stars</h3>
      {lvl < STAR_LEVEL && <p className="muted"><img className="inline" src={icon('cadenas')} alt="" /> Les stars commencent à venir au niveau {STAR_LEVEL}. Une bonne réputation et des pistes amusantes les attirent.</p>}
      <div className="stars">
        {STARS.map((st) => {
          const info = s.stars[st.id]
          const here = s.starToday === st.id
          return (
            <div key={st.id} className={'star-card' + (info ? '' : ' unknown') + (here ? ' here' : '')}>
              <img src={`${ART}${st.file}`} alt="" />
              <div className="grow">
                <b>{info || here ? st.name : '???'}</b>
                <span className="muted">{info || here ? `${st.bio} · ${STAR_PERK[st.id].text}` : 'Pas encore venue au parc'}</span>
                {info?.review && <i>« {info.review} »</i>}
                {info && <span className="muted small">{info.visits} visite{info.visits > 1 ? 's' : ''}</span>}
                <StarStory engine={e} id={st.id} name={st.name} />
              </div>
              {here && <span className="here-tag">Au parc</span>}
            </div>
          )
        })}
      </div>
    </Sheet>
  )
}
