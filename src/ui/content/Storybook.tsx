// « Tes grandes histoires » : la liste, puis le récit entier d'une histoire, avec les choix du joueur.
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { taleDone, talePages, talePathsLeft, tales, type Tale } from '../../game/content/storybook'
import { met, meetingsHere } from '../../game/content/meetings'
import type { GameState } from '../../game/state'
import { Modal } from '../common/Modal'
import { haptic } from '../haptics'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

export function Storybook({ s }: { s: GameState }) {
  const [open, setOpen] = useState<Tale | null>(null)
  const list = tales().map((t) => ({ t, pages: talePages(s, t), done: taleDone(s, t) })).sort((a, b) => Math.sign(b.pages.length) - Math.sign(a.pages.length))
  if (!list.some((x) => x.pages.length)) return null
  const seen = met(s)
  const read = open && list.find((x) => x.t === open)
  const left = read ? talePathsLeft(s, read.t) : 0
  return (
    <>
      <h3 className="section">Tes grandes histoires</h3>
      <div className="tales">
        {list.map(({ t, pages, done }) => pages.length ? (
          <button key={t.first} className="choice" onClick={() => { haptic('light'); setOpen(t) }}>
            <img src={contentImg(pages[pages.length - 1].img)} alt="" loading="lazy" />
            <span><b>{fr(t.name)}</b><small>{done ? 'Terminée. À relire quand tu veux.' : `Épisode ${pages.length}. À suivre…`}</small></span>
          </button>
        ) : (
          <p key={t.first} className="tale-ahead"><b>Une histoire t’attend</b><small>{fr(t.hint)}</small></p>
        ))}
      </div>
      {seen.length > 0 && (
        <details className="help meetings">
          <summary>Quand ils se croisent · {seen.length} sur {meetingsHere().length}</summary>
          {seen.map((m) => <div key={m.title}><img src={contentImg(m.img)} alt="" loading="lazy" /><p><b>{fr(m.title)}</b>{fr(m.text)}</p></div>)}
        </details>
      )}
      {read && createPortal(
        <Modal label={read.t.name} className="story tale" onClose={() => setOpen(null)}>
          <h2>{fr(read.t.name)}</h2>
          {read.pages.map((p, i) => (
            <section key={p.id}>
              {(i === 0 || p.img !== read.pages[i - 1].img) && <img className="story-img scene" src={contentImg(p.img)} alt="" loading="lazy" />}
              <h3>{fr(p.title)}</h3>
              <p>{fr(p.text)}</p>
              {p.label && <div className="recall"><p><small>Tu as choisi</small><b>{fr(p.label)}</b>{fr(p.said ?? '')}</p></div>}
            </section>
          ))}
          <p className="to-follow">{read.done ? 'Fin.' : 'À suivre…'}</p>
          {read.done && left > 0 && <p className="muted small">{fr(left === 1 ? 'Un autre épisode existe, sur un chemin que tu n’as pas pris.' : `${left} autres épisodes existent, sur des chemins que tu n’as pas pris.`)}</p>}
          <button className="btn gold wide" onClick={() => setOpen(null)}>Refermer</button>
        </Modal>,
        document.querySelector('.app') ?? document.body,
      )}
    </>
  )
}
