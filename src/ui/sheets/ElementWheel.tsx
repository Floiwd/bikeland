import { useEffect, useState } from 'react'
import { ELEMENTS, PISTES, STYLE, STYLE_NAME, type Style } from '../../game/data'
import { elementFile } from '../../game/houseArt'
import * as sim from '../../game/sim'
import { holdBanners } from '../panels'
import { haptic } from '../haptics'
import { useEngine } from '../context'
import { ART, eur, icon } from '../format'
import { Backdrop } from '../common/Backdrop'

export function ElementWheel({ sel }: { sel: { pisteId: string; slot: number; sx: number; sy: number } }) {
  const e = useEngine()
  useEffect(holdBanners, []) // une annonce cacherait la carte du haut
  const piste = PISTES.find((p) => p.id === sel.pisteId)!
  const all = ELEMENTS.filter((el) => el.levels.includes(piste.level))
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
  // trois styles : on ouvre sur celui qui propose un combo, sinon sur le premier où un élément est déjà débloqué
  const styles = (Object.keys(STYLE_NAME) as Style[]).filter((st) => all.some((el) => STYLE[el.id] === st))
  const lvl = sim.parkLevel(e.state)
  const locked = (el: (typeof all)[number]) => lvl < (el.parkLevel ?? 1)
  const comboIn = (st: Style) => all.some((el) => STYLE[el.id] === st && !locked(el) && preview(el.id).combo)
  const [style, setStyle] = useState<Style>(() => styles.find(comboIn) ?? styles.find((st) => all.some((el) => STYLE[el.id] === st && !locked(el))) ?? styles[0])
  const els = all.filter((el) => STYLE[el.id] === style)
  // ovale : tient entre les bords d'un petit écran, sous le bandeau du haut et au-dessus de la barre du bas
  const [top, bottom] = useState(() => [
    document.querySelector('.hud-row.small')?.getBoundingClientRect().bottom ?? 100,
    document.querySelector('nav.bar')?.getBoundingClientRect().top ?? window.innerHeight - 90,
  ])[0]
  const rx = Math.min(els.length > 4 ? 122 : 112, window.innerWidth / 2 - 51)
  // à cinq, les deux cartes du bas remontent vers les styles : on allonge l'ovale
  const ry = els.length > 4 ? 152 : 124
  const low = els.length === 5 ? ry * 0.81 : ry
  // à huit, les cartes en diagonale s'écartent pour ne pas mordre sur celles du haut et du bas
  const spread = els.length > 7 ? 1.16 : 1
  const dx = (a: number) => Math.max(-rx, Math.min(rx, Math.cos(a) * rx * spread))
  const x = Math.max(rx + 50, Math.min(window.innerWidth - rx - 50, sel.sx))
  const y = Math.max(top + ry + 52, Math.min(bottom - low - 52, sel.sy))
  return (
    <>
      <Backdrop className="wheel-backdrop" onClose={() => e.select(null)} />
      <div className="wheel" style={{ left: x, top: y }}>
        <div className="wheel-styles" role="tablist" aria-label={piste.name}>
          {styles.map((st) => (
            <button key={st} role="tab" aria-selected={st === style} className={st + (st === style ? ' on' : '')} onClick={() => { haptic('light'); setStyle(st) }}>
              {STYLE_NAME[st]}{comboIn(st) && <i aria-label="combo possible" />}
            </button>
          ))}
        </div>
        {els.map((el, i) => {
          const a = (-90 + (i * 360) / els.length) * (Math.PI / 180)
          const lock = locked(el)
          const here = e.state.pistes[sel.pisteId].slots[sel.slot] === el.id
          const afford = !lock && e.state.money >= el.cost
          const pv = preview(el.id)
          return (
            <button key={el.id} className={'wheel-item' + (!afford ? ' poor' : '') + (pv.combo && !lock ? ' combo' : '')}
              style={{ transform: `translate(${dx(a)}px, ${Math.sin(a) * ry}px)`, animationDelay: `${i * 18}ms` }}
              disabled={here} onClick={() => e.buyElement(sel.pisteId, sel.slot, el.id)}>
              {pv.combo && !lock && <i className="combo-tag">COMBO</i>}
              <img src={`${ART}${elementFile(el.id)}`} alt="" />
              <b>{el.name}</b>
              {here ? <span>Déjà posé</span> : !lock && !afford ? <span>manque {eur(Math.ceil(el.cost - e.state.money))}</span> : lock ? <span className="wheel-lock"><img src={icon('cadenas')} alt="" />Niveau {el.parkLevel}</span> : <span>{eur(el.cost)} · <strong>{pv.gain >= 0 ? `+${pv.gain}` : pv.gain}</strong></span>}
            </button>
          )
        })}
      </div>
    </>
  )
}
