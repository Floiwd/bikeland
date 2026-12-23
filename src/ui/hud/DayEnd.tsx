import { useEffect } from 'react'
import { holdBanners } from '../panels'
import { WEATHER } from '../../game/data'
import { eveningWord } from '../../game/content/evening'
import { contentImg } from '../content/img'
import { fr } from '../content/text'
import { useEngine } from '../context'
import { eur, icon, satIcon, WEATHER_ICON } from '../format'

const Delta = ({ now, prev }: { now: number; prev?: number }) => {
  if (!prev) return null
  const p = Math.round(((now - prev) / prev) * 100)
  return p === 0 ? null : <em className={p > 0 ? 'ok' : 'bad'}>{p > 0 ? '+' : '−'}{Math.abs(p)} %</em>
}

export function DayEnd() {
  const e = useEngine()
  useEffect(holdBanners, []) // les annonces attendent le matin
  const s = e.state
  const d = s.lastDay!
  // le dernier point de l'historique est la journée qui vient de finir : on compare à celle d'avant
  const prev = s.history[s.history.length - 2]
  const rev = d.forfaits + d.services
  const record = s.history.length > 1 && rev > 0 && rev >= s.stats.bestDay
  const word = eveningWord(s)
  return (
    <button className="dayend" onClick={() => e.skipDayEnd()} aria-label="Passer au jour suivant">
      <h2>Fin du jour {d.day}</h2>
      {record && <span className="record">Record de recette !</span>}
      <span className="dayend-grid">
        <span><img src={icon('riders')} alt="" /><b>{d.riders}</b><span>{d.riders > 1 ? 'riders' : 'rider'} <Delta now={d.riders} prev={prev?.riders} /></span></span>
        <span><img src={icon('argent')} alt="" /><b>{eur(rev)}</b><span>recette <Delta now={rev} prev={prev?.revenue} /></span></span>
        <span><img src={satIcon(d.satisfaction)} alt="" /><b>{d.satisfaction} %</b><span>satisfaction</span></span>
        <span><img src={icon('star')} alt="" /><b>+{d.xp}</b><span>XP</span></span>
      </span>
      {word && <span className="evening"><img src={contentImg(word.img)} alt="" /><span>{word.who && <b>{word.who}</b>}{fr(word.who ? `« ${word.text} »` : word.text)}</span></span>}
      {d.lost > 0 && <span className="warn">{eur(d.lost)} perdus : coffres pleins. Récolte plus souvent ou engage des gérants.</span>}
      <span className="tomorrow"><img src={icon(WEATHER_ICON[s.forecast])} alt="" />Demain : {WEATHER[s.forecast].name}</span>
      <span className="muted small">Touche pour passer au jour suivant</span>
    </button>
  )
}
