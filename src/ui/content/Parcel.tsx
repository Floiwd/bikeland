// Le colis volant, à la tyrolienne : un vélo sur le câble, un bâtiment en bas, et le vent qui s'en mêle.
import { useEffect, useRef, useState } from 'react'
import { CABLE, DROPS, FALL_TIME, GROUND, TOP, WIDE, courier, dropped, finishParcels, flying, landsAt, parcelBest, parcelCount, parcelWait, round, type Drop } from '../../game/content/parcel'
import { STAFF } from '../../game/content/staff'
import { WORLD_ID } from '../../game/data'
import type { Engine } from '../../game/engine'
import { sfx } from '../audio'
import { haptic } from '../haptics'
import { Modal } from '../common/Modal'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

const WHO = STAFF.tyrolienne!.name
const SAY: Record<Drop, string> = { mille: 'Dans le mille !', livre: 'Livré !', rate: 'À côté' }
const H = 480 // hauteur du dessin, en pixels
const BIKE = 122, HOUSE = 200, BOX = 54
const PAUSE = 1.1 // secondes entre deux colis

export function Parcel({ engine: e }: { engine: Engine }) {
  return e.posting ? <Session engine={e} /> : null
}
const load = (src: string) => { const i = new Image(); i.src = src; return i }
const ok = (i: HTMLImageElement) => i.complete && i.naturalWidth > 0
/** Le câble plie un peu sous le vélo. */
const cableAt = (x: number, at: number) => CABLE - 16 * Math.min(1, Math.abs(x - at) / (WIDE * 0.6))

function Line({ day, rider, onEnd }: { day: number; rider: string; onEnd: (drops: Drop[]) => void }) {
  const [legs] = useState(() => round(day))
  const canvas = useRef<HTMLCanvasElement>(null), end = useRef(onEnd)
  end.current = onEnd
  const run = useRef({ n: 0, x: -60, from: null as number | null, air: 0, rest: 0, drops: [] as Drop[] })
  const [n, setN] = useState(0)
  const [say, setSay] = useState<{ n: number; drop: Drop } | null>(null)
  const leg = legs[n]
  const release = () => {
    const r = run.current
    if (r.from !== null || r.rest || r.x < 0) return
    r.from = r.x
    sfx('jump'); haptic('light')
  }
  useEffect(() => {
    const g = canvas.current!.getContext('2d')!, land = load(`${import.meta.env.BASE_URL}art/thumb-${WORLD_ID}.webp`), bike = load(contentImg(`eleves/${rider}-roule`))
    const houses = legs.map((l) => load(contentImg(l.to))), boxes = legs.map((l) => load(contentImg('objets/' + l.item)))
    let frame = 0, before = 0
    const box = (i: HTMLImageElement, x: number, y: number, turn: number, size = BOX) => { if (!ok(i)) return; g.save(); g.translate(x, y); g.rotate(turn); g.drawImage(i, -size / 2, -size / 2, size, size); g.restore() }
    const draw = () => {
      const r = run.current, l = legs[r.n], last = r.rest ? r.drops[r.drops.length - 1] : null, house = houses[r.n], item = boxes[r.n]
      g.clearRect(0, 0, WIDE, H)
      if (ok(land)) { const k = Math.max(WIDE / land.naturalWidth, H / land.naturalHeight) * 1.12; g.drawImage(land, (WIDE - land.naturalWidth * k) / 2 - r.n * 12 + 24, H - land.naturalHeight * k, land.naturalWidth * k, land.naturalHeight * k) }
      if (ok(house)) { // le bâtiment sursaute quand le colis arrive
        const hop = last && last !== 'rate' ? 0.09 * Math.exp(-5 * r.rest) * Math.sin(16 * r.rest) : 0, w = HOUSE, h = (w * house.naturalHeight) / house.naturalWidth
        g.drawImage(house, l.x - (w * (1 - hop)) / 2, GROUND + 52 - h * (1 + hop), w * (1 - hop), h * (1 + hop))
      }
      // le câble : une ombre, l'acier, un reflet
      for (const [width, color, dy] of [[7, 'rgba(20,28,20,.35)', 3], [5, '#3a3f42', 0], [1.6, '#c9d2d6', -1.2]] as const) {
        g.beginPath()
        for (let x = 0; x <= WIDE; x += 8) g.lineTo(x, cableAt(x, r.x) + dy)
        g.lineWidth = width; g.strokeStyle = color; g.stroke()
      }
      if (ok(bike)) g.drawImage(bike, r.x - BIKE / 2, cableAt(r.x, r.x) - BIKE + 4, BIKE, BIKE)
      if (r.from === null && !r.rest) box(item, r.x, CABLE + 40, 0.12 * Math.sin(r.x / 40))
      else if (r.from !== null) {
        const p = flying(l, r.from, Math.min(FALL_TIME, r.air)), down = r.air >= FALL_TIME
        if (!down) box(item, p.x, p.y, r.air * 3)
        else if (last === 'rate') box(item, landsAt(l, r.from), GROUND, 0.7)
        else box(item, l.x + (landsAt(l, r.from) - l.x) * 0.6, GROUND - 66 - 60 * Math.max(0, r.rest * 2 - (r.rest * 2) ** 2), 0, 66)
      }
    }
    const settle = (drop: Drop) => {
      const r = run.current
      r.drops.push(drop); r.rest = 0.001
      setSay({ n: r.n, drop })
      sfx(drop === 'mille' ? 'combo' : drop === 'livre' ? 'coin' : 'land'); haptic(drop === 'rate' ? 'light' : 'success')
    }
    const tick = (now: number) => {
      const dt = before ? Math.min(0.05, (now - before) / 1000) : 0, r = run.current, l = legs[r.n]
      before = now
      r.x += l.speed * dt
      if (r.rest) {
        r.rest += dt
        if (r.rest > PAUSE) {
          if (r.drops.length >= DROPS) return end.current(r.drops)
          Object.assign(r, { n: r.n + 1, x: -60, from: null, air: 0, rest: 0 })
          setN(r.n); setSay(null)
        }
      } else if (r.from !== null) { r.air += dt; if (r.air >= FALL_TIME) settle(dropped(l, r.from)) }
      else if (r.x > WIDE + 60) settle(dropped(l, null))
      draw()
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [legs, rider])
  const force = Math.round(Math.abs(leg.wind) / 20)
  return (
    <>
      <p className="tidy-ask" role="status"><b>{fr(leg.ask)}</b></p>
      <div className="pump-track parcel-sky" onPointerDown={release}>
        <canvas ref={canvas} width={WIDE} height={H} />
        <span className="pump-lap pump-run">{leg.wind ? `Vent ${(leg.wind > 0 ? '→' : '←').repeat(Math.max(1, force))}` : 'Pas de vent'}</span>
        {say && <b key={say.n} className={'pump-say ' + (say.drop === 'rate' ? '' : 'bien')} role="status">{SAY[say.drop]}</b>}
      </div>
      <button className="btn gold wide pump-go" onPointerDown={release} onKeyDown={(ev) => { if (!ev.repeat && (ev.key === ' ' || ev.key === 'Enter')) { ev.preventDefault(); release() } }}>Lâcher ! ({n + 1} sur {DROPS})</button>
    </>
  )
}

function Session({ engine: e }: { engine: Engine }) {
  const [who] = useState(() => courier(e.state))
  const [going, setGoing] = useState(false)
  const [end, setEnd] = useState<ReturnType<typeof finishParcels>>(null)
  const close = () => e.closeParcels()
  if (end) return (
    <Modal key="fin" label="Fin de la tournée" className="story" onClose={close}>
      <img className="story-img portrait" src={contentImg(`eleves/${who.id}-${end.points >= 9 ? 'diplome' : end.points >= 2 ? 'roule' : 'chute'}`)} alt="" />
      <h2>{end.sent ? `${end.sent} colis livré${end.sent > 1 ? 's' : ''} sur ${DROPS}` : 'Aucun colis livré'}</h2>
      <p>{fr(`${WHO} : « ${end.text} »`)}</p>
      {end.thanks > 0 && <p>{fr(`${end.thanks > 1 ? `${end.thanks} nouveaux mots` : 'Un nouveau mot'} de remerciement dans l’album, page « Accusés de réception ».`)}</p>}
      <p className="muted">{fr(`${end.gems ? `+${end.gems} gemme${end.gems > 1 ? 's' : ''}. ` : ''}${end.points} point${end.points > 1 ? 's' : ''} sur ${TOP}. ${end.record ? 'Nouveau record !' : `Ton record : ${parcelBest(e.state)}.`}`)}</p>
      <button className="btn gold wide" onClick={close}>Continuer</button>
    </Modal>
  )
  if (going) return (
    <Modal key="vole" label="Le colis volant" className="story pump" onClose={close}>
      <Line day={Math.abs(Math.floor(e.state.totalDays))} rider={who.id} onEnd={(drops) => { const r = e.endParcels(drops); if (r) setEnd(r); else close() }} />
    </Modal>
  )
  return (
    <Modal key="avant" label="Avant la tournée" className="story" onClose={close}>
      <img className="story-img portrait" src={contentImg(`eleves/${who.id}-debut`)} alt="" />
      <h2>{fr(`${who.name} monte sur le câble`)}</h2>
      <p>{fr(`« ${who.hello} »`)}</p>
      <p>{fr('Lâche chaque colis sur son bâtiment. Il garde l’élan du vélo : vise avant, et surveille le vent.')}</p>
      <p className="muted small">{fr(`${DROPS} colis. Livré : 1 point. Dans le mille : 2.`)}</p>
      <button className="btn gold wide" onClick={() => { haptic('light'); setGoing(true) }}>C’est parti</button>
      <button className="btn ghost wide mud-later" onClick={close}>Plus tard</button>
    </Modal>
  )
}

/** Sur la fiche de la tyrolienne. */
export function ParcelCall({ engine: e }: { engine: Engine }) {
  const s = e.state, wait = parcelWait(s), n = parcelCount(s)
  return (
    <div className="shaper-idea">
      <p><b>Le colis volant</b>{n > 0 && <span className="muted"> · {n} colis livré{n > 1 ? 's' : ''}</span>}{parcelBest(s) > 0 && <span className="muted"> · record : {parcelBest(s)} sur {TOP}</span>}<br />
        {fr(wait ? `${WHO} vérifie le câble, trois fois. Prochaine tournée ${wait === 1 ? 'demain' : `dans ${wait} jours`}.` : 'Cinq colis à lâcher du câble, sur le bon toit. Jusqu’à 4 gemmes.')}</p>
      {!wait && <button className="btn gold" onClick={() => { haptic('light'); e.openParcels() }}>Livrer</button>}
    </div>
  )
}
