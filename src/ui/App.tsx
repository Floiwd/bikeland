import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import {
  BUILDINGS, CONSTRUCTIBLES, LIGHT_COST, LIGHT_LEVEL, WORLD, WORLDS, WORLD_ID, ELEMENTS, EVENTS, LEVEL_XP, LOTS, MONTHS, PISTES, SEASON_DAYS, WEATHER,
  STYLE, STYLE_NAME, levelOf, type BuildingId, type Level, type Weather,
} from '../game/data'
import { Engine } from '../game/engine'
import { createScene } from '../game/render'
import * as sim from '../game/sim'
import { activeObjectives, claimable, isDone } from '../game/objectives'
import { haptic, hapticsOn, setHaptics } from './haptics'
import { isMusicOn, isSoundOn, setMusic, setSound } from './audio'
import { dailyDef, dailyGems, dailyMoney } from '../game/daily'
import * as save from '../game/save'
import { COMPET_LEVEL, COMPET_PISTE_OK, COMPET_TIERS, STARS, STAR_LEVEL, STAR_PERK } from '../game/events'

const engine = new Engine()
;(window as unknown as { bikeland: Engine }).bikeland = engine

const ART = import.meta.env.BASE_URL + 'art/'
const icon = (k: string) => `${ART}ui/ico-${k}.png`
const SPRITE_OF: Partial<Record<BuildingId, string>> = { telesiege: 'telesiege-bas', teleski: 'teleski-bas' }
const sprite = (b: BuildingId) => `${ART}${SPRITE_OF[b] ?? b}.png`

const eur = (n: number) => `${Math.floor(n).toLocaleString('fr-FR')} €`
const clock = (min: number) => {
  const m = Math.min(min, sim.closeMin(engine.state))
  return `${Math.floor(m / 60)}h${String(Math.floor(m % 60)).padStart(2, '0')}`
}
const LEVEL_NAME: Record<Level, string> = { verte: 'Verte', bleue: 'Bleue', rouge: 'Rouge', noire: 'Noire' }
const WEATHER_ICON: Record<Weather, string> = { soleil: 'soleil', nuageux: 'nuage', pluie: 'pluie', orage: 'orage' }
const satIcon = (r: number) => icon(r >= 70 ? 'sat-bon' : r >= 45 ? 'sat-moyen' : 'sat-mauvais')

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

type Panel = null | 'construire' | 'pistes' | 'forfaits' | 'bilan' | 'objectifs' | 'menu' | 'events'

export default function App() {
  const e = useEngine()
  const s = e.state
  const [panel, setPanel] = useState<Panel>(null)
  const sel = e.selection
  const open = (p: Panel) => { e.select(null); setPanel(panel === p ? null : p) }
  const close = () => setPanel(null)
  const lvl = levelOf(s.xp)
  const lo = LEVEL_XP[lvl - 1] ?? 0
  const hi = LEVEL_XP[lvl] ?? lo + 1
  const pct = Math.min(1, (s.xp - lo) / (hi - lo))
  const ev = sim.eventDef(s)
  const nObj = claimable(s) + (s.daily?.done && !s.daily.claimed ? 1 : 0)

  return (
    <div className="app">
      <GameCanvas />

      <header className="hud">
        <div className="hud-row">
          <MoneyChip money={s.money} />
          <button className="chip gems" onClick={() => open('forfaits')}><img src={icon('gemme')} alt="" />{s.gems}</button>
          <button className="level" onClick={() => open('objectifs')} aria-label={`Niveau ${lvl}`}
            style={{ background: `conic-gradient(var(--accent) ${pct * 360}deg, rgba(255,255,255,.35) 0)` }}>
            <span>{lvl}</span>
          </button>
        </div>
        <div className="hud-row small">
          <div className="chip"><img src={icon(WEATHER_ICON[s.weather])} alt={WEATHER[s.weather].name} />{MONTHS[sim.monthIndex(s)]} · J{s.day}</div>
          <div className="chip"><img src={icon('horloge')} alt="" />{clock(s.time)}</div>
          <div className="chip"><img src={satIcon(s.reputation)} alt="Satisfaction" />{Math.round(s.reputation)} %</div>
          <div className="chip"><img src={icon('riders')} alt="Riders" />{s.riders.length}</div>
          <button className="chip speed" onClick={() => e.setSpeed(e.speed === 1 ? 2 : e.speed === 2 ? 4 : 1)}>×{e.speed}</button>
        </div>
        {(ev || s.boost > 0 || sim.competToday(s) || s.starToday) && (
          <div className="hud-row small">
            {sim.competToday(s) && <div className="tagchip compet">Jour de course !</div>}
            {s.starToday && <div className="tagchip star">Star : {STARS.find((x) => x.id === s.starToday)?.name}</div>}
            {ev && <div className="tagchip event">{ev.name}</div>}
            {s.boost > 0 && <div className="tagchip boost">Campagne pub · {s.boost} j</div>}
          </div>
        )}
      </header>

      <nav className="bar">
        <NavBtn ic="construire" label="Construire" on={panel === 'construire'} onClick={() => open('construire')} />
        <NavBtn ic="pistes" label="Pistes" on={panel === 'pistes'} onClick={() => open('pistes')} />
        <NavBtn ic="forfait" label="Forfaits" on={panel === 'forfaits'} onClick={() => open('forfaits')} />
        <NavBtn ic="competition" label="Courses" on={panel === 'events'} onClick={() => open('events')} badge={s.starToday && s.stars[s.starToday]?.day === s.totalDays ? 1 : 0} />
        <NavBtn ic="bilan" label="Bilan" on={panel === 'bilan'} onClick={() => open('bilan')} />
        <NavBtn ic="objectifs" label="Objectifs" on={panel === 'objectifs'} onClick={() => open('objectifs')} badge={nObj} />
        <NavBtn ic="menu" label="Menu" on={panel === 'menu'} onClick={() => open('menu')} />
      </nav>

      {sel?.type === 'slot' && <ElementWheel sel={sel} />}
      {sel?.type === 'building' && <BuildingSheet id={sel.id} />}
      {sel?.type === 'piste' && <PisteSheet id={sel.pisteId} />}
      {sel?.type === 'lot' && <LotSheet id={sel.lotId} />}
      {!sel && panel === 'construire' && <ConstruireSheet onClose={close} />}
      {!sel && panel === 'pistes' && <PistesSheet onClose={close} />}
      {!sel && panel === 'forfaits' && <ForfaitsSheet onClose={close} />}
      {!sel && panel === 'bilan' && <BilanSheet onClose={close} />}
      {!sel && panel === 'events' && <EventsSheet onClose={close} />}
      {!sel && panel === 'objectifs' && <ObjectifsSheet onClose={close} />}
      {!sel && panel === 'menu' && <MenuSheet onClose={close} />}

      {s.dayOver > 0 && s.lastDay && <DayEnd />}

      {e.welcome && (
        <div className="modal">
          <div className="card">
            <img className="card-ico" src={icon('gerant')} alt="" />
            <h2>Bon retour !</h2>
            <p>Pendant ton absence ({Math.round(e.welcome.seconds / 60)} min), tes gérants ont encaissé</p>
            <p className="big">{eur(e.welcome.gain)}</p>
            <button className="btn gold wide" onClick={() => e.dismissWelcome()}>Récupérer</button>
          </div>
        </div>
      )}

      <ComboPop />
      <Banner />
      <Toast />
    </div>
  )
}

function NavBtn({ ic, label, on, onClick, badge }: { ic: string; label: string; on: boolean; onClick: () => void; badge?: number }) {
  return (
    <button className={on ? 'on' : ''} onClick={() => { haptic('light'); onClick() }}>
      <img src={icon(ic)} alt="" />
      <span>{label}</span>
      {!!badge && <i className="badge">{badge}</i>}
    </button>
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

function ComboPop() {
  const e = useEngine()
  const [v, setV] = useState<{ names: string[]; gain: number; id: number } | null>(null)
  useEffect(() => {
    if (!e.combo) return
    setV(e.combo)
    const t = setTimeout(() => setV(null), 2600)
    return () => clearTimeout(t)
  }, [e.combo?.id])
  return v ? (
    <div className="combo-pop" key={v.id}>
      <b>COMBO !</b>
      <span>{v.names.join(' · ')}</span>
      <em>+{v.gain} fun</em>
    </div>
  ) : null
}

function MoneyChip({ money }: { money: number }) {
  const prev = useRef(money)
  const [bump, setBump] = useState(0)
  useEffect(() => {
    if (money > prev.current + 0.5) setBump((b) => b + 1)
    prev.current = money
  }, [Math.floor(money)])
  return (
    <div className="chip money">
      <img key={bump} className={bump ? 'bump' : ''} src={icon('argent')} alt="" />
      <span className="num">{eur(money)}<small>{eur(sim.moneyPerMinute(engine.state) * engine.speed)}/min</small></span>
    </div>
  )
}

function Banner() {
  const e = useEngine()
  const [visible, setVisible] = useState<{ title: string; text: string; id: number; img?: string } | null>(null)
  useEffect(() => {
    if (!e.banner) return
    setVisible(e.banner)
    const t = setTimeout(() => setVisible(null), 4400)
    return () => clearTimeout(t)
  }, [e.banner?.id])
  return visible ? (
    <div className="banner" key={visible.id} onClick={() => setVisible(null)}>
      <img className={visible.img?.startsWith('portraits') ? 'portrait' : ''} src={visible.img ? (visible.img.startsWith('portraits') ? `${ART}${visible.img}.png` : icon(visible.img)) : icon('trophee-or')} alt="" />
      <div><b>{visible.title}</b><p>{visible.text}</p></div>
    </div>
  ) : null
}

function DayEnd() {
  const s = useEngine().state
  const d = s.lastDay!
  return (
    <div className="dayend">
      <h2>Fin du jour {d.day}</h2>
      <div className="dayend-grid">
        <div><img src={icon('riders')} alt="" /><b>{d.riders}</b><span>riders</span></div>
        <div><img src={icon('argent')} alt="" /><b>{eur(d.forfaits + d.services)}</b><span>recette</span></div>
        <div><img src={satIcon(d.satisfaction)} alt="" /><b>{d.satisfaction} %</b><span>satisfaction</span></div>
        <div><img src={icon('objectifs')} alt="" /><b>+{d.xp}</b><span>XP</span></div>
      </div>
      {d.lost > 0 && <p className="warn">{eur(d.lost)} perdus : coffres pleins. Récolte plus souvent ou engage des gérants.</p>}
      <p className="muted">Demain : {WEATHER[s.forecast].name}</p>
    </div>
  )
}

function Sheet({ title, sub, img, onClose, children }: { title: string; sub?: string; img?: string; onClose: () => void; children: React.ReactNode }) {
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

const PBar = ({ v, color }: { v: number; color?: string }) => (
  <div className="pbar"><i style={{ width: `${Math.max(0, Math.min(1, v)) * 100}%`, background: color }} /></div>
)

// ---------- Roue d'aménagement ----------
function ElementWheel({ sel }: { sel: { pisteId: string; slot: number; sx: number; sy: number } }) {
  const e = useEngine()
  const piste = PISTES.find((p) => p.id === sel.pisteId)!
  const els = ELEMENTS.filter((el) => el.levels.includes(piste.level))
  const R = els.length > 6 ? 108 : 96
  // aperçu : fun gagné si on pose cet élément ici, et s'il crée un combo
  const preview = (elId: string) => {
    const st = e.state.pistes[sel.pisteId]
    const old = st.slots[sel.slot]
    const before = sim.pisteFun(e.state, sel.pisteId)
    const nb = sim.pisteCombos(e.state, sel.pisteId).length
    st.slots[sel.slot] = elId
    const after = sim.pisteFun(e.state, sel.pisteId)
    const combos = sim.pisteCombos(e.state, sel.pisteId).length
    st.slots[sel.slot] = old
    return { gain: Math.round((after - before) * 10) / 10, combo: combos > nb }
  }
  const x = Math.max(R + 50, Math.min(window.innerWidth - R - 50, sel.sx))
  const y = Math.max(R + 120, Math.min(window.innerHeight - R - 120, sel.sy))
  return (
    <>
      <div className="wheel-backdrop" onClick={() => e.select(null)} />
      <div className="wheel" style={{ left: x, top: y }}>
        <div className="wheel-center"><span>{piste.name}</span></div>
        {els.map((el, i) => {
          const a = (-90 + (i * 360) / els.length) * (Math.PI / 180)
          const afford = e.state.money >= el.cost
          const pv = preview(el.id)
          return (
            <button key={el.id} className={'wheel-item' + (!afford ? ' poor' : '') + (pv.combo ? ' combo' : '')}
              style={{ transform: `translate(${Math.cos(a) * R}px, ${Math.sin(a) * R}px)`, animationDelay: `${i * 18}ms` }}
              onClick={() => e.buyElement(sel.pisteId, sel.slot, el.id)}>
              {pv.combo && <i className="combo-tag">COMBO</i>}
              <img src={`${ART}${el.id}.png`} alt="" />
              <b>{el.name}</b>
              <span>{eur(el.cost)} · <strong>+{pv.gain}</strong></span>
            </button>
          )
        })}
      </div>
    </>
  )
}

// ---------- Bâtiment ----------
function BuildingSheet({ id }: { id: BuildingId }) {
  const e = useEngine()
  const s = e.state
  const def = BUILDINGS[id]
  const bs = s.buildings[id]
  const lot = sim.lotOf(s, id)
  const cap = def.managerCost ? sim.capOf(s, id) : 0
  const queue = id === 'caisse' ? s.caisseQueue.length : id === 'navette' ? s.navetteQueue.length
    : s.liftQueues[id]?.length ?? (s.serviceSlots[id]?.length ?? 0)
  return (
    <Sheet title={def.name} sub={def.desc} img={sprite(id)} onClose={() => e.select(null)}>
      <div className="level-line">
        <span className="lvl-pill">Niveau {1 + Object.values(bs.levels).reduce((a, v) => a + v, 0)} / {1 + def.upgrades.reduce((a, u) => a + u.costs.length, 0)}</span>
        {bs.lastDayRevenue > 0 && <span className="muted">≈ {eur((bs.lastDayRevenue * 60) / 245)}/min</span>}
      </div>
      <div className="stats-row">
        <div><b>{eur(bs.todayRevenue)}</b><span>aujourd’hui</span></div>
        <div><b>{eur(bs.lastDayRevenue)}</b><span>hier</span></div>
        <div><b>{queue}</b><span>{id === 'caisse' || id === 'navette' || id === 'telesiege' || id === 'teleski' ? 'en file' : 'clients'}</span></div>
      </div>
      {def.managerCost && !bs.manager && (
        <div className="pending">
          <div><b>Coffre : {eur(bs.pending)}</b> <span className="muted">/ {eur(cap)}</span><PBar v={bs.pending / cap} color={bs.pending >= cap ? '#e5533d' : undefined} /></div>
          <button className="btn gold" disabled={bs.pending < 1} onClick={() => e.collect(id)}>Récolter</button>
        </div>
      )}
      <ul className="upgrades">
        {def.upgrades.map((u) => {
          const lvl = bs.levels[u.id]
          const max = lvl >= u.costs.length
          const cost = u.costs[lvl]
          return (
            <li key={u.id}>
              <img src={icon('upgrade')} alt="" />
              <div className="grow">
                <b>{u.name}</b>
                <span className="muted">{u.values[lvl]}{u.unit}{!max && <> → <b className="up">{u.values[lvl + 1]}{u.unit}</b></>}</span>
                <span className="dots">{u.costs.map((_, i) => <i key={i} className={i < lvl ? 'on' : ''} />)}</span>
              </div>
              <button className="btn green" disabled={max || s.money < cost} onClick={() => e.buyUpgrade(id, u.id)}>{max ? 'Max' : eur(cost)}</button>
            </li>
          )
        })}
      </ul>
      {def.managerCost && (
        <div className="manager">
          <img src={icon('gerant')} alt="" />
          {bs.manager ? (
            <p className="grow"><b>{def.managerName}</b><br /><span className="muted">Encaisse automatiquement, même hors ligne (8 h max).</span></p>
          ) : (
            <>
              <p className="grow"><b>{def.managerName}</b><br /><span className="muted">Récolte à ta place et gagne hors ligne.</span></p>
              <button className="btn green" disabled={s.money < def.managerCost} onClick={() => e.hireManager(id)}>{eur(def.managerCost)}</button>
            </>
          )}
        </div>
      )}
      {lot && (
        <button className="btn ghost wide" onClick={() => { e.focusOn(lot.x, lot.y); e.select(null) }}>
          Voir sur la carte
        </button>
      )}
    </Sheet>
  )
}

// ---------- Emplacement ----------
function LotSheet({ id }: { id: string }) {
  const e = useEngine()
  const s = e.state
  const def = LOTS.find((l) => l.id === id)!
  const st = s.lots[id]
  const lvl = sim.parkLevel(s)
  if (st.building && st.buildLeft > 0) {
    const b = BUILDINGS[st.building as BuildingId]
    const total = b.build?.time ?? 1
    const gems = sim.rushCost(s, id)
    return (
      <Sheet title={`Chantier : ${b.name}`} sub={`Encore ${Math.ceil(st.buildLeft)} s`} img={`${ART}chantier.png`} onClose={() => e.select(null)}>
        <PBar v={1 - st.buildLeft / total} />
        <button className="btn gem wide" disabled={s.gems < gems} onClick={() => e.rushBuild(id)}>
          <img src={icon('gemme')} alt="" /> Terminer maintenant · {gems}
        </button>
      </Sheet>
    )
  }
  if (!st.owned) {
    const locked = lvl < def.level
    return (
      <Sheet title="Emplacement à vendre" sub={locked ? `Se débloque au niveau ${def.level}` : 'Achète-le, puis choisis quoi y construire.'} img={`${ART}panneau.png`} onClose={() => e.select(null)}>
        <button className="btn gold wide" disabled={locked || s.money < def.price} onClick={() => e.buyLot(id)}>
          {locked ? <><img src={icon('cadenas')} alt="" /> Niveau {def.level}</> : `Acheter · ${eur(def.price)}`}
        </button>
      </Sheet>
    )
  }
  return (
    <Sheet title="Que construire ici ?" sub="Chaque bâtiment ne se construit qu’une fois." img={`${ART}panneau.png`} onClose={() => e.select(null)}>
      <div className="build-grid">
        {CONSTRUCTIBLES.map((b) => {
          const done = !!sim.lotOf(s, b.id)
          const locked = lvl < b.build.level
          return (
            <button key={b.id} className={'build-card' + (done ? ' done' : locked ? ' locked' : '')}
              disabled={done || locked || s.money < b.build.cost} onClick={() => e.construct(id, b.id)}>
              <img src={sprite(b.id)} alt="" />
              <b>{b.name}</b>
              <span>{done ? 'Déjà construit' : locked ? `Niveau ${b.build.level}` : `${eur(b.build.cost)} · ${b.build.time} s`}</span>
            </button>
          )
        })}
      </div>
    </Sheet>
  )
}

function ConstruireSheet({ onClose }: { onClose: () => void }) {
  const e = useEngine()
  const s = e.state
  const lvl = sim.parkLevel(s)
  return (
    <Sheet title="Construire" sub="Touche un emplacement pour le voir sur la carte." img={icon('construire')} onClose={onClose}>
      <ul className="list">
        {LOTS.filter((l) => !l.initial).map((l, i) => {
          const st = s.lots[l.id]
          const b = st.building && st.building !== 'parking' ? BUILDINGS[st.building] : null
          const status = b ? (st.buildLeft > 0 ? `Chantier : ${b.name}` : b.name)
            : st.owned ? 'Libre : à construire' : lvl < l.level ? `Niveau ${l.level} requis` : `À vendre · ${eur(l.price)}`
          return (
            <li key={l.id} onClick={() => { e.focusOn(l.x, l.y); e.select({ type: 'lot', lotId: l.id }); if (b && st.buildLeft <= 0) e.select({ type: 'building', id: st.building as BuildingId }) }}>
              <img src={b ? sprite(st.building as BuildingId) : `${ART}panneau.png`} alt="" />
              <div className="grow"><b>Emplacement {i + 1}</b><span className="muted">{status}</span></div>
              {!st.owned && lvl < l.level && <img className="lock" src={icon('cadenas')} alt="" />}
            </li>
          )
        })}
      </ul>
    </Sheet>
  )
}

// ---------- Pistes ----------
function PisteCard({ id }: { id: string }) {
  const e = useEngine()
  const s = e.state
  const def = PISTES.find((p) => p.id === id)!
  const st = s.pistes[id]
  const lvl = sim.parkLevel(s)
  const rc = sim.repairCost(s, id)
  const combos = st.open ? sim.pisteCombos(s, id) : []
  return (
    <div className="piste-card">
      <div className="piste-head">
        <span className={'tag ' + def.level}>{LEVEL_NAME[def.level]}</span>
        <b className="grow">{def.name}</b>
        {st.open && <span className="fun">Fun {sim.pisteFun(s, id)}</span>}
      </div>
      {st.open ? (
        <>
          <div className="cond"><span className="muted">État {Math.round(st.cond)} %</span><PBar v={st.cond / 100} color={st.cond < 40 ? '#e5533d' : st.cond < 70 ? '#f0b429' : undefined} /></div>
          <div className="line">
            {st.slots.map((el, i) => (
              <div key={i} className={'line-slot' + (el ? ' ' + STYLE[el] : '') + (combos.some((c) => c.at === i) ? ' linked' : '')}>
                {el ? <img src={`${ART}${el}.png`} alt={el} /> : <span>+</span>}
              </div>
            ))}
          </div>
          {combos.length > 0 ? (
            <div className="combos">{combos.map((c, i) => <span key={i} className="combo-chip">{c.name} <b>+{c.bonus}</b></span>)}
              {sim.fullBonus(s, id) > 1 && <span className="combo-chip gold">Piste complète <b>×1,2</b></span>}</div>
          ) : (
            <p className="muted small">Astuce : enchaîne les éléments du même style ({STYLE_NAME.flow}, {STYLE_NAME.saut}, {STYLE_NAME.technique}) ou des combos comme bosses puis table pour gagner beaucoup plus de fun.</p>
          )}
          <p className="muted">{st.slots.filter(Boolean).length}/{st.slots.length} aménagements · {def.lift ? BUILDINGS[def.lift].name : 'Navette'}</p>
          <div className="row">
            <button className="btn ghost" onClick={() => { const p = def.path[Math.floor(def.path.length / 2)]; e.focusOn(p.x, p.y); e.select({ type: 'piste', pisteId: id }) }}>Voir</button>
            <button className="btn green" disabled={st.cond >= 99 || s.money < rc} onClick={() => e.repairPiste(id)}>Réparer · {eur(rc)}</button>
          </div>
          {st.lit ? (
            <p className="night-tag"><img src={icon('nuit')} alt="" /> Éclairée : ouverte en nocturne jusqu’à 21 h (forfait nocturne {eur(sim.nightPrice(s))})</p>
          ) : (
            <button className="btn night wide" disabled={lvl < LIGHT_LEVEL || s.money < LIGHT_COST[def.level]} onClick={() => e.lightPiste(id)}>
              <img src={icon('nuit')} alt="" /> {lvl < LIGHT_LEVEL ? `Éclairage · niveau ${LIGHT_LEVEL}` : `Éclairer pour les nocturnes · ${eur(LIGHT_COST[def.level])}`}
            </button>
          )}
        </>
      ) : lvl < def.parkLevel ? (
        <p className="muted"><img className="inline" src={icon('cadenas')} alt="" /> Niveau {def.parkLevel} requis · {eur(def.unlockCost)}</p>
      ) : (
        <button className="btn gold wide" disabled={s.money < def.unlockCost} onClick={() => e.unlockPiste(id)}>Ouvrir · {eur(def.unlockCost)}</button>
      )}
    </div>
  )
}

function PisteSheet({ id }: { id: string }) {
  const e = useEngine()
  const def = PISTES.find((p) => p.id === id)!
  return (
    <Sheet title={def.name} sub="Touche une pastille + sur la piste pour l’aménager." img={icon('pistes')} onClose={() => e.select(null)}>
      <PisteCard id={id} />
    </Sheet>
  )
}

function PistesSheet({ onClose }: { onClose: () => void }) {
  const e = useEngine()
  const s = e.state
  return (
    <Sheet title="Pistes" sub="L’usure baisse le fun : répare ou engage une équipe." img={icon('pistes')} onClose={onClose}>
      {PISTES.map((p) => <PisteCard key={p.id} id={p.id} />)}
      <div className="manager">
        <img src={icon('personnel')} alt="" />
        {s.crew ? (
          <p className="grow"><b>Équipe d’entretien</b><br /><span className="muted">Répare chaque nuit · {eur(sim.CREW_DAILY)} par jour</span></p>
        ) : (
          <>
            <p className="grow"><b>Équipe d’entretien</b><br /><span className="muted">Répare toutes les pistes chaque nuit ({eur(sim.CREW_DAILY)}/jour)</span></p>
            <button className="btn green" disabled={s.money < sim.CREW_COST} onClick={() => e.hireCrew()}>{eur(sim.CREW_COST)}</button>
          </>
        )}
      </div>
    </Sheet>
  )
}

// ---------- Forfaits ----------
function PriceControl({ label, value, fair, set }: { label: string; value: number; fair: number; set: (n: number) => void }) {
  const diff = value - fair
  return (
    <div className="price-box">
      <div className="price-label"><b>{label}</b><span className={'muted ' + (diff > 3 ? 'bad' : diff < -3 ? 'cheap' : 'ok')}>Prix juste : {eur(fair)}</span></div>
      <div className="price">
        <button onClick={() => set(value - 1)} aria-label="Baisser">−</button>
        <b>{eur(value)}</b>
        <button onClick={() => set(value + 1)} aria-label="Augmenter">+</button>
      </div>
    </div>
  )
}

function ForfaitsSheet({ onClose }: { onClose: () => void }) {
  const e = useEngine()
  const s = e.state
  return (
    <Sheet title="Forfaits et marketing" img={icon('forfait')} onClose={onClose}>
      <label className="toggle-row">
        <span><b>Tarif automatique</b><br /><span className="muted">Suit tout seul le prix juste, au meilleur compromis entre recette et satisfaction. Touche − ou + pour reprendre la main.</span></span>
        <input type="checkbox" role="switch" checked={s.autoPrice} onChange={(ev) => { e.setAutoPrice(ev.target.checked); haptic('success') }} />
      </label>
      <PriceControl label="Journée" value={s.price} fair={sim.fairPrice(s)} set={(n) => e.setPrice(n)} />
      <PriceControl label="Demi-journée (après 13 h)" value={s.priceHalf} fair={sim.fairHalf(s)} set={(n) => e.setPriceHalf(n)} />
      <p className="muted">Affluence prévue aujourd’hui : environ <b>{sim.expectedRiders(s)}</b> riders. Plus cher que le prix juste : moins de monde et moins de satisfaction.</p>
      <div className="manager">
        <img src={icon('marketing')} alt="" />
        <p className="grow"><b>Campagne de pub</b><br /><span className="muted">+50 % d’affluence pendant 2 jours</span></p>
        <button className="btn gem" disabled={s.gems < sim.BOOST_GEMS} onClick={() => e.buyBoost()}><img src={icon('gemme')} alt="" />{sim.BOOST_GEMS}</button>
      </div>
      <div className="manager">
        <img src={icon('argent')} alt="" />
        <p className="grow"><b>Échanger des gemmes</b><br /><span className="muted">10 gemmes → {eur(sim.cashForGems(s))}</span></p>
        <button className="btn gem" disabled={s.gems < 10} onClick={() => e.exchangeGems()}><img src={icon('gemme')} alt="" />10</button>
      </div>
    </Sheet>
  )
}

// ---------- Bilan ----------
function BilanSheet({ onClose }: { onClose: () => void }) {
  const e = useEngine()
  const s = e.state
  const d = s.lastDay
  const hist = s.history.slice(-14)
  const max = Math.max(1, ...hist.map((h) => h.revenue))
  const ev = sim.eventDef(s)
  return (
    <Sheet title="Bilan" sub={`Saison ${s.year} · ${MONTHS[sim.monthIndex(s)]}`} img={icon('bilan')} onClose={onClose}>
      <div className="season"><span className="muted">Jour {s.day}/{SEASON_DAYS}</span><PBar v={s.day / SEASON_DAYS} /></div>
      <div className="weather-row">
        <div><img src={icon(WEATHER_ICON[s.weather])} alt="" /><span>Aujourd’hui<br /><b>{WEATHER[s.weather].name}</b></span></div>
        <div><img src={icon(WEATHER_ICON[s.forecast])} alt="" /><span>Demain<br /><b>{WEATHER[s.forecast].name}</b></span></div>
      </div>
      {ev && <p className="event-box"><b>{ev.name}</b> · {ev.desc}</p>}
      <table className="stats">
        <tbody>
          <tr><th></th><th>Aujourd’hui</th><th>Hier</th></tr>
          <tr><td>Riders</td><td>{s.today.riders}</td><td>{d?.riders ?? '–'}</td></tr>
          <tr><td>Forfaits</td><td>{eur(s.today.forfaits)}</td><td>{d ? eur(d.forfaits) : '–'}</td></tr>
          <tr><td>Services</td><td>{eur(s.today.services)}</td><td>{d ? eur(d.services) : '–'}</td></tr>
          <tr><td>Perdu (coffres pleins)</td><td>{eur(s.today.lost)}</td><td>{d ? eur(d.lost) : '–'}</td></tr>
        </tbody>
      </table>
      {hist.length > 0 && (
        <div className="chart" aria-label="Recette des derniers jours">
          {hist.map((h) => (
            <div key={h.day} title={`J${h.day} : ${eur(h.revenue)}`}><i style={{ height: `${(h.revenue / max) * 100}%` }} /><span>{h.day}</span></div>
          ))}
        </div>
      )}
      <p className="muted">Attractivité : <b>{sim.attractiveness(s)}</b> · Satisfaction : <b>{Math.round(s.reputation)} %</b> · Record : <b>{eur(s.stats.bestDay)}</b></p>
    </Sheet>
  )
}

// ---------- Objectifs ----------
function ObjectifsSheet({ onClose }: { onClose: () => void }) {
  const e = useEngine()
  const s = e.state
  const lvl = levelOf(s.xp)
  const lo = LEVEL_XP[lvl - 1] ?? 0
  const hi = LEVEL_XP[lvl]
  const objs = activeObjectives(s)
  return (
    <Sheet title="Objectifs" img={icon('objectifs-liste')} onClose={onClose}>
      <div className="level-box">
        <div className="level big-level"><span>{lvl}</span></div>
        <div className="grow">
          <b>Niveau {lvl} du parc</b>
          {hi ? <><PBar v={(s.xp - lo) / (hi - lo)} /><span className="muted">{Math.floor(s.xp - lo)} / {hi - lo} XP · chaque rider content rapporte de l’XP</span></> : <span className="muted">Niveau maximum</span>}
        </div>
      </div>
      <DailyCard />
      {objs.length === 0 && <p className="muted">Tous les objectifs sont faits. Bravo !</p>}
      <ul className="objectives">
        {objs.map((o) => {
          const [a, b] = o.progress(s)
          const done = isDone(s, o)
          return (
            <li key={o.id} className={done ? 'done' : ''}>
              <div className="grow">
                <b>{o.title}</b>
                <PBar v={a / b} />
                <span className="muted">{Math.floor(a)}/{b} · {eur(o.money)} + {o.gems} gemmes</span>
              </div>
              <button className="btn gold" disabled={!done} onClick={() => e.claim(o.id)}>Prendre</button>
            </li>
          )
        })}
      </ul>
    </Sheet>
  )
}

function SavePanel() {
  const e = useEngine()
  const [msg, setMsg] = useState('')
  const [code, setCode] = useState('')
  const [mode, setMode] = useState<'idle' | 'code' | 'paste' | 'history'>('idle')
  const [input, setInput] = useState('')
  const [plan, setPlan] = useState<save.ImportPlan | null>(null)
  const [snaps, setSnaps] = useState<save.SnapshotInfo[]>([])
  const [confirmId, setConfirmId] = useState<number | null>(null)
  const [persisted, setPersisted] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  useEffect(() => { save.isPersisted().then(setPersisted) }, [])
  const ago = Math.max(0, Math.round((Date.now() - save.lastSavedAt()) / 1000))
  const lastExp = save.lastExportAt()
  const expDays = lastExp ? Math.floor((Date.now() - lastExp) / 86400000) : -1

  const exportFile = async () => {
    e.save()
    const r = await save.exportFile(e.state)
    setMsg(r === 'shared' ? 'Fichier exporté. Garde-le dans Fichiers ou iCloud Drive.' : r === 'downloaded' ? 'Fichier téléchargé (dossier Téléchargements).' : '')
    if (r !== 'cancelled') haptic('success')
  }
  const readPlan = async (text: string) => {
    const p = await save.parseImport(text)
    if (!p) { setMsg('Sauvegarde illisible : le fichier ou le code est incomplet ou abîmé.'); haptic('light'); return }
    setPlan(p); setMsg('')
  }
  const onFile = async (ev: React.ChangeEvent<HTMLInputElement>) => {
    const f = ev.target.files?.[0]
    ev.target.value = ''
    if (f) await readPlan(await f.text())
  }
  const makeCode = async () => {
    e.save()
    const c = await save.exportCode(e.state)
    setCode(c); setMode('code')
    try { await navigator.clipboard.writeText(c); setMsg('Code copié : colle-le dans tes notes ou envoie-le-toi.') } catch { setMsg('Sélectionne le code et copie-le.') }
  }
  const openHistory = async () => {
    if (mode === 'history') { setMode('idle'); return }
    setSnaps(await save.listSnapshots()); setConfirmId(null); setMode('history'); setMsg('')
  }
  const restoreSnap = async (id: number) => {
    const st = await save.loadSnapshot(id)
    if (!st) { setMsg('Cette copie est abîmée.'); return }
    await e.load(st); haptic('success'); setMode('idle'); setConfirmId(null)
  }
  const worldName = (id: string) => WORLDS.find((w) => w.id === id)?.name ?? id

  return (
    <div className="savebox">
      <div className="savebox-head">
        <img src={icon('cloud')} alt="" onError={(ev) => ((ev.target as HTMLImageElement).style.display = 'none')} />
        <span><b>Sauvegarde</b><br /><span className="muted">
          {save.lastSavedAt() ? `Enregistrée il y a ${ago < 60 ? `${ago} s` : `${Math.round(ago / 60)} min`}` : 'Pas encore enregistrée'} · double copie sur cet appareil{persisted ? ', protégée' : ''}
        </span></span>
      </div>
      {(expDays < 0 || expDays >= 3) && (
        <p className="save-hint">{expDays < 0 ? 'Tu n’as jamais exporté ta partie.' : `Dernier export il y a ${expDays} jours.`} Exporte un fichier de temps en temps : c’est ta seule copie si l’iPhone efface les données du site ou si tu changes d’appareil.</p>
      )}
      <div className="row">
        <button className="btn green" onClick={exportFile}>Exporter un fichier</button>
        <button className="btn ghost" onClick={() => fileRef.current?.click()}>Importer</button>
        <input ref={fileRef} type="file" accept=".json,application/json,text/plain" hidden onChange={onFile} />
      </div>
      <div className="row">
        <button className="btn ghost" onClick={openHistory}>Copies auto</button>
        <button className="btn ghost" onClick={() => { if (mode === 'code' || mode === 'paste') setMode('idle'); else makeCode() }}>Code texte</button>
      </div>
      {plan && (
        <div className="import-plan">
          <b>Importer cette sauvegarde ?</b>
          {plan.createdAt && <span className="muted small">Créée {save.fmtDate(plan.createdAt)}</span>}
          <ul>{Object.entries(plan.states).map(([w, st]) => <li key={w}>{worldName(w)} : niveau {sim.parkLevel(st)}, jour {st.totalDays}, {eur(st.money)}</li>)}</ul>
          <span className="muted small">Ces montagnes seront remplacées. Ta partie actuelle est d’abord mise dans les copies auto.</span>
          <div className="row">
            <button className="btn danger" onClick={() => save.applyImport(plan, e.state)}>Remplacer</button>
            <button className="btn ghost" onClick={() => setPlan(null)}>Annuler</button>
          </div>
        </div>
      )}
      {mode === 'history' && (
        <div className="snaps">
          {snaps.length === 0 && <p className="muted small">Pas encore de copie : une copie est faite toutes les 3 minutes de jeu et à chaque nouveau jour.</p>}
          {snaps.map((x) => (
            <div key={x.id} className="snap">
              <span className="grow"><b>{x.reason}</b><br /><span className="muted small">{save.fmtDate(x.savedAt)} · niv. {x.level} · jour {x.day} · {eur(x.money)}</span></span>
              {confirmId === x.id
                ? <button className="btn danger" onClick={() => restoreSnap(x.id)}>Confirmer</button>
                : <button className="btn ghost" onClick={() => setConfirmId(x.id)}>Revenir</button>}
            </div>
          ))}
        </div>
      )}
      {mode === 'code' && (
        <>
          <textarea className="code" readOnly value={code} onFocus={(ev) => ev.target.select()} rows={3} />
          <div className="row">
            {'share' in navigator && <button className="btn ghost" onClick={() => navigator.share({ title: 'Sauvegarde BikeLand', text: code }).catch(() => {})}>Partager</button>}
            <button className="btn ghost" onClick={() => { setMode('paste'); setMsg('') }}>Coller un code</button>
          </div>
        </>
      )}
      {mode === 'paste' && (
        <>
          <textarea className="code" value={input} onChange={(ev) => setInput(ev.target.value)} placeholder="Colle ton code ici (BKL2-… ou BKL1-…)" rows={3} />
          <button className="btn danger wide" disabled={!input.trim()} onClick={() => readPlan(input)}>Lire ce code</button>
        </>
      )}
      {msg && <p className="muted small">{msg}</p>}
    </div>
  )
}

function Mountains() {
  const e = useEngine()
  const lv = sim.worldLevels()
  lv[WORLD_ID] = sim.parkLevel(e.state)
  const go = (id: string) => {
    e.save()
    localStorage.setItem('bikeland-world', id)
    location.reload()
  }
  return (
    <>
      <h3 className="section">Montagnes</h3>
      <p className="muted small">Chaque montagne est un parc à part, avec sa propre partie. Chaque autre montagne au niveau 10 donne +15 % d’affluence partout (bonus actuel : +{Math.round((sim.worldBonus() - 1) * 100)} %).</p>
      <div className="worlds">
        {WORLDS.map((w) => {
          const unlocked = sim.worldUnlocked(w.id, lv)
          const here = w.id === WORLD_ID
          return (
            <button key={w.id} className={'world-card' + (here ? ' here' : '') + (!unlocked ? ' locked' : '')} disabled={!unlocked || here} onClick={() => go(w.id)}
              style={{ backgroundImage: `url(${ART}thumb-${w.id}.webp)` }}>
              <span className="world-info">
                <b>{w.name}</b>
                <span>{here ? 'Tu es ici' : unlocked ? (lv[w.id] ? `Niveau ${lv[w.id]} · y aller` : 'Ouvrir ce parc') : w.unlock}</span>
              </span>
              {!unlocked && <img className="world-lock" src={icon('cadenas')} alt="" />}
            </button>
          )
        })}
      </div>
      <p className="muted small">{WORLD.desc}</p>
    </>
  )
}

function SoundToggles() {
  const [snd, setSnd] = useState(isSoundOn())
  const [mus, setMus] = useState(isMusicOn())
  return (
    <>
      <label className="toggle-row">
        <span><b>Sons</b><br /><span className="muted">Ambiance de montagne, pièces, foule</span></span>
        <input type="checkbox" role="switch" checked={snd} onChange={(ev) => { setSound(ev.target.checked); setSnd(ev.target.checked) }} />
      </label>
      <label className="toggle-row">
        <span><b>Musique</b><br /><span className="muted">Musique douce</span></span>
        <input type="checkbox" role="switch" checked={mus} onChange={(ev) => { setMusic(ev.target.checked); setMus(ev.target.checked) }} />
      </label>
    </>
  )
}

function HapticsToggle() {
  const [on, setOn] = useState(hapticsOn())
  return (
    <label className="toggle-row">
      <span><b>Vibrations</b><br /><span className="muted">Petits retours tactiles sur iPhone</span></span>
      <input type="checkbox" role="switch" checked={on} onChange={(ev) => { setHaptics(ev.target.checked); setOn(ev.target.checked); haptic('success') }} />
    </label>
  )
}

function DailyCard() {
  const e = useEngine()
  const s = e.state
  const d = dailyDef(s)
  const st = s.daily
  if (!d || !st) return null
  const v = d.value(s)
  return (
    <div className={'daily' + (st.done ? ' done' : '')}>
      <div className="daily-head"><span>Défi du jour</span><span className="muted">{st.claimed ? 'Réussi ✓' : st.done ? 'Réussi !' : 'Nouveau défi chaque matin'}</span></div>
      <b>{d.title(st.target)}</b>
      <PBar v={v / st.target} color={st.done ? undefined : '#ffbf1f'} />
      <div className="daily-foot">
        <span className="muted">{Math.min(v, st.target).toLocaleString('fr-FR')} / {st.target.toLocaleString('fr-FR')} · {dailyGems(s)} gemmes + {eur(dailyMoney(s))}</span>
        {!st.claimed && <button className="btn gem" disabled={!st.done} onClick={() => e.claimDaily()}><img src={icon('gemme')} alt="" />Prendre</button>}
      </div>
    </div>
  )
}

function EventsSheet({ onClose }: { onClose: () => void }) {
  const e = useEngine()
  const s = e.state
  const lvl = sim.parkLevel(s)
  const eligible = PISTES.filter((p) => s.pistes[p.id].open && COMPET_PISTE_OK.includes(p.level))
  const [pick, setPick] = useState(eligible[eligible.length - 1]?.id ?? '')
  const c = s.competition && !s.competition.done ? s.competition : null
  const cd = sim.competCooldown(s)
  return (
    <Sheet title="Courses et stars" sub="Organise des compétitions, accueille les riders stars." img={icon('competition')} onClose={onClose}>
      <h3 className="section">Compétitions</h3>
      {lvl < COMPET_LEVEL ? (
        <p className="muted"><img className="inline" src={icon('cadenas')} alt="" /> Se débloque au niveau {COMPET_LEVEL}.</p>
      ) : c ? (
        <div className="compet-card on">
          <b>{COMPET_TIERS[c.tier].name} sur {PISTES.find((p) => p.id === c.pisteId)?.name}</b>
          <span className="muted">{sim.competToday(s) ? 'C’est aujourd’hui ! Départ des pros à 10 h, podium à 16 h.' : 'Prévue demain.'} Gains des sponsors estimés : {eur(sim.competPrize(s))}.</span>
        </div>
      ) : (
        <>
          <p className="muted">Une course attire du monde (billets spectateurs en plus), et les sponsors paient selon le fun de la piste : soigne tes combos !{cd > 0 && ` Prochaine course possible dans ${cd} jour(s).`}</p>
          {eligible.length === 0 ? <p className="muted">Ouvre une piste bleue, rouge ou noire.</p> : (
            <div className="chips">
              {eligible.map((p) => (
                <button key={p.id} className={'pick' + (pick === p.id ? ' on' : '')} onClick={() => setPick(p.id)}>
                  <span className={'dot ' + p.level} />{p.name} · fun {sim.pisteFun(s, p.id)}
                </button>
              ))}
            </div>
          )}
          {COMPET_TIERS.map((t, i) => (
            <div className="manager" key={t.name}>
              <img src={icon('competition')} alt="" />
              <p className="grow"><b>{t.name}</b><br /><span className="muted">{t.pros} pros · gains ×{String(t.prize).replace('.', ',')} · {lvl < t.level ? `niveau ${t.level}` : 'disponible'}</span></p>
              <button className="btn gold" disabled={!pick || lvl < t.level || cd > 0 || s.money < t.cost} onClick={() => e.organizeCompetition(pick, i)}>{eur(t.cost)}</button>
            </div>
          ))}
        </>
      )}
      <h3 className="section">Riders stars</h3>
      {lvl < STAR_LEVEL && <p className="muted"><img className="inline" src={icon('cadenas')} alt="" /> Les stars commencent à venir au niveau {STAR_LEVEL}. Une bonne réputation et des pistes amusantes les attirent.</p>}
      <div className="stars">
        {STARS.map((st) => {
          const info = s.stars[st.id]
          const here = s.starToday === st.id
          return (
            <div key={st.id} className={'star-card' + (info ? '' : ' unknown') + (here ? ' here' : '')}>
              <img src={`${ART}${st.file}`} alt="" />
              <div className="grow">
                <b>{info || here ? st.name : '???'}</b>
                <span className="muted">{info || here ? `${st.bio} · ${STAR_PERK[st.id].text}` : 'Pas encore venue au parc'}</span>
                {info?.review && <i>« {info.review} »</i>}
                {info && <span className="muted small">{info.visits} visite{info.visits > 1 ? 's' : ''}</span>}
              </div>
              {here && <span className="here-tag">Au parc</span>}
            </div>
          )
        })}
      </div>
    </Sheet>
  )
}

function MenuSheet({ onClose }: { onClose: () => void }) {
  const e = useEngine()
  const s = e.state
  const [confirm, setConfirm] = useState(false)
  return (
    <Sheet title={`BikeLand · ${WORLD.name}`} sub="Version 0.12 · sauvegarde automatique avec copies de secours" img={icon('menu')} onClose={onClose}>
      <div className="stats-row">
        <div><b>{s.stats.riders.toLocaleString('fr-FR')}</b><span>riders accueillis</span></div>
        <div><b>{eur(s.stats.revenue)}</b><span>recette totale</span></div>
        <div><b>{s.totalDays}</b><span>jours</span></div>
      </div>
      <Mountains />
      <SoundToggles />
      <HapticsToggle />
      <SavePanel />
      <details className="help">
        <summary>Comment jouer</summary>
        <p>Fais glisser pour te déplacer, pince pour zoomer. Touche les bulles jaunes pour récolter. Achète des emplacements (panneaux « À vendre ») et construis-y les bâtiments de ton choix. Aménage les pistes avec les pastilles +. Les riders ont faim, soif, besoin de pause ou de réparer : chaque service qui manque fait baisser la satisfaction. Surveille la météo, l’usure des pistes et le prix des forfaits.</p>
        <p>Sur iPhone : Partager → « Sur l’écran d’accueil » pour l’installer comme une appli.</p>
      </details>
      {!confirm ? (
        <button className="btn ghost wide" onClick={() => setConfirm(true)}>Recommencer une partie</button>
      ) : (
        <button className="btn danger wide" onClick={() => { void e.reset(); setConfirm(false); onClose() }}>Confirmer : effacer cette montagne</button>
      )}
      <p className="muted small-print">Événements possibles : {EVENTS.map((x) => x.name).join(', ')}.</p>
    </Sheet>
  )
}
