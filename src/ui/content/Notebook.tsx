// Le carnet de l'atelier ou du poste de secours : les pannes et les gestes déjà trouvés, à relire quand on veut.
import { createPortal } from 'react-dom'
import type { Fault } from '../../game/content/repairs'
import { NOTEBOOKS, isLearnt, notebook, type NotebookId } from '../../game/content/notebooks'
import type { GameState } from '../../game/state'
import { Modal } from '../common/Modal'
import { fr } from './text'
import './content.css'

export function Notebook({ s, id, list, who, note, onClose }: { s: GameState; id: NotebookId; list: Fault[]; who: string; note?: string; onClose: () => void }) {
  const [got, all] = notebook(s, id), { name, chapters } = NOTEBOOKS[id]
  const first = chapters.findIndex((c) => c.ids.some((x) => isLearnt(s, x)))
  return createPortal( // hors de la fiche du bâtiment, trop basse pour un carnet
    <Modal label={name} className="story notebook" onClose={onClose}>
      <h2>{name}</h2>
      <p className="muted small">{fr(`${got} page${got > 1 ? 's' : ''} sur ${all}. Chaque bonne réponse s’y écrit toute seule.${note ? ` ${note}` : ''}`)}</p>
      <div className="notebook-chapters">
        {chapters.map((c, i) => {
          const known = c.ids.filter((x) => isLearnt(s, x))
          return (
            <details key={c.name} open={i === first}>
              <summary><b>{fr(c.name)}</b><span>{known.length} / {c.ids.length}</span></summary>
              {known.map((x) => { const f = list.find((y) => y.id === x); return f && <p key={x}><b>{fr(f.fix[0])}</b><br />{fr(f.why)}</p> })}
              {known.length < c.ids.length
                ? <p className="muted">{c.ids.length - known.length === 1 ? 'Encore une page blanche.' : `Encore ${c.ids.length - known.length} pages blanches.`}</p>
                : <p className="muted">{fr(`${who} : « ${c.full} »`)}</p>}
            </details>
          )
        })}
      </div>
      <button className="btn gold wide" onClick={onClose}>Refermer</button>
    </Modal>,
    document.querySelector('.app') ?? document.body,
  )
}
