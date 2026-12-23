// Onglet « Album » : pages à compléter, silhouettes pour ce qui reste à découvrir.
import { Fragment, useState } from 'react'
import { albumReady, nextGems, nextGoal, noteAlbum, pageCount } from '../../game/content/album'
import { SHELVES, albumTotal, firstShelf, shelfPages, shelfReady } from '../../game/content/shelves'
import type { BuildingId } from '../../game/data'
import { useEngine } from '../context'
import { icon, sprite } from '../format'
import { PBar } from '../common/PBar'
import { haptic } from '../haptics'
import { contentImg, isPortrait } from './img'
import { Print } from './Print'
import { Figure } from './Sky'
import { fr } from './text'
import './content.css'

const src = (k: string) => (k.startsWith('b:') ? sprite(k.slice(2) as BuildingId) : contentImg(k))

export function Album() {
  const e = useEngine()
  const s = e.state
  const [open, setOpen] = useState<string | null>(() => { noteAlbum(s); return null }) // parties d'avant l'album : on rattrape l'existant
  const [shelf, setShelf] = useState(() => firstShelf(s))
  const total = albumTotal(s)
  const [card, setCard] = useState<string | null>(null) // carte retournée
  return (
    <div className="album">
      <p className="muted">Chaque quart de page rempli rapporte des gemmes. Déjà {total.got} découvertes sur {total.all}.</p>
      <div className="shelves" role="group" aria-label="Rayons de l’album">
        {SHELVES.map((x) => {
          const n = shelfReady(s, x.id)
          return <button key={x.id} aria-pressed={shelf === x.id} className={shelf === x.id ? 'on' : ''} onClick={() => { haptic('light'); setShelf(x.id); setOpen(null); setCard(null) }}>{x.name}{n > 0 && <i aria-label={`${n} récompense${n > 1 ? 's' : ''} à prendre`}>{n}</i>}</button>
        })}
      </div>
      {shelfPages(shelf).map((p) => {
        const n = pageCount(s, p)
        const gems = nextGems(s, p)
        const ready = albumReady(s, p)
        const on = open === p.id
        return (
          <section key={p.id} className={ready ? 'ready' : ''}>
            <div className="album-head">
              <button className="grow" aria-expanded={on} onClick={() => { haptic('light'); setOpen(on ? null : p.id) }}>
                <b>{p.name}</b>
                <PBar v={n / p.items.length} />
                <span className="muted">{n} / {p.items.length}{gems === undefined ? ' · page complète' : ` · ${gems} gemmes à ${nextGoal(s, p)}`}</span>
              </button>
              {ready
                ? <button className="btn gold" onClick={() => e.claimAlbum(p.id)}>Prendre</button>
                : <button className="btn ghost" aria-label={`${on ? 'Fermer' : 'Voir'} la page ${p.name}`} onClick={() => { haptic('light'); setOpen(on ? null : p.id) }}>{on ? 'Fermer' : 'Voir'}</button>}
            </div>
            {on && p.note && <p className="muted">{p.note}</p>}
            {on && (
              <ul>
                {p.items.map((i) => {
                  const ok = p.found(s, i.key)
                  const back = ok ? (typeof i.back === 'function' ? i.back(s) : i.back) : undefined
                  const shown = card === i.key && !!back
                  const painted = /^(histoires|nuits|voyages|partenaires)\//.test(i.img)
                  const mine = ok ? i.print?.at(s) : null
                  const face = <>
                    {mine ? <Print shot={i.print!.shot} at={mine} /> : ok && i.sky ? <Figure id={i.sky} /> : <img className={isPortrait(i.img) ? 'portrait' : ok && painted ? 'scene' : ''} src={ok || !(painted || /^(ico-|gerants\/|clients\/)/.test(i.img)) ? src(i.img) : icon('cadenas')} alt="" loading="lazy" />}
                    <b>{ok ? i.name : '???'}</b>
                    {!ok && <span>{i.hint}</span>}
                  </>
                  return (
                    <Fragment key={i.key}>
                      <li className={(ok ? '' : 'todo') + (shown ? ' on' : '')}>
                        {back ? <button aria-expanded={shown} onClick={() => { haptic('light'); setCard(shown ? null : i.key) }}>{face}</button> : face}
                      </li>
                      {shown && <li className="back">{mine ? <Print shot={i.print!.shot} at={mine} /> : painted && <img className="big" src={src(i.img)} alt="" />}<p><b>{i.name}</b>{fr(back)}</p></li>}
                    </Fragment>
                  )
                })}
              </ul>
            )}
          </section>
        )
      })}
    </div>
  )
}
