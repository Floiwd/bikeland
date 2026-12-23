import { useEffect, useRef, useState } from 'react'
import { holdBanners } from '../panels'
import { Backdrop } from './Backdrop'

// une feuille à onglets agrandie le reste jusqu'à la fin de la partie en cours
let keepTall = false

/** Feuille façon iOS : glisser vers le bas ferme, vers le haut agrandit. */
export function Sheet({ title, sub, img, onClose, tabs, children }: { title: string; sub?: string; img?: string; onClose: () => void; tabs?: React.ReactNode; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const drag = useRef<{ y: number; dy: number; t: number; v: number } | null>(null)
  const [closing, setClosing] = useState(false)
  const [tall, setTall] = useState(!!tabs && keepTall)
  const size = (v: boolean) => { setTall(v); if (tabs) keepTall = v }
  const close = () => {
    if (closing) return
    setClosing(true)
    setTimeout(onClose, 180)
  }
  const closeRef = useRef(close)
  closeRef.current = close
  useEffect(holdBanners, []) // les annonces cacheraient l'argent et le haut de la feuille : elles attendent sa fermeture
  useEffect(() => {
    // lecteurs d'écran et clavier : le focus entre dans la feuille puis revient où il était
    const before = document.activeElement as HTMLElement | null
    ref.current?.focus({ preventScroll: true })
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') closeRef.current() }
    window.addEventListener('keydown', key)
    return () => { window.removeEventListener('keydown', key); before?.focus?.({ preventScroll: true }) }
  }, [])
  const down = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('button')) return
    drag.current = { y: e.clientY, dy: 0, t: performance.now(), v: 0 }
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }
  const move = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d || !ref.current) return
    const dy = e.clientY - d.y
    const now = performance.now()
    d.v = (dy - d.dy) / Math.max(1, now - d.t)
    d.t = now
    d.dy = dy
    // vers le haut : résistance élastique
    ref.current.style.transform = `translateY(${dy > 0 ? dy : -Math.sqrt(-dy) * 2}px)`
    ref.current.style.transition = 'none'
  }
  const up = () => {
    const d = drag.current
    if (!d || !ref.current) return
    drag.current = null
    ref.current.style.transition = ''
    ref.current.style.transform = ''
    if (d.dy < -40 || d.v < -0.5) size(true)
    else if (tall && d.dy > 50 && d.dy < 220 && d.v < 1.2) size(false)
    else if (d.dy > 90 || (d.dy > 20 && d.v > 0.5)) close()
  }
  return (
    <>
      <Backdrop className={'sheet-backdrop' + (closing ? ' out' : '')} onClose={close} />
      <div ref={ref} tabIndex={-1} className={'sheet' + (closing ? ' out' : '') + (tall ? ' tall' : '') + (tabs ? ' tabbed' : '')} role="dialog" aria-label={title}>
        <div className="sheet-drag" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          <div className="sheet-grip" />
          <div className="sheet-head">
            {img && <img className="sheet-img" src={img} alt="" />}
            <div className="sheet-title"><h2>{title}</h2>{sub && <span className="muted">{sub}</span>}</div>
            <button className="close" onClick={close} aria-label="Fermer">✕</button>
          </div>
        </div>
        {tabs}
        <div className="sheet-body">{children}</div>
      </div>
    </>
  )
}
