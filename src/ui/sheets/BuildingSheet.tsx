import { houseName } from '../../game/content/houseNames'
import { BUILDINGS, type BuildingId } from '../../game/data'
import * as sim from '../../game/sim'
import { Fragment } from 'react'
import { Pager } from '../common/Pager'
import { useEngine } from '../context'
import { goTo } from '../goto'
import { tillOf } from '../goal'
import { icon, sprite, eur } from '../format'
import { Sheet } from '../common/Sheet'
import { offlineMaxSeconds } from '../../game/progress'
import { Buy } from '../common/Buy'
import { upgradeIcon } from '../upgradeIcon'
import { ManagerTraining, StoreBuilding } from './Progression'
import { MoveBuilding, SpotLine } from './Spot'
import { STAFF } from '../../game/content/staff'
import { contentImg } from '../content/img'
import { clientBook } from '../../game/content/clients'
import { upgradeTale } from '../../game/content/upgradeTales'
import { groundOf, groundWord } from '../../game/content/placesAgain'
import { seenHere } from '../../game/content/seenHere'
import { fr } from '../content/text'
import { KEEPERS, keeperLine } from '../../game/content/keepers'
import { OrdersCall } from '../content/Orders'
import { MudCall } from '../content/Mud'
import { TimelineCall } from '../content/Timeline'
import { PumpCall } from '../content/Pump'
import { SkyCall } from '../content/Sky'
import { LeapCall } from '../content/Leap'
import { EncoreCall } from '../content/Encore'
import { TidyCall } from '../content/Tidy'
import { ParcelCall } from '../content/Parcel'
import { PhotosCall } from '../content/Photos'
import { FlavorCall } from '../content/Flavors'
import { SeatingCall } from '../content/Seating'
import { CampCall } from '../content/PitchCamp'
import { SafesCall } from '../content/Safes'
import { LockersCall } from '../content/Lockers'
import { PanelsCall } from '../content/Panels'
import { TiltCall } from '../content/Tilt'
import { LexiconCall } from '../content/Lexicon'
import { RepairsCall } from '../content/Repairs'
import { StaffCard } from '../content/StaffCard'
import { PBar } from '../common/PBar'

const BUILT = Object.keys(BUILDINGS) as BuildingId[]
const num = (v: number) => v.toLocaleString('fr-FR')

export function BuildingSheet({ id }: { id: BuildingId }) {
  const e = useEngine()
  const s = e.state
  const def = BUILDINGS[id]
  const bs = s.buildings[id]
  const lot = sim.lotOf(s, id)
  const cap = def.managerCost ? sim.capOf(s, id) : 0
  const book = clientBook(s, id)
  const keeper = KEEPERS[id]
  const queue = id === 'caisse' ? s.caisseQueue.length : id === 'navette' ? s.navetteQueue.length
    : s.liftQueues[id]?.length ?? (s.serviceSlots[id]?.length ?? 0)
  const ground = groundOf(s, id)
  return (
    <Sheet title={def.name} sub={def.desc} img={sprite(id)} onClose={() => e.select(null)}>
      <Pager ids={BUILT.filter((b) => sim.isBuilt(s, b))} value={id} name={(b) => BUILDINGS[b].name} onChange={(b) => goTo(e, { to: 'building', id: b })}>
      <div className="level-line">
        <span className="lvl-pill">Niveau {1 + Object.values(bs.levels).reduce((a, v) => a + v, 0)} / {1 + def.upgrades.reduce((a, u) => a + u.costs.length, 0)}</span>
        <p className="house-name">« {houseName(s, id)} »</p>
      </div>
      </Pager>
      {/* rien d'un bâtiment (confirmation ouverte, appui long) ne passe au suivant */}
      <Fragment key={id}>
      <div className="stats-row">
        <div><b>{eur(bs.todayRevenue)}</b><span>aujourd’hui</span></div>
        <div><b>{eur(bs.lastDayRevenue)}</b><span>hier{bs.lastDayRevenue > 0 && <> · {eur((bs.lastDayRevenue * 60) / 245)}/min</>}</span></div>
        <div><b>{queue}</b><span>{id === 'caisse' || id === 'navette' || id === 'telesiege' || id === 'teleski' ? 'en file' : 'clients'}</span></div>
      </div>
      <SpotLine id={id} />
      {def.managerCost && !bs.manager && (
        <div className="pending">
          <div><b>Coffre : {eur(bs.pending)}</b> <span className="muted">/ {eur(cap)}</span><PBar v={bs.pending / cap} color={bs.pending >= cap ? '#e5533d' : undefined} /></div>
          <button className="btn gold" disabled={bs.pending < 1} onClick={() => e.collect(id)}>Récolter</button>
        </div>
      )}
      {/* juste sous le coffre qu'il videra, pas au bas de la fiche */}
      {def.managerCost && !bs.manager && (
        <div className="manager">
          {STAFF[id] ? <img className="staff-face" src={contentImg('gerants/' + id)} alt="" /> : <img src={icon('gerant')} alt="" />}
          <p className="grow"><b>{def.managerName}</b><br /><span className="muted">Engage-le : il récolte à ta place, même hors ligne.</span></p>
          <Buy cost={def.managerCost} onBuy={() => e.hireManager(id)} />
        </div>
      )}
      {id === 'snack' && <OrdersCall engine={e} />}
      {id === 'photo' && <PhotosCall engine={e} />}
      {id === 'musee' && <TimelineCall engine={e} />}
      {id === 'pumptrack' && <PumpCall engine={e} />}
      {id === 'observatoire' && <SkyCall engine={e} />}
      {id === 'airbag' && <LeapCall engine={e} />}
      {id === 'scene' && <EncoreCall engine={e} />}
      {id === 'parcenfants' && <TidyCall engine={e} />}
      {id === 'tyrolienne' && <ParcelCall engine={e} />}
      {id === 'resto' && <SeatingCall engine={e} />}
      {id === 'camping' && <CampCall engine={e} />}
      {id === 'hebergement' && <SafesCall engine={e} />}
      {id === 'spa' && <LockersCall engine={e} />}
      {id === 'solaire' && <PanelsCall engine={e} />}
      {id === 'piquenique' && <TiltCall engine={e} />}
      {id === 'bureau' && <LexiconCall engine={e} />}
      {id === 'glacier' && <FlavorCall engine={e} />}
      {id === 'lavage' && <MudCall engine={e} />}
      {(id === 'atelier' || id === 'secours') && <RepairsCall engine={e} id={id} />}
      <ul className="rows">
        {def.upgrades.map((u) => {
          const lvl = bs.levels[u.id]
          const max = lvl >= u.costs.length
          const cost = u.costs[lvl]
          return (
            <li key={u.id}>
              <img src={icon(upgradeIcon(u))} alt="" />
              <div className="grow">
                <b>{u.name}</b>
                <span className="muted">{num(u.values[lvl])}{u.unit}{!max && <> → <b className="up">{num(u.values[lvl + 1])}{u.unit}</b></>}</span>
                {bs.manager && !max && u.id === tillOf(id) && <span className="small">Ton gérant le vide déjà : à garder pour la fin.</span>}
                {max ? <span className="small">{fr(upgradeTale(id, u.id, lvl, u.costs.length) ?? '')}</span> : u.costs.length <= 5
                  ? <span className="dots">{u.costs.map((_, i) => <i key={i} className={i < lvl ? 'on' : ''} />)}</span>
                  : <span className="lvl-bar"><PBar v={lvl / u.costs.length} /><em>{lvl}/{u.costs.length}</em></span>}
              </div>
              {max ? <span className="max">Max</span> : <Buy cost={cost} repeat onBuy={() => e.buyUpgrade(id, u.id)} />}
            </li>
          )
        })}
      </ul>
      <ManagerTraining id={id} />
      <p className="seen-here">{fr(seenHere(s, id))}</p>
      {keeper && (
        <div className="manager">
          <img className="staff-face" src={contentImg('gerants/' + id)} alt="" />
          <p className="grow"><b>{keeper.name}, {keeper.role}</b><br /><span className="small">{fr(`« ${keeperLine(s, id)} »`)}</span></p>
        </div>
      )}
      {book && book.total > 0 && (
        <div className="client-book">
          <b>{num(book.total)} client{book.total > 1 ? 's' : ''} servi{book.total > 1 ? 's' : ''}</b>
          {book.text && <span>{fr(book.text)}</span>}
          {book.next > 0 && <span className="muted small">{book.total >= book.next ? 'Le prochain souvenir se raconte ce soir' : `Prochain souvenir au ${num(book.next)}e`} · {book.gems} gemme{book.gems > 1 ? 's' : ''}</span>}
        </div>
      )}
      {ground && (
        <div className="client-book">
          <b>{fr(`Avant, ici : ${ground.name}`)}</b>
          <span>{fr(groundWord(ground, s.totalDays))}</span>
        </div>
      )}
      {def.managerCost && bs.manager && (
        <div className="manager">
          {STAFF[id] ? <img className="staff-face" src={contentImg('gerants/' + id)} alt="" /> : <img src={icon('gerant')} alt="" />}
          <p className="grow"><b>{STAFF[id] ? `${STAFF[id].name}, ${def.managerName!.charAt(0).toLowerCase()}${def.managerName!.slice(1)}` : def.managerName}</b><br /><span className="muted">Encaisse automatiquement, même hors ligne ({offlineMaxSeconds(s) / 3600} h max).</span></p>
        </div>
      )}
      {bs.manager && <StaffCard id={id} mlv={bs.mlv} day={s.totalDays} />}
      <MoveBuilding id={id} />
      <StoreBuilding id={id} />
      {lot && (
        <button className="btn ghost wide" onClick={() => { e.focusOn(lot.x, lot.y); e.select(null) }}>
          Voir sur la carte
        </button>
      )}
      </Fragment>
    </Sheet>
  )
}
