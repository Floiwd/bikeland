// L'atout d'un terrain et ce qu'il change pour les bâtiments : à l'achat, à la construction et dans la fiche.
import { useState } from 'react'
import { BUILDINGS, CONSTRUCTIBLES, LOTS, type BuildingId } from '../../game/data'
import * as sim from '../../game/sim'
import { LIKES, promise, spotMult, suits, TRAITS, traitOf } from '../../game/spots'
import { placeOf } from '../../game/content/places'
import { fr } from '../content/text'
import { useEngine } from '../context'
import { ART, eur, sprite } from '../format'

/** L'atout du terrain, en une phrase. */
export function TraitLine({ lotId, names }: { lotId: string; names?: boolean }) {
  const t = traitOf(lotId)
  if (!t) return null
  const list = CONSTRUCTIBLES.filter((b) => suits(b.id, lotId)).sort((a, b) => a.build.level - b.build.level).map((b) => b.name.toLowerCase()).join(', ')
  return (
    <p className="trait">
      <b>{TRAITS[t].name}</b> {fr(TRAITS[t].hint)}{' '}
      <span className="up">{fr(names ? `+40 % ici pour : ${list}.` : 'Les bâtiments faits pour ce lieu y donnent 40 % de plus.')}</span>
    </p>
  )
}

/** Ce que le bâtiment choisi apporterait ici, d'après l'affluence de la veille. */
export function Gain({ id, lotId }: { id: BuildingId; lotId: string }) {
  const s = useEngine().state
  const p = promise(s, id, lotId, s.lastDay?.riders || sim.expectedRiders(s))
  const parts = [p.money > 0 && `environ ${eur(Math.round(p.money / 50) * 50)} par jour`, p.demand > 0 && `+${p.demand} % d’affluence`, p.sat > 0 && `+${p.sat} pts d’humeur`].filter(Boolean)
  const good = suits(id, lotId)
  return (
    <p className="spot-gain">
      {parts.length > 0 && <b>{fr(`Ici : ${parts.join(', ')}.`)}</b>}{' '}
      {good ? <span className="up">{fr('Bien placé, +40 %.')}</span> : <span className="muted">{fr(`Mieux ${wishes(id)} (+40 %).`)}</span>}
    </p>
  )
}
const wishes = (id: BuildingId) => (LIKES[id] ?? []).map((t) => TRAITS[t].why).join(' ou ')

/** Dans la fiche d'un bâtiment : est-il à sa place ? */
export function SpotLine({ id }: { id: BuildingId }) {
  const s = useEngine().state
  const lot = sim.lotOf(s, id)
  const t = lot && traitOf(lot.id)
  if (!t || !LIKES[id]) return null
  return spotMult(s, id) > 1
    ? <p className="spot-gain"><b>{TRAITS[t].name}.</b> <span className="up">{fr('Bien placé, +40 %.')}</span></p>
    : <p className="spot-gain"><b>{TRAITS[t].name}.</b> <span className="muted">{fr(`Serait mieux ${wishes(id)} (+40 %).`)}</span></p>
}

/** Déménager : gratuit, et deux bâtiments peuvent échanger leur place. */
export function MoveBuilding({ id }: { id: BuildingId }) {
  const e = useEngine()
  const s = e.state
  const [open, setOpen] = useState(false)
  const lot = sim.lotOf(s, id)
  if (!lot || lot.initial || s.lots[lot.id].buildLeft > 0) return null
  const score = (l: string) => {
    const other = s.lots[l].building as BuildingId | null
    return (suits(id, l) ? 2 : 0) + (other ? (suits(other, lot.id) ? 1 : 0) - (suits(other, l) ? 1 : 0) : 0.5)
  }
  const spots = LOTS.filter((l) => !l.initial && l.id !== lot.id && s.lots[l.id].owned && s.lots[l.id].buildLeft <= 0).sort((a, b) => score(b.id) - score(a.id))
  if (!spots.length) return null
  if (!open) return <button className="btn ghost wide" onClick={() => setOpen(true)}>Déménager</button>
  return (
    <>
      <h3 className="section">Déménager</h3>
      <p className="muted small">C’est gratuit et immédiat. Si le terrain est occupé, les deux bâtiments échangent leur place.</p>
      <ul className="rows">
        {spots.map((l) => {
          const other = s.lots[l.id].building as BuildingId | null
          const t = traitOf(l.id)
          return (
            <li key={l.id}>
              <button className="row-btn" onClick={() => { e.moveBuilding(id, l.id); setOpen(false) }}>
                <img src={other ? sprite(other) : `${ART}panneau.png`} alt="" />
                <span className="grow">
                  <b>{placeOf(l.id)?.name ?? 'Terrain'}</b>
                  <span className="muted">{t && TRAITS[t].name}{other ? ` · échange avec : ${BUILDINGS[other].name}` : ' · libre'}</span>
                  {other && suits(other, l.id) && !suits(other, lot.id) && <span className="muted small">{fr(`${BUILDINGS[other].name} : perdrait son +40 %`)}</span>}
                </span>
                {suits(id, l.id) && <em className="go">+40 %</em>}
              </button>
            </li>
          )
        })}
      </ul>
    </>
  )
}
