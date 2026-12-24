// Quel panneau est ouvert : la barre du bas, le HUD et les alertes peuvent tous en ouvrir un.
import { useSyncExternalStore } from 'react'
import { engine } from './context'

export type Panel = null | 'construire' | 'pistes' | 'gestion' | 'objectifs' | 'menu'
export type GestionTab = 'flux' | 'forfaits' | 'courses' | 'vie' | 'bilan'

/** `at` : l'endroit du panneau à montrer en l'ouvrant (attribut data-at). */
let state: { panel: Panel; tab: GestionTab; at?: string } = { panel: null, tab: 'flux' }
const listeners = new Set<() => void>()
const set = (next: typeof state) => { state = next; listeners.forEach((l) => l()) }

export function openPanel(panel: Panel, tab: GestionTab = state.tab, at?: string) {
  if (engine.selection) engine.select(null)
  set({ panel, tab, at })
}
export const togglePanel = (panel: Panel) => openPanel(state.panel === panel ? null : panel)
export const closePanel = () => set({ panel: null, tab: state.tab })
export const setTab = (tab: GestionTab) => set({ panel: state.panel, tab })
// Cartes centrales ouvertes : les annonces attendent leur fermeture au lieu de les recouvrir.
let modals = 0
export function holdBanners() {
  modals++
  listeners.forEach((l) => l())
  return () => { modals--; listeners.forEach((l) => l()) }
}
export const useModalOpen = () => useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l) }, () => modals > 0)
export const usePanel = () => useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l) }, () => state)
