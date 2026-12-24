import { useRef } from 'react'
import { slideIn, useSwipe } from './useSwipe'

/** Passe d'une fiche à la suivante sans la fermer : flèches de chaque côté, ou glissement du contenu. */
export function Pager<T extends string>({ ids, value, name, onChange, children }: { ids: T[]; value: T; name: (id: T) => string; onChange: (id: T) => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const at = ids.indexOf(value)
  const near = (dir: number) => ids[(at + dir + ids.length) % ids.length]
  const go = (dir: number) => {
    if (at < 0 || ids.length < 2) return false
    onChange(near(dir))
    ref.current?.closest('.sheet-body')?.scrollTo(0, 0)
    return true
  }
  useSwipe(ref, go)
  const arrow = (dir: number) => at >= 0 && ids.length > 1 && (
    <button className="page-btn" aria-label={`${dir < 0 ? 'Précédent' : 'Suivant'} : ${name(near(dir))}`}
      onClick={() => { const body = ref.current?.closest('.sheet-body'); if (go(dir) && body) slideIn(body, dir) }}><i className={'chev ' + (dir < 0 ? 'left' : 'right')} /></button>
  )
  return <div ref={ref} className="pager">{arrow(-1)}<div className="grow">{children}</div>{arrow(1)}</div>
}
