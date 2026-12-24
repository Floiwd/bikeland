import { NO_MONEY, refusal } from '../../game/content/refusals'
import { elementFile } from '../../game/houseArt'
import { BUILDINGS, LIGHT_COST, LIGHT_LEVEL, PISTES, STYLE, STYLE_NAME, elementById } from '../../game/data'
import * as sim from '../../game/sim'
import { useState } from 'react'
import { useEngine } from '../context'
import { ART, icon, eur, LEVEL_NAME } from '../format'
import { Sheet } from '../common/Sheet'
import { haptic } from '../haptics'
import { closePanel } from '../panels'
import { Pager } from '../common/Pager'
import { Buy } from '../common/Buy'
import { goTo, openSlot } from '../goto'
import { RAKE_MIN, rakeView } from '../../game/content/rakeStreak'
import { crewNote } from '../../game/content/crewNotes'
import { nightView } from '../../game/content/lights'
import { PisteElements } from './Progression'
import { shaperIdea } from '../../game/content/ideas'
import { shaperWord } from '../../game/content/shapers'
import { contentImg } from '../content/img'
import { fr } from '../content/text'
import { TrailName } from '../content/TrailName'
import { DescentCall } from '../content/Descent'
import { Plaque } from '../content/Plaque'
import { Legend } from '../content/Legend'
import { PBar } from '../common/PBar'

const condColor = (c: number) => (c < 40 ? 'var(--red)' : c < 70 ? '#f0b429' : undefined)

export function PisteCard({ id, open: forced, onToggle }: { id: string; open?: boolean; onToggle?: () => void }) {
  const e = useEngine()
  const s = e.state
  const def = PISTES.find((p) => p.id === id)!
  const st = s.pistes[id]
  const lvl = sim.parkLevel(s)
  const rc = sim.repairCost(s, id)
  const combos = st.open ? sim.pisteCombos(s, id) : []
  const filled = st.slots.filter(Boolean).length
  const unfolded = forced ?? true
  const idea = st.open && unfolded ? shaperIdea(s, id) : null
  const word = st.open && unfolded ? shaperWord(s, id) : null
  const locked = !st.open && lvl < def.parkLevel
  // usée, l'entretien passe en tête : c'est ce que le joueur vient régler
  const wear = (
    <div className="cond">
      <div className="grow"><span className="muted">État {Math.round(st.cond)} % · {def.lift ? BUILDINGS[def.lift].name : 'Navette'}</span><PBar v={st.cond / 100} color={condColor(st.cond)} /></div>
      {st.cond < 99 && <Buy cost={rc} label="Réparer" onBuy={() => e.repairPiste(id)} />}
    </div>
  )
  const Head = onToggle && st.open ? 'button' : 'div'
  return (
    <div className={'piste-card' + (locked ? ' locked' : '')}>
      <Head className="piste-head" onClick={st.open ? onToggle : undefined} aria-expanded={onToggle && st.open ? unfolded : undefined}>
        <span className={'tag ' + def.level}>{LEVEL_NAME[def.level]}</span>
        <span className="grow"><b>{def.name}</b>
          {st.open && !unfolded && <span className="muted">{filled < st.slots.length ? `${st.slots.length - filled} place${st.slots.length - filled > 1 ? 's' : ''} libre${st.slots.length - filled > 1 ? 's' : ''}` : 'Piste complète'} · état {Math.round(st.cond)} %</span>}
          {!st.open && <span className="muted">{locked ? `Niveau ${def.parkLevel} du parc requis` : 'Prête à ouvrir'}</span>}
        </span>
        {st.open && <span className="fun">Fun {sim.pisteFun(s, id).toLocaleString('fr-FR')}</span>}
        {onToggle && st.open && <i className={'chev' + (unfolded ? ' up' : '')} />}
      </Head>
      {st.open ? unfolded && (
        <>
          {st.cond < 70 && wear}
          <div className="line">
            {st.slots.map((el, i) => el ? (
              <button key={i} className={'line-slot ' + STYLE[el] + (combos.some((c) => c.at === i) ? ' linked' : '')} onClick={() => { haptic('light'); openSlot(e, id, i) }}><img src={`${ART}${elementFile(el)}`} alt={elementById(el).name} /></button>
            ) : (
              <button key={i} className="line-slot" aria-label={`Aménager la place ${i + 1}`} onClick={() => openSlot(e, id, i)}><span>+</span></button>
            ))}
          </div>
          {combos.length > 0 ? (
            <div className="combos">{combos.map((c, i) => <span key={i} className="combo-chip">{c.name} <b>+{c.bonus}</b></span>)}
              {sim.fullBonus(s, id) > 1 && <span className="combo-chip gold">Piste complète <b>×1,2</b></span>}</div>
          ) : !idea && (
            <p className="muted small">Enchaîne des éléments du même style ({STYLE_NAME.flow}, {STYLE_NAME.saut}, {STYLE_NAME.technique}) pour créer des combos.</p>
          )}
          <p className="shaper-word"><img src={contentImg(word!.img)} alt="" /><span><b>{word!.name}</b>{fr(`« ${word!.text} »`)}</span></p>
          {idea && (
            <div className="shaper-idea">
              <p><b>L’idée de {idea.name}</b> <span className="muted">{idea.known ? idea.combo : 'combo jamais essayé'} · +{idea.bonus}</span><br />{fr(`« ${idea.text} »`)}</p>
              <button className="btn gold" onClick={() => { haptic('light'); openSlot(e, id, idea.slot) }}>Essayer</button>
            </div>
          )}
          <DescentCall engine={e} id={id} />
          <PisteElements id={id} />
          {st.cond >= 70 && wear}
          {st.lit
            ? <><p className="night-tag"><img src={icon('nuit')} alt="" /> Éclairée : ouverte en nocturne jusqu’à 21 h (forfait nocturne {eur(sim.nightPrice(s))})</p><p className="muted small">{fr(nightView(id))}</p></>
            : lvl < LIGHT_LEVEL ? <p className="muted small"><img className="inline" src={icon('nuit')} alt="" /> Éclairage nocturne au niveau {LIGHT_LEVEL}</p>
            : <Buy wide tone="night" cost={LIGHT_COST[def.level]} label="Éclairer pour les nocturnes" onBuy={() => e.lightPiste(id)} />}
          <Plaque s={s} id={id} />
          <Legend s={s} id={id} />
          <TrailName key={id} id={id} />
          <button className="btn ghost wide" onClick={() => { const p = def.path[Math.floor(def.path.length / 2)]; e.select(null); closePanel(); e.focusOn(p.x, p.y) }}>Voir sur la carte</button>
        </>
      ) : !locked && <Buy wide tone="gold" cost={def.unlockCost} label="Ouvrir" onBuy={() => e.unlockPiste(id)} />}
    </div>
  )
}

export function PisteSheet({ id }: { id: string }) {
  const e = useEngine()
  const def = PISTES.find((p) => p.id === id)!
  return (
    <Sheet title={def.name} sub="Touche une place pour l’aménager ou la renforcer." img={icon('pistes')} onClose={() => e.select(null)}>
      <Pager ids={PISTES.map((p) => p.id)} value={id} name={(p) => PISTES.find((x) => x.id === p)!.name} onChange={(p) => goTo(e, { to: 'piste', id: p })}>
        <p className="page-count">Piste {PISTES.indexOf(def) + 1} sur {PISTES.length}</p>
      </Pager>
      <PisteCard key={id} id={id} />
    </Sheet>
  )
}

export function PistesSheet({ onClose }: { onClose: () => void }) {
  const e = useEngine()
  const s = e.state
  const [open, setOpen] = useState<string | null>(() => PISTES.find((p) => s.pistes[p.id].open && s.pistes[p.id].slots.includes(null))?.id ?? null)
  const crew = crewNote(s), rake = rakeView(s)
  const worn = PISTES.filter((p) => s.pistes[p.id].open && s.pistes[p.id].cond < 90)
  const total = worn.reduce((a, p) => a + sim.repairCost(s, p.id), 0)
  return (
    <Sheet title="Pistes" sub="Plus de fun attire plus de riders." img={icon('pistes')} onClose={onClose}>
      {worn.length > 1 && (
        <div className="manager">
          <img src={icon('upgrade-outils')} alt="" />
          <p className="grow"><b>{worn.length} pistes à entretenir</b><br /><span className="muted">L’usure fait baisser le fun</span></p>
          <Buy cost={total} label="Tout" onBuy={() => (s.money >= total ? worn.forEach((p) => e.repairPiste(p.id)) : e.showToast(refusal(s, NO_MONEY)))} />
        </div>
      )}
      {PISTES.map((p) => <PisteCard key={p.id} id={p.id} open={open === p.id} onToggle={() => { haptic('light'); setOpen(open === p.id ? null : p.id) }} />)}
      <div className="manager">
        <img src={contentImg('histoires/voeu-rateau')} alt="" />
        <p className="grow"><b>Série du râteau : {rake.days} jour{rake.days > 1 ? 's' : ''}</b><br />
          <span className="muted">Chaque soir, toutes les pistes à {RAKE_MIN} % d’état ou réparées dans la journée. Prochain palier : {rake.goal} jours{rake.gems ? `, +${rake.gems} gemmes` : ''}.</span><br />
          <span className="small">{fr(rake.left.length ? `Encore à soigner aujourd’hui : ${rake.left.join(', ')}.` : 'Tout est soigné pour aujourd’hui.')}</span></p>
      </div>
      <div className="manager">
        <img src={icon('personnel')} alt="" />
        <p className="grow"><b>Équipe d’entretien</b><br /><span className="muted">{s.crew ? 'Répare chaque nuit' : 'Répare toutes les pistes chaque nuit'} · {eur(sim.CREW_DAILY)} par jour</span><br /><span className="small"><b>{crew.names}</b><br />{fr(`« ${crew.text} »`)}</span></p>
        {!s.crew && <Buy cost={sim.CREW_COST} onBuy={() => e.hireCrew()} />}
      </div>
    </Sheet>
  )
}
