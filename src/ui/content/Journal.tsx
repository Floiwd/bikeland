// Journal du parc : effets en cours et histoires passées.
import { activeEffects } from '../../game/content/state'
import type { GameState } from '../../game/state'
import { contentImg, isPortrait } from './img'
import './content.css'

export function Journal({ s }: { s: GameState }) {
  const fx = activeEffects(s)
  const log = s.content.journal
  if (!fx.length && !log.length) return null
  const sign = (n: number) => (n > 0 ? '+' : '−') + Math.abs(n)
  return (
    <>
      <h3 className="section">Journal du parc</h3>
      {fx.length > 0 && (
        <span className="chips-out left">
          {fx.map((e, i) => (
            <i key={i} className={(e.demand ?? e.sat ?? 0) > 0 ? 'good' : 'bad'}>
              {e.label} : {e.demand ? `${sign(e.demand)} % d’affluence` : `${sign(e.sat ?? 0)} satisfaction`}, {e.until > s.totalDays ? `encore ${e.until - s.totalDays} j` : 'dernier jour'}
            </i>
          ))}
        </span>
      )}
      <ul className="journal">
        {log.slice(0, 12).map((j, i) => (
          <li key={i}>
            {j.img && <img className={isPortrait(j.img) ? 'portrait' : ''} src={contentImg(j.img)} alt="" />}
            <div className="grow"><b>{j.title}</b><span>{j.text}</span><span className="muted small">Saison {j.year} · jour {j.day} du parc</span></div>
          </li>
        ))}
      </ul>
    </>
  )
}
