import { contentImg, isPortrait } from '../content/img'
import { comboLine } from '../../game/content/comboLines'
import { useEffect, useState } from 'react'
import { engine, useEngine } from '../context'
import { useModalOpen } from '../panels'
import type { BuildingId } from '../../game/data'
import { haptic } from '../haptics'
import { icon, sprite } from '../format'
import { fr } from '../content/text'
import { remember, showsBig, type Told } from '../announce'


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

const isScene = (img = '') => /^(histoires|partenaires|gerants)/.test(img)
/** L'image d'une annonce : bâtiment, scène ou portrait du contenu, ou simple icône. */
export function NewsImg({ img }: { img?: string }) {
  const src = !img ? icon('trophee-or') : img.startsWith('b:') ? sprite(img.slice(2) as BuildingId) : img.includes('/') ? contentImg(img) : icon(img)
  return <img className={isPortrait(img ?? '') ? 'portrait' : isScene(img) ? 'scene' : ''} src={src} alt="" />
}

const LINE_MS = 3600
/**
 * Annonces : mises en file pour qu'aucune n'écrase la précédente. La plupart tiennent sur une ligne, sous les
 * compteurs ; la toucher l'ouvre en grand. En grand, un appui ou un geste vers le haut la range.
 */
export function Banner() {
  const [queue, setQueue] = useState<Told[]>([])
  const [out, setOut] = useState(false)
  const [open, setOpen] = useState(0) // annonce courte que le joueur a ouverte
  useEffect(() => {
    let last = engine.banner
    if (last) { remember(last); setQueue([last]) }
    const off = engine.subscribe(() => {
      if (!engine.banner || engine.banner === last) return
      last = engine.banner
      const b = last
      remember(b)
      setQueue((q) => [...q.slice(-4), b])
    })
    return () => { off() }
  }, [])
  const held = useModalOpen()
  const cur = held ? undefined : queue[0]
  const big = !!cur && (open === cur.id || showsBig(cur))
  const next = () => setOut(true)
  useEffect(() => {
    if (!cur) return
    // le temps de lire : une lettre de groupe reste plus longtemps qu'une annonce courte
    const t = setTimeout(next, !big ? LINE_MS : Math.max(queue.length > 1 ? 2600 : 4200, Math.min(9000, cur.text.length * 40)))
    return () => clearTimeout(t)
  }, [cur, big, queue.length > 1])
  useEffect(() => {
    if (!out) return
    const t = setTimeout(() => { setOut(false); setQueue((q) => q.slice(1)) }, 200)
    return () => clearTimeout(t)
  }, [out])
  // la zone d'annonce doit exister avant le message pour que VoiceOver le lise
  if (!cur) return <div role="status" />
  if (!big) return (
    <div role="status"><button className={'banner line' + (out ? ' out' : '')} key={cur.id + cur.title} aria-label={`${cur.title}. ${cur.text}`} onClick={() => { haptic('light'); setOut(false); setOpen(cur.id) }}>
      <NewsImg img={cur.img} /><b>{fr(cur.title)}</b><i aria-hidden="true">Lire</i>
    </button></div>
  )
  return (
    <div role="status"><button className={'banner' + (out ? ' out' : '')} key={cur.id + cur.title + 'grand'} onPointerDown={next} onClick={next}>
      <NewsImg img={cur.img} />
      <span><b>{fr(cur.title)}</b><span>{fr(cur.text)}</span></span>
    </button></div>
  )
}
