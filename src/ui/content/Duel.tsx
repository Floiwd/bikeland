// Le duel de la semaine contre Mega Ride : les deux scores, et les victoires qui restent à prendre.
import { DUEL_DAYS, DUEL_KINDS, DUEL_WINS, boast, duel, duelLosses, duelWins, friendLosses, friendWins, friendly } from '../../game/content/duel'
import { FRIEND_GEMS } from '../../game/content/friendly'
import { PLOY_CUT, ployOf } from '../../game/content/ploys'
import type { Engine } from '../../game/engine'
import { haptic } from '../haptics'
import { PBar } from '../common/PBar'
import { eur } from '../format'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

export function Duel({ engine: e }: { engine: Engine }) {
  const s = e.state
  const ploy = ployOf(s)
  const d = duel(s)
  if (!d) return null
  const k = DUEL_KINDS[d.kind], pals = friendly(s)
  const show = (n: number) => (k.id === 'revenue' ? eur(Math.round(n)) : k.id === 'sat' ? `${Math.round(n)}00A0%` : k.id === 'panier' ? `${n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}00A0€ par visiteur` : `${Math.round(n).toLocaleString('fr-FR')} riders`)
  const top = k.id === 'sat' ? 100 : Math.max(1, d.rival, d.score)
  const left = DUEL_DAYS - d.day
  return (
    <section className="duel">
      <img src={contentImg(pals ? 'histoires/burgers' : 'histoires/directeur')} alt="" loading="lazy" />
      <div>
        <h3>{fr(`${pals ? 'Match amical avec' : 'Duel contre'} Mega Ride : ${k.name}`)}</h3>
        <p>{fr(`« ${boast(s, d.kind)} »`)}</p>
      </div>
      {ploy && (
        <div className="ploy">
          <p>{fr(ploy.picked === null ? pals ? `Il te demande conseil : « ${ploy.rumour} »` : `Une rumeur court. ${ploy.rumour} Que fais-tu ?` : ploy.after)}</p>
          {ploy.picked === null
            ? <div role="group" aria-label={pals ? 'Ton conseil' : 'Ta riposte'}>{ploy.answers.map((a, i) => <button key={a} className="choice" onClick={() => { haptic('light'); e.counterPloy(i) }}><b>{a}</b></button>)}</div>
            : <p className="muted small">{fr(pals ? ploy.right ? `Le bon conseil. +${FRIEND_GEMS.advice} gemmes.` : 'Il te redemandera au prochain match.' : ploy.right ? `Plan déjoué : Mega Ride perd ${k.id === 'sat' ? `${PLOY_CUT / 2} points` : `${PLOY_CUT}00A0%`} cette semaine.` : 'Son score ne change pas. Tu feras mieux au prochain duel.')}</p>}
        </div>
      )}
      <div className="scores">
        <p><span>{s.content.parkName ?? 'Toi'}</span><b>{d.day ? show(d.score) : '–'}</b></p>
        <PBar v={d.score / top} />
        <p><span>Mega Ride</span><b>{d.day ? show(d.rival) : '–'}</b></p>
        <PBar v={d.rival / top} color="#8b5fc7" />
        <p className="muted small">{fr(`${k.rule} Il copie ce que tu as fait la veille : pour le battre, progresse. Il reste ${left} jour${left > 1 ? 's' : ''}. ${pals ? `Matchs amicaux gagnés : ${friendWins(s)}, perdus : ${friendLosses(s)}.` : `Victoires : ${duelWins(s)} sur ${DUEL_WINS}, défaites : ${duelLosses(s)}.`}`)}</p>
      </div>
    </section>
  )
}
