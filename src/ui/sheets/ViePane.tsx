// Onglet « Vie » : tout ce qui se raconte au parc, à part des chiffres du bilan.
import { useEngine } from '../context'
import { contentImg } from '../content/img'
import { Crew } from '../content/Crew'
import { Dog } from '../content/Dog'
import { Duel } from '../content/Duel'
import { FormerParks } from '../content/FormerParks'
import { Gazette } from '../content/Gazette'
import { Guestbook } from '../content/Guestbook'
import { Guide } from '../content/Guide'
import { Journal } from '../content/Journal'
import { Sighting } from '../content/Sighting'
import { FAUNA_LEVEL } from '../../game/content/animals'
import { parkLevel } from '../../game/sim'
import { hasDog } from '../../game/content/dog'
import { duel } from '../../game/content/duel'

export function ViePane() {
  const e = useEngine()
  const s = e.state
  const c = s.content
  const empty = !hasDog(s) && parkLevel(s) < FAUNA_LEVEL && !duel(s) && !c.gazette.length && !c.guestbook.length && !c.journal.length && !c.yearbook.length
  return (
    <>
      <Duel s={s} />
      <Dog engine={e} />
      <Sighting s={s} />
      <Guide s={s} />
      {empty && <div className="event-box with-scene calm"><img src={contentImg('histoires/carnet')} alt="" /><p><b>Une page blanche</b> · Les premières histoires du parc s’écriront ici : avis des visiteurs, gazette, rencontres.</p></div>}
      <Crew engine={e} />
      <Gazette s={s} />
      <FormerParks s={s} />
      <Guestbook s={s} />
      <Journal s={s} />
    </>
  )
}
