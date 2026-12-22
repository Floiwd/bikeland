import { BUILDINGS, LIGHT_COST, LIGHT_LEVEL, PISTES, STYLE, STYLE_NAME } from '../../game/data'
import * as sim from '../../game/sim'
import { useEngine } from '../context'
import { ART, icon, eur, LEVEL_NAME } from '../format'
import { Sheet } from '../common/Sheet'
import { PisteElements } from './Progression'
import { PBar } from '../common/PBar'

export function PisteCard({ id }: { id: string }) {
  const e = useEngine()
  const s = e.state
  const def = PISTES.find((p) => p.id === id)!
  const st = s.pistes[id]
  const lvl = sim.parkLevel(s)
  const rc = sim.repairCost(s, id)
  const combos = st.open ? sim.pisteCombos(s, id) : []
  return (
    <div className="piste-card">
      <div className="piste-head">
        <span className={'tag ' + def.level}>{LEVEL_NAME[def.level]}</span>
        <b className="grow">{def.name}</b>
        {st.open && <span className="fun">Fun {sim.pisteFun(s, id)}</span>}
      </div>
      {st.open ? (
        <>
          <div className="cond"><span className="muted">État {Math.round(st.cond)} %</span><PBar v={st.cond / 100} color={st.cond < 40 ? '#e5533d' : st.cond < 70 ? '#f0b429' : undefined} /></div>
          <div className="line">
            {st.slots.map((el, i) => (
              <div key={i} className={'line-slot' + (el ? ' ' + STYLE[el] : '') + (combos.some((c) => c.at === i) ? ' linked' : '')}>
                {el ? <img src={`${ART}${el}.png`} alt={el} /> : <span>+</span>}
              </div>
            ))}
          </div>
          {combos.length > 0 ? (
            <div className="combos">{combos.map((c, i) => <span key={i} className="combo-chip">{c.name} <b>+{c.bonus}</b></span>)}
              {sim.fullBonus(s, id) > 1 && <span className="combo-chip gold">Piste complète <b>×1,2</b></span>}</div>
          ) : (
            <p className="muted small">Astuce : enchaîne les éléments du même style ({STYLE_NAME.flow}, {STYLE_NAME.saut}, {STYLE_NAME.technique}) ou des combos comme bosses puis table pour gagner beaucoup plus de fun.</p>
          )}
          <PisteElements id={id} />
          <p className="muted">{st.slots.filter(Boolean).length}/{st.slots.length} aménagements · {def.lift ? BUILDINGS[def.lift].name : 'Navette'}</p>
          <div className="row">
            <button className="btn ghost" onClick={() => { const p = def.path[Math.floor(def.path.length / 2)]; e.focusOn(p.x, p.y); e.select({ type: 'piste', pisteId: id }) }}>Voir</button>
            <button className="btn green" disabled={st.cond >= 99 || s.money < rc} onClick={() => e.repairPiste(id)}>Réparer · {eur(rc)}</button>
          </div>
          {st.lit ? (
            <p className="night-tag"><img src={icon('nuit')} alt="" /> Éclairée : ouverte en nocturne jusqu’à 21 h (forfait nocturne {eur(sim.nightPrice(s))})</p>
          ) : (
            <button className="btn night wide" disabled={lvl < LIGHT_LEVEL || s.money < LIGHT_COST[def.level]} onClick={() => e.lightPiste(id)}>
              <img src={icon('nuit')} alt="" /> {lvl < LIGHT_LEVEL ? `Éclairage · niveau ${LIGHT_LEVEL}` : `Éclairer pour les nocturnes · ${eur(LIGHT_COST[def.level])}`}
            </button>
          )}
        </>
      ) : lvl < def.parkLevel ? (
        <p className="muted"><img className="inline" src={icon('cadenas')} alt="" /> Niveau {def.parkLevel} requis · {eur(def.unlockCost)}</p>
      ) : (
        <button className="btn gold wide" disabled={s.money < def.unlockCost} onClick={() => e.unlockPiste(id)}>Ouvrir · {eur(def.unlockCost)}</button>
      )}
    </div>
  )
}

export function PisteSheet({ id }: { id: string }) {
  const e = useEngine()
  const def = PISTES.find((p) => p.id === id)!
  return (
    <Sheet title={def.name} sub="Touche une pastille + sur la piste pour l’aménager." img={icon('pistes')} onClose={() => e.select(null)}>
      <PisteCard id={id} />
    </Sheet>
  )
}

export function PistesSheet({ onClose }: { onClose: () => void }) {
  const e = useEngine()
  const s = e.state
  return (
    <Sheet title="Pistes" sub="L’usure baisse le fun : répare ou engage une équipe." img={icon('pistes')} onClose={onClose}>
      {PISTES.map((p) => <PisteCard key={p.id} id={p.id} />)}
      <div className="manager">
        <img src={icon('personnel')} alt="" />
        {s.crew ? (
          <p className="grow"><b>Équipe d’entretien</b><br /><span className="muted">Répare chaque nuit · {eur(sim.CREW_DAILY)} par jour</span></p>
        ) : (
          <>
            <p className="grow"><b>Équipe d’entretien</b><br /><span className="muted">Répare toutes les pistes chaque nuit ({eur(sim.CREW_DAILY)}/jour)</span></p>
            <button className="btn green" disabled={s.money < sim.CREW_COST} onClick={() => e.hireCrew()}>{eur(sim.CREW_COST)}</button>
          </>
        )}
      </div>
    </Sheet>
  )
}
