// Les panneaux de Nestor, sur la fiche de la centrale solaire : un geste fait pivoter le panneau et ses voisins.
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { KEEPERS } from '../../game/content/keepers'
import { inDays } from '../../game/content/outings'
import { PANEL_GEMS, PANEL_SPARE, STORED, panelWait, panelsDone, panelsHere, panelsNow, swing, type Lit } from '../../game/content/panels'
import type { Engine } from '../../game/engine'
import { haptic } from '../haptics'
import { Modal } from '../common/Modal'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

const WHO = KEEPERS.solaire!.name

export function PanelsCall({ engine: e }: { engine: Engine }) {
  const s = e.state, wait = panelWait(s), done = Math.min(panelsDone(s), STORED.length)
  const [open, setOpen] = useState(false)
  const [moves, setMoves] = useState<number[]>([])
  const [end, setEnd] = useState<Lit | null>(null)
  if (!panelsHere(s)) return null
  const close = () => { setOpen(false); setMoves([]); setEnd(null) }
  const day = panelsNow(s), lit = moves.reduce(swing, day.lit), dark = lit.filter((x) => !x).length, goal = day.best + PANEL_SPARE
  const tap = (i: number) => {
    haptic('light')
    const next = [...moves, i], r = e.lightPanels(next)
    setMoves(next)
    if (r) setEnd(r)
  }
  const box = !open ? null : end ? (
    <Modal key="fin" label="Tout est au soleil" className="story" onClose={close}>
      <img className="story-img" src={contentImg(end.stored?.img ?? 'solaire')} alt="" />
      <h2>{fr(end.stored?.title ?? 'Tout est au soleil')}</h2>
      <p>{fr(end.stored?.text ?? `${WHO} a regardé les neuf panneaux, puis le soleil. Ils se sont salués, comme des collègues.`)}</p>
      <p className="muted">{fr(`${end.moves} gestes, ${end.best} suffisaient. +${end.gems} gemme${end.gems > 1 ? 's' : ''}. Histoires : ${done} sur ${STORED.length}.`)}</p>
      <button className="btn gold wide" onClick={close}>Continuer</button>
    </Modal>
  ) : (
    <Modal key="panneaux" label="Les panneaux" className="story panels" onClose={close}>
      <h2>Les panneaux de Nestor</h2>
      <p>{fr(`Mets-les tous au soleil. Chaque geste fait pivoter un panneau et ses voisins de côté. ${PANEL_GEMS.neat} gemmes jusqu’à ${goal} gestes, ${PANEL_GEMS.later} ensuite.`)}</p>
      <div className="panel-grid" role="group" aria-label="Neuf panneaux">
        {lit.map((on, i) => (
          <button key={i} className={'panel' + (on ? ' on' : '')} aria-pressed={on} onClick={() => tap(i)} aria-label={`Panneau ${i + 1}, ${on ? 'au soleil' : 'à l’ombre'}`}>
            <img src={contentImg('camp/panneau')} alt="" />
            {on && <img className="panel-sun" src={contentImg('ico-soleil')} alt="" />}
          </button>
        ))}
      </div>
      <p className="muted small" aria-live="polite">{fr(`${dark} à l’ombre, ${moves.length} geste${moves.length > 1 ? 's' : ''}.`)}</p>
      <button className="btn ghost wide" disabled={!moves.length} onClick={() => { haptic('light'); setMoves([]) }}>Recommencer</button>
      <button className="btn ghost wide" onClick={close}>Plus tard</button>
    </Modal>
  )
  return (
    <div className="shaper-idea">
      <p><b>Les panneaux de Nestor</b>{done > 0 && <span className="muted"> · {done} sur {STORED.length}</span>}<br />
        {fr(wait ? `${WHO} passe le chiffon. Prochain réglage ${inDays(wait)}.` : 'Le vent a tout fait pivoter. Quelques panneaux regardent leurs pieds.')}</p>
      {!wait && <button className="btn gold" onClick={() => { haptic('light'); setOpen(true) }}>Régler</button>}
      {box && createPortal(box, document.querySelector('.app') ?? document.body)}
    </div>
  )
}
