import { useRef } from 'react'
import { haptic } from '../haptics'
import { icon } from '../format'
import { useSwipe } from './useSwipe'

export interface Tab<T extends string> { id: T; label: string; ic: string; badge?: number }

/** Onglets d'une feuille : on touche, ou on glisse le contenu de côté pour passer au voisin. */
export function Tabs<T extends string>({ items, value, onChange }: { items: Tab<T>[]; value: T; onChange: (id: T) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const go = (dir: number) => {
    const next = items[items.findIndex((t) => t.id === value) + dir]
    if (!next) return false
    haptic('light')
    onChange(next.id)
    return true
  }
  useSwipe(ref, go)
  return (
    <div ref={ref} className="tabs" role="tablist">
      {items.map((t) => (
        <button key={t.id} role="tab" aria-selected={t.id === value} className={t.id === value ? 'on' : ''} onClick={() => { haptic('light'); onChange(t.id) }}>
          <img src={icon(t.ic)} alt="" />{t.label}
          {!!t.badge && <em className="badge" aria-label={`${t.badge} à voir`}>{t.badge}</em>}
        </button>
      ))}
    </div>
  )
}
