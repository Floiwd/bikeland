import { createRoot } from 'react-dom/client'
import { prepareSaves } from './game/save'
import { CrashScreen, ErrorBoundary } from './ui/Crash'
import './ui/style.css'

const RETRY_KEY = 'bikeland-relance'
const session = {
  get: () => { try { return sessionStorage.getItem(RETRY_KEY) } catch { return 'oui' } },
  set: () => { try { sessionStorage.setItem(RETRY_KEY, 'oui') } catch { /* rien */ } },
  clear: () => { try { sessionStorage.removeItem(RETRY_KEY) } catch { /* rien */ } },
}

async function start() {
  const root = createRoot(document.getElementById('root')!)
  // On vérifie et répare les sauvegardes avant de créer le jeu (le moteur charge la partie à sa création).
  // IndexedDB se bloque parfois sur iOS : après 6 s on démarre avec la copie locale.
  await Promise.race([prepareSaves().catch(() => {}), new Promise((r) => setTimeout(r, 6000))])
  try {
    const { default: App } = await import('./ui/App')
    await (window as { bikelandStyle?: Promise<unknown> }).bikelandStyle // style en retard, voir index.html
    session.clear()
    root.render(<ErrorBoundary><App /></ErrorBoundary>)
  } catch (err) {
    console.error(err)
    // page d'une ancienne version dont les fichiers n'existent plus en ligne : on recharge une seule fois
    if (!session.get()) { session.set(); location.reload(); return }
    root.render(<CrashScreen text="Le jeu n’a pas pu se charger. Vérifie ta connexion." />)
  }
}
void start()

// Service worker (installation sur l'écran d'accueil, jeu hors ligne)
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {})
    // premier lancement : les fichiers déjà chargés n'ont pas pu passer par le cache, on lui en donne la liste
    if (navigator.serviceWorker.controller) return
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      // laisse le temps au jeu de finir de charger ses images
      setTimeout(() => {
        const urls = performance.getEntriesByType('resource').map((r) => r.name)
        navigator.serviceWorker.controller?.postMessage({ type: 'garder', urls })
      }, 5000)
    }, { once: true })
  })
}
