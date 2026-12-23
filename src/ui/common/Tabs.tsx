import { useEffect, useRef } from 'react'
import { haptic } from '../haptics'
import { icon } from '../format'
import { swipeDir } from './swipe'

export interface Tab<T extends string> { id: T; label: string; ic: string; badge?: number }

/** Un champ, un mini-jeu ou une rangée qui défile de côté garde le geste pour lui. */
function ownsGesture(from: EventTarget | null, until: Element) {
  for (let x = from as Element | null; x && x !== until; x = x.parentElement) {
    const st = getComputedStyle(x)
    if (x.matches('input:not([type=checkbox]), textarea') || st.touchAction === 'none' || (x.scrollWidth > x.clientWidth + 1 && /auto|scroll/.test(st.overflowX))) return true
  }
  return false
}

/** Onglets d'une feuille : on touche, ou on glisse le contenu de côté pour passer au voisin. */
export function Tabs<T extends string>({ items, value, onChange }: { items: Tab<T>[]; value: T; onChange: (id: T) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const go = (dir: number) => {
    const next = items[items.findIndex((t) => t.id === value) + dir]
    if (!next) return false
    haptic('light')
    onChange(next.id)
    return true
  }
  const goRef = useRef(go)
  goRef.current = go
  useEffect(() => {
    const body = ref.current?.parentElement?.querySelector<HTMLElement>('.sheet-body')
    if (!body) return
    let from: { x: number; y: number; t: number } | null = null
    const start = (e: TouchEvent) => {
      const { clientX: x, clientY: y } = e.touches[0]
      from = e.touches.length > 1 || ownsGesture(e.target, body) ? null : { x, y, t: e.timeStamp }
    }
    const end = (e: TouchEvent) => {
      if (!from) return
      const { clientX, clientY } = e.changedTouches[0]
      const dir = swipeDir(from.x, clientX - from.x, clientY - from.y, e.timeStamp - from.t, window.innerWidth)
      from = null
      if (dir && goRef.current(dir) && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        body.animate([{ transform: `translateX(${dir * 36}px)`, opacity: 0.3 }, { transform: 'none', opacity: 1 }], { duration: 180, easing: 'ease-out' })
      }
    }
    const cancel = () => { from = null }
    body.addEventListener('touchstart', start, { passive: true })
    body.addEventListener('touchend', end, { passive: true })
    body.addEventListener('touchcancel', cancel)
    return () => { body.removeEventListener('touchstart', start); body.removeEventListener('touchend', end); body.removeEventListener('touchcancel', cancel) }
  }, [])
  return (
    <div ref={ref} className="tabs" role="tablist">
      {items.map((t) => (
        <button key={t.id} role="tab" aria-selected={t.id === value} className={t.id === value ? 'on' : ''} onClick={() => { haptic('light'); onChange(t.id) }}>
          <img src={icon(t.ic)} alt="" />{t.label}
          {!!t.badge && <em className="badge" aria-label={`${t.badge} à voir`}>{t.badge}</em>}
        </button>
      ))}
    </div>
  )
}
