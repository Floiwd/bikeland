import { STARS, STAR_LEVEL, STAR_PERK } from '../../game/events'
import * as sim from '../../game/sim'
import { useEngine } from '../context'
import { ART, icon } from '../format'
import { Sheet } from '../common/Sheet'
import { Races } from '../content/Races'
import { StarStory } from '../content/StarStory'

export function EventsSheet({ onClose }: { onClose: () => void }) {
  const e = useEngine()
  const s = e.state
  const lvl = sim.parkLevel(s)
  return (
    <Sheet title="Courses et stars" sub="Organise des compétitions, accueille les riders stars." img={icon('competition')} onClose={onClose}>
      <Races engine={e} />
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
