import { contentImg, isPortrait } from '../content/img'
import { comboLine } from '../../game/content/comboLines'
import { useEffect, useState } from 'react'
import { engine, useEngine } from '../context'
import { useModalOpen } from '../panels'
import type { BuildingId } from '../../game/data'
import { icon, sprite } from '../format'
import { fr } from '../content/text'

type BannerMsg = NonNullable<typeof engine.banner>

export function Toast() {
  const e = useEngine()
  const [visible, setVisible] = useState<{ text: string; id: number } | null>(null)
  const [below, setBelow] = useState<number>()
  useEffect(() => {
    if (!e.toast) return
    setVisible(e.toast)
    const card = document.querySelector('.banner')?.getBoundingClientRect().bottom
    setBelow(card ? card + 8 : undefined) // une annonce est affichée : la bulle passe dessous au lieu d’être cachée
    const t = setTimeout(() => setVisible(null), 1600 + e.toast.text.length * 25)
    return () => clearTimeout(t)
  }, [e.toast?.id])
  // la roue s'ouvre jusque sous le bandeau du haut : la bulle du geste précédent lui laisse la place
  const wheel = e.selection?.type === 'slot'
  useEffect(() => { if (wheel) setVisible(null) }, [wheel])
  return <div className="toast-zone" style={{ top: below }} role="status" aria-live="polite">{visible && <div className="toast" key={visible.id}>{fr(visible.text)}</div>}</div>
}

export function ComboPop() {
  const e = useEngine()
  const [v, setV] = useState<{ names: string[]; gain: number; id: number } | null>(null)
  useEffect(() => {
    if (!e.combo) return
    setV(e.combo)
    const t = setTimeout(() => setV(null), 3600)
    return () => clearTimeout(t)
  }, [e.combo?.id])
  return v ? (
    <div className="combo-pop" key={v.id}>
      <b>COMBO !</b>
      <span>{v.names.join(' · ')}</span>
      <em>+{v.gain} fun</em>
      {comboLine(v.names) && <i>{comboLine(v.names)}</i>}
    </div>
  ) : null
}

/** Grandes annonces : mises en file pour qu'aucune n'écrase la précédente, balayées d'un geste vers le haut. */
export function Banner() {
  const [queue, setQueue] = useState<BannerMsg[]>([])
  const [out, setOut] = useState(false)
  useEffect(() => {
    let last = engine.banner
    if (last) setQueue([last])
    const off = engine.subscribe(() => {
      if (!engine.banner || engine.banner === last) return
      last = engine.banner
      const b = last
      setQueue((q) => [...q.slice(-4), b])
    })
    return () => { off() }
  }, [])
  const held = useModalOpen()
  const cur = held ? undefined : queue[0]
  const next = () => setOut(true)
  useEffect(() => {
    if (!cur) return
    // le temps de lire : une lettre de groupe reste plus longtemps qu'une annonce courte
    const t = setTimeout(next, Math.max(queue.length > 1 ? 2600 : 4200, Math.min(9000, cur.text.length * 40)))
    return () => clearTimeout(t)
  }, [cur, queue.length > 1])
  useEffect(() => {
    if (!out) return
    const t = setTimeout(() => { setOut(false); setQueue((q) => q.slice(1)) }, 200)
    return () => clearTimeout(t)
  }, [out])
  // la zone d'annonce doit exister avant le message pour que VoiceOver le lise
  if (!cur) return <div role="status" />
  const portrait = isPortrait(cur.img ?? '')
  return (
    <div role="status"><button className={'banner' + (out ? ' out' : '')} key={cur.id + cur.title} onPointerDown={next} onClick={next}>
      <img className={portrait ? 'portrait' : /^(histoires|partenaires|gerants)/.test(cur.img ?? '') ? 'scene' : ''} src={cur.img ? cur.img.startsWith('b:') ? sprite(cur.img.slice(2) as BuildingId) : (cur.img.includes('/') ? contentImg(cur.img) : icon(cur.img)) : icon('trophee-or')} alt="" />
      <span><b>{fr(cur.title)}</b><span>{fr(cur.text)}</span></span>
    </button></div>
  )
}
