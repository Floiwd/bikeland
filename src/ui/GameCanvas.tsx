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
    const save = () => engine.save()
    document.addEventListener('visibilitychange', save)
    window.addEventListener('pagehide', save)
    return () => {
      cancelled = true
      destroy?.()
      document.removeEventListener('visibilitychange', save)
      window.removeEventListener('pagehide', save)
    }
  }, [])
  return (
    <>
      <div className="canvas" ref={ref} />
      {progress < 1 && (
        <div className="loading">
          <img src={`${import.meta.env.BASE_URL}icon-192.png`} alt="" />
          <b>BikeLand</b>
          <span>Le parc se prépare…</span>
          <div className="loadbar"><i style={{ width: `${Math.round(progress * 100)}%` }} /></div>
        </div>
      )}
    </>
  )
}
