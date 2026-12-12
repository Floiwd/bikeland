import { createRoot } from 'react-dom/client'
import App from './ui/App'
import './ui/style.css'

createRoot(document.getElementById('root')!).render(<App />)

// Service worker (installation sur l'écran d'accueil, jeu hors ligne)
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {})
  })
}
