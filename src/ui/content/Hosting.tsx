// L'accueil de la star du jour, dans l'onglet Vie : une situation, trois idées, puis sa réponse.
import { useState } from 'react'
import { HOST_TURNS, hosting, isFriend, type HostReply } from '../../game/content/hosting'
import type { Engine } from '../../game/engine'
import { starDef } from '../../game/events'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

export function Hosting({ engine: e }: { engine: Engine }) {
  const now = hosting(e.state)
  const [reply, setReply] = useState<HostReply | null>(null)
  if (!now) return null
  const star = starDef(now.id), first = star.name.split(' ')[0]
  const head = <div className="dog-head"><img src={contentImg('portraits/' + now.id)} alt="" /><div><h3>{fr(`L’accueil de ${star.name}`)}</h3><p>{fr(now.scene ? now.scene.ask : isFriend(e.state, now.id) ? `${first} se sent ici comme à la maison.` : `${first} passe la journée au parc.`)}</p></div></div>
  const said = reply && <p className="dog-trick" role="status">{fr(`« ${reply.text} »${reply.gems ? ` +${reply.gems} gemmes.` : ''}`)}</p>
  if (!now.scene) return (
    <section className="dog calm">
      {head}{said}
      {reply?.friend && <p>{fr(reply.friend)}</p>}
      <p className="muted small">{fr(now.good === HOST_TURNS ? 'Un accueil parfait.' : `Bonnes idées : ${now.good} sur ${HOST_TURNS}. ${first} reviendra.`)}</p>
    </section>
  )
  const { scene, order, turn } = now
  return (
    <section className="dog hosting">
      {said}{head}
      <div className="picks" role="group" aria-label="Que fais-tu ?">
        {order.map((i) => <button key={scene.picks[i]} className="choice" onClick={() => setReply(e.host(i))}><b>{fr(scene.picks[i])}</b></button>)}
      </div>
      <p className="muted small">{fr(turn ? 'Une dernière attention, et la visite sera parfaite, ou presque.' : 'Deux attentions par visite. Touche aussi son vélo sur la carte : on devine mieux quelqu’un en l’écoutant.')}</p>
    </section>
  )
}
