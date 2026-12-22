// Menu : la carte postale du parc, à regarder puis à envoyer.
import { useEffect, useState } from 'react'
import { useEngine } from '../context'
import { haptic } from '../haptics'
import { drawPostcard, sendPostcard } from './cardImage'
import { WISHES } from './cardWords'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

export function Postcard() {
  const e = useEngine()
  const [pick, setPick] = useState(() => Math.floor(Math.random() * WISHES.length))
  const [card, setCard] = useState<{ file: File; url: string } | null>(null)
  const [busy, setBusy] = useState(false)
  useEffect(() => () => { if (card) URL.revokeObjectURL(card.url) }, [card])
  const make = async (n: number) => {
    if (busy) return
    haptic('light'); setBusy(true); setPick(n)
    const file = await drawPostcard(e, n).catch(() => null)
    setBusy(false)
    if (file) setCard({ file, url: URL.createObjectURL(file) })
    else e.showToast('La photo est ratée. Réessaie.')
  }
  const send = async () => {
    const r = await sendPostcard(card!.file)
    if (r !== 'cancelled') { haptic('success'); e.showToast(r === 'shared' ? 'Carte postale envoyée' : 'Carte postale enregistrée') }
  }
  return (
    <section className="postcard">
      {card ? (<>
        <img className="card-view" src={card.url} alt={fr(`Carte postale du parc : ${WISHES[pick % WISHES.length]}`)} />
        <div className="row">
          <button className="btn ghost" disabled={busy} onClick={() => void make(pick + 1)}>Un autre mot</button>
          <button className="btn gold" disabled={busy} onClick={() => void send()}>Envoyer</button>
        </div>
      </>) : (
        <div className="park-name">
          <img src={contentImg('histoires/photochute')} alt="" />
          <p className="grow"><b>Carte postale</b><span className="muted small">{fr('Cadre la carte comme tu veux, puis reviens ici.')}</span></p>
          <button className="btn gold" disabled={busy} onClick={() => void make(pick)}>{busy ? 'Clic…' : 'Photo'}</button>
        </div>
      )}
    </section>
  )
}
