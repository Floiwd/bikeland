// « À toi de jouer », dans l'onglet Vie : une ligne par activité du jour, avec son bouton.
import type { Engine } from '../../game/engine'
import { gamesRest, gamesToday, type Game } from '../../game/content/games'
import { fastOpen } from '../../game/content/descent'
import { craftGoal, hardOpen } from '../../game/content/crafts'
import { haptic } from '../haptics'
import { contentImg } from './img'
import { fr } from './text'
import { Tour } from './Tour'
import './content.css'

export function Games({ engine: e }: { engine: Engine }) {
  const list = gamesToday(e.state)
  if (!list.length) return null
  const play = (g: Game, hard = false) => {
    haptic('light')
    if (g.id === 'descente') e.openDescent(g.piste!, hard)
    else if (g.id === 'atelier' || g.id === 'secours') e.openRepairs(g.id, hard)
    else if (g.id === 'photo') e.openPhotos(hard)
    else if (g.id === 'lavage') e.openMud(hard)
    else if (g.id === 'musee') e.openTimeline(hard)
    else if (g.id === 'pumptrack') e.openPump(hard)
    else e.openOrders(hard)
  }
  return (
    <section className="dog games">
      <h3>À toi de jouer</h3>
      {list.length >= 3 && list.every((g) => g.done)
        ? <p>{fr(gamesRest(e.state))}</p>
        : (
          <ul>
            {list.map((g) => (
              <li key={g.id} className={g.done ? 'done' : ''}>
                <img src={contentImg(g.img)} alt="" />
                <span><b>{g.name}</b><small>{fr(g.done ? (g.id === 'descente' ? 'C’est fait. La suite demain.' : craftGoal(e.state, g.id)) : g.text)}</small></span>
                {!g.done && (
                  <div className="play-go">
                    <button className="btn gold" aria-label={`${g.go} : ${g.name}`} onClick={() => play(g)}>{g.go}</button>
                    {(g.id === 'descente' ? fastOpen(e.state) : hardOpen(e.state, g.id)) && <button className="btn ghost" aria-label={`Version corsée : ${g.name}`} onClick={() => play(g, true)}>{g.id === 'descente' ? 'À fond' : 'Corsé'}</button>}
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      <Tour engine={e} />
    </section>
  )
}
