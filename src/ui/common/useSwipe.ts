import { useEffect, useRef, type RefObject } from 'react'
import { swipeDir } from './swipe'

/** Un champ, un mini-jeu ou une rangée qui défile de côté garde le geste pour lui. */
function ownsGesture(from: EventTarget | null, until: Element) {
  for (let x = from as Element | null; x && x !== until; x = x.parentElement) {
    const st = getComputedStyle(x)
    if (x.matches('input:not([type=checkbox]), textarea') || st.touchAction === 'none' || (x.scrollWidth > x.clientWidth + 1 && /auto|scroll/.test(st.overflowX))) return true
  }
  return false
}

/** Glisser de côté dans la feuille qui contient `ref` appelle go(1) ou go(-1) ; go renvoie faux s'il n'y a rien de ce côté. */
export function useSwipe(ref: RefObject<HTMLElement | null>, go: (dir: number) => boolean) {
  const goRef = useRef(go)
  goRef.current = go
  useEffect(() => {
    const body = ref.current?.closest('.sheet')?.querySelector<HTMLElement>('.sheet-body')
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
      if (dir && goRef.current(dir)) slideIn(body, dir)
    }
    const cancel = () => { from = null }
    body.addEventListener('touchstart', start, { passive: true })
    body.addEventListener('touchend', end, { passive: true })
    body.addEventListener('touchcancel', cancel)
    return () => { body.removeEventListener('touchstart', start); body.removeEventListener('touchend', end); body.removeEventListener('touchcancel', cancel) }
  }, [])
}

/** Le nouveau contenu arrive du côté où l'on va. */
export function slideIn(body: Element, dir: number) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  body.animate([{ transform: `translateX(${dir * 36}px)`, opacity: 0.3 }, { transform: 'none', opacity: 1 }], { duration: 180, easing: 'ease-out' })
}
