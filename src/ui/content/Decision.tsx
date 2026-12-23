// Décision en attente : bouton flottant, carte de choix, puis conséquences.
import { useEffect, useState } from 'react'
import type { Engine } from '../../game/engine'
import { choiceCost, dilemmaById, outcomeChips, type Outcome, type Resolution } from '../../game/content/dilemmas'
import { agoLabel, recall, toBeContinued } from '../../game/content/recall'
import { TALES } from '../../game/content/storybook'
import type { GameState } from '../../game/state'
import { SOUVENIR_DEMAND } from '../../game/content/souvenirs'
import { Modal } from '../common/Modal'
import { haptic } from '../haptics'
import { sfx } from '../audio'
import { contentImg, isPortrait } from './img'
import { fr } from './text'
import './content.css'

const eur = (n: number) => `${Math.floor(n).toLocaleString('fr-FR')}\u00a0€`
const Pic = ({ k }: { k: string }) => <img className={'story-img' + (isPortrait(k) ? ' portrait' : k.startsWith('histoires/') ? ' scene' : '')} src={contentImg(k)} alt="" />
const Chips = ({ s, out }: { s: GameState; out: Outcome }) => (
  <span className="chips-out">{outcomeChips(s, out).map((c) => <i key={c.text} className={c.good ? 'good' : 'bad'}>{c.text}</i>)}</span>
)

export function Decision({ engine, hidden }: { engine: Engine; hidden: boolean }) {
  const s = engine.state
  const d = dilemmaById(s.content.dilemma)
  const [open, setOpen] = useState(false)
  const [done, setDone] = useState<Resolution | null>(null)
  useEffect(() => { if (d) { haptic('heavy'); sfx('level') } }, [d?.id])

  const finish = () => { setDone(null); setOpen(false) }
  if (done) return (
    <Modal key="suite" label={done.title} className="story" onClose={finish}>
      <Pic k={done.img} />
      <h2>{fr(done.title)}</h2>
      <p>{fr(done.text)}</p>
      <Chips s={s} out={done.out} />
      {done.pardon && <p className="to-follow" style={{ marginTop: 10 }}>{fr(done.pardon)}</p>}
      {done.souvenir && (
        <div className="souvenir">
          <img src={contentImg('souvenirs/' + done.souvenir.img)} alt="" />
          <p><b>{done.souvenir.name}</b> rejoint la vitrine du parc : +{SOUVENIR_DEMAND}00A0% d’affluence, pour toujours.</p>
        </div>
      )}
      {toBeContinued(done.out) && <p className="to-follow">À suivre…</p>}
      <button className="btn gold wide" onClick={finish}>Continuer</button>
    </Modal>
  )
  if (!d) return null
  if (!open) return hidden ? null : (
    <button className="story-call" onClick={() => { haptic('light'); setOpen(true) }} aria-label={`Décision à prendre : ${d.title}`}>
      <img className={isPortrait(d.img) ? 'portrait' : ''} src={contentImg(d.img)} alt="" />
      <span>À toi de décider</span>
    </button>
  )
  const before = recall(s, d.id)
  return (
    <Modal key="choix" label={d.title} className="story" onClose={() => setOpen(false)}>
      <Pic k={d.img} />
      {before && <small className="episode">{before.tale ? fr(`Des nouvelles · ${TALES.find((t) => t.first === before.tale)?.name}`) : `Épisode ${before.episode}`}</small>}
      <h2>{fr(d.title)}</h2>
      {before && (before.text ? (
        <details className="recall">
          <summary><span><small>{agoLabel(before.days)}, tu as choisi</small><b>{fr(before.label ?? before.title)}</b></span></summary>
          <p>{fr(before.text)}</p>
        </details>
      ) : <p className="recall"><small>{agoLabel(before.days)}</small><b>{fr(before.title)}</b></p>)}
      <p>{fr(d.text)}</p>
      <div className="choices">
        {d.choices.map((c, i) => {
          const cost = choiceCost(s, c)
          return (
            <button key={i} className="choice" disabled={s.money < cost} onClick={() => { const r = engine.decide(i); if (r) setDone(r) }}>
              <b>{fr(c.label)}</b>
              <span>{cost ? eur(cost) : 'Gratuit'}{c.risk && <em> · issue incertaine</em>}</span>
            </button>
          )
        })}
      </div>
      <button className="btn ghost wide" onClick={() => setOpen(false)}>Décider plus tard</button>
    </Modal>
  )
}
