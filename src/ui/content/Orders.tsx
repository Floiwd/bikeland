// Le coup de feu au snack : la commande s'affiche, puis disparaît, et l'on sert de mémoire.
import { useState } from 'react'
import { STAFF } from '../../game/content/staff'
import { ORDERS_A_DAY, finishOrders, orderRight, ordersDone, ordersServed, type Order } from '../../game/content/orders'
import type { Engine } from '../../game/engine'
import { haptic } from '../haptics'
import { Modal } from '../common/Modal'
import { Craft, Hard } from './Craft'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

const WHO = STAFF.snack!.name

export function Orders({ engine: e }: { engine: Engine }) {
  return e.serving ? <Service engine={e} {...e.serving} /> : null
}

/** `picks` : ce qui est posé sur chaque plateau. `step` : écouter, servir, puis voir la réaction. */
function Service({ engine: e, run, picks, at, step }: NonNullable<Engine['serving']> & { engine: Engine }) {
  const [end, setEnd] = useState<ReturnType<typeof finishOrders>>(null)
  const close = () => e.closeOrders()
  const marks = (
    <ol className="descent-marks" aria-label={`Client ${at + 1} sur ${run.length}`}>
      {run.map((o, i) => { const served = i < at || (i === at && step === 'suite') || !!end; return <li key={i} className={served ? (orderRight(o, picks[i]) ? 'juste' : 'rate') : i === at ? 'now' : ''}><img src={contentImg(o.eater.img)} alt="" /></li> })}
    </ol>
  )
  if (end) return (
    <Modal key="fin" label="Fin du service" className="story" onClose={close}>
      <img className="story-img portrait" src={contentImg('gerants/snack')} alt="" />
      <h2>{end.good} client{end.good > 1 ? 's' : ''} sur {run.length}</h2>
      {marks}
      <p>{fr(`${WHO} : « ${end.text} »`)}</p>
      <p className="muted">{fr(`${end.gems ? `+${end.gems} gemme${end.gems > 1 ? 's' : ''}. ` : ''}Commandes justes : ${ordersServed(e.state)}.${end.napkins ? ` ${end.napkins > 1 ? `${end.napkins} nouvelles serviettes` : 'Une nouvelle serviette'} au mur du snack : à lire dans l’album.` : ''}`)}</p>
      <Craft s={e.state} id="snack" good={end.good} hard={e.hard} />
      <button className="btn gold wide" onClick={close}>Continuer</button>
    </Modal>
  )
  const o: Order = run[at], tray = picks[at] ?? []
  if (step === 'ecoute') return (
    <Modal key={'ecoute' + at} label="La commande" className="story" onClose={close}>
      {marks}
      <img className="story-img" src={contentImg(o.eater.img)} alt="" />
      <h2>{o.eater.who}</h2>
      <p>{fr(`« ${o.eater.hello} »`)}</p>
      <p className="order-text">{fr(`« ${o.text} »`)}</p>
      <button className="btn gold wide" onClick={() => { haptic('light'); e.hearOrder() }}>C’est retenu</button>
      {!at && <button className="btn ghost wide" onClick={close}>Plus tard</button>}
    </Modal>
  )
  if (step === 'suite') {
    const good = orderRight(o, tray)
    const next = () => {
      if (at + 1 < run.length) return e.nextOrder()
      const r = e.endOrders()
      if (r) setEnd(r); else close()
    }
    return (
      <Modal key={'suite' + at} label="Sa réaction" className="story" onClose={close}>
        {marks}
        <img className="story-img" src={contentImg(o.eater.img)} alt="" />
        <h2>{good ? 'C’est exactement ça !' : 'Ce n’est pas tout à fait ça'}</h2>
        <p>{fr(good ? o.eater.happy : o.eater.sorry)}</p>
        {!good && <p className="muted">{fr(`Il fallait : ${o.lines.filter((l, k) => tray[k] !== l.right).map((l) => l.items[l.right]).join(', ')}.`)}</p>}
        <button className="btn gold wide" onClick={next}>{at + 1 < run.length ? 'Client suivant' : 'Fermer le comptoir'}</button>
      </Modal>
    )
  }
  const l = o.lines[tray.length]
  return (
    <Modal key={`sert${at}-${tray.length}`} label="Prépare le plateau" className="story" onClose={close}>
      {marks}
      <h2>{l.ask}</h2>
      <p className="muted">{fr(tray.length ? `Sur le plateau : ${tray.map((c, k) => o.lines[k].items[c]).join(', ')}.` : 'Le plateau est vide. Que voulait ce client ?')}</p>
      <div className="choices">
        {l.items.map((x, i) => <button key={x} className="choice" onClick={() => { haptic('light'); e.serve(i) }}><b>{fr(x.charAt(0).toUpperCase() + x.slice(1))}</b></button>)}
      </div>
    </Modal>
  )
}

/** Sur la fiche du snack. */
export function OrdersCall({ engine: e }: { engine: Engine }) {
  const s = e.state, done = ordersDone(s), n = ordersServed(s)
  return (
    <div className="shaper-idea">
      <p><b>Le coup de feu</b>{n > 0 && <span className="muted"> · {n} commande{n > 1 ? 's' : ''} juste{n > 1 ? 's' : ''}</span>}<br />
        {fr(done ? 'Le service est fini. Le comptoir brille, on se voit dedans.' : `${ORDERS_A_DAY} clients, des commandes à retenir de tête. Jusqu’à 3 gemmes.`)}</p>
      {!done && <button className="btn gold" onClick={() => { haptic('light'); e.openOrders() }}>Servir</button>}
      {!done && <Hard s={s} id="snack" onOpen={() => e.openOrders(true)} />}
    </div>
  )
}
