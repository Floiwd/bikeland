import { useEffect, useRef, useState } from 'react'
import { createScene } from '../game/render'
import { engine } from './context'

export function GameCanvas() {
  const ref = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    let destroy: (() => void) | null = null
    let cancelled = false
    createScene(engine, ref.current!, setProgress).then((d) => {
      if (cancelled) d()
      else destroy = d
    })
    const visibility = () => (document.hidden ? engine.pageHidden() : engine.pageVisible())
    const hide = () => engine.pageHidden()
    const show = () => { if (!document.hidden) engine.pageVisible() }
    document.addEventListener('visibilitychange', visibility)
    window.addEventListener('pagehide', hide)
    window.addEventListener('pageshow', show)
    return () => {
      cancelled = true
      destroy?.()
      document.removeEventListener('visibilitychange', visibility)
      window.removeEventListener('pagehide', hide)
      window.removeEventListener('pageshow', show)
    }
  }, [])
  return (
    <>
      <div className="canvas" ref={ref} />
      {progress < 1 && (
        <div className="loading">
          <b>BikeLand</b>
          <span>Le parc se prépare…</span>
          <div className="loadbar"><i style={{ width: `${Math.round(progress * 100)}%` }} /></div>
        </div>
      )}
    </>
  )
}
