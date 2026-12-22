import { applyUpdate, install, isIos, isStandalone, usePwa } from '../pwa'
import { restartTutorial } from '../hud/Tutorial'
import { useState } from 'react'
import { WORLD, EVENTS } from '../../game/data'
import { haptic, hapticsOn, setHaptics } from '../haptics'
import { isMusicOn, isSoundOn, setMusic, setSound } from '../audio'
import { useEngine } from '../context'
import { icon, eur } from '../format'
import { Sheet } from '../common/Sheet'
import { SavePanel } from '../sheets/SavePanel'
import { Mountains } from '../sheets/Mountains'

export function SoundToggles() {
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

export function HapticsToggle() {
  const [on, setOn] = useState(hapticsOn())
  return (
    <label className="toggle-row">
      <span><b>Vibrations</b><br /><span className="muted">Petits retours tactiles sur iPhone</span></span>
      <input type="checkbox" role="switch" checked={on} onChange={(ev) => { setHaptics(ev.target.checked); setOn(ev.target.checked); haptic('success') }} />
    </label>
  )
}

/** Installation : plein écran, hors ligne, et l'iPhone garde mieux la sauvegarde. */
function InstallCard() {
  const pwa = usePwa()
  if (pwa.update) return (
    <div className="manager"><img src={icon('star')} alt="" /><p className="grow"><b>Nouvelle version</b><br /><span className="muted">Ta partie est gardée.</span></p><button className="btn gold" onClick={applyUpdate}>Mettre à jour</button></div>
  )
  if (isStandalone()) return null
  return (
    <div className="savebox">
      <div className="savebox-head"><img src={`${import.meta.env.BASE_URL}icon-192.png`} alt="" className="app-ico" />
        <span><b>Installe BikeLand</b><br /><span className="muted">Plein écran, hors ligne, et ta partie est mieux protégée.</span></span></div>
      {pwa.canPrompt ? <button className="btn green" onClick={() => void install()}>Installer</button>
        : isIos() ? <ol className="steps"><li>Exporte ta partie (Sauvegarde, plus bas) : l’appli installée démarre avec sa propre partie.</li><li>Dans Safari, touche Partager, puis « Sur l’écran d’accueil ».</li><li>Ouvre BikeLand depuis l’icône et importe ta partie.</li></ol>
        : <p className="muted small">Dans le menu du navigateur, choisis « Installer » ou « Ajouter à l’écran d’accueil ».</p>}
    </div>
  )
}

export function MenuSheet({ onClose }: { onClose: () => void }) {
  const e = useEngine()
  const s = e.state
  const [confirm, setConfirm] = useState(false)
  return (
    <Sheet title={`BikeLand · ${WORLD.name}`} sub="Version 0.13 · sauvegarde automatique" img={icon('menu')} onClose={onClose}>
      <div className="stats-row">
        <div><b>{s.stats.riders.toLocaleString('fr-FR')}</b><span>riders accueillis</span></div>
        <div><b>{eur(s.stats.revenue)}</b><span>recette totale</span></div>
        <div><b>{s.totalDays}</b><span>jours</span></div>
      </div>
      <InstallCard />
      <Mountains />
      <h3 className="section">Réglages</h3>
      <SoundToggles />
      <HapticsToggle />
      <SavePanel />
      <button className="btn ghost wide" onClick={restartTutorial}>Revoir la prise en main</button>
      <details className="help">
        <summary>Comment jouer</summary>
        <p>Fais glisser pour te déplacer, pince pour zoomer. Touche les bulles jaunes pour récolter. Achète des emplacements (panneaux « À vendre ») et construis-y les bâtiments de ton choix. Aménage les pistes avec les pastilles +. Les riders ont faim, soif, besoin de pause ou de réparer : chaque service qui manque fait baisser la satisfaction. Surveille la météo, l’usure des pistes et le prix des forfaits.</p>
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
