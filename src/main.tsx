import { createRoot } from 'react-dom/client'
import { prepareSaves } from './game/save'
import './ui/style.css'

// On vérifie et répare les sauvegardes avant de créer le jeu (le moteur charge la partie à sa création).
prepareSaves()
  .catch(() => {})
  .then(() => import('./ui/App'))
  .then(({ default: App }) => createRoot(document.getElementById('root')!).render(<App />))

// Service worker (installation sur l'écran d'accueil, jeu hors ligne)
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {})
  })
}
