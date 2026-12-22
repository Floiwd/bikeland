// Onglet « Vie » : tout ce qui se raconte au parc, à part des chiffres du bilan.
import { Fragment, useState } from 'react'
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
import { FAUNA_LEVEL, sighting } from '../../game/content/animals'
import { parkLevel } from '../../game/sim'
import { caredToday, hasDog } from '../../game/content/dog'
import { inspection, unmasked } from '../../game/content/guide'
import { duel } from '../../game/content/duel'

export function ViePane() {
  const e = useEngine()
  const s = e.state
  const c = s.content
  // ce qui attend un geste aujourd'hui passe devant ; l'ordre ne bouge plus tant que l'onglet reste ouvert
  const [order] = useState(() => {
    const todo = { guide: inspection(s) && !unmasked(s), chien: hasDog(s) && !caredToday(s), animal: !!sighting(s), duel: true }
    return [...(['guide', 'chien', 'animal', 'duel'] as const)].sort((a, b) => Number(todo[b]) - Number(todo[a]))
  })
  const empty = !hasDog(s) && parkLevel(s) < FAUNA_LEVEL && !duel(s) && !c.gazette.length && !c.guestbook.length && !c.journal.length && !c.yearbook.length
  const cards = { duel: <Duel s={s} />, chien: <Dog engine={e} />, animal: <Sighting s={s} />, guide: <Guide s={s} /> }
  return (
    <>
      {order.map((k) => <Fragment key={k}>{cards[k]}</Fragment>)}
      {empty && <div className="event-box with-scene calm"><img src={contentImg('histoires/carnet')} alt="" /><p><b>Une page blanche</b> · Les premières histoires du parc s’écriront ici : avis des visiteurs, gazette, rencontres.</p></div>}
      <Crew engine={e} />
      <Gazette s={s} />
      <FormerParks s={s} />
      <Guestbook s={s} />
      <Journal s={s} />
    </>
  )
}
