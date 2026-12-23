import { useEffect, useRef } from 'react'
import { holdBanners } from '../panels'

/** Carte au centre de l'écran : elle prend le focus (lecteur d'écran, clavier) puis le rend en partant. */
export function Modal({ label, className = '', onClose, children }: { label: string; className?: string; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose
  useEffect(holdBanners, [])
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null
    const card = ref.current!
    card.focus({ preventScroll: true })
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeRef.current()
      if (e.key !== 'Tab') return
      const items = card.querySelectorAll<HTMLElement>('button:not(:disabled)')
      if (!items.length) return
      const first = items[0], last = items[items.length - 1], at = document.activeElement
      if (e.shiftKey && (at === first || !(at instanceof HTMLButtonElement))) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && at === last) { e.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', key)
    return () => { window.removeEventListener('keydown', key); before?.focus?.({ preventScroll: true }) }
  }, [])
  return (
    <div className="modal">
      <div ref={ref} tabIndex={-1} className={`card ${className}`} role="dialog" aria-modal="true" aria-label={label}>{children}</div>
    </div>
  )
}
