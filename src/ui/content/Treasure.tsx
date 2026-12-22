// La carte au trésor : la carte de l'onglet Vie, et le bandeau affiché pendant qu'on cherche sur la montagne.
import { WORLD_ID } from '../../game/data'
import type { Engine } from '../../game/engine'
import { cluesFound, hasMap, helped, hunt, riddle, treasureDone } from '../../game/content/treasure'
import { PBar } from '../common/PBar'
import { haptic } from '../haptics'
import { closePanel } from '../panels'
import { contentImg } from './img'
import { fr } from './text'

export function Treasure({ engine: e }: { engine: Engine }) {
  const s = e.state
  if (!hasMap(s)) return null
  const now = riddle(s), found = cluesFound(s), all = hunt.riddles.length
  const pages = hunt.riddles.slice(0, found)
  return (
    <section className={'dog treasure' + (now ? '' : ' calm')}>
      <div className="dog-head">
        <img src={contentImg('tresor/' + (now ? 'carte' : treasureDone(s) ? 'coffre-' + WORLD_ID : 'boite'))} alt="" />
        <div>
          <h3>{treasureDone(s) ? 'Le trésor est retrouvé' : 'La carte au trésor'}</h3>
          {now && !found && <p className="muted small">{fr(`Carte ${hunt.who}.`)}</p>}
          <p>{fr(now ? `« ${now.clue} »` : treasureDone(s) ? hunt.end : 'Le morceau suivant est taché. Il sera lisible demain.')}</p>
          {now && helped(s) && <p className="muted small">{fr(now.help)}</p>}
        </div>
      </div>
      {now && <button className="btn green wide" onClick={() => { haptic('light'); closePanel(); e.setHunting(true) }}>Chercher sur la carte</button>}
      {!treasureDone(s) && <><PBar v={found / all} /><p className="muted small">{fr(`Morceaux trouvés : ${found} sur ${all}.`)}</p></>}
      {found > 0 && (
        <details className="help">
          <summary>{fr(`Le journal ${hunt.who.split(',')[0]}`)}</summary>
          <ul className="journal">
            {pages.map((r) => <li key={r.place}><img src={contentImg('tresor/' + WORLD_ID)} alt="" loading="lazy" /><div className="grow"><b>{fr(r.place)}</b><span>{fr(r.page)}</span></div></li>)}
          </ul>
        </details>
      )}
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
