// La carte de tournée : les tampons du moment, et l'histoire que l'équipe garde pour elle.
import { TOUR, TOUR_GEMS, tourCard, tourRead, toursDone } from '../../game/content/tour'
import type { Engine } from '../../game/engine'
import { Stamps } from './Stamps'

export function Tour({ engine: e }: { engine: Engine }) {
  const s = e.state
  return <Stamps title="Ta carte de tournée" card={tourCard(s)} read={tourRead(s)} total={TOUR.length} tale="Le secret de l’équipe"
    note={`Une activité sans faute, un tampon. Carte pleine : +${TOUR_GEMS} gemmes${toursDone(s) < TOUR.length ? ', et un secret de l’équipe' : ''}.`} />
}
