import { LEVEL_XP, levelOf } from '../../game/data'
import { activeObjectives, isDone } from '../../game/objectives'
import { dailyDef, dailyGems, dailyMoney } from '../../game/daily'
import { useEngine } from '../context'
import { icon, eur } from '../format'
import { Sheet } from '../common/Sheet'
import { ChronicleCard } from '../content/ChronicleCard'
import { LabelSection, TrophiesSection } from './Progression'
import { PBar } from '../common/PBar'

export function ObjectifsSheet({ onClose }: { onClose: () => void }) {
  const e = useEngine()
  const s = e.state
  const lvl = levelOf(s.xp)
  const lo = LEVEL_XP[lvl - 1] ?? 0
  const hi = LEVEL_XP[lvl]
  const objs = activeObjectives(s)
  return (
    <Sheet title="Objectifs" img={icon('objectifs-liste')} onClose={onClose}>
      <div className="level-box">
        <div className="level big-level"><span>{lvl}</span></div>
        <div className="grow">
          <b>Niveau {lvl} du parc</b>
          {hi ? <><PBar v={(s.xp - lo) / (hi - lo)} /><span className="muted">{Math.floor(s.xp - lo)} / {hi - lo} XP · chaque rider content rapporte de l’XP</span></> : <span className="muted">Niveau maximum</span>}
        </div>
      </div>
      <DailyCard />
      <ChronicleCard engine={e} />
      {objs.length === 0 && <p className="muted">Tous les objectifs sont faits. Bravo !</p>}
      <ul className="objectives">
        {objs.map((o) => {
          const [a, b] = o.progress(s)
          const done = isDone(s, o)
          return (
            <li key={o.id} className={done ? 'done' : ''}>
              <div className="grow">
                <b>{o.title}</b>
                <PBar v={a / b} />
                <span className="muted">{Math.floor(a)}/{b} · {eur(o.money)} + {o.gems} gemmes</span>
              </div>
              <button className="btn gold" disabled={!done} onClick={() => e.claim(o.id)}>Prendre</button>
            </li>
          )
        })}
      </ul>
      <LabelSection />
      <TrophiesSection />
    </Sheet>
  )
}

export function DailyCard() {
  const e = useEngine()
  const s = e.state
  const d = dailyDef(s)
  const st = s.daily
  if (!d || !st) return null
  const v = d.value(s)
  return (
    <div className={'daily' + (st.done ? ' done' : '')}>
      <div className="daily-head"><span>Défi du jour</span><span className="muted">{st.claimed ? 'Réussi ✓' : st.done ? 'Réussi !' : 'Nouveau défi chaque matin'}</span></div>
      <b>{d.title(st.target)}</b>
      <PBar v={v / st.target} color={st.done ? undefined : '#ffbf1f'} />
      <div className="daily-foot">
        <span className="muted">{Math.min(v, st.target).toLocaleString('fr-FR')} / {st.target.toLocaleString('fr-FR')} · {dailyGems(s)} gemmes + {eur(dailyMoney(s))}</span>
        {!st.claimed && <button className="btn gem" disabled={!st.done} onClick={() => e.claimDaily()}><img src={icon('gemme')} alt="" />Prendre</button>}
      </div>
    </div>
  )
}
