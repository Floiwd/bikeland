// Onglet « Vie » : tout ce qui se raconte au parc, à part des chiffres du bilan.
import { Fragment, useState } from 'react'
import { usePanel } from '../panels'
import { useEngine } from '../context'
import { contentImg } from '../content/img'
import { haptic } from '../haptics'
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
import { Vows } from '../content/Vows'
import { Retro } from '../content/Retro'
import { hosting } from '../../game/content/hosting'
import { formerParks } from '../../game/content/heirs'
import { invited } from '../../game/content/visits'
import { casesClosed, openCase } from '../../game/content/mystery'

/** L'onglet dépasserait vingt écrans d'affilée : ce qui attend un geste, ce qui se passe au parc, ce qui se lit. */
const PARTS = [{ id: 'faire', label: 'À faire' }, { id: 'parc', label: 'Au parc' }, { id: 'lire', label: 'À lire' }] as const
type Part = (typeof PARTS)[number]['id']

export function ViePane() {
  const e = useEngine()
  const s = e.state
  const c = s.content
  // ce qui attend un geste aujourd'hui passe devant ; l'ordre ne bouge plus tant que l'onglet reste ouvert
  const { at } = usePanel()
  const [{ due, rest }] = useState(() => {
    const todo = { star: !!hosting(s)?.scene, enquete: !!openCase(s), fete: (preparing(s) && !programReady(s)) || freshParty(s)?.day === s.totalDays, guide: inspection(s) && !unmasked(s), chien: hasDog(s) && !caredToday(s), eleve: lessonWaiting(s) || claimWaiting(s), tresor: !!riddle(s), animal: !!sighting(s), duel: true, record: !!attempt(s), voyage: readyToGo(s) }
    const all = ['fete', 'guide', 'star', 'enquete', 'eleve', 'chien', 'tresor', 'animal', 'duel', 'voyage', 'record'] as const
    return { due: all.filter((k) => todo[k]), rest: all.filter((k) => !todo[k]) }
  })
  // une invitation à rendre visite remonte la section, le temps de cette ouverture
  const [asked] = useState(() => formerParks(s).some((p) => invited(s, p)))
  const [part, setPart] = useState<Part>(() => (rest.some((k) => k === at) ? 'parc' : 'faire')) // venu d'un raccourci : la rubrique où se trouve la carte visée
  const nothingToRead = !c.gazette.length && !c.guestbook.length && !c.journal.length && !c.yearbook.length
  const empty = !hasDog(s) && parkLevel(s) < FAUNA_LEVEL && !currentPupil(s) && !lessonsDone(s) && !preparing(s) && !freshParty(s) && !hasMap(s) && !duel(s) && !hosting(s) && !openCase(s) && !casesClosed(s) && !featsOpen(s) && !tripsOpen(s) && nothingToRead
  const cards = { star: <Hosting engine={e} />, enquete: <Mystery engine={e} />, fete: <Party engine={e} />, duel: <Duel engine={e} />, chien: <Dog engine={e} />, tresor: <Treasure engine={e} />, animal: <Sighting s={s} />, guide: <Guide s={s} />, eleve: <><Pupils engine={e} /><Monitors engine={e} /></>, record: <Feats engine={e} />, voyage: <Trips engine={e} /> }
  const blank = <div className="event-box with-scene calm"><img src={contentImg('histoires/carnet')} alt="" /><p><b>Une page blanche</b> · Les premières histoires du parc s’écriront ici : avis des visiteurs, gazette, rencontres.</p></div>
  const show = (p: Part) => empty || part === p // les tout premiers jours, tout tient sur une page
  const pick = (id: Part, el: HTMLElement) => {
    haptic('light')
    setPart(id)
    for (let x = el.parentElement; x; x = x.parentElement) if (x.scrollTop) x.scrollTop = 0
  }
  return (
    <>
      {!empty && (
        <div className="vie-parts" role="tablist" aria-label="Rubriques">
          {PARTS.map((x) => <button key={x.id} role="tab" aria-selected={x.id === part} className={x.id === part ? 'on' : ''} onClick={(ev) => pick(x.id, ev.currentTarget)}>{x.label}</button>)}
        </div>
      )}
      {show('faire') && (
        <>
          <SecretSanta engine={e} />
          <Retro engine={e} />
          <Vows engine={e} />
          <Rounds engine={e} />
          <Games engine={e} />
          {asked && <FormerParks engine={e} />}
          {due.map((k) => <Fragment key={k}><i data-at={k} />{cards[k]}</Fragment>)}
          <Outings engine={e} />
          <Puzzles engine={e} />
          <FreewheelCall engine={e} />
        </>
      )}
      {empty && blank}
      {show('parc') && (
        <>
          {rest.map((k) => <Fragment key={k}><i data-at={k} />{cards[k]}</Fragment>)}
          <Capsule engine={e} />
          <Crew engine={e} />
          {!asked && <FormerParks engine={e} />}
        </>
      )}
      {show('lire') && (
        <>
          {!empty && nothingToRead && blank}
          <Gazette engine={e} />
          <Storybook s={s} />
          <SchoolReport s={s} />
          <Guestbook s={s} />
          <Epilogues s={s} />
          <Journal s={s} />
        </>
      )}
    </>
  )
}
