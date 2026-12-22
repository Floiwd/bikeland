// La finale en direct : le bandeau prend la place de l'objectif en cours, de 14 h 30 au podium.
import type { Engine } from '../../game/engine'
import { LIVE_STEPS, canRing, followed, livePassage, liveTitle } from '../../game/content/raceLive'
import { haptic } from '../haptics'
import { sfx } from '../audio'
import { Face } from './Face'
import { fr } from './text'
import './content.css'

export function RaceBar({ engine: e }: { engine: Engine }) {
  const s = e.state
  const p = livePassage(s)
  if (!p) return null
  const mine = followed(s, p.order)
  const lines = mine.slice(0, 2)
  const ready = canRing(s)
  return (
    <section className="race-bar" aria-label="Finale en direct">
      <div className="race-top"><b>En direct</b><span>{fr(liveTitle(s))}</span><span className="race-steps" aria-label={`Passage ${p.step + 1} sur ${LIVE_STEPS}`}>{p.step + 1}/{LIVE_STEPS}</span></div>
      <ol>
        {p.order.slice(0, 3).map((name, i) => (
          <li key={name} className={mine.some((x) => x.name === name) ? 'mine' : ''}><b>{i + 1}</b><Face name={name} /><span>{name.split(' ')[0]}</span></li>
        ))}
      </ol>
      <p key={p.step} aria-live="polite">{fr(`« ${p.say} »`)}</p>
      {lines.length > 0 && <p className="race-mine">{fr(lines.map((x) => `${x.name} : ${x.place === 1 ? '1re place' : x.place + 'e place'}`).join(' · '))}</p>}
      <div className="race-btns">
        <button className="btn ghost" onClick={() => { haptic('light'); e.watchRace() }}>Voir la piste</button>
        <button className="btn gold" disabled={!ready} onClick={() => { if (e.ringBell()) { haptic('success'); sfx('bell'); sfx('cheer', 0.6) } }}>{ready ? 'Sonner la cloche' : 'Ding ding !'}</button>
      </div>
    </section>
  )
}
