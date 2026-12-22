// Carte d'un chapitre d'histoire : demande, objectif, récompense puis réaction.
import { useState } from 'react'
import type { GameState } from '../../game/state'
import { outcomeChips } from '../../game/content/dilemmas'
import type { Chapter } from '../../game/content/stories'
import { fr } from './text'
import './content.css'

export function ChapterCard({ s, chapter: c, step, total, end, onFinish }: {
  s: GameState; chapter?: Chapter; step: number; total: number
  end: { title: string; text: string } // affiché quand l'histoire est finie
  onFinish: () => Chapter | null
}) {
  const [thanks, setThanks] = useState<Chapter | null>(null)
  if (thanks) return (
    <div className="chapter done">
      <b>{thanks.title}</b>
      <span>{fr(`« ${thanks.thanks} »`)}</span>
      <span className="chips-out left">{outcomeChips(s, thanks.out).map((x) => <i key={x.text} className="good">{x.text}</i>)}</span>
      <button className="btn ghost" onClick={() => setThanks(null)}>{c ? 'La suite' : 'Fermer'}</button>
    </div>
  )
  if (!c) return step >= total ? <div className="chapter done"><b>{end.title}</b><span>{end.text}</span></div> : null
  const [a, b] = c.progress(s)
  return (
    <div className={'chapter' + (a >= b ? ' ready' : '')}>
      <span className="muted small">Chapitre {step + 1} sur {total}</span>
      <b>{c.title}</b>
      <span>{fr(`« ${c.say} »`)}</span>
      <span className="goal">{fr(c.goal)} <em>{a}/{b}</em></span>
      <div className="pbar"><i style={{ width: `${(a / b) * 100}%` }} /></div>
      {a >= b && <button className="btn gold" onClick={() => setThanks(onFinish())}>Terminer le chapitre</button>}
    </div>
  )
}
