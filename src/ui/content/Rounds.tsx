// Le tour du parc, en tête de l'onglet Vie : ce qui attend sur la carte aujourd'hui, et ce qui est déjà fait.
import type { Engine } from '../../game/engine'
import { ROUND_GEMS, rounds, roundsPaid, roundsReady, roundsWord } from '../../game/content/rounds'
import { MEMOIR_PAGES, lastPage, toursDone } from '../../game/content/memoirs'
import { contentImg } from './img'
import { fr } from './text'

const at = (m: number) => `dès ${Math.floor(m / 60)} h${m % 60 ? ` ${String(m % 60).padStart(2, '0')}` : ''}`

export function Rounds({ engine }: { engine: Engine }) {
  const s = engine.state, list = rounds(s)
  if (list.length < 2) return null
  const paid = roundsPaid(s)
  const page = lastPage(s)
  if (paid) return (
    <section className="dog rounds calm">
      <div className="dog-head">
        <img src={contentImg('partenaires/roger')} alt="" />
        <div>
          <h3>Le tour du parc est fait</h3>
          <p>{fr(`« ${page?.text ?? roundsWord(s)} »`)}</p>
          <p className="muted small">{fr(page ? `Mémoires de Papi Roger, page ${page.n} sur ${MEMOIR_PAGES.length}. ${page.n < MEMOIR_PAGES.length ? 'La suite au prochain tour.' : 'Fin.'}` : 'Papi Roger')}</p>
        </div>
      </div>
    </section>
  )
  return (
    <section className="dog rounds">
      <h3>Le tour du parc</h3>
      <p className="muted small">{fr(`À trouver et à toucher sur la carte. Tour complet : +${ROUND_GEMS} gemmes${toursDone(s) < MEMOIR_PAGES.length ? ' et une page des mémoires de Papi Roger' : ''}.`)}</p>
      <ul>
        {list.map((x) => (
          <li key={x.id} className={x.done ? 'done' : ''}>
            <span className="tick" aria-hidden="true">{x.done ? '✓' : ''}</span>
            <span>{fr(x.label)}{!x.done && <small>{fr(x.sign.charAt(0).toUpperCase() + x.sign.slice(1))}</small>}</span>
            <em>{x.done ? 'Fait' : s.time < x.from ? fr(at(x.from)) : 'À trouver'}</em>
          </li>
        ))}
      </ul>
      {roundsReady(s) && <button className="btn gold wide" onClick={() => engine.claimRounds()}>{fr(`Prendre ${ROUND_GEMS} gemmes`)}</button>}
    </section>
  )
}
