import { useEffect, useRef, useState } from 'react'
import { haptic } from '../haptics'
import { useEngine } from '../context'
import { eur, icon } from '../format'

/** Appui long : répète l'action de plus en plus vite. Un appui bref reste un simple clic. */
export function useRepeat(action: () => unknown, enabled = true) {
  const fn = useRef(action)
  fn.current = action
  const on = useRef(enabled)
  on.current = enabled
  const timer = useRef(0)
  const repeated = useRef(false)
  const stop = () => { clearTimeout(timer.current); timer.current = 0 }
  useEffect(() => stop, [])
  return {
    onPointerDown: () => {
      repeated.current = false
      stop()
      const next = (wait: number) => {
        timer.current = window.setTimeout(() => {
          if (!on.current) { stop(); return }
          repeated.current = true
          fn.current()
          next(Math.max(70, wait * 0.8))
        }, wait)
      }
      next(420)
    },
    onPointerUp: stop, onPointerLeave: stop, onPointerCancel: stop,
    // le clic qui suit un appui long ne doit pas acheter une fois de trop
    onClick: () => { if (repeated.current) repeated.current = false; else fn.current() },
  }
}

/**
 * Bouton d'achat. Trop cher : il affiche ce qui manque au lieu de se griser sans explication.
 * Avec `repeat`, garder le doigt appuyé enchaîne les achats.
 * En gemmes, plus rares, un premier appui demande confirmation : un doigt qui défile ne dépense rien.
 */
export function Buy({ cost, onBuy, label, locked, gems, tone = 'green', wide, repeat, say }: {
  cost: number; onBuy: () => unknown; label?: string; locked?: string; gems?: boolean; tone?: 'green' | 'gold' | 'night'; wide?: boolean; repeat?: boolean
  /** ce que lit VoiceOver quand le bouton ne montre que le prix */
  say?: string
}) {
  const s = useEngine().state
  const have = gems ? s.gems : s.money
  const poor = have < cost
  const [sure, setSure] = useState(false)
  useEffect(() => {
    if (!sure) return
    const t = setTimeout(() => setSure(false), 3500)
    return () => clearTimeout(t)
  }, [sure])
  const gemTap = () => { if (poor || sure) { setSure(false); onBuy() } else { haptic('light'); setSure(true) } }
  const press = useRepeat(onBuy, !!repeat && !poor && !locked)
  const price = gems ? cost.toLocaleString('fr-FR') : eur(cost)
  const missing = gems ? `${cost - have}` : eur(Math.ceil(cost - have))
  return (
    <button {...(repeat ? press : { onClick: gems ? gemTap : onBuy })} disabled={!!locked} aria-disabled={poor || undefined}
      aria-label={say && `${say}, ${price}${poor ? `, manque ${missing}` : ''}`}
      className={`btn ${gems ? 'gem' : tone}${wide ? ' wide' : ''}${poor && !locked ? ' poor' : ''}${sure ? ' sure' : ''}`}>
      {locked ? <><img src={icon('cadenas')} alt="" />{locked}</> : (
        <span className="buy-txt">
          <span>{gems && <img src={icon('gemme')} alt="" />}{label ? `${label} · ${price}` : price}</span>
          {poor ? <small>manque {missing}</small> : sure && <small>Confirmer ?</small>}
        </span>
      )}
    </button>
  )
}
