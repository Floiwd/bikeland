// Fiche d'une piste : le nombre de descentes et la dernière plaque vissée au départ.
import { PLAQUE_AT, PLAQUE_GEMS, PLAQUE_IMGS, plaqueText, plaquesOn, runsOn } from '../../game/content/plaques'
import type { GameState } from '../../game/state'
import { PBar } from '../common/PBar'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

export function Plaque({ s, id }: { s: GameState; id: string }) {
  const runs = runsOn(s, id), tier = plaquesOn(s, id), goal = PLAQUE_AT[tier]
  const n = (x: number) => x.toLocaleString('fr-FR')
  return (
    <div className="plaque">
      <img src={contentImg(PLAQUE_IMGS[Math.max(0, tier - 1)])} alt="" loading="lazy" />
      <div className="grow">
        <b>{n(runs)} descente{runs > 1 ? 's' : ''}</b>
        {tier > 0 && <span>{fr(plaqueText(id, tier - 1))}</span>}
        {goal && <><PBar v={Math.min(1, runs / goal)} /><span className="muted small">{runs >= goal ? 'Une plaque sera vissée ce soir' : `Prochaine plaque à ${n(goal)}`} · {PLAQUE_GEMS[tier]} gemmes</span></>}
      </div>
    </div>
  )
}
