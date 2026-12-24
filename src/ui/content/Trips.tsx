// Le minibus du club, dans l'onglet Vie : une destination, un bagage, puis on attend le retour.
import { useState } from 'react'
import type { Engine } from '../../game/engine'
import { BAGS, TRIPS, away, lastTrip, offers, readyToGo, tripRank, tripsOpen, tripsSeen } from '../../game/content/trips'
import { haptic } from '../haptics'
import { contentImg } from './img'
import { fr } from './text'

const days = (n: number) => `${n} jour${n > 1 ? 's' : ''}`
export function Trips({ engine: e }: { engine: Engine }) {
  const s = e.state
  const [pick, setPick] = useState<string | null>(null)
  if (!tripsOpen(s)) return null
  const now = away(s), last = lastTrip(s), ready = readyToGo(s)
  const list = ready ? offers(s) : []
  const t = list.find((x) => x.id === pick)
  return (
    <section className={'dog party feats trips' + (ready ? '' : ' calm')}>
      <div className="dog-head">
        <img src={contentImg('voyages/' + (t ?? now?.trip ?? last?.trip ?? TRIPS[0]).id)} alt="" />
        <div>
          <h3>Le minibus du club</h3>
          <p>{fr(t ? `${t.name}, ${days(t.days)}. « ${t.hint} »`
            : now ? `En route : ${now.trip.name}. Retour dans ${days(now.left)}.`
              : last ? last.good ? last.trip.good : last.trip.bad : 'Trois riders du parc veulent rouler ailleurs, et revenir raconter.')}</p>
          {!t && <p className="muted small">{fr(`Destinations visitées : ${tripsSeen(s)} sur ${TRIPS.length}.${ready || now ? '' : ' Prochain départ demain.'}`)}</p>}
        </div>
      </div>
      {ready && (
        <details className="help" open={!!t || undefined}>
          <summary>{t ? 'Quel bagage emporter ?' : 'Choisir une destination'}</summary>
          <div className="party-picks">
            {t ? (
              <>
                {BAGS.map((b) => <button key={b.id} className="btn ghost" onClick={() => { haptic('success'); e.sendBus(t.id, b.id); setPick(null) }}>{b.label}</button>)}
                <button className="btn ghost" onClick={() => setPick(null)}>Choisir une autre destination</button>
              </>
            ) : list.map((x) => (
              <button key={x.id} className="btn ghost" onClick={() => setPick(x.id)}>
                <img src={contentImg('voyages/' + x.id)} alt="" />
                <span><b>{fr(x.name)}</b><br />{days(x.days)}{tripRank(s, x.id) > 0 ? (tripRank(s, x.id) === 2 ? ', on vous y attend' : ', à refaire') : ''}</span>
              </button>
            ))}
          </div>
        </details>
      )}
    </section>
  )
}
