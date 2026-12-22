import { ELEMENTS, PISTES } from '../../game/data'
import * as sim from '../../game/sim'
import { useEngine } from '../context'
import { ART, eur } from '../format'

export function ElementWheel({ sel }: { sel: { pisteId: string; slot: number; sx: number; sy: number } }) {
  const e = useEngine()
  const piste = PISTES.find((p) => p.id === sel.pisteId)!
  const els = ELEMENTS.filter((el) => el.levels.includes(piste.level))
  const R = els.length > 6 ? 108 : 96
  // aperçu : fun gagné si on pose cet élément ici, et s'il crée un combo
  const preview = (elId: string) => {
    const st = e.state.pistes[sel.pisteId]
    const old = st.slots[sel.slot]
    const before = sim.pisteFun(e.state, sel.pisteId)
    const nb = sim.pisteCombos(e.state, sel.pisteId).length
    const oldLv = st.lv[sel.slot]
    st.slots[sel.slot] = elId
    if (elId !== old) st.lv[sel.slot] = 0 // un remplacement repart du niveau de base
    const after = sim.pisteFun(e.state, sel.pisteId)
    const combos = sim.pisteCombos(e.state, sel.pisteId).length
    st.slots[sel.slot] = old
    st.lv[sel.slot] = oldLv
    return { gain: Math.round((after - before) * 10) / 10, combo: combos > nb }
  }
  const x = Math.max(R + 50, Math.min(window.innerWidth - R - 50, sel.sx))
  const y = Math.max(R + 120, Math.min(window.innerHeight - R - 120, sel.sy))
  return (
    <>
      <div className="wheel-backdrop" onClick={() => e.select(null)} />
      <div className="wheel" style={{ left: x, top: y }}>
        <div className="wheel-center"><span>{piste.name}</span></div>
        {els.map((el, i) => {
          const a = (-90 + (i * 360) / els.length) * (Math.PI / 180)
          const afford = e.state.money >= el.cost
          const pv = preview(el.id)
          return (
            <button key={el.id} className={'wheel-item' + (!afford ? ' poor' : '') + (pv.combo ? ' combo' : '')}
              style={{ transform: `translate(${Math.cos(a) * R}px, ${Math.sin(a) * R}px)`, animationDelay: `${i * 18}ms` }}
              onClick={() => e.buyElement(sel.pisteId, sel.slot, el.id)}>
              {pv.combo && <i className="combo-tag">COMBO</i>}
              <img src={`${ART}${el.id}.png`} alt="" />
              <b>{el.name}</b>
              <span>{eur(el.cost)} · <strong>+{pv.gain}</strong></span>
            </button>
          )
        })}
      </div>
    </>
  )
}
