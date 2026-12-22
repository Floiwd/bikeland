// Histoire d'un rider star : chapitre en cours, objectif et récompense.
import { useState } from 'react'
import type { Engine } from '../../game/engine'
import { outcomeChips } from '../../game/content/dilemmas'
import { AMBASSADOR_DEMAND } from '../../game/content/state'
import { STORIES, chapterReady, currentChapter, isAmbassador, storyStep, type Chapter } from '../../game/content/stories'
import './content.css'

export function StarStory({ engine, id, name }: { engine: Engine; id: string; name: string }) {
  const s = engine.state
  const [thanks, setThanks] = useState<Chapter | null>(null)
  const c = currentChapter(s, id)
  if (thanks) return (
    <div className="chapter done">
      <b>{thanks.title}</b>
      <span>« {thanks.thanks} »</span>
      <span className="chips-out left">{outcomeChips(s, thanks.out).map((x) => <i key={x.text} className="good">{x.text}</i>)}</span>
      <button className="btn ghost" onClick={() => setThanks(null)}>{c ? 'La suite' : 'Fermer'}</button>
    </div>
  )
  if (isAmbassador(s, id)) return <div className="chapter done"><b>Ambassade du parc</b><span>{name} parle de toi partout : +{AMBASSADOR_DEMAND} % d’affluence, pour toujours.</span></div>
  if (!c) return null
  const [a, b] = c.progress(s)
  const ready = chapterReady(s, id)
  return (
    <div className={'chapter' + (ready ? ' ready' : '')}>
      <span className="muted small">Chapitre {storyStep(s, id) + 1} sur {STORIES[id].length}</span>
      <b>{c.title}</b>
      <span>« {c.say} »</span>
      <span className="goal">{c.goal} <em>{a}/{b}</em></span>
      <div className="pbar"><i style={{ width: `${(a / b) * 100}%` }} /></div>
      {ready && <button className="btn gold" onClick={() => setThanks(engine.finishStory(id))}>Terminer le chapitre</button>}
    </div>
  )
}
