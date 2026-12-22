import { useEffect, useRef, useState } from 'react'
import * as sim from '../../game/sim'
import { engine } from '../context'
import { icon, eur } from '../format'

export function MoneyChip({ money }: { money: number }) {
  const prev = useRef(money)
  const [bump, setBump] = useState(0)
  useEffect(() => {
    if (money > prev.current + 0.5) setBump((b) => b + 1)
    prev.current = money
  }, [Math.floor(money)])
  return (
    <div className="chip money">
      <img key={bump} className={bump ? 'bump' : ''} src={icon('argent')} alt="" />
      <span className="num">{eur(money)}<small>{eur(sim.moneyPerMinute(engine.state) * engine.speed)}/min</small></span>
    </div>
  )
}
