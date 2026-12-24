import { useEffect, useRef, useState } from 'react'
import { BUILDINGS, CONSTRUCTIBLES, LOTS, type BuildingId } from '../../game/data'
import * as sim from '../../game/sim'
import { houseFile } from '../../game/houseArt'
import { placeOf, worksiteLine } from '../../game/content/places'
import { pitchOf } from '../../game/content/pitches'
import { contentImg } from '../content/img'
import { haptic } from '../haptics'
import { fr } from '../content/text'
import { useEngine } from '../context'
import { ART, icon, sprite, eur } from '../format'
import { Sheet } from '../common/Sheet'
import { Buy } from '../common/Buy'
import { missingNeeds } from '../flow'
import { nextStep } from '../goal'
import { usePanel } from '../panels'
import { suits, TRAITS, traitOf } from '../../game/spots'
import { Gain, TraitLine } from './Spot'
import { PBar } from '../common/PBar'

export function LotSheet({ id, want }: { id: string; want?: BuildingId }) {
  const e = useEngine()
  const [picked, setPicked] = useState<BuildingId | null>(want ?? null)
  const s = e.state
  const def = LOTS.find((l) => l.id === id)!
  const st = s.lots[id]
  const lvl = sim.parkLevel(s)
  const place = placeOf(id)
  if (st.building && st.buildLeft > 0) {
    const b = BUILDINGS[st.building as BuildingId]
    const total = b.build?.time ?? 1
    const gems = sim.rushCost(s, id)
    return (
      <Sheet title={`Chantier : ${b.name}`} sub={`Encore ${Math.ceil(st.buildLeft)} s`} img={`${ART}${houseFile('chantier')}`} onClose={() => e.select(null)}>
        <PBar v={1 - st.buildLeft / total} />
        <p className="seen-here">{fr(worksiteLine(id, s.totalDays))}</p>
        <Buy wide gems cost={gems} label="Terminer maintenant" onBuy={() => e.rushBuild(id)} />
      </Sheet>
    )
  }
  if (!st.owned) {
    const locked = lvl < def.level
    return (
      <Sheet title={place ? `${place.name}, à vendre` : 'Terrain à vendre'} sub={locked ? `Se débloque au niveau ${def.level}` : want ? `Achète-le pour y construire : ${BUILDINGS[want].name}.` : 'Achète-le, puis choisis quoi y construire.'} img={`${ART}panneau.png`} onClose={() => e.select(null)}>
        {place && <p className="seen-here">{fr(place.story)}</p>}
        <TraitLine lotId={id} names />
        <div className="buy-bar"><Buy wide tone="gold" cost={def.price} label="Acheter" locked={locked ? `Niveau ${def.level}` : undefined} onBuy={() => e.buyLot(id)} /></div>
      </Sheet>
    )
  }
  const miss = missingNeeds(s)
  // d'abord ce qui est à sa place ici, puis le reste de ce qu'on peut construire, ce qui se débloque bientôt, enfin ce qui existe déjà
  const rank = (b: BuildingId, level: number) => (sim.lotOf(s, b) ? 100 : lvl >= level ? (suits(b, id) ? 0 : 0.5) : level)
  return (
    <Sheet title="Que construire ici ?" sub="Chaque bâtiment ne se construit qu’une fois." img={`${ART}panneau.png`} onClose={() => e.select(null)}>
      {!want && <TraitLine lotId={id} />}{/* bâtiment déjà choisi en arrivant : sa fiche dit s'il est bien placé */}
      <div className="build-grid">
        {[...CONSTRUCTIBLES].sort((a, b) => rank(a.id, a.build.level) - rank(b.id, b.build.level)).map((b) => {
          const done = !!sim.lotOf(s, b.id)
          const locked = lvl < b.build.level
          const wanted = miss.some((m) => m.building === b.id && m.count >= 3)
          return (
            <button key={b.id} className={'build-card' + (done ? ' done' : locked ? ' locked' : s.money < b.build.cost ? ' poor' : '') + (picked === b.id ? ' picked' : '')}
              disabled={done} aria-pressed={picked === b.id} onClick={() => { haptic('light'); setPicked(b.id) }}>
              {wanted && !done && !locked && <i className="wanted">Demandé</i>}
              {!done && suits(b.id, id) && <i className="ideal">+40 %</i>}
              <img src={sprite(b.id)} alt="" />
              <b>{b.name}</b>
              <span>{done ? 'Déjà construit' : locked ? `Niveau ${b.build.level}` : `${eur(b.build.cost)} · ${b.build.time} s`}</span>
            </button>
          )
        })}
      </div>
      {picked && <Pitch key={picked} id={picked} lotId={id} level={lvl} onBuild={() => e.construct(id, picked)} />}
    </Sheet>
  )
}

/** Le bâtiment choisi : à quoi il sert, qui le réclame, et le bouton pour lancer le chantier. */
function Pitch({ id, lotId, level, onBuild }: { id: BuildingId; lotId: string; level: number; onBuild: () => void }) {
  const b = BUILDINGS[id], pitch = pitchOf(id)
  if (!b.build) return null
  return (
    <section className="pitch" aria-live="polite">
      <div className="pitch-head">
        <img className={pitch?.face ? 'who' : ''} src={pitch?.face ? contentImg(pitch.face) : sprite(id)} alt="" />
        <div><h3>{b.name}</h3><p className="pitch-desc">{fr(b.desc)}</p></div>
      </div>
      <Gain id={id} lotId={lotId} />
      {pitch && <p className="pitch-says">{fr(`« ${pitch.text} »`)} <span className="muted">{fr(pitch.by)}</span></p>}
      <Buy wide tone="gold" cost={b.build.cost} label="Construire" locked={level < b.build.level ? `Niveau ${b.build.level}` : undefined} onBuy={onBuild} />
    </section>
  )
}

const num = (v: number) => v.toLocaleString('fr-FR')

/** Un bâtiment ouvert : la ligne mène à sa fiche, le bouton achète la suite sans quitter la liste. */
function Owned({ id, onOpen }: { id: BuildingId; onOpen: () => void }) {
  const e = useEngine()
  const s = e.state, b = BUILDINGS[id], { levels } = s.buildings[id]
  const step = nextStep(s, id)
  const up = b.upgrades.find((u) => u.id === step?.upgrade)
  const what = up ? up.name : 'Engager un gérant'
  return (
    <li>
      <button className="row-btn" onClick={onOpen}>
        <img src={sprite(id)} alt="" />
        <span className="grow">
          <b>{b.name} <small className="muted">niv. {1 + Object.values(levels).reduce((a, v) => a + v, 0)}</small></b>
          {!step ? <span className="muted">Tout est au maximum</span> : <span className="muted">{what}{up ? <>{'\u00a0'}: {num(up.values[levels[up.id]])} → <b className="up">{num(up.values[levels[up.id] + 1])}{up.unit.replace(' ', '\u00a0')}</b></> : '\u00a0: il récolte pour toi'}</span>}
        </span>
      </button>
      {step ? <Buy cost={step.cost} say={`${b.name}, ${what}`} onBuy={() => (up ? e.buyUpgrade(id, up.id) : e.hireManager(id))} /> : <span className="max">Max</span>}
    </li>
  )
}

type Row = { l: (typeof LOTS)[number]; name: string }

export function ConstruireSheet({ onClose }: { onClose: () => void }) {
  const e = useEngine()
  const s = e.state
  const lvl = sim.parkLevel(s)
  const { at } = usePanel()
  const mine = useRef<HTMLElement>(null)
  useEffect(() => { if (at === 'batiments') mine.current?.scrollIntoView({ block: 'start' }) }, [at])
  const rows: Row[] = LOTS.filter((l) => !l.initial).map((l, i) => ({ l, name: placeOf(l.id)?.name ?? `Terrain ${i + 1}` }))
  const st = (r: Row) => s.lots[r.l.id]
  // la caisse, la navette et les remontées sont là dès le départ : elles s'améliorent aussi d'ici
  const start: Row[] = LOTS.filter((l) => l.initial && s.lots[l.id].building && s.lots[l.id].building !== 'parking' && sim.isBuilt(s, s.lots[l.id].building as BuildingId)).map((l) => ({ l, name: '' }))
  const go = (r: Row) => {
    const b = st(r).building
    e.focusOn(r.l.x, r.l.y)
    e.select(b && b !== 'parking' && st(r).buildLeft <= 0 ? { type: 'building', id: b } : { type: 'lot', lotId: r.l.id })
  }
  const groups: { title: string; rows: Row[]; sub: (r: Row) => string; tag?: (r: Row) => string | null | false }[] = [
    { title: 'Prêts à construire', rows: rows.filter((r) => st(r).owned && !st(r).building), sub: () => 'Choisis un bâtiment', tag: () => 'Construire' },
    { title: 'Chantiers', rows: rows.filter((r) => st(r).building && st(r).buildLeft > 0), sub: (r) => `Encore ${Math.ceil(st(r).buildLeft)} s` },
    { title: 'À vendre', rows: rows.filter((r) => !st(r).owned && lvl >= r.l.level).sort((a, b) => a.l.price - b.l.price), sub: (r) => (s.money >= r.l.price ? eur(r.l.price) : `${eur(r.l.price)} · manque ${eur(Math.ceil(r.l.price - s.money))}`) },
    { title: 'Tes bâtiments', rows: [...start, ...rows].filter((r) => st(r).building && st(r).buildLeft <= 0), sub: () => '' },
    { title: 'Plus tard', rows: rows.filter((r) => !st(r).owned && lvl < r.l.level).sort((a, b) => a.l.level - b.l.level), sub: (r) => `Niveau ${r.l.level} du parc` },
  ]
  return (
    <Sheet title="Construire" sub="Achète un terrain, bâtis dessus, améliore tes bâtiments." img={icon('construire')} onClose={onClose}>
      {groups.filter((g) => g.rows.length > 0).map((g) => (
        <section key={g.title} ref={g.title === 'Tes bâtiments' ? mine : undefined}>
          <h3 className="section">{g.title}</h3>
          <ul className="rows">
            {g.rows.map((r) => {
              const b = st(r).building as BuildingId | null
              if (b && st(r).buildLeft <= 0) return <Owned key={r.l.id} id={b} onOpen={() => go(r)} />
              const later = !st(r).owned && lvl < r.l.level
              return (
                <li key={r.l.id} className={later ? 'later' : ''}>
                  <button className="row-btn" onClick={() => go(r)}>
                    <img src={b ? (st(r).buildLeft > 0 ? `${ART}${houseFile('chantier')}` : sprite(b)) : `${ART}panneau.png`} alt="" />
                    <span className="grow"><b>{b ? BUILDINGS[b].name : r.name}</b><span className="muted">{g.sub(r)}</span>{!b && !later && traitOf(r.l.id) && <span className="trait-name">{TRAITS[traitOf(r.l.id)!].name}</span>}</span>
                    {g.tag?.(r) && <em className="go">{g.tag(r)}</em>}
                    {later && <img className="lock" src={icon('cadenas')} alt="" />}
                  </button>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </Sheet>
  )
}
