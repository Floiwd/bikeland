// « Le film de l'année », en tête de l'onglet Vie autour du Nouvel An : sept images que l'on fait défiler.
import { useState } from 'react'
import { createPortal } from 'react-dom'
import type { Engine } from '../../game/engine'
import { RETRO_GEMS, retro, retroOpen, retroSeen, retroYear, type Slide } from '../../game/content/retro'
import { Modal } from '../common/Modal'
import { haptic } from '../haptics'
import { contentImg, isPortrait } from './img'
import { fr } from './text'
import './content.css'

export function Retro({ engine: e }: { engine: Engine }) {
  const [film, setFilm] = useState<Slide[] | null>(null)
  const [i, setI] = useState(0)
  const [won, setWon] = useState(0)
  const now = new Date(), s = e.state
  if (!retroOpen(s, now) && !film) return null
  const seen = retroSeen(s, now), at = film?.[i], last = !!film && i === film.length - 1
  const go = (k: number) => {
    haptic('light')
    if (film && k === film.length - 1) setWon((w) => w || e.watchRetro())
    setI(k)
  }
  return (
    <section className="dog games">
      <h3>{`Le film de ${retroYear(now) || ''}`}</h3>
      <ul>
        <li className={seen ? 'done' : ''}>
          <img src={contentImg('histoires/film-ecran')} alt="" />
          <span><b>Une année sur un drap</b><small>{fr(seen ? 'La bobine est encore dans l’appareil.' : `La salle est prête. Pop-corn compris, et +${RETRO_GEMS} gemmes au générique.`)}</small></span>
          <button className={`btn ${seen ? '' : 'gold'}`} onClick={() => { haptic('light'); setWon(0); setI(0); setFilm(retro(e.state, new Date())) }}>{seen ? 'Revoir' : 'Projeter'}</button>
        </li>
      </ul>
      {at && createPortal(
        <Modal label="Le film de l’année" className="story retro" onClose={() => setFilm(null)}>
          <div className="retro-bar" aria-hidden="true">{film.map((_, k) => <u key={k} className={k <= i ? 'on' : ''} />)}</div>
          <div key={i} className="retro-slide" aria-live="polite">
            <p className="muted">{fr(at.kicker)}</p>
            <h2>{fr(at.big)}</h2>
            <img className={`story-img ${isPortrait(at.img) ? 'portrait' : ''}`} src={contentImg(at.img)} alt="" />
            <p>{fr(at.text)}</p>
            {last && won > 0 && <p className="muted">{fr(`+${won} gemmes`)}</p>}
          </div>
          <div className="retro-nav">
            {i > 0 && <button className="btn" onClick={() => go(i - 1)}>Retour</button>}
            <button className="btn gold" onClick={() => (last ? setFilm(null) : go(i + 1))}>{last ? 'Rallumer la lumière' : 'Suite'}</button>
          </div>
        </Modal>, document.querySelector('.app') ?? document.body)}
    </section>
  )
}
