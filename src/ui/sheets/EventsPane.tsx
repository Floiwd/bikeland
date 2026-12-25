import { STAR_LEVEL } from '../../game/events'
import * as sim from '../../game/sim'
import { Bookings, Contracts } from './Progression'
import { useEngine } from '../context'
import { icon } from '../format'
import { Races } from '../content/Races'
import { Stars } from '../content/Stars'

/** Agenda : groupes qui réservent, courses, visites de stars. */
export function EventsPane() {
  const e = useEngine()
  const s = e.state
  const lvl = sim.parkLevel(s)
  return (
    <>
      <Contracts />
      <Bookings />
      <Races engine={e} />
      <h3 className="section" data-at="stars">Riders stars</h3>
      {lvl < STAR_LEVEL && <p className="muted"><img className="inline" src={icon('cadenas')} alt="" /> Les stars commencent à venir au niveau {STAR_LEVEL}. Une bonne réputation et des pistes amusantes les attirent.</p>}
      <Stars engine={e} />
    </>
  )
}
