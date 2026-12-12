// Moteur : possède l'état, fait tourner la simulation, sauvegarde, et prévient l'interface.
import type { BuildingId } from './data'
import { clearLocal, loadLocal, newGame, saveLocal, type GameState } from './state'
import * as sim from './sim'

export type Selection =
  | { type: 'building'; id: BuildingId }
  | { type: 'slot'; pisteId: string; slot: number; sx: number; sy: number }
  | { type: 'piste'; pisteId: string }
  | null

type Listener = () => void

export class Engine {
  state: GameState
  speed = 1
  paused = false
  selection: Selection = null
  toast: { text: string; id: number } | null = null
  welcome: { seconds: number; gain: number } | null = null
  /** change à chaque modification de structure (pistes, bâtiments) pour redessiner */
  structVersion = 0
  private uiVersion = 0
  private listeners = new Set<Listener>()
  private saveTimer = 0
  private uiTimer = 0

  constructor() {
    const loaded = loadLocal()
    if (loaded) {
      const elapsed = (Date.now() - loaded.savedAt) / 1000
      const gain = sim.offlineGains(loaded, elapsed)
      if (gain > 0) {
        loaded.money += gain
        this.welcome = { seconds: Math.min(elapsed, 8 * 3600), gain }
      }
      this.state = loaded
    } else {
      this.state = newGame()
    }
  }

  // --- abonnement pour React (useSyncExternalStore) ---
  subscribe = (l: Listener) => {
    this.listeners.add(l)
    return () => this.listeners.delete(l)
  }
  getVersion = () => this.uiVersion
  notify() {
    this.uiVersion++
    this.listeners.forEach((l) => l())
  }

  update(realDt: number) {
    const dt = Math.min(realDt, 0.1)
    if (!this.paused) {
      // sous-pas pour garder la simulation stable en vitesse ×4
      const steps = this.speed
      for (let i = 0; i < steps; i++) sim.tick(this.state, dt)
    }
    this.saveTimer += realDt
    if (this.saveTimer > 5) { this.saveTimer = 0; this.save() }
    this.uiTimer += realDt
    if (this.uiTimer > 0.2) { this.uiTimer = 0; this.notify() }
  }

  save() { saveLocal(this.state) }

  // --- actions ---
  private apply(r: sim.Result, okText?: string) {
    if (r.ok) {
      this.structVersion++
      if (okText) this.showToast(okText)
      this.save()
    } else this.showToast(r.reason)
    this.notify()
    return r.ok
  }
  showToast(text: string) {
    this.toast = { text, id: Date.now() }
    this.notify()
  }
  select(sel: Selection) { this.selection = sel; this.notify() }

  buyElement(pisteId: string, slot: number, elementId: string) {
    const ok = this.apply(sim.buyElement(this.state, pisteId, slot, elementId), 'Aménagement construit')
    if (ok) this.select(null)
  }
  unlockPiste(id: string) {
    const ok = this.apply(sim.unlockPiste(this.state, id), 'Nouvelle piste ouverte !')
    if (ok) this.select(null)
  }
  buyUpgrade(b: BuildingId, up: string) { this.apply(sim.buyUpgrade(this.state, b, up), 'Amélioration faite') }
  hireManager(b: BuildingId) { this.apply(sim.hireManager(this.state, b), 'Gérant engagé : il récolte pour toi') }
  collect(b: BuildingId) {
    const n = sim.collect(this.state, b)
    if (n > 0) this.notify()
    return n
  }
  setPrice(p: number) { sim.setPrice(this.state, p); this.notify() }
  setSpeed(s: number) { this.speed = s; this.notify() }
  dismissWelcome() { this.welcome = null; this.notify() }
  reset() {
    clearLocal()
    this.state = newGame()
    this.selection = null
    this.structVersion++
    this.notify()
  }
}
