// Fiche d'une piste : la rebaptiser, seul ou avec une idée du peintre.
import { useState } from 'react'
import { PISTES } from '../../game/data'
import { NAME_MAX, cleanName } from '../../game/content/state'
import { originalName, trailIdea } from '../../game/content/trailnames'
import { useEngine } from '../context'
import { haptic } from '../haptics'
import './content.css'

export function TrailName({ id }: { id: string }) {
  const e = useEngine()
  const now = PISTES.find((p) => p.id === id)!.name
  const [text, setText] = useState<string | null>(null)
  if (text === null) return <button className="btn ghost wide" onClick={() => { haptic('light'); setText(now) }}>Rebaptiser la piste</button>
  return (
    <form className="park-name trail-name" onSubmit={(ev) => { ev.preventDefault(); if (e.nameTrail(id, text)) setText(null) }}>
      <label className="grow">
        <b>Nom de la piste</b>
        <input value={text} maxLength={NAME_MAX} placeholder={originalName(id)} autoComplete="off" enterKeyHint="done" onChange={(ev) => setText(ev.target.value)} />
      </label>
      <div>
        <button className="btn ghost" type="button" onClick={() => { haptic('light'); setText(trailIdea()) }}>Une idée ?</button>
        <button className="btn gold" type="submit">{cleanName(text) === now ? 'Garder' : cleanName(text) ? 'Peindre' : 'Nom d’origine'}</button>
      </div>
    </form>
  )
}
