// Les riders stars : une galerie de portraits, et la fiche de la star choisie. Un point signale un chapitre à terminer.
import { useState } from 'react'
import { STARS, STAR_PERK } from '../../game/events'
import { chapterReady, isAmbassador } from '../../game/content/stories'
import type { Engine } from '../../game/engine'
import { ART, icon } from '../format'
import { haptic } from '../haptics'
import { StarStory } from './StarStory'
import { fr } from './text'
import './content.css'

export function Stars({ engine }: { engine: Engine }) {
  const s = engine.state
  const known = (id: string) => !!s.stars[id] || s.starToday === id
  // à l'ouverture : la star du jour, sinon un chapitre à terminer, sinon une histoire en cours
  const [picked, setPicked] = useState(() => (STARS.find((x) => x.id === s.starToday) ?? STARS.find((x) => chapterReady(s, x.id)) ?? STARS.find((x) => s.stars[x.id] && !isAmbassador(s, x.id)) ?? STARS.find((x) => known(x.id)) ?? STARS[0]).id)
  const st = STARS.find((x) => x.id === picked)!, info = s.stars[picked], here = s.starToday === picked
  return (
    <>
      <div className="star-wall" role="group" aria-label="Riders stars">
        {STARS.map((x) => {
          const ready = chapterReady(s, x.id)
          return (
            <button key={x.id} className={(x.id === picked ? 'on' : '') + (known(x.id) ? '' : ' unknown') + (s.starToday === x.id ? ' here' : '')} aria-pressed={x.id === picked}
              aria-label={known(x.id) ? `${x.name}${ready ? ', chapitre à terminer' : ''}` : 'Star inconnue'} onClick={() => { haptic('light'); setPicked(x.id) }}>
              <img src={ART + x.file} alt="" loading="lazy" />
              {ready && <em className="badge" />}
              {isAmbassador(s, x.id) && <img className="medal" src={icon('trophees')} alt="" />}
            </button>
          )
        })}
      </div>
      <div key={st.id} className={'star-card' + (known(st.id) ? '' : ' unknown') + (here ? ' here' : '')}>
        <img src={ART + st.file} alt="" />
        <div className="grow">
          <b>{known(st.id) ? st.name : '???'}</b>
          <span className="muted">{known(st.id) ? `${st.bio[0].toUpperCase()}${st.bio.slice(1)} · ${STAR_PERK[st.id].text}` : 'Pas encore venue au parc'}</span>
          {info?.review && <i>{fr(`« ${info.review} »`)}</i>}
          {info && <span className="muted small">{info.visits} visite{info.visits > 1 ? 's' : ''}</span>}
          <StarStory engine={engine} id={st.id} name={st.name} />
        </div>
        {here && <span className="here-tag">Au parc</span>}
      </div>
    </>
  )
}
