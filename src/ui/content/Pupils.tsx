// Les élèves, dans l'onglet Vie : la question du jour, trois conseils, puis ce qui s'est passé et pourquoi.
import { useState } from 'react'
import type { Engine } from '../../game/engine'
import { LESSONS, PUPILS, currentPupil, farewell, lessonIn, lessonWaiting, lessonsDone, rightOnes, tips, type LessonResult } from '../../game/content/pupils'
import { claimsDone } from '../../game/content/monitors'
import { PBar } from '../common/PBar'
import { haptic } from '../haptics'
import { sfx } from '../audio'
import { contentImg } from './img'
import { fr } from './text'

export function Pupils({ engine: e }: { engine: Engine }) {
  const s = e.state
  const [last, setLast] = useState<LessonResult | null>(null)
  const now = currentPupil(s)
  const done = lessonsDone(s)
  if (!now && (!done || (!last && claimsDone(s)))) return null // ensuite, ce sont eux qui enseignent (Monitors.tsx)
  const open = lessonWaiting(s)
  const res = open ? null : last
  const pupil = res?.pupil ?? now?.pupil ?? PUPILS[PUPILS.length - 1]
  const step = res ? (done - 1) % LESSONS + 1 : now?.step ?? LESSONS
  const img = res ? (res.diploma ? 'diplome' : res.right ? 'roule' : 'chute') : !now ? 'diplome' : step ? 'roule' : 'debut'
  const wait = lessonIn(s)
  return (
    <section className={'dog' + (open || res ? '' : ' calm')}>
      <div className="dog-head">
        <img src={contentImg(`eleves/${pupil.id}-${img}`)} alt="" />
        <div>
          <h3>{open ? `La question de ${pupil.name}` : `Ton élève : ${pupil.name}`}</h3>
          {res ? <p>{fr(res.text)}</p>
            : open ? <>{!step && <p className="muted small">{fr(pupil.who)}</p>}<p>{fr(`« ${now!.lesson.ask} »`)}</p></>
              : <p>{fr(now ? `Prochaine question ${wait > 1 ? `dans ${wait} jours` : 'demain'}.` : farewell(s, pupil))}</p>}
        </div>
      </div>
      {res && <p className="dog-trick"><b>{res.right ? 'Bon conseil.' : 'À retenir.'}</b> {fr(res.why)}{res.gems > 0 && !res.diploma && fr(` +${res.gems} gemmes.`)}</p>}
      {res?.diploma && <p className="dog-trick"><b>{fr(res.diploma)}</b> {fr(`+${res.gems} gemmes.`)}</p>}
      {open && (
        <div className="lesson-tips">
          {tips(s).map((t) => <button key={t.id} className="btn ghost" onClick={() => { const r = e.teach(t.id); if (r) { haptic('success'); sfx(r.diploma ? 'level' : 'coin'); setLast(r) } }}>{fr(t.text)}</button>)}
        </div>
      )}
      {(now || res) && <><PBar v={step / LESSONS} /><p className="muted small">{fr(`Leçon ${Math.min(LESSONS, open ? step + 1 : step)} sur ${LESSONS}. Bons conseils : ${rightOnes(s, pupil.id)}.`)}</p></>}
    </section>
  )
}
