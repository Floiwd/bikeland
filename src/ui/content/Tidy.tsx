// Le grand rangement, au parc enfants : retrouver dans l'herbe ce que Marius demande, avant le goûter.
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { ASKED, COLS, SLIP, TIDY_TIME, finishTidy, mess, tidyBest, tidyCount, tidyWait } from '../../game/content/tidy'
import { KEEPERS } from '../../game/content/keepers'
import { WORLD_ID } from '../../game/data'
import type { Engine } from '../../game/engine'
import { sfx } from '../audio'
import { haptic } from '../haptics'
import { Modal } from '../common/Modal'
import { contentImg } from './img'
import { fr } from './text'
import { Fallen, NextMark } from './Wall'
import './content.css'

const WHO = KEEPERS.parcenfants!.name

export function Tidy({ engine: e }: { engine: Engine }) {
  return e.tidying ? <Session engine={e} /> : null
}

function Lawn({ day, onEnd }: { day: number; onEnd: (found: number, left: number) => void }) {
  const [{ toys, asked }] = useState(() => mess(day))
  const [found, setFound] = useState(0)
  const [left, setLeft] = useState(TIDY_TIME)
  const [oops, setOops] = useState<{ id: string; n: number } | null>(null)
  const clock = useRef(TIDY_TIME), over = useRef(false), got = useRef(0)
  const end = (n: number) => { if (over.current) return; over.current = true; onEnd(n, clock.current) }
  useEffect(() => {
    let before = performance.now()
    const t = setInterval(() => {
      const now = performance.now()
      if (!document.hidden) clock.current -= Math.min(0.5, (now - before) / 1000) // le goûter attend si le jeu n'est plus à l'écran
      before = now
      setLeft(Math.max(0, Math.ceil(clock.current)))
      if (clock.current <= 0) end(got.current)
    }, 200)
    return () => clearInterval(t)
  }, [])
  const away = new Set(asked.slice(0, found).map((a) => a.id)), want = asked[found]
  const pick = (id: string) => {
    if (over.current || away.has(id)) return
    if (id !== want.id) { clock.current -= SLIP; sfx('error'); haptic('light'); return setOops({ id, n: (oops?.n ?? 0) + 1 }) }
    got.current = found + 1
    sfx('coin'); haptic('success'); setOops(null); setFound(found + 1)
    if (found + 1 === ASKED) end(ASKED)
  }
  const aim = (ev: PointerEvent<HTMLDivElement>) => { // l'objet dont le milieu est le plus proche du doigt
    const r = ev.currentTarget.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height, k = r.height / r.width
    const [near] = toys.filter((t) => !away.has(t.id)).map((t) => ({ id: t.id, d: Math.hypot(t.x - x, (t.y - y) * k) })).sort((a, b) => a.d - b.d)
    if (near && near.d < 0.62 / COLS) pick(near.id)
  }
  if (!want) return null
  return (
    <>
      <p className="tidy-ask" role="status"><b>{fr(want.say)}</b></p>
      <div className="tidy-lawn" onPointerDown={aim}>
        <img className="tidy-grass" src={`${import.meta.env.BASE_URL}art/thumb-${WORLD_ID}.webp`} alt="" draggable={false} />
        {toys.map((t) => <button key={t.id} aria-label={t.name} disabled={away.has(t.id)} className={away.has(t.id) ? 'away' : oops?.id === t.id ? 'oops' : ''} style={{ left: `${t.x * 100}%`, top: `${t.y * 100}%`, zIndex: t.z }} onClick={(ev) => { if (!ev.detail) pick(t.id) }}><img src={contentImg('objets/' + t.id)} alt="" draggable={false} style={{ rotate: `${t.turn}deg` }} /></button>)}
      </div>
      <p className="muted small tidy-count"><span>Rangés : {found} sur {ASKED}</span><b className={left <= 10 ? 'late' : ''}>Goûter dans {left} s</b></p>
    </>
  )
}

function Session({ engine: e }: { engine: Engine }) {
  const [going, setGoing] = useState(false), [before] = useState(() => tidyBest(e.state))
  const [end, setEnd] = useState<ReturnType<typeof finishTidy>>(null)
  const close = () => e.closeTidy()
  if (end) return (
    <Modal key="fin" label="Fin du rangement" className="story" onClose={close}>
      <img className="story-img portrait" src={contentImg('parcenfants')} alt="" />
      <h2>{end.found === ASKED ? 'Tout est rangé !' : `${end.found} objet${end.found > 1 ? 's' : ''} rangé${end.found > 1 ? 's' : ''} sur ${ASKED}`}</h2>
      <p>{fr(`${WHO} : « ${end.text} »`)}</p>
      <p className="muted">{fr(`${end.gems ? `+${end.gems} gemme${end.gems > 1 ? 's' : ''}. ` : ''}${end.record ? `Record : ${tidyBest(e.state)} secondes d’avance sur le goûter !` : tidyBest(e.state) ? `Ton record : ${tidyBest(e.state)} secondes d’avance.` : 'Range tout pour marquer un record.'}`)}</p>
      {end.tales > 0 && <p>{fr(`Les enfants t’ont expliqué ${end.tales > 1 ? `${end.tales} objets` : 'un objet'}. C’est dans l’album, page « En vrai, c’est quoi ? ».`)}</p>}
      <Fallen s={e.state} kind="rangement" before={before} />
      <button className="btn gold wide" onClick={close}>Continuer</button>
    </Modal>
  )
  if (going) return (
    <Modal key="range" label="Le grand rangement" className="story tidy" onClose={close}>
      <Lawn day={Math.abs(Math.floor(e.state.totalDays))} onEnd={(found, left) => { const r = e.endTidy(found, left); if (r) setEnd(r); else close() }} />
    </Modal>
  )
  return (
    <Modal key="avant" label="Avant de ranger" className="story" onClose={close}>
      <img className="story-img portrait" src={contentImg('parcenfants')} alt="" />
      <h2>Le coffre s’est renversé</h2>
      <p>{fr(`${WHO} : « Personne n’a rien fait. Ils sont neuf à me l’avoir juré, tous en même temps. »`)}</p>
      <p>{fr(`Retrouve ${ASKED} objets avant le goûter. Les premiers par leur nom, les suivants par une devinette.`)}</p>
      <p className="muted small">{TIDY_TIME} secondes, et {SLIP} de moins par erreur.</p>
      <NextMark s={e.state} kind="rangement" />
      <button className="btn gold wide" onClick={() => { haptic('light'); setGoing(true) }}>Retrousser ses manches</button>
      <button className="btn ghost wide mud-later" onClick={close}>Plus tard</button>
    </Modal>
  )
}

/** Sur la fiche du parc enfants. */
export function TidyCall({ engine: e }: { engine: Engine }) {
  const s = e.state, wait = tidyWait(s), n = tidyCount(s)
  return (
    <div className="shaper-idea">
      <p><b>Le grand rangement</b>{n > 0 && <span className="muted"> · {n} objet{n > 1 ? 's' : ''} rangé{n > 1 ? 's' : ''}</span>}{tidyBest(s) > 0 && <span className="muted"> · record : {tidyBest(s)} s d’avance</span>}<br />
        {fr(wait ? `${WHO} surveille le coffre. Il tiendra bien jusqu’à ${wait === 1 ? 'demain' : 'après-demain'}.` : 'Huit objets à retrouver dans l’herbe avant le goûter. Jusqu’à 4 gemmes.')}</p>
      {!wait && <button className="btn gold" onClick={() => { haptic('light'); e.openTidy() }}>Ranger</button>}
    </div>
  )
}
