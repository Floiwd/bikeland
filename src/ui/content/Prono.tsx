// Avant la course : choisir son vainqueur contre Papi Roger.
import type { Engine } from '../../game/engine'
import { PRONO_PODIUM, PRONO_WIN, favourites, myProno, pronoScore, rogerProno } from '../../game/content/pronos'
import { finalStarted } from '../../game/content/coach'
import { teamRider } from '../../game/content/team'
import { haptic } from '../haptics'
import { Face } from './Face'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

export function Prono({ engine: e }: { engine: Engine }) {
  const s = e.state
  const roger = rogerProno(s)
  if (!s.competition || !roger) return null
  const mine = myProno(s)
  const score = pronoScore(s)
  const closed = finalStarted(s)
  return (
    <section className="prono">
      <div className="prono-head">
        <img src={contentImg('histoires/roger')} alt="" loading="lazy" />
        <p><b>Le pronostic du comptoir</b>{fr(`« Moi, je vois bien ${roger}. Et toi ? »`)}<span className="muted small">{fr(`Papi Roger. Score : toi ${score.me}, Roger ${score.roger}.`)}</span></p>
      </div>
      <div className="prono-list" role="group" aria-label="Ton vainqueur">
        {favourites(s, s.competition.format).map((p, i) => (
          <button key={p.name} className={'choice' + (mine === p.name ? ' on' : '')} aria-pressed={mine === p.name} disabled={closed} onClick={() => { haptic('light'); e.setProno(p.name) }}>
            <Face name={p.name} />
            <b>{p.name}</b>
            <span>{teamRider(p.name) ? 'ton équipe' : p.note}</span>
            <em>+{PRONO_WIN[i]} gemmes</em>
          </button>
        ))}
      </div>
      <p className="muted small">{fr(closed ? `La finale est partie, les jeux sont faits.${mine ? ` Tu as choisi ${mine}.` : ''}` : mine ? `Tu as choisi ${mine}. Tu peux changer d’avis jusqu’au départ de la finale, à 14 h 30.` : `C’est gratuit. Ton coureur sur le podium sans gagner : +${PRONO_PODIUM} gemme.`)}</p>
    </section>
  )
}
