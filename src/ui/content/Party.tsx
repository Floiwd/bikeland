// La fête du parc, dans l'onglet Vie : trois choix pendant les préparatifs, puis le récit pendant quelques jours.
import { useState } from 'react'
import type { Engine } from '../../game/engine'
import { PARTY_DAY, SLOTS, freshParty, lower, nextPublic, preparing, program, programReady } from '../../game/content/festival'
import { haptic } from '../haptics'
import { contentImg } from './img'
import { fr } from './text'

export function Party({ engine: e }: { engine: Engine }) {
  const s = e.state
  const [open] = useState(() => !programReady(s)) // programme déjà prêt : la carte s'ouvre repliée
  if (preparing(s)) {
    const guests = nextPublic(s), picked = program(s), left = PARTY_DAY - s.day
    return (
      <section className="dog party">
        <div className="dog-head">
          <img src={contentImg('fetes/preparation')} alt="" />
          <div>
            <h3>La fête du parc</h3>
            <p>{fr(`${left ? (left > 1 ? `Dans ${left} jours` : 'Demain soir') : 'Ce soir'}, tu reçois ${lower(guests.name)}.`)}</p>
            <p className="muted small">{programReady(s) ? 'Le programme est prêt. Tu peux encore changer d’avis.' : 'Écoute ce qu’on dit d’eux, et choisis.'}</p>
          </div>
        </div>
        <details className="help" open={open}>
          <summary>{programReady(s) ? 'Le programme' : 'À choisir'}</summary>
          {SLOTS.map((x, i) => (
            <fieldset key={x.id}>
              <legend>{x.label}</legend>
              <p className="muted small">{fr(`« ${guests.hints[i]} »`)}</p>
              <div className="party-picks">
                {x.choices.map((c, k) => <button key={c.name} className="btn ghost" aria-pressed={picked[i] === k} onClick={() => { haptic('light'); e.planParty(x.id, k) }}>{fr(c.name)}</button>)}
              </div>
            </fieldset>
          ))}
        </details>
      </section>
    )
  }
  const r = freshParty(s)
  if (!r) return null
  return (
    <section className="dog party calm">
      <div className="dog-head">
        <img src={contentImg('fetes/' + r.img)} alt="" />
        <div>
          <h3>{fr(`La fête : ${r.score} bon${r.score > 1 ? 's' : ''} choix sur 3`)}</h3>
          <p>{fr(r.text)}</p>
        </div>
      </div>
      <ul className="party-notes">
        {SLOTS.map((x, i) => <li key={x.id} className={r.right[i] ? 'ok' : ''}>{fr(x.choices[r.choices[i]].name)}<em>{r.right[i] ? 'bien vu' : 'pas leur goût'}</em></li>)}
      </ul>
    </section>
  )
}
