// Mini-carte : apparaît pendant qu'on se déplace, montre la partie visible ; on y glisse le doigt pour se déplacer.
import { useEffect, useRef, type PointerEvent } from 'react'
import { MAP, WORLD_ID } from '../../game/data'
import { engine } from '../context'
import { ART } from '../format'

const SHOW_MS = 1800

export function MiniMap() {
  const ref = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLElement>(null)
  useEffect(() => {
    let id = 0
    const loop = () => {
      id = requestAnimationFrame(loop)
      const cam = engine.camera, el = ref.current, f = frame.current
      if (!cam || !el || !f) return
      // inutile quand la carte tient presque entière à l'écran
      const on = performance.now() - cam.movedAt < SHOW_MS && cam.zoom > cam.minZoom * 1.08
      if (on !== el.classList.contains('on')) el.classList.toggle('on', on)
      if (!on) return
      const v = cam.view(), w = el.clientWidth, h = el.clientHeight
      const x = Math.max(0, (v.x - MAP.x) / MAP.w), y = Math.max(0, (v.y - MAP.y) / MAP.h)
      f.style.transform = `translate(${x * w}px, ${y * h}px)`
      f.style.width = `${Math.min(1 - x, v.w / MAP.w) * w}px`
      f.style.height = `${Math.min(1 - y, v.h / MAP.h) * h}px`
    }
    loop()
    return () => cancelAnimationFrame(id)
  }, [])
  const go = (e: PointerEvent<HTMLDivElement>) => {
    if (e.type === 'pointerdown') e.currentTarget.setPointerCapture(e.pointerId)
    else if (!e.buttons) return
    const r = e.currentTarget.getBoundingClientRect()
    engine.camera?.jumpTo(MAP.x + ((e.clientX - r.left) / r.width) * MAP.w, MAP.y + ((e.clientY - r.top) / r.height) * MAP.h)
  }
  return (
    <div ref={ref} className="minimap" aria-hidden="true" style={{ backgroundImage: `url(${ART}thumb-${WORLD_ID}.webp)` }} onPointerDown={go} onPointerMove={go}>
      <i ref={frame} />
    </div>
  )
}
