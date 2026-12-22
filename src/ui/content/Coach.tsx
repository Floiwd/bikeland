// Le coureur parrainé : son mot du moment et l'entraînement avant la prochaine course.
import type { Style } from '../../game/data'
import type { Engine } from '../../game/engine'
import { STYLES, finalStarted, lastWord, protege, trainGain, training } from '../../game/content/coach'
import { formatOf } from '../../game/content/races'
import { haptic } from '../haptics'
import { Face } from './Face'
import { fr } from './text'
import './content.css'

const LABEL: Record<Style, string> = { flow: 'Flow', saut: 'Sauts', technique: 'Technique' }

export function Coach({ engine: e }: { engine: Engine }) {
  const s = e.state
  const who = protege(s)
  if (!who) return null
  const chosen = training(s), closed = finalStarted(s)
  const next = s.competition && !s.competition.done ? formatOf(s.competition.format) : null
  const best = next && [...STYLES].sort((a, b) => next.weights[b] - next.weights[a])[0]
  return (
    <section className="prono coach">
      <div className="prono-head">
        <Face name={who.name} />
        <p><b>{who.name}, sous tes couleurs</b>{fr(`« ${lastWord(s)} »`)}</p>
      </div>
      <p className="muted small">{fr(closed ? 'La finale est partie. On croise les doigts, et les rayons.' : next && best ? `Que travailler avant la course ? En ${next.name.toLowerCase()}, c’est surtout : ${LABEL[best].toLowerCase()}.` : 'Que travailler avant la prochaine course ? Chaque format récompense des qualités différentes.')}</p>
      <div className="coach-list" role="group" aria-label="Entraînement">
        {STYLES.map((st) => (
          <button key={st} className={'choice' + (chosen === st ? ' on' : '')} aria-pressed={chosen === st} disabled={closed} onClick={() => { haptic('light'); e.setTraining(st) }}>
            <b>{LABEL[st]} {who.skill[st]}</b><em>+{trainGain(s, st)}</em>
          </button>
        ))}
      </div>
      <p className="muted small">{fr('C’est gratuit. Le même travail deux courses de suite rapporte moitié moins. Une part des gains à chaque podium, et 30 gemmes en cas de titre.')}</p>
    </section>
  )
}
