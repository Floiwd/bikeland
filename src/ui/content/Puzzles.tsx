// « Les casse-tête », dans l'onglet Vie : ceux qui attendent, avec un bouton qui mène au bâtiment.
import { inDays } from '../../game/content/outings'
import { puzzlesHere } from '../../game/content/puzzles'
import type { Engine } from '../../game/engine'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

export function Puzzles({ engine: e }: { engine: Engine }) {
  const s = e.state, list = puzzlesHere(s), ready = list.filter((p) => !p.wait(s)), rest = list.filter((p) => p.wait(s)).sort((a, b) => a.wait(s) - b.wait(s))
  if (!list.length) return null
  return (
    <section className="dog games">
      <h3>Les casse-tête</h3>
      {ready.length > 0 && (
        <ul>
          {ready.map((p) => (
            <li key={p.at}>
              <img src={contentImg('jeux/' + p.at)} alt="" />
              <span><b>{p.name}</b><small>{fr(p.done(s) && p.done(s) < p.total ? `${p.text} ${p.done(s)} sur ${p.total}.` : p.text)}</small></span>
              <button className="btn gold" aria-label={`${p.go} : ${p.name}`} onClick={() => e.select({ type: 'building', id: p.at })}>{p.go}</button>
            </li>
          ))}
        </ul>
      )}
      {rest.length > 0 && <p className="muted small">{fr(`${ready.length ? 'Ensuite' : 'Tout est résolu. Prochain'} : ${rest[0].name}, ${inDays(rest[0].wait(s))}.`)}</p>}
    </section>
  )
}
