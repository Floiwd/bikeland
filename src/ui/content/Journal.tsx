// Journal du parc : effets en cours et histoires passées.
import { activeEffects } from '../../game/content/state'
import { decisionTold } from '../../game/content/recall'
import type { GameState } from '../../game/state'
import { eur } from '../format'
import { contentImg, isPortrait } from './img'
import { fr } from './text'
import './content.css'

export function Journal({ s }: { s: GameState }) {
  const fx = activeEffects(s)
  const log = s.content.journal
  const book = s.content.yearbook
  if (!fx.length && !log.length && !book.length) return null
  const sign = (n: number) => (n > 0 ? '+' : '−') + Math.abs(n)
  return (
    <>
      <h3 className="section">Journal du parc</h3>
      {fx.length > 0 && (
        <span className="chips-out left">
          {fx.map((e, i) => (
            <i key={i} className={(e.demand ?? e.sat ?? 0) > 0 ? 'good' : 'bad'}>
              {e.label} : {e.demand ? `${sign(e.demand)}00A0% d’affluence` : `${sign(e.sat ?? 0)} satisfaction`}, {e.until > s.totalDays ? `encore ${e.until - s.totalDays} j` : 'dernier jour'}
            </i>
          ))}
        </span>
      )}
      <ul className="journal">
        {log.slice(0, 12).map((j, i) => {
          const choice = decisionTold(j)
          return (
          <li key={i}>
            {j.img && <img className={isPortrait(j.img) ? 'portrait' : ''} src={contentImg(j.img)} alt="" />}
            <div className="grow"><b>{fr(j.title)}</b>{choice && <span className="muted small">{fr(`Ton choix : « ${choice.label} »`)}</span>}<span>{fr(j.text)}</span><span className="muted small">Saison {j.year} · jour {j.day} du parc</span></div>
          </li>
          )
        })}
      </ul>
      {book.length > 0 && (
        <details className="help">
          <summary>Le livre du parc, {book.length} page{book.length > 1 ? 's' : ''}</summary>
          <ul className="journal">
            {book.map((p, i) => (
              <li key={i}>
                <img className={isPortrait(p.img) ? 'portrait' : ''} src={contentImg(p.img)} alt="" loading="lazy" />
                <div className="grow"><b>{fr(p.title)}</b><span>{fr(p.text)}</span>{p.margin && <em className="margin-note">{fr(p.margin)}</em>}<span className="muted small">{p.name ? fr(`« ${p.name} » · `) : ''}{p.park > 1 ? `Parc n° ${p.park} · ` : ''}Saison {p.year} · {eur(p.revenue)} de recette</span>
                  {!!p.awards?.length && (
                    <details className="awards">
                      <summary>Les Casques d’or</summary>
                      {p.awards.map((a, k) => <p key={k}><b>{a.prize}</b>{fr(`${a.winner}. ${a.word}`)}</p>)}
                    </details>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </details>
      )}
    </>
  )
}
