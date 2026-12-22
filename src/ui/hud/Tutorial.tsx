// Prise en main : 4 gestes guidés, sur la vraie partie, pour un tout premier parc.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { LOTS, OPEN_MIN, PISTES, pathLength, pointAt } from '../../game/data'
import { activeObjectives, isDone } from '../../game/objectives'
import type { GameState } from '../../game/state'
import { engine, useEngine } from '../context'
import { icon } from '../format'
import { haptic } from '../haptics'
import { usePanel, closePanel } from '../panels'

const KEY = 'bikeland-tuto'
type Pt = { x: number; y: number }
interface Step {
  title: string
  text: string
  /** point du monde à montrer */
  at?: () => Pt | null
  /** étape réussie */
  done: (s: GameState) => boolean
  /** bouton pour continuer, pour les étapes sans geste */
  next?: string
}

const firstPiste = PISTES.find((p) => p.unlockCost === 0)!
const slotAt = () => {
  const len = pathLength(firstPiste.path)
  const i = Math.max(0, engine.state.pistes[firstPiste.id].slots.findIndex((x) => !x))
  // la pastille du milieu tombe loin du HUD
  const k = engine.state.pistes[firstPiste.id].slots.every((x) => !x) ? 1 : i
  return pointAt(firstPiste.path, len * firstPiste.slots[k])
}
const nElements = (s: GameState) => Object.values(s.pistes).reduce((a, p) => a + p.slots.filter(Boolean).length, 0)
const buyLots = () => LOTS.filter((l) => !l.initial).sort((a, b) => a.price - b.price)
const lotAt = () => buyLots().find((l) => engine.state.lots[l.id].owned && !engine.state.lots[l.id].building) ?? buyLots()[0]
const caisse = LOTS.find((l) => l.initial === 'caisse')!
let collectsAtStart = 0

const STEPS: Step[] = [
  { title: 'Bienvenue dans ton bike park !', text: 'Je suis ton gérant. En quatre gestes, je te montre comment transformer cette colline en parc de référence.', next: 'C’est parti', done: () => false },
  { title: 'Aménage ta première piste', text: 'Touche la pastille + sur la piste, puis choisis un élément. Plus une piste est amusante, plus elle attire de riders.', at: slotAt, done: (s) => nElements(s) > 0 },
  { title: 'Récolte la caisse', text: 'Les riders arrivent et paient leur forfait. Dès qu’une bulle jaune apparaît au-dessus de la caisse, touche-la.', at: () => ({ x: caisse.x, y: caisse.y - 60 }), done: () => engine.collects > collectsAtStart },
  { title: 'Achète un emplacement', text: 'Touche le panneau « À vendre » pour agrandir le parc.', at: lotAt, done: (s) => buyLots().some((l) => s.lots[l.id].owned) },
  { title: 'Construis un café', text: 'Touche ton terrain et choisis le bâtiment. Les riders ont faim, soif et besoin de pauses : c’est ce qui les rend contents.', at: lotAt, done: (s) => buyLots().some((l) => s.lots[l.id].building) },
  { title: 'À toi de jouer !', text: 'Suis les objectifs en bas de l’écran pour gagner argent et gemmes. Dans Gestion, tu vois où les riders attendent.', next: 'Compris', done: () => false },
]

// ---------- État partagé ----------
const isNew = (s: GameState) => s.totalDays === 1 && s.xp === 0 && nElements(s) === 0 && s.time < OPEN_MIN + 60
const stored = localStorage.getItem(KEY)
// une partie reprise en cours de tutoriel continue là où elle en était ; une ancienne partie ne le voit jamais
let step = stored === 'done' ? -1 : stored !== null && engine.state.totalDays <= 2 ? Math.min(STEPS.length - 1, Math.max(0, Number(stored) || 0)) : isNew(engine.state) ? 0 : -1
/** relecture depuis le menu : on avance avec « Suivant », sans attendre les gestes */
let review = false
const listeners = new Set<() => void>()
function setStep(n: number) {
  step = n >= STEPS.length ? -1 : n
  if (step < 0) review = false
  localStorage.setItem(KEY, step < 0 ? 'done' : String(step))
  if (step === 2) collectsAtStart = engine.collects
  listeners.forEach((l) => l())
}
const sub = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l) } }
export const useTutorial = () => useSyncExternalStore(sub, () => step) >= 0
export function restartTutorial() { closePanel(); review = true; setStep(0) }

/** Suit un point du monde à l'écran, image par image, sans repasser par React. */
function Pointer({ at }: { at: () => Pt | null }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let raf = 0
    const loop = () => {
      const p = at(), el = ref.current
      if (el) {
        const q = p && engine.toScreen?.(p.x, p.y)
        el.style.visibility = q ? 'visible' : 'hidden'
        if (q) el.style.transform = `translate(${q.x}px, ${q.y}px)`
      }
      raf = requestAnimationFrame(loop)
    }
    loop()
    return () => cancelAnimationFrame(raf)
  }, [at])
  return <div className="tuto-point" ref={ref} aria-hidden="true"><i /><i /></div>
}

export function Tutorial() {
  const e = useEngine()
  const s = e.state
  const i = useSyncExternalStore(sub, () => step)
  const { panel } = usePanel()
  const [high, setHigh] = useState(false)
  const st = STEPS[i]
  const ok = !!st && !review && st.done(s)
  useEffect(() => {
    if (!ok) return
    haptic('success')
    const t = setTimeout(() => setStep(i + 1), 500)
    return () => clearTimeout(t)
  }, [ok, i])
  useEffect(() => {
    const p = STEPS[i]?.at?.()
    if (p) e.focusOn(p.x, p.y)
  }, [i])
  // la carte bute en bas : si la cible tombe sous la bulle, la bulle passe en haut
  const target = st?.at?.()
  const y = target && e.toScreen ? e.toScreen(target.x, target.y).y / window.innerHeight : 0
  useEffect(() => { setHigh((h) => (h ? y > 0.52 : y > 0.6)) }, [y > 0.52, y > 0.6])
  if (!st) return null
  const busy = !!e.selection || !!panel
  // pendant une feuille ou la roue, l'aide s'efface pour laisser choisir
  if (busy || s.dayOver > 0 || e.welcome) return null
  const next = st.next ?? (review ? 'Suivant' : undefined)
  const waiting = i === 2 && !review && s.buildings.caisse.pending < 1
  const reward = !review && activeObjectives(s).some((o) => isDone(s, o)) && i > 1 && i < STEPS.length - 1 && s.money < 900
  return (
    <>
      {st.at && !waiting && <Pointer at={st.at} />}
      <div className={'tuto' + (ok ? ' ok' : '') + (high ? ' high' : '')} role="dialog" aria-label="Prise en main" key={i}>
        <img src={icon('gerant')} alt="" />
        <div className="grow">
          <span className="tuto-steps" aria-label={`Étape ${i + 1} sur ${STEPS.length}`}>{STEPS.map((_, k) => <i key={k} className={k <= i ? 'on' : ''} />)}</span>
          <b>{st.title}</b>
          <p>{st.text}{waiting && ' Les premiers riders sont en route.'}{reward && ' S’il te manque de l’argent, prends tes récompenses dans Objectifs.'}</p>
          <div className="row">
            {i === 0 && <button className="btn ghost" onClick={() => setStep(-1)}>Passer</button>}
            {next && <button className="btn gold" onClick={() => { haptic('light'); setStep(i + 1) }}>{next}</button>}
            {!next && (
              <>
                <button className="btn ghost" onClick={() => setStep(-1)}>Passer</button>
                {st.at && <button className="btn gold" onClick={() => { const p = st.at!(); if (p) e.focusOn(p.x, p.y) }}>Montre-moi</button>}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
