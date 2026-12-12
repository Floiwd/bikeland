import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { BUILDINGS, CLOSE_MIN, ELEMENTS, PISTES, type BuildingId } from '../game/data'
import { Engine } from '../game/engine'
import { createScene } from '../game/render'
import { attractiveness, expectedRiders, fairPrice, pisteFun, upgradeValue } from '../game/sim'

const engine = new Engine()
// accès debug depuis la console
;(window as unknown as { bikeland: Engine }).bikeland = engine

const eur = (n: number) => `${Math.floor(n).toLocaleString('fr-FR')} €`
const clock = (min: number) => {
  const m = Math.min(min, CLOSE_MIN)
  return `${Math.floor(m / 60)}h${String(Math.floor(m % 60)).padStart(2, '0')}`
}

function useEngine() {
  useSyncExternalStore(engine.subscribe, engine.getVersion)
  return engine
}

function GameCanvas() {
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
          <b>BikeLand</b>
          <div className="loadbar"><i style={{ width: `${Math.round(progress * 100)}%` }} /></div>
        </div>
      )}
    </>
  )
}

export default function App() {
  const e = useEngine()
  const s = e.state
  const [panel, setPanel] = useState<null | 'forfait' | 'bilan' | 'menu'>(null)
  const sel = e.selection
  const open = (p: typeof panel) => { e.select(null); setPanel(p) }

  return (
    <div className="app">
      <GameCanvas />

      <header className="hud">
        <div className="pill money">{eur(s.money)}</div>
        <div className="pill" title="Satisfaction">
          <span className={'face ' + (s.reputation >= 70 ? 'good' : s.reputation >= 45 ? 'mid' : 'bad')} />
          {Math.round(s.reputation)} %
        </div>
        <div className="pill">J{s.day} · {clock(s.time)}</div>
        <button className="pill speed" onClick={() => e.setSpeed(e.speed === 1 ? 2 : e.speed === 2 ? 4 : 1)}>
          ×{e.speed}
        </button>
      </header>

      <nav className="bar">
        <button onClick={() => open('forfait')}><b>Forfait</b><span>{eur(s.price)}</span></button>
        <button onClick={() => open('bilan')}><b>Bilan</b><span>{s.riders.length} sur place</span></button>
        <button onClick={() => open('menu')}><b>Menu</b><span>BikeLand</span></button>
      </nav>

      {sel?.type === 'slot' && <ElementWheel sel={sel} />}
      {sel?.type === 'building' && <BuildingSheet id={sel.id} />}
      {sel?.type === 'piste' && <PisteSheet id={sel.pisteId} />}
      {!sel && panel === 'forfait' && <ForfaitSheet onClose={() => setPanel(null)} />}
      {!sel && panel === 'bilan' && <BilanSheet onClose={() => setPanel(null)} />}
      {!sel && panel === 'menu' && <MenuSheet onClose={() => setPanel(null)} />}

      {s.dayOver > 0 && s.lastDay && (
        <div className="dayend">
          <h2>Fin du jour {s.lastDay.day}</h2>
          <p>{s.lastDay.riders} riders · {eur(s.lastDay.forfaits + s.lastDay.cafe)} de recette</p>
          <p>Satisfaction du jour : {s.lastDay.satisfaction} %</p>
          {s.lastDay.lost > 0 && <p className="warn">{eur(s.lastDay.lost)} perdus : coffre plein. Récolte plus souvent ou engage un gérant.</p>}
        </div>
      )}

      {e.welcome && (
        <div className="modal">
          <div className="card">
            <h2>Bon retour !</h2>
            <p>Pendant ton absence ({Math.round(e.welcome.seconds / 60)} min), tes gérants ont encaissé</p>
            <p className="big">{eur(e.welcome.gain)}</p>
            <button className="primary" onClick={() => e.dismissWelcome()}>Récupérer</button>
          </div>
        </div>
      )}

      <Toast />
    </div>
  )
}

function Toast() {
  const e = useEngine()
  const [visible, setVisible] = useState<{ text: string; id: number } | null>(null)
  useEffect(() => {
    if (!e.toast) return
    setVisible(e.toast)
    const t = setTimeout(() => setVisible(null), 2200)
    return () => clearTimeout(t)
  }, [e.toast?.id])
  return visible ? <div className="toast" key={visible.id}>{visible.text}</div> : null
}

function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="sheet" role="dialog" aria-label={title}>
      <div className="sheet-head">
        <h2>{title}</h2>
        <button className="close" onClick={onClose} aria-label="Fermer">✕</button>
      </div>
      {children}
    </div>
  )
}

function ElementWheel({ sel }: { sel: { pisteId: string; slot: number; sx: number; sy: number } }) {
  const e = useEngine()
  const piste = PISTES.find((p) => p.id === sel.pisteId)!
  const R = 88
  // garde la roue dans l'écran
  const x = Math.max(R + 54, Math.min(window.innerWidth - R - 54, sel.sx))
  const y = Math.max(R + 90, Math.min(window.innerHeight - R - 110, sel.sy))
  return (
    <>
      <div className="wheel-backdrop" onClick={() => e.select(null)} />
      <div className="wheel" style={{ left: x, top: y }}>
        <div className="wheel-center" aria-label={piste.name} />
        {ELEMENTS.map((el, i) => {
          const a = (-90 + (i * 360) / ELEMENTS.length) * (Math.PI / 180)
          const allowed = el.levels.includes(piste.level)
          const afford = e.state.money >= el.cost
          return (
            <button
              key={el.id}
              className={'wheel-item' + (!allowed ? ' locked' : !afford ? ' poor' : '')}
              style={{ transform: `translate(${Math.cos(a) * R}px, ${Math.sin(a) * R}px)` }}
              onClick={() => (allowed ? e.buyElement(sel.pisteId, sel.slot, el.id) : e.showToast('Réservé aux pistes bleues'))}
            >
              <b>{el.name}</b>
              <span>{allowed ? `${eur(el.cost)} · +${el.fun}` : 'Bleue'}</span>
            </button>
          )
        })}
      </div>
    </>
  )
}

function BuildingSheet({ id }: { id: BuildingId }) {
  const e = useEngine()
  const s = e.state
  const def = BUILDINGS[id]
  const bs = s.buildings[id]
  return (
    <Sheet title={def.name} onClose={() => e.select(null)}>
      <p className="muted">{def.desc}</p>
      {id === 'navette' && (
        <p className="muted">File d’attente : {s.navetteQueue.length} riders</p>
      )}
      {id === 'caisse' && <p className="muted">File d’attente : {s.caisseQueue.length} riders</p>}
      <ul className="upgrades">
        {def.upgrades.map((u) => {
          const lvl = bs.levels[u.id]
          const max = lvl >= u.costs.length
          const cost = u.costs[lvl]
          return (
            <li key={u.id}>
              <div>
                <b>{u.name}</b>
                <span className="muted">
                  {u.values[lvl]}{u.unit}
                  {!max && <> → {u.values[lvl + 1]}{u.unit}</>}
                </span>
                <span className="dots">{u.costs.map((_, i) => <i key={i} className={i < lvl ? 'on' : ''} />)}</span>
              </div>
              <button className="buy" disabled={max || s.money < cost} onClick={() => e.buyUpgrade(id, u.id)}>
                {max ? 'Max' : eur(cost)}
              </button>
            </li>
          )
        })}
      </ul>
      {def.managerCost && (
        <div className="manager">
          {bs.manager ? (
            <p>✓ {def.managerName} engagé : la recette est encaissée automatiquement, même quand tu n’es pas là (8 h max).</p>
          ) : (
            <>
              <p><b>{def.managerName}</b><br /><span className="muted">Récolte à ta place et continue de gagner hors ligne.</span></p>
              <button className="buy" disabled={s.money < def.managerCost} onClick={() => e.hireManager(id)}>
                {eur(def.managerCost)}
              </button>
            </>
          )}
        </div>
      )}
      {def.managerCost && !bs.manager && bs.pending >= 1 && (
        <button className="primary wide" onClick={() => e.collect(id)}>Récolter {eur(bs.pending)}</button>
      )}
    </Sheet>
  )
}

function PisteSheet({ id }: { id: string }) {
  const e = useEngine()
  const s = e.state
  const def = PISTES.find((p) => p.id === id)!
  const st = s.pistes[id]
  return (
    <Sheet title={def.name} onClose={() => e.select(null)}>
      <p><span className={'tag ' + def.level}>{def.level === 'verte' ? 'Verte' : 'Bleue'}</span></p>
      {st.open ? (
        <>
          <p>Fun : <b>{pisteFun(s, id)}</b> · {st.slots.filter(Boolean).length}/{st.slots.length} emplacements aménagés</p>
          <p className="muted">Touche une pastille + sur la piste pour ajouter un élément.</p>
        </>
      ) : (
        <>
          <p>Tracé prêt, il ne reste qu’à l’ouvrir. Une nouvelle piste attire plus de riders confirmés.</p>
          <button className="primary wide" disabled={s.money < def.unlockCost} onClick={() => e.unlockPiste(id)}>
            Ouvrir pour {eur(def.unlockCost)}
          </button>
        </>
      )}
    </Sheet>
  )
}

function ForfaitSheet({ onClose }: { onClose: () => void }) {
  const e = useEngine()
  const s = e.state
  const fair = fairPrice(s)
  return (
    <Sheet title="Forfait journée" onClose={onClose}>
      <div className="price">
        <button onClick={() => e.setPrice(s.price - 1)} aria-label="Baisser">−</button>
        <b>{eur(s.price)}</b>
        <button onClick={() => e.setPrice(s.price + 1)} aria-label="Augmenter">+</button>
      </div>
      <input type="range" min={5} max={60} value={s.price} onChange={(ev) => e.setPrice(Number(ev.target.value))} />
      <p>Prix jugé correct par les riders : <b>{eur(fair)}</b></p>
      <p className="muted">
        Plus cher que ça, tu gagnes plus par rider mais il en vient moins et ils sont moins contents.
        Affluence prévue : environ {expectedRiders(s)} riders par jour.
      </p>
    </Sheet>
  )
}

function BilanSheet({ onClose }: { onClose: () => void }) {
  const e = useEngine()
  const s = e.state
  const d = s.lastDay
  return (
    <Sheet title="Bilan" onClose={onClose}>
      <table className="stats">
        <tbody>
          <tr><th></th><th>Aujourd’hui</th><th>Hier</th></tr>
          <tr><td>Riders</td><td>{s.today.riders}</td><td>{d?.riders ?? '–'}</td></tr>
          <tr><td>Forfaits</td><td>{eur(s.today.forfaits)}</td><td>{d ? eur(d.forfaits) : '–'}</td></tr>
          <tr><td>Café</td><td>{eur(s.today.cafe)}</td><td>{d ? eur(d.cafe) : '–'}</td></tr>
          <tr><td>Perdu (coffre plein)</td><td>{eur(s.today.lost)}</td><td>{d ? eur(d.lost) : '–'}</td></tr>
        </tbody>
      </table>
      <p>Attractivité du parc : <b>{attractiveness(s)}</b> · Satisfaction : <b>{Math.round(s.reputation)} %</b></p>
      <p className="muted">
        En ce moment : {s.caisseQueue.length} à la caisse, {s.navetteQueue.length} à la navette,
        café {s.cafeSeats.length}/{upgradeValue(s, 'cafe', 'places')}.
      </p>
    </Sheet>
  )
}

function MenuSheet({ onClose }: { onClose: () => void }) {
  const e = useEngine()
  const [confirm, setConfirm] = useState(false)
  return (
    <Sheet title="BikeLand" onClose={onClose}>
      <p className="muted">Version 0.1 · prototype. Partie sauvegardée automatiquement sur cet appareil.</p>
      <p className="muted">Astuce iPhone : Partager → « Sur l’écran d’accueil » pour l’installer comme une appli.</p>
      {!confirm ? (
        <button className="wide" onClick={() => setConfirm(true)}>Recommencer une partie</button>
      ) : (
        <button className="danger wide" onClick={() => { e.reset(); setConfirm(false); onClose() }}>
          Confirmer : tout effacer
        </button>
      )}
    </Sheet>
  )
}
