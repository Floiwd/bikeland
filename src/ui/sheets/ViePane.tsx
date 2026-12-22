// Onglet « Vie » : tout ce qui se raconte au parc, à part des chiffres du bilan.
import { Fragment, useState } from 'react'
import { useEngine } from '../context'
import { contentImg } from '../content/img'
import { Capsule } from '../content/Capsule'
import { Crew } from '../content/Crew'
import { Dog } from '../content/Dog'
import { Games } from '../content/Games'
import { Outings } from '../content/Outings'
import { Puzzles } from '../content/Puzzles'
import { FreewheelCall } from '../content/Freewheel'
import { Duel } from '../content/Duel'
import { Hosting } from '../content/Hosting'
import { Mystery } from '../content/Mystery'
import { Trips } from '../content/Trips'
import { Treasure } from '../content/Treasure'
import { Feats } from '../content/Feats'
import { FormerParks } from '../content/FormerParks'
import { Gazette } from '../content/Gazette'
import { Guestbook } from '../content/Guestbook'
import { Guide } from '../content/Guide'
import { Epilogues } from '../content/Letters'
import { SchoolReport } from '../content/SchoolReport'
import { Storybook } from '../content/Storybook'
import { Journal } from '../content/Journal'
import { Monitors } from '../content/Monitors'
import { Party } from '../content/Party'
import { Pupils } from '../content/Pupils'
import { Rounds } from '../content/Rounds'
import { Sighting } from '../content/Sighting'
import { FAUNA_LEVEL, sighting } from '../../game/content/animals'
import { parkLevel } from '../../game/sim'
import { caredToday, hasDog } from '../../game/content/dog'
import { inspection, unmasked } from '../../game/content/guide'
import { claimWaiting } from '../../game/content/monitors'
import { currentPupil, lessonWaiting, lessonsDone } from '../../game/content/pupils'
import { freshParty, preparing, programReady } from '../../game/content/festival'
import { hasMap, riddle, treasureDone } from '../../game/content/treasure'
import { attempt, featsOpen } from '../../game/content/feats'
import { readyToGo, tripsOpen } from '../../game/content/trips'
import { duel } from '../../game/content/duel'
import { SecretSanta } from '../content/SecretSanta'
import { hosting } from '../../game/content/hosting'
import { formerParks } from '../../game/content/heirs'
import { invited } from '../../game/content/visits'
import { casesClosed, openCase } from '../../game/content/mystery'

export function ViePane() {
  const e = useEngine()
  const s = e.state
  const c = s.content
  // ce qui attend un geste aujourd'hui passe devant ; l'ordre ne bouge plus tant que l'onglet reste ouvert
  const [order] = useState(() => {
    const todo = { star: !!hosting(s)?.scene, enquete: !!openCase(s), fete: (preparing(s) && !programReady(s)) || freshParty(s)?.day === s.totalDays, guide: inspection(s) && !unmasked(s), chien: hasDog(s) && !caredToday(s), eleve: lessonWaiting(s) || claimWaiting(s), tresor: !!riddle(s), animal: !!sighting(s), duel: true, record: !!attempt(s), voyage: readyToGo(s) }
    return [...(['fete', 'guide', 'star', 'enquete', 'eleve', 'chien', 'tresor', 'animal', 'duel', 'voyage', 'record'] as const)].sort((a, b) => Number(todo[b]) - Number(todo[a]))
  })
  // une invitation à rendre visite remonte la section, le temps de cette ouverture
  const [asked] = useState(() => formerParks(s).some((p) => invited(s, p)))
  const empty = !hasDog(s) && parkLevel(s) < FAUNA_LEVEL && !currentPupil(s) && !lessonsDone(s) && !preparing(s) && !freshParty(s) && !hasMap(s) && !duel(s) && !hosting(s) && !openCase(s) && !casesClosed(s) && !featsOpen(s) && !tripsOpen(s) && !c.gazette.length && !c.guestbook.length && !c.journal.length && !c.yearbook.length
  const cards = { star: <Hosting engine={e} />, enquete: <Mystery engine={e} />, fete: <Party engine={e} />, duel: <Duel engine={e} />, chien: <Dog engine={e} />, tresor: <Treasure engine={e} />, animal: <Sighting s={s} />, guide: <Guide s={s} />, eleve: <><Pupils engine={e} /><Monitors engine={e} /></>, record: <Feats engine={e} />, voyage: <Trips engine={e} /> }
  return (
    <>
      <SecretSanta engine={e} />
      <Rounds engine={e} />
      <Games engine={e} />
      <Outings engine={e} />
      <Puzzles engine={e} />
      <FreewheelCall engine={e} />
      {asked && <FormerParks engine={e} />}
      {order.map((k) => <Fragment key={k}>{cards[k]}</Fragment>)}
      {empty && <div className="event-box with-scene calm"><img src={contentImg('histoires/carnet')} alt="" /><p><b>Une page blanche</b> · Les premières histoires du parc s’écriront ici : avis des visiteurs, gazette, rencontres.</p></div>}
      <Capsule engine={e} />
      <Crew engine={e} />
      <Gazette engine={e} />
      {!asked && <FormerParks engine={e} />}
      <SchoolReport s={s} />
      <Guestbook s={s} />
      <Epilogues s={s} />
      <Storybook s={s} />
      <Journal s={s} />
    </>
  )
}
