import { useEffect, useRef, useState } from 'react'
import * as sim from '../../game/sim'
import { engine } from '../context'
import { icon, eur } from '../format'
import { haptic } from '../haptics'
import { openPanel } from '../panels'

export function MoneyChip({ money }: { money: number }) {
  const prev = useRef(money)
  const [bump, setBump] = useState(0)
  useEffect(() => {
    if (money > prev.current + 0.5) setBump((b) => b + 1)
    prev.current = money
  }, [Math.floor(money)])
  return (
    <button className="chip money" aria-label={`${eur(money)}, voir d’où vient l’argent`} onClick={() => { haptic('light'); openPanel('gestion', 'bilan', 'argent') }}>
      <img key={bump} className={bump ? 'bump' : ''} src={icon('argent')} alt="" />
      <span className="num">{eur(money)}<small>{eur(sim.moneyPerMinute(engine.state) * engine.speed)}/min</small></span>
    </button>
  )
}
