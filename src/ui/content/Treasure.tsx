// La carte au trésor : la carte de l'onglet Vie, et le bandeau affiché pendant qu'on cherche sur la montagne.
import { WORLD_ID } from '../../game/data'
import type { Engine } from '../../game/engine'
import { currentHunt, hasMap, helped, hunt as first, riddle } from '../../game/content/treasure'
import { PBar } from '../common/PBar'
import { haptic } from '../haptics'
import { closePanel } from '../panels'
import { contentImg } from './img'
import { fr } from './text'

export function Treasure({ engine: e }: { engine: Engine }) {
  const s = e.state
  if (!hasMap(s)) return null
  const now = riddle(s), { hunt, found, key } = currentHunt(s), all = hunt.riddles.length, done = found >= all
  const journals = [...(key ? [{ h: first, n: first.riddles.length }] : []), { h: hunt, n: found }].filter((j) => j.n > 0)
  return (
    <section className={'dog treasure' + (now ? '' : ' calm')}>
      <div className="dog-head">
        <img src={contentImg('tresor/' + (now ? 'carte' : done ? 'coffre-' + WORLD_ID : 'boite'))} alt="" />
        <div>
          <h3>{done ? 'Le trésor est retrouvé' : key ? 'La deuxième carte au trésor' : 'La carte au trésor'}</h3>
          {now && !found && <p className="muted small">{fr(`Carte ${hunt.who}.`)}</p>}
          <p>{fr(now ? `« ${now.clue} »` : done ? hunt.end : 'Le morceau suivant est taché. Il sera lisible demain.')}</p>
          {now && helped(s) && <p className="muted small">{fr(now.help)}</p>}
        </div>
      </div>
      {now && <button className="btn green wide" onClick={() => { haptic('light'); closePanel(); e.setHunting(true) }}>Chercher sur la carte</button>}
      {!done && <><PBar v={found / all} /><p className="muted small">{fr(`Morceaux trouvés : ${found} sur ${all}.`)}</p></>}
      {journals.map(({ h, n }) => (
        <details className="help" key={h.who}>
          <summary>{fr(`Le journal ${h.who.split(',')[0]}`)}</summary>
          <ul className="journal">
            {h.riddles.slice(0, n).map((r) => <li key={r.place}><img src={contentImg('tresor/' + (h === first ? WORLD_ID : 'boite'))} alt="" loading="lazy" /><div className="grow"><b>{fr(r.place)}</b><span>{fr(r.page)}</span></div></li>)}
          </ul>
        </details>
      ))}
    </section>
  )
}

/** Le bandeau prend la place de l'objectif en cours, au-dessus de la barre. */
export function HuntBar({ engine: e }: { engine: Engine }) {
  const now = riddle(e.state)
  if (!now) return null
  return (
    <div className="hunt-bar" role="status">
      <img src={contentImg('tresor/pelle')} alt="" />
      <div>
        <p>{fr(`« ${now.clue} »`)}</p>
        <p className="small">{fr(e.huntSay ?? 'Déplace la carte, puis touche l’endroit.')}{helped(e.state) && ' ' + fr(now.help)}</p>
      </div>
      <button className="btn ghost" onClick={() => { haptic('light'); e.setHunting(false) }}>Arrêter</button>
    </div>
  )
}
