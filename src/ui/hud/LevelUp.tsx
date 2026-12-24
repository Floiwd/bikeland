import { useEffect } from 'react'
import { newRank } from '../../game/content/ranks'
import { elementFile } from '../../game/houseArt'
import { fr } from '../content/text'
import { useEngine } from '../context'
import { ART, icon, sprite } from '../format'
import { Modal } from '../common/Modal'
import { haptic } from '../haptics'
import { BUILDINGS } from '../../game/data'
import { placeFor } from '../goal'
import { goTo } from '../goto'
import { openPanel } from '../panels'
import { unlocksBetween } from '../unlocks'

export function LevelUp({ up }: { up: { from: number; to: number; gems: number } }) {
  const e = useEngine()
  const list = unlocksBetween(up.from, up.to)
  const news = list.filter((u) => u.building)
  const only = news.length === 1 ? news[0].building : undefined // un seul bâtiment nouveau : on y va directement
  const rank = newRank(up.from, up.to)
  const close = () => { haptic('light'); e.dismissLevelUp() }
  // niveau sans nouveauté : une annonce suffit, sans interrompre la partie
  useEffect(() => {
    if (list.length) return
    e.showBanner(`Niveau ${up.to} !`, `${rank ? `${rank.name}. ${rank.word} ` : ''}+${up.gems} gemmes`)
    e.dismissLevelUp()
  }, [up])
  if (!list.length) return null
  return (
    <Modal label={`Niveau ${up.to} atteint`} className="level-up" onClose={close}>
      <div className="big-medal">{up.to}</div>
      <h2>Niveau {up.to} !</h2>
      {rank && <p className="rank"><b>{rank.name}</b>{fr(rank.word)}</p>}
      <span className="gain"><img src={icon('gemme')} alt="" />+{up.gems} gemmes</span>
      {list.length > 0 && (
        <>
          <p className="muted">Débloqué dans ton parc</p>
          <div className="unlocks">
            {list.map((u) => <div key={u.key}><img src={u.building ? sprite(u.building) : u.element ? `${ART}${elementFile(u.element)}` : icon(u.icon!)} alt="" /><b>{u.name}</b><span>{u.kind}</span></div>)}
          </div>
        </>
      )}
      <button className="btn gold wide" onClick={close}>Continuer</button>
      {only ? <button className="btn ghost wide" onClick={() => { close(); goTo(e, placeFor(e.state, only)) }}>Construire : {BUILDINGS[only].name}</button>
        : list.some((u) => u.building || u.key === 'lots') && <button className="btn ghost wide" onClick={() => { close(); openPanel('construire') }}>Construire</button>}
    </Modal>
  )
}
