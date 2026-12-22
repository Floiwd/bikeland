import { useEffect, useState } from 'react'
import { useEngine } from '../context'
import { ART, icon } from '../format'

export function Toast() {
  const e = useEngine()
  const [visible, setVisible] = useState<{ text: string; id: number } | null>(null)
  useEffect(() => {
    if (!e.toast) return
    setVisible(e.toast)
    const t = setTimeout(() => setVisible(null), 2200)
    return () => clearTimeout(t)
  }, [e.toast?.id])
  return visible ? <div className="toast" key={visible.id}>{visible.text}</div> : null
}

export function ComboPop() {
  const e = useEngine()
  const [v, setV] = useState<{ names: string[]; gain: number; id: number } | null>(null)
  useEffect(() => {
    if (!e.combo) return
    setV(e.combo)
    const t = setTimeout(() => setV(null), 2600)
    return () => clearTimeout(t)
  }, [e.combo?.id])
  return v ? (
    <div className="combo-pop" key={v.id}>
      <b>COMBO !</b>
      <span>{v.names.join(' · ')}</span>
      <em>+{v.gain} fun</em>
    </div>
  ) : null
}

export function Banner() {
  const e = useEngine()
  const [visible, setVisible] = useState<{ title: string; text: string; id: number; img?: string } | null>(null)
  useEffect(() => {
    if (!e.banner) return
    setVisible(e.banner)
    const t = setTimeout(() => setVisible(null), 4400)
    return () => clearTimeout(t)
  }, [e.banner?.id])
  return visible ? (
    <div className="banner" key={visible.id} onClick={() => setVisible(null)}>
      <img className={visible.img?.startsWith('portraits') ? 'portrait' : ''} src={visible.img ? (visible.img.startsWith('portraits') ? `${ART}${visible.img}.png` : icon(visible.img)) : icon('trophee-or')} alt="" />
      <div><b>{visible.title}</b><p>{visible.text}</p></div>
    </div>
  ) : null
}
