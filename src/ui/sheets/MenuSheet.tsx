import { applyUpdate, install, isIos, isStandalone, usePwa } from '../pwa'
import { restartTutorial } from '../hud/Tutorial'
import { Fragment, useEffect, useRef, useState } from 'react'
import { HANDBOOK } from '../../game/content/handbook'
import { contentImg } from '../content/img'
import { fr } from '../content/text'
import { WORLD, EVENTS } from '../../game/data'
import { parkLevel } from '../../game/sim'
import { haptic, hapticsOn, setHaptics } from '../haptics'
import { isMusicOn, isSoundOn, setMusic, setSound } from '../audio'
import { useEngine } from '../context'
import { APP_ICON, icon, eur } from '../format'
import { Sheet } from '../common/Sheet'
import { Tabs } from '../common/Tabs'
import { bigText, setBigText } from '../textsize'
import { bigNews, lastTold, setBigNews } from '../announce'
import { NewsImg } from '../hud/Notifications'
import { SavePanel } from '../sheets/SavePanel'
import { Postcard } from '../content/Postcard'
import { ParkName } from '../content/ParkName'
import { Mountains } from '../sheets/Mountains'

const VERSION = '0.37'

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

function BigTextToggle() {
  const [on, setOn] = useState(bigText())
  return (
    <label className="toggle-row">
      <span><b>Texte plus grand</b><br /><span className="muted">Dans tous les panneaux</span></span>
      <input type="checkbox" role="switch" checked={on} onChange={(ev) => { setBigText(ev.target.checked); setOn(ev.target.checked) }} />
    </label>
  )
}

function NewsToggle() {
  const [on, setOn] = useState(bigNews())
  return (
    <label className="toggle-row">
      <span><b>Annonces en grand</b><br /><span className="muted">Sinon, une ligne à toucher pour lire</span></span>
      <input type="checkbox" role="switch" checked={on} onChange={(ev) => { setBigNews(ev.target.checked); setOn(ev.target.checked) }} />
    </label>
  )
}

/** Les annonces passées trop vite, à relire. */
function LastNews() {
  const list = lastTold()
  if (!list.length) return null
  return (
    <details className="help told">
      <summary>Dernières annonces ({list.length})</summary>
      {list.map((n) => <p key={n.id + n.title}><NewsImg img={n.img} /><span><b>{fr(n.title)}</b><br />{fr(n.text)}</span></p>)}
    </details>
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
      <div className="savebox-head"><img src={APP_ICON} alt="" className="app-ico" />
        <span><b>Installe BikeLand</b><br /><span className="muted">Plein écran, hors ligne, et ta partie est mieux protégée.</span></span></div>
      {pwa.canPrompt ? <button className="btn green" onClick={() => void install()}>Installer</button>
        : isIos() ? <details className="how"><summary>Comment faire</summary><ol className="steps"><li>Exporte ta partie (onglet Réglages) : l’appli installée démarre avec sa propre partie.</li><li>Dans Safari, touche Partager, puis « Sur l’écran d’accueil ».</li><li>Ouvre BikeLand depuis l’icône et importe ta partie.</li></ol></details>
        : <p className="muted small">Dans le menu du navigateur, choisis « Installer » ou « Ajouter à l’écran d’accueil ».</p>}
    </div>
  )
}

export function MenuSheet({ onClose }: { onClose: () => void }) {
  const e = useEngine()
  const s = e.state
  const [confirm, setConfirm] = useState(false)
  const [tab, setTab] = useState<'parc' | 'reglages' | 'guide'>('parc')
  const top = useRef<HTMLDivElement>(null)
  useEffect(() => { top.current?.parentElement?.scrollTo(0, 0); setConfirm(false) }, [tab])
  return (
    <Sheet title={s.content.parkName ?? `BikeLand · ${WORLD.name}`} sub={s.content.parkName ? `BikeLand ${VERSION} · ${WORLD.name}` : `Version ${VERSION} · sauvegarde automatique`} img={icon('menu')} onClose={onClose}
      tabs={<Tabs value={tab} onChange={setTab} items={[{ id: 'parc', label: 'Mon parc', ic: 'pistes' }, { id: 'reglages', label: 'Réglages', ic: 'son' }, { id: 'guide', label: 'Guide', ic: 'objectifs-liste' }]} />}>
      <div ref={top} />
      {tab === 'parc' && <>
      <div className="stats-row">
        <div><b>{s.stats.riders.toLocaleString('fr-FR')}</b><span>riders accueillis</span></div>
        <div><b>{eur(s.stats.revenue)}</b><span>recette totale</span></div>
        <div><b>{s.totalDays}</b><span>jours</span></div>
      </div>
      <LastNews />
      <ParkName />
      <Postcard />
      <Mountains />
      <InstallCard />
      </>}
      {tab === 'reglages' && <>
      <SoundToggles />
      <HapticsToggle />
      <BigTextToggle />
      <NewsToggle />
      <SavePanel />
      {!confirm ? (
        <button className="btn ghost wide" onClick={() => setConfirm(true)}>Recommencer une partie</button>
      ) : (
        /* « Garder » prend la place du premier bouton : un double appui n'efface rien */
        <div className="reset">
          <button className="btn ghost wide" onClick={() => setConfirm(false)}>Garder ma partie</button>
          <p className="muted small">Effacer {WORLD.name} : niveau {parkLevel(s)}, {eur(s.money)}. Les autres montagnes restent.</p>
          <button className="btn danger wide" onClick={() => { void e.reset(); setConfirm(false); onClose() }}>Effacer cette montagne</button>
        </div>
      )}
      </>}
      {tab === 'guide' && <>
      {HANDBOOK.map((h) => (
        <details className="help guide" key={h.id}>
          <summary><img src={contentImg(h.img)} alt="" />{h.title}</summary>
          <dl>{h.rows.map(([what, how]) => <Fragment key={what}><dt>{fr(what)}</dt><dd>{fr(how)}</dd></Fragment>)}</dl>
        </details>
      ))}
      <button className="btn ghost wide" onClick={restartTutorial}>Revoir la prise en main</button>
      <p className="muted small-print">{EVENTS.length} événements possibles selon la saison, la météo et la montagne.</p>
      </>}
    </Sheet>
  )
}
