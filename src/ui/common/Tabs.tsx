import { haptic } from '../haptics'
import { icon } from '../format'

export interface Tab<T extends string> { id: T; label: string; ic: string; badge?: number }

export function Tabs<T extends string>({ items, value, onChange }: { items: Tab<T>[]; value: T; onChange: (id: T) => void }) {
  return (
    <div className="tabs" role="tablist">
      {items.map((t) => (
        <button key={t.id} role="tab" aria-selected={t.id === value} className={t.id === value ? 'on' : ''} onClick={() => { haptic('light'); onChange(t.id) }}>
          <img src={icon(t.ic)} alt="" />{t.label}
          {!!t.badge && <em className="badge" aria-label={`${t.badge} à récupérer`}>{t.badge}</em>}
        </button>
      ))}
    </div>
  )
}
