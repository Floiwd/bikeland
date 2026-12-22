// Les anciens élèves devenus moniteurs : leur affirmation du jour, juste ou faux, puis l'explication.
import { useState } from 'react'
import type { Engine } from '../../game/engine'
import { CLAIMS, MONITORS, claimIn, claimWaiting, claimsDone, claimsRight, currentClaim, type Verdict } from '../../game/content/monitors'
import { PBar } from '../common/PBar'
import { haptic } from '../haptics'
import { sfx } from '../audio'
import { contentImg } from './img'
import { fr } from './text'

export function Monitors({ engine: e }: { engine: Engine }) {
  const s = e.state, now = currentClaim(s), done = claimsDone(s)
  const [last, setLast] = useState<Verdict | null>(null)
  if (!now && !done) return null
  const open = claimWaiting(s), res = open ? null : last, wait = claimIn(s)
  const pupil = res?.pupil ?? now?.pupil ?? CLAIMS[CLAIMS.length - 1].pupil
  const say = (v: boolean) => { const r = e.judge(v); if (r) { haptic(r.ok ? 'success' : 'light'); sfx(r.end ? 'level' : r.ok ? 'coin' : 'tap'); setLast(r) } }
  return (
    <section className={'dog' + (open || res ? '' : ' calm')}>
      <div className="dog-head">
        <img src={contentImg(`eleves/${pupil.id}-${res ? (res.ok ? 'roule' : 'chute') : 'diplome'}`)} alt="" />
        <div>
          <h3>{fr(open || res ? `${pupil.name} donne un cours` : 'L’école de tes élèves')}</h3>
          {res ? <p>{fr(res.text)}</p>
            : open ? <><p className="muted small">{fr(MONITORS[pupil.id].who)}</p><p>{fr(`« ${now!.claim.say.replace(/« /g, '“').replace(/ »/g, '”')} »`)}</p></>
              : <p>{fr(now ? `Prochain cours ${wait > 1 ? `dans ${wait} jours` : 'demain'}, avec ${pupil.name}.` : 'Tes cinq élèves ont formé les leurs. Ils ne te demandent plus rien, et ils te saluent de loin.')}</p>}
        </div>
      </div>
      {res && <p className="dog-trick" role="status"><b>{res.claim.right ? 'C’était juste.' : 'C’était faux.'}</b> {fr(res.claim.why)}{res.gems > 0 && fr(` +${res.gems} gemmes.`)}</p>}
      {res?.end && <p>{fr(res.end)}</p>}
      {open && (
        <div className="dog-cares" role="group" aria-label="Ce conseil est-il juste ?">
          <button className="btn ghost" onClick={() => say(true)}>C’est juste</button>
          <button className="btn ghost" onClick={() => say(false)}>C’est faux</button>
        </div>
      )}
      {(now || res) && <><PBar v={done / CLAIMS.length} /><p className="muted small">{fr(`Cours vérifiés : ${done} sur ${CLAIMS.length}. Bonnes réponses : ${claimsRight(s)}.`)}</p></>}
    </section>
  )
}
