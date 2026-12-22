// Le duel de la semaine contre Mega Ride : les deux scores, et les victoires qui restent à prendre.
import { DUEL_DAYS, DUEL_KINDS, DUEL_WINS, duel, duelLosses, duelWins } from '../../game/content/duel'
import type { GameState } from '../../game/state'
import { PBar } from '../common/PBar'
import { eur } from '../format'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

export function Duel({ s }: { s: GameState }) {
  const d = duel(s)
  if (!d) return null
  const k = DUEL_KINDS[d.kind]
  const show = (n: number) => (k.id === 'revenue' ? eur(Math.round(n)) : k.id === 'sat' ? `${Math.round(n)} %` : `${Math.round(n).toLocaleString('fr-FR')} riders`)
  const top = k.id === 'sat' ? 100 : Math.max(1, d.rival, d.score)
  const left = DUEL_DAYS - d.day
  return (
    <section className="duel">
      <img src={contentImg('histoires/directeur')} alt="" loading="lazy" />
      <div>
        <h3>{fr(`Duel contre Mega Ride : ${k.name}`)}</h3>
        <p>{fr(`« ${k.boast} »`)}</p>
      </div>
      <div className="scores">
        <p><span>{s.content.parkName ?? 'Toi'}</span><b>{d.day ? show(d.score) : '–'}</b></p>
        <PBar v={d.score / top} />
        <p><span>Mega Ride</span><b>{d.day ? show(d.rival) : '–'}</b></p>
        <PBar v={d.rival / top} color="#8b5fc7" />
        <p className="muted small">{fr(`${k.rule} Il copie ce que tu as fait la veille : pour le battre, progresse. Il reste ${left} jour${left > 1 ? 's' : ''}. Victoires : ${duelWins(s)} sur ${DUEL_WINS}, défaites : ${duelLosses(s)}.`)}</p>
      </div>
    </section>
  )
}
