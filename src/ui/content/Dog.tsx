// Dérailleur, la mascotte : son envie du jour, et les tours qu'il a appris.
import { useState } from 'react'
import type { Engine } from '../../game/engine'
import { CARES, TRICKS, TRICK_GEMS, caredToday, dogBond, dogMood, hasDog, learned, secretsRead, type careDog } from '../../game/content/dog'
import { SECRET, secretAt } from '../../game/content/dogSecret'
import { PBar } from '../common/PBar'
import { haptic } from '../haptics'
import { sfx } from '../audio'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

export function Dog({ engine: e }: { engine: Engine }) {
  const s = e.state
  const [last, setLast] = useState<ReturnType<typeof careDog>>(null)
  if (!hasDog(s)) return null
  const done = caredToday(s)
  const res = done ? last : null
  const tricks = learned(s)
  const bond = dogBond(s)
  const next = TRICKS[tricks.length]
  const from = tricks.at(-1)?.at ?? 0
  const read = secretsRead(s), goal = secretAt(read) // le prochain chapitre de son secret
  const img = res?.trick?.img ?? res?.page?.img ?? (done ? tricks.at(-1)?.img ?? 'patte' : dogMood(s).img)
  return (
    <section className={'dog' + (done && !last ? ' calm' : '')}>
      <div className="dog-head">
        <img src={contentImg('chien/' + img)} alt="" />
        <div>
          <h3>Dérailleur</h3>
          <p>{fr(res ? res.text : done ? 'Il a eu son moment avec toi. À demain.' : dogMood(s).mood)}</p>
          {res && <p className="muted small">{res.right ? 'C’est exactement ce qu’il voulait : complicité +2.' : 'Il voulait autre chose, mais il t’aime bien : complicité +1.'}</p>}
        </div>
      </div>
      {res?.trick && <p className="dog-trick"><b>{fr(`Nouveau tour : ${res.trick.name.toLowerCase()}.`)}</b> {fr(`${res.trick.text} +${TRICK_GEMS} gemmes.`)}</p>}
      {res?.page && <p className="dog-trick" role="status"><b>{fr(`${res.page.title}.`)}</b> {fr(`${res.page.text} +${res.gems} gemmes.`)}</p>}
      {!done && (
        <div className="dog-cares">
          {CARES.map((c) => <button key={c.id} className="btn ghost" onClick={() => { const r = e.careDog(c.id); if (r) { haptic('success'); sfx(r.trick ? 'level' : 'coin'); setLast(r) } }}>{c.label}</button>)}
        </div>
      )}
      {next ? <><PBar v={(bond - from) / (next.at - from)} /><p className="muted small">{fr(`Prochain tour dans ${next.at - bond} point${next.at - bond > 1 ? 's' : ''} de complicité.`)}</p></> : read < SECRET.length
        ? <><PBar v={Math.max(0, Math.min(1, 1 - (goal - bond) / 10))} /><p className="muted small">{fr(`Il connaît tous ses tours, et il en prépare un neuvième, en secret. ${read ? `Indices : ${read} sur ${SECRET.length}. ` : ''}${goal > bond ? `Prochain indice dans ${goal - bond} point${goal - bond > 1 ? 's' : ''}.` : 'Prochain indice demain.'}`)}</p></>
        : <p className="muted small">Neuf tours. Le dernier, il le fait tous les soirs.</p>}
      {tricks.length > 0 && (
        <details className="help">
          <summary>Ses tours, {tricks.length} sur {TRICKS.length}</summary>
          <ul className="journal">
            {tricks.map((t) => <li key={t.at}><img src={contentImg('chien/' + t.img)} alt="" loading="lazy" /><div className="grow"><b>{t.name}</b><span>{fr(t.text)}</span></div></li>)}
          </ul>
        </details>
      )}
    </section>
  )
}
