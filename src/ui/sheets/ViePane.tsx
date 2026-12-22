// Onglet « Vie » : tout ce qui se raconte au parc, à part des chiffres du bilan.
import { Fragment, useState } from 'react'
import { useEngine } from '../context'
import { contentImg } from '../content/img'
import { Crew } from '../content/Crew'
import { Dog } from '../content/Dog'
import { Games } from '../content/Games'
import { Duel } from '../content/Duel'
import { Hosting } from '../content/Hosting'
import { SkyCard } from '../content/Sky'
import { LeapCard } from '../content/Leap'
import { EncoreCard } from '../content/Encore'
import { Mystery } from '../content/Mystery'
import { Trips } from '../content/Trips'
import { Treasure } from '../content/Treasure'
import { Feats } from '../content/Feats'
import { FormerParks } from '../content/FormerParks'
import { Gazette } from '../content/Gazette'
import { Guestbook } from '../content/Guestbook'
import { Guide } from '../content/Guide'
import { Epilogues } from '../content/Letters'
import { Journal } from '../content/Journal'
import { Party } from '../content/Party'
import { Pupils } from '../content/Pupils'
import { Rounds } from '../content/Rounds'
import { Sighting } from '../content/Sighting'
import { FAUNA_LEVEL, sighting } from '../../game/content/animals'
import { parkLevel } from '../../game/sim'
import { caredToday, hasDog } from '../../game/content/dog'
import { inspection, unmasked } from '../../game/content/guide'
import { currentPupil, lessonWaiting, lessonsDone } from '../../game/content/pupils'
import { freshParty, preparing, programReady } from '../../game/content/festival'
import { hasMap, riddle, treasureDone } from '../../game/content/treasure'
import { attempt, featsOpen } from '../../game/content/feats'
import { readyToGo, tripsOpen } from '../../game/content/trips'
import { duel } from '../../game/content/duel'
import { skyOpen, skyWait } from '../../game/content/sky'
import { leapOpen, leapWait } from '../../game/content/leap'
import { encoreOpen, encoreWait } from '../../game/content/encore'
import { hosting } from '../../game/content/hosting'
import { casesClosed, openCase } from '../../game/content/mystery'

export function ViePane() {
  const e = useEngine()
  const s = e.state
  const c = s.content
  // ce qui attend un geste aujourd'hui passe devant ; l'ordre ne bouge plus tant que l'onglet reste ouvert
  const [order] = useState(() => {
    const todo = { star: !!hosting(s)?.scene, enquete: !!openCase(s), fete: (preparing(s) && !programReady(s)) || freshParty(s)?.day === s.totalDays, guide: inspection(s) && !unmasked(s), chien: hasDog(s) && !caredToday(s), eleve: lessonWaiting(s), tresor: !!riddle(s), animal: !!sighting(s), duel: true, record: !!attempt(s), voyage: readyToGo(s) }
    return [...(['fete', 'guide', 'star', 'enquete', 'eleve', 'chien', 'tresor', 'animal', 'duel', 'voyage', 'record'] as const)].sort((a, b) => Number(todo[b]) - Number(todo[a]))
  })
  const empty = !hasDog(s) && parkLevel(s) < FAUNA_LEVEL && !currentPupil(s) && !lessonsDone(s) && !preparing(s) && !freshParty(s) && !hasMap(s) && !duel(s) && !hosting(s) && !openCase(s) && !casesClosed(s) && !featsOpen(s) && !tripsOpen(s) && !c.gazette.length && !c.guestbook.length && !c.journal.length && !c.yearbook.length
  const cards = { star: <Hosting engine={e} />, enquete: <Mystery engine={e} />, fete: <Party engine={e} />, duel: <Duel engine={e} />, chien: <Dog engine={e} />, tresor: <Treasure engine={e} />, animal: <Sighting s={s} />, guide: <Guide s={s} />, eleve: <Pupils engine={e} />, record: <Feats engine={e} />, voyage: <Trips engine={e} /> }
  return (
    <>
      <Rounds engine={e} />
      <Games engine={e} />
      {skyOpen(s) && !skyWait(s) && <SkyCard engine={e} />}
      {leapOpen(s) && !leapWait(s) && <LeapCard engine={e} />}
      {encoreOpen(s) && !encoreWait(s) && <EncoreCard engine={e} />}
      {order.map((k) => <Fragment key={k}>{cards[k]}</Fragment>)}
      {empty && <div className="event-box with-scene calm"><img src={contentImg('histoires/carnet')} alt="" /><p><b>Une page blanche</b> · Les premières histoires du parc s’écriront ici : avis des visiteurs, gazette, rencontres.</p></div>}
      <Crew engine={e} />
      <Gazette engine={e} />
      <FormerParks s={s} />
      <Guestbook s={s} />
      <Epilogues s={s} />
      <Journal s={s} />
    </>
  )
}
