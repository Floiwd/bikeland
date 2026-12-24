import { useEffect, useRef, useState } from 'react'
import { LEVEL_XP, levelOf } from '../../game/data'
import { activeObjectives, claimable, isDone } from '../../game/objectives'
import { rogerSays } from '../../game/content/dares'
import { rankOf } from '../../game/content/ranks'
import { contentImg } from '../content/img'
import { fr } from '../content/text'
import { EVENING, dailyDef, dailyGems, dailyMoney } from '../../game/daily'
import { trophiesReady } from '../../game/progress'
import { CHRONICLE_LEVEL, chronicleReady } from '../../game/content/chronicles'
import { useEngine } from '../context'
import { icon, eur } from '../format'
import { dailyGoal, goalOf } from '../goal'
import { goTo } from '../goto'
import { haptic } from '../haptics'
import { Sheet } from '../common/Sheet'
import { albumsReady } from '../../game/content/album'
import { Album } from '../content/Album'
import { ChronicleCard } from '../content/ChronicleCard'
import { Tabs } from '../common/Tabs'
import { LabelSection, TakeAll, TrophiesSection } from './Progression'
import { PBar } from '../common/PBar'

const num = (v: number) => Math.floor(v).toLocaleString('fr-FR')

export function ObjectifsSheet({ onClose }: { onClose: () => void }) {
  const e = useEngine()
  const s = e.state
  const lvl = levelOf(s.xp)
  const lo = LEVEL_XP[lvl - 1] ?? 0
  const hi = LEVEL_XP[lvl]
  const objs = activeObjectives(s).sort((a, b) => Number(isDone(s, b)) - Number(isDone(s, a))) // les récompenses prêtes d'abord
  const daily = s.daily?.done && !s.daily.claimed ? 1 : 0
  const story = lvl >= CHRONICLE_LEVEL && chronicleReady(s) ? 1 : 0
  // la pastille du bouton a promis une récompense : on ouvre l'onglet où elle attend
  const [tab, setTab] = useState<'objectifs' | 'album' | 'trophees' | 'parc'>(() =>
    claimable(s) + daily + story ? 'objectifs' : trophiesReady(s) ? 'trophees' : albumsReady(s) ? 'album' : 'objectifs')
  const parc = s.prestige.count > 0 || lvl >= 8
  const top = useRef<HTMLDivElement>(null)
  useEffect(() => { top.current?.parentElement?.scrollTo(0, 0) }, [tab])
  return (
    <Sheet title="Objectifs" img={icon('objectifs-liste')} onClose={onClose}
      tabs={<Tabs value={tab} onChange={setTab} items={[
        { id: 'objectifs', label: 'Objectifs', ic: 'objectifs', badge: claimable(s) + daily + story },
        { id: 'album', label: 'Album', ic: 'objectifs-liste', badge: albumsReady(s) },
        { id: 'trophees', label: 'Trophées', ic: 'trophee-or', badge: trophiesReady(s) },
        ...(parc ? [{ id: 'parc' as const, label: 'Nouveau parc', ic: 'reputation' }] : []),
      ]} />}>
      <div ref={top} />
      {tab === 'album' && <Album />}
      {tab === 'trophees' && <TrophiesSection />}
      {tab === 'parc' && <LabelSection />}
      {tab === 'objectifs' && <>
      <div className="level-box">
        <div className="level big-level"><span>{lvl}</span></div>
        <div className="grow">
          <b>Niveau {lvl} · {rankOf(lvl).name}</b>
          {hi ? <><PBar v={(s.xp - lo) / (hi - lo)} /><span className="muted">{num(s.xp - lo)} / {num(hi - lo)} XP · chaque rider content rapporte de l’XP</span></> : <span className="muted">Niveau maximum</span>}
        </div>
      </div>
      <TakeAll n={claimable(s) + daily} onTake={() => e.claimAll()} />
      <DailyCard />
      <ChronicleCard engine={e} />
      {objs.length === 0 && <p className="muted">Tous les objectifs sont faits. Bravo !</p>}
      <ul className="objectives">
        {objs.map((o) => {
          const [a, b] = o.progress(s)
          const done = isDone(s, o)
          const goal = done ? null : goalOf(s, o.id)
          return (
            <li key={o.id} className={done ? 'done' : ''}>
              <div className="grow">
                <b>{o.title}</b>
                <PBar v={a / b} />
                <span className="muted">{num(a)} / {num(b)} · {eur(o.money)} + {o.gems} gemmes</span>
              </div>
              {goal ? <button className="btn ghost" onClick={() => { haptic('light'); goTo(e, goal) }}>Y aller</button>
                : done && <button className="btn gold" onClick={() => e.claim(o.id)}>Prendre</button>}
            </li>
          )
        })}
      </ul>
      </>}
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
  const said = rogerSays(s)
  const goal = dailyGoal(s, d.id)
  return (
    <div className={'daily' + (st.done ? ' done' : '')}>
      <div className="daily-head"><span>Défi du jour</span><span className="muted">{st.claimed ? 'Réussi ✓' : st.done ? 'Réussi !' : EVENING.has(d.id) ? 'Se juge à la fermeture' : 'Nouveau défi chaque matin'}</span></div>
      <b>{d.title(st.target)}</b>
      {said && <p className="dare"><img src={contentImg('partenaires/roger')} alt="" /><span><b>Papi Roger</b><br />{fr(`« ${said} »`)}</span></p>}
      <PBar v={v / st.target} color={st.done ? undefined : '#ffbf1f'} />
      <div className="daily-foot">
        <span className="muted">{Math.min(v, st.target).toLocaleString('fr-FR')} / {st.target.toLocaleString('fr-FR')} · {dailyGems(s)} gemmes + {eur(dailyMoney(s))}</span>
        {!st.done && goal ? <button className="btn ghost" onClick={() => { haptic('light'); goTo(e, goal) }}>Y aller</button> : !st.claimed && <button className="btn gem" disabled={!st.done} onClick={() => e.claimDaily()}><img src={icon('gemme')} alt="" />Prendre</button>}
      </div>
    </div>
  )
}
