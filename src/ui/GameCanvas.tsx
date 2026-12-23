import { WORLD_ID } from '../game/data'
import { contentImg } from './content/img'
import { warmupLine } from '../game/content/warmup'
import { fr } from './content/text'
import { APP_ICON } from './format'
import { useEffect, useRef, useState } from 'react'
import { createScene } from '../game/render'
import { engine } from './context'
import { CrashScreen } from './Crash'

export function GameCanvas() {
  const ref = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let destroy: (() => void) | null = null
    let cancelled = false
    createScene(engine, ref.current!, setProgress).then((d) => {
      if (cancelled) d()
      else destroy = d
    }).catch((err) => { console.error(err); if (!cancelled) setFailed(true) })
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
      {failed && <CrashScreen text="Les images n’ont pas pu se charger. Vérifie ta connexion." />}
      {!failed && progress < 1 && (
        <div className="loading">
          <img className="scene" src={contentImg(`histoires/ouvre-${WORLD_ID}-rouge`)} alt="" onError={(e) => { if (e.currentTarget.className) { e.currentTarget.className = ''; e.currentTarget.src = APP_ICON } }} />
          <b>BikeLand</b>
          <div className="loadbar"><i style={{ width: `${Math.round(progress * 100)}%` }} /></div>
          <Warmup />
          <SlowNetwork key={progress} />
        </div>
      )}
    </>
  )
}

/** Rien de nouveau depuis 20 s : le jeu réessaie tout seul, et le joueur peut aussi relancer. */
function SlowNetwork() {
  const [slow, setSlow] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setSlow(true), 20_000)
    return () => clearTimeout(t)
  }, [])
  if (!slow) return null
  return (
    <>
      <span>La connexion est lente, le chargement continue…</span>
      <button className="btn gold" style={{ width: 'auto' }} onClick={() => location.reload()}>Réessayer</button>
    </>
  )
}

/** Les préparatifs du matin défilent pendant que les images arrivent. */
function Warmup() {
  const [seed] = useState(() => Math.floor(Math.random() * 1000))
  const [turn, setTurn] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setTurn((n) => n + 1), 3200)
    return () => clearInterval(t)
  }, [])
  const { text, hint } = warmupLine(seed, turn)
  return <p key={turn} className="warmup">{hint && <b>Le savais-tu ? </b>}{fr(text)}</p>
}
