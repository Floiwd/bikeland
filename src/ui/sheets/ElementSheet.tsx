import { useEffect, useMemo } from 'react'
import { elementGlance } from '../../game/content/glances'
import { elementFile } from '../../game/houseArt'
import { extraFun, workName } from '../../game/content/reinforce'
import { PISTES, STYLE, STYLE_NAME, elementById, pathLength, pointAt } from '../../game/data'
import { ELEMENT_MAX, elementUpCost } from '../../game/progress'
import * as sim from '../../game/sim'
import { useEngine } from '../context'
import { fr } from '../content/text'
import { ART } from '../format'
import { haptic } from '../haptics'
import { Buy } from '../common/Buy'
import { Pager } from '../common/Pager'
import { PBar } from '../common/PBar'
import { Sheet } from '../common/Sheet'

/** Un élément posé, touché sur la carte ou dans la fiche de sa piste : le renforcer ou le remplacer. */
export function ElementSheet({ pisteId, slot }: { pisteId: string; slot: number }) {
  const e = useEngine()
  const s = e.state
  const def = PISTES.find((p) => p.id === pisteId)!
  const st = s.pistes[pisteId]
  const id = st.slots[slot]!
  const el = elementById(id)
  const lv = st.lv[slot] ?? 0
  const max = lv >= ELEMENT_MAX
  const glance = useMemo(() => elementGlance(id).split('. ').slice(1).join('. '), [slot, id])
  const combos = sim.pisteCombos(s, pisteId).filter((c) => c.at === slot || c.at === slot - 1)
  const placed = st.slots.flatMap((x, i) => (x ? [String(i)] : []))
  useEffect(() => {
    // la carte glisse pour que l'élément reste visible au-dessus de la feuille
    const p = pointAt(def.path, pathLength(def.path) * def.slots[slot])
    e.focusOn(p.x, p.y)
  }, [slot])
  return (
    <Sheet title={el.name} sub={`${def.name} · place ${slot + 1} sur ${st.slots.length}`} img={`${ART}${elementFile(id)}`} onClose={() => e.select(null)}>
      <Pager ids={placed} value={String(slot)} name={(i) => elementById(st.slots[+i]!).name} onChange={(i) => e.select({ type: 'slot', pisteId, slot: +i, sx: window.innerWidth / 2, sy: window.innerHeight * 0.42 })}>
      <div className="combos">
        <span className={'style-chip ' + STYLE[id]}>{STYLE_NAME[STYLE[id]]}</span>
        {combos.map((c) => <span key={c.name + c.at} className="combo-chip">{c.name} <b>+{c.bonus}</b></span>)}
      </div>
      </Pager>
      {glance && <p className="seen-here">{fr(glance)}</p>}
      <ul className="rows">
        <li key={slot}>
          <div className="grow">
            <b>{lv > 0 ? fr(workName(id, lv)) : 'Renforcer'}</b>
            <span className="muted">Plaisir : +{extraFun(lv)} %{!max && <> → <b className="up">+{extraFun(lv + 1)} %</b></>}</span>
            <span className="lvl-bar"><PBar v={lv / ELEMENT_MAX} /><em>{lv}/{ELEMENT_MAX}</em></span>
          </div>
          {max ? <span className="max">Max</span> : <Buy cost={elementUpCost(id, lv)} repeat onBuy={() => e.upgradeElement(pisteId, slot)} />}
        </li>
      </ul>
      <div className="pair">
        <button className="btn ghost" onClick={() => { haptic('light'); e.select({ type: 'slot', pisteId, slot, sx: window.innerWidth / 2, sy: window.innerHeight * 0.42, replace: true }) }}>Remplacer</button>
        <button className="btn ghost" onClick={() => { haptic('light'); e.select({ type: 'piste', pisteId }) }}>Voir la piste</button>
      </div>
    </Sheet>
  )
}
