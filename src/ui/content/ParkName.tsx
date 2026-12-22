// Menu : le panneau d'entrée, où le joueur écrit le nom de son parc.
import { useState } from 'react'
import { NAME_MAX, cleanName } from '../../game/content/state'
import { useEngine } from '../context'
import { haptic } from '../haptics'
import { contentImg } from './img'
import './content.css'

export function ParkName() {
  const e = useEngine()
  const name = e.state.content.parkName
  const [text, setText] = useState(name ?? '')
  const changed = cleanName(text) !== name
  return (
    <form className="park-name" onSubmit={(ev) => { ev.preventDefault(); (document.activeElement as HTMLElement | null)?.blur(); haptic('success'); e.nameParc(text); setText(cleanName(text) ?? '') }}>
      <img src={contentImg('histoires/panneau')} alt="" />
      <label className="grow">
        <b>Nom du parc</b>
        <input value={text} maxLength={NAME_MAX} placeholder="Écris-le ici" autoComplete="off" enterKeyHint="done" onChange={(ev) => setText(ev.target.value)} />
      </label>
      {changed && <button className="btn gold" type="submit">Peindre</button>}
    </form>
  )
}
