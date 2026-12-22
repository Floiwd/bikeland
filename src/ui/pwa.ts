// Installation sur l'écran d'accueil et détection des nouvelles versions.
import { useSyncExternalStore } from 'react'
import { engine } from './context'

interface InstallEvent extends Event { prompt: () => Promise<void> }

const SEEN = 'bikeland-install-vu'
let installEvent: InstallEvent | null = null
let state = { update: false, canPrompt: false, seen: localStorage.getItem(SEEN) !== null }
const listeners = new Set<() => void>()
const set = (p: Partial<typeof state>) => { state = { ...state, ...p }; listeners.forEach((l) => l()) }
export const usePwa = () => useSyncExternalStore((l) => { listeners.add(l); return () => { listeners.delete(l) } }, () => state)
export const pwaState = () => state

export const isStandalone = () =>
  matchMedia('(display-mode: standalone)').matches || (navigator as unknown as { standalone?: boolean }).standalone === true
export const isIos = () => /iPhone|iPad|iPod/.test(navigator.userAgent)

window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvent = e as InstallEvent; set({ canPrompt: true }) })
export async function install() {
  await installEvent?.prompt()
  installEvent = null
  set({ canPrompt: false })
}
export function markInstallSeen() { localStorage.setItem(SEEN, '1'); set({ seen: true }) }

export function applyUpdate() {
  engine.save()
  location.reload()
}

const entry = (html: string) => html.match(/assets\/index-[\w-]+\.js/)?.[0]
/** Compare la page en ligne avec celle qui tourne : un autre fichier d'entrée = une nouvelle version. */
async function checkUpdate() {
  if (state.update || !navigator.onLine) return
  try {
    const now = entry(document.documentElement.outerHTML)
    const res = await fetch('./index.html', { cache: 'no-store' })
    const online = res.ok ? entry(await res.text()) : undefined
    if (now && online && now !== online) set({ update: true })
  } catch { /* hors ligne : on réessaiera au prochain retour dans le jeu */ }
}

if (import.meta.env.PROD) {
  let last = Date.now()
  const maybe = () => {
    if (document.visibilityState !== 'visible' || Date.now() - last < 60_000) return
    last = Date.now()
    void checkUpdate()
  }
  document.addEventListener('visibilitychange', maybe)
  setInterval(maybe, 10 * 60_000)
}
