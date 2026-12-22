import { haptic } from '../haptics'
import { icon } from '../format'

export function NavBtn({ ic, label, on, onClick, badge }: { ic: string; label: string; on: boolean; onClick: () => void; badge?: number }) {
  return (
    <button className={on ? 'on' : ''} onClick={() => { haptic('light'); onClick() }}>
      <img src={icon(ic)} alt="" />
      <span>{label}</span>
      {!!badge && <i className="badge">{badge}</i>}
    </button>
  )
}
