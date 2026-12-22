import { useRef, useState } from 'react'

export function Sheet({ title, sub, img, onClose, children }: { title: string; sub?: string; img?: string; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const drag = useRef<{ y: number; dy: number } | null>(null)
  const [closing, setClosing] = useState(false)
  const close = () => {
    if (closing) return
    setClosing(true)
    setTimeout(onClose, 180)
  }
  // glisser vers le bas depuis l'en-tête pour fermer, comme une feuille iOS
  const down = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('button')) return
    drag.current = { y: e.clientY, dy: 0 }
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }
  const move = (e: React.PointerEvent) => {
    if (!drag.current || !ref.current) return
    drag.current.dy = Math.max(0, e.clientY - drag.current.y)
    ref.current.style.transform = `translateY(${drag.current.dy}px)`
    ref.current.style.transition = 'none'
  }
  const up = () => {
    if (!drag.current || !ref.current) return
    const dy = drag.current.dy
    drag.current = null
    ref.current.style.transition = ''
    ref.current.style.transform = ''
    if (dy > 70) close()
  }
  return (
    <>
      <div className={'sheet-backdrop' + (closing ? ' out' : '')} onClick={close} />
      <div ref={ref} className={'sheet' + (closing ? ' out' : '')} role="dialog" aria-label={title}>
        <div className="sheet-drag" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          <div className="sheet-grip" />
          <div className="sheet-head">
            {img && <img className="sheet-img" src={img} alt="" />}
            <div className="sheet-title"><h2>{title}</h2>{sub && <span className="muted">{sub}</span>}</div>
            <button className="close" onClick={close} aria-label="Fermer">✕</button>
          </div>
        </div>
        <div className="sheet-body">{children}</div>
      </div>
    </>
  )
}
