// Écrans de la progression longue : label et talents, trophées, formation des gérants, renforcement des éléments.
import { fr } from '../content/text'
import { useState } from 'react'
import { BUILDINGS, elementById, levelOf, type BuildingId } from '../../game/data'
import {
  GEM_PERKS, gemPerk, ELEMENT_MAX, MANAGER_BONUS, MANAGER_MAX, PRESTIGE_LEVEL, TALENTS, TROPHIES, TROPHY_BONUS, canPrestige, elementUpCost, managerCost,
  prestigeStars, talent, trophyCount, trophyGems, trophyReady, trophyTier,
} from '../../game/progress'
import { happyVisits, letterImg, visitLabel } from '../../game/content/letters'
import { nextParkTheme } from '../../game/content/seasons'
import { lower } from '../../game/content/festival'
import { crownAhead } from '../../game/content/crowns'
import { goodbyes, nextHeir } from '../../game/content/farewell'
import { TROPHY_TITLES, trophyTitle } from '../../game/content/trophyTitles'
import { Letters } from '../content/Letters'
import { BOOKING_LEVEL, acceptedFor, bookingBonus, bookingMax, groupDef } from '../../game/bookings'
import { lotOf } from '../../game/sim'
import { contentImg } from '../content/img'
import { requestLine } from '../../game/content/requests'
import { midwayLine, offerLine, PARTNERS, partnerImg } from '../../game/content/partners'
import { CONTRACTS, CONTRACT_DAYS, CONTRACT_LEVEL, contractDaysLeft, contractProgress } from '../../game/contracts'
import * as sim from '../../game/sim'
import { complaint, nothingWrong } from '../../game/content/complaints'
import { courseWord, nextCourse } from '../../game/content/courses'
import { extraFun, workName } from '../../game/content/reinforce'
import { PERK_TALES, TALENT_TALES, tale } from '../../game/content/perkTales'
import { topWoes } from '../../game/woes'
import { useEngine } from '../context'
import { goalVerb, woeGoal, type Goal } from '../goal'
import { goTo } from '../goto'
import { ART, icon, eur } from '../format'
import { Buy } from '../common/Buy'
import { PBar } from '../common/PBar'

export function ManagerTraining({ id }: { id: BuildingId }) {
  const e = useEngine()
  const s = e.state
  const base = BUILDINGS[id].managerCost
  const st = s.buildings[id]
  if (!base || !st.manager) return null
  const max = st.mlv >= MANAGER_MAX
  const cost = managerCost(base, st.mlv)
  const pct = (l: number) => Math.round(l * MANAGER_BONUS * 100)
  const word = courseWord(id, st.mlv)
  return (
    <>
    <div className="manager">
      <img src={icon('personnel')} alt="" />
      <p className="grow"><b>Formation · {st.mlv}/{MANAGER_MAX}</b><br />
        <span className="muted">Recettes ici : +{pct(st.mlv)} %{!max && <> → <b className="up">+{pct(st.mlv + 1)} %</b></>}</span>
        {!max && <><br /><span className="muted">{fr(`Prochain stage : « ${nextCourse(st.mlv)} »`)}</span></>}</p>
      {max ? <span className="max">Max</span> : <Buy cost={cost} repeat onBuy={() => e.trainManager(id)} />}
    </div>
    {word && <p className="small">{fr(`Son avis sur les stages : « ${word} »`)}</p>}
    </>
  )
}

/** Éléments posés sur une piste : renforcer ou remplacer. */
export function PisteElements({ id }: { id: string }) {
  const e = useEngine()
  const s = e.state
  const st = s.pistes[id]
  if (!st.slots.some(Boolean)) return null
  return (
    <details className="reinforce">
      <summary>Renforcer ou remplacer un élément</summary>
      <ul className="rows">
        {st.slots.map((el, i) => {
          if (!el) return null
          const lv = st.lv[i] ?? 0
          const max = lv >= ELEMENT_MAX
          const cost = elementUpCost(el, lv)
          return (
            <li key={i}>
              <img src={`${ART}${el}.png`} alt="" />
              <div className="grow">
                <b>{elementById(el).name}</b>
                <span className="muted">Renfort {lv}/{ELEMENT_MAX}{lv > 0 && fr(` · ${workName(el, lv)}`)}</span>
                {lv > 0 && <span className="muted">{fr(`Plaisir : +${extraFun(lv)} %`)}</span>}
                {!max && <span className="up small">{fr(`Ensuite : ${workName(el, lv + 1)}, +${extraFun(lv + 1)} % de plaisir`)}</span>}
                <button className="link" onClick={() => e.select({ type: 'slot', pisteId: id, slot: i, sx: window.innerWidth / 2, sy: window.innerHeight / 2, replace: true })}>Remplacer</button>
              </div>
              {max ? <span className="max">Max</span> : <Buy cost={cost} repeat onBuy={() => e.upgradeElement(id, i)} />}
            </li>
          )
        })}
      </ul>
    </details>
  )
}

export function LabelSection() {
  const e = useEngine()
  const s = e.state
  const crown = crownAhead(s)
  const year = nextParkTheme(s)
  const [confirm, setConfirm] = useState(false)
  const p = s.prestige
  const can = canPrestige(s)
  const gain = prestigeStars(s)
  if (!p.count && levelOf(s.xp) < 8) return null
  return (
    <>
      <div className="label-box">
        <div className="label-head">
          <img src={icon('star')} alt="" />
          <p className="grow"><b>{p.stars.toLocaleString('fr-FR')} étoile{p.stars > 1 ? 's' : ''} à dépenser</b><br />
            <span className="muted">Vends ton parc et repars d’une montagne vierge, plus fort grâce à ta renommée.</span></p>
        </div>
        {!confirm ? (
          <button className="btn gold wide" disabled={!can.ok} onClick={() => setConfirm(true)}>
            {can.ok ? `Lancer un nouveau parc · +${gain} étoiles` : levelOf(s.xp) < PRESTIGE_LEVEL ? `Niveau ${PRESTIGE_LEVEL} du parc requis` : can.reason}
          </button>
        ) : (
          <>
            <p className="small"><b>Tu perds</b> l’argent, le niveau, les pistes, les terrains et les bâtiments de cette montagne.<br /><b>Tu gardes</b> les étoiles, les talents, les gemmes, les trophées, les objectifs et les autres montagnes. Une copie de ta partie est faite avant.</p>
            <div className="farewell">
              <p className="heir"><img src={contentImg(nextHeir(s).img)} alt="" /><span><b>Repreneur : {nextHeir(s).name}</b><br /><span className="muted">{nextHeir(s).about}</span></span></p>
              {crown && <p className="heir"><img src={contentImg('histoires/casques-or')} alt="" /><span><b>Champion du parc : {crown.name}</b><br /><span className="muted">{fr(`${crown.points} points. Le titre est remis juste avant ton départ.`)}</span></span></p>}
              <p className="heir"><img src={contentImg('histoires/an-' + year.id)} alt="" /><span><b>Ton prochain parc : {lower(year.name)}</b><br /><span className="muted">{fr(`${year.effect} pendant toute la première saison.`)}</span></span></p>
              {goodbyes(s).map((g) => (
                <p key={g.id} className="dare"><img src={contentImg('gerants/' + g.id)} alt="" /><span><b>{g.name}</b> {g.follows ? 'te suit' : 'reste au parc'}<br />{fr(`« ${g.line} »`)}</span></p>
              ))}
            </div>
            <div className="row">
              <button className="btn gold" onClick={() => { void e.prestige(); setConfirm(false) }}>Vendre le parc</button>
              <button className="btn ghost" onClick={() => setConfirm(false)}>Annuler</button>
            </div>
          </>
        )}
      </div>
      {p.earned > 0 && (
        <ul className="rows">
          {TALENTS.map((t) => {
            const l = talent(s, t.id)
            const max = l >= t.max
            return (
              <li key={t.id}>
                <div className="grow">
                  <b>{t.name} · {l}/{t.max}</b>
                  <span className="small">{fr(tale(TALENT_TALES[t.id], l, t.max))}</span>
                  {l > 0 && <span className="muted">{t.effect(l)}</span>}
                  {!max && <span className="up small">{l > 0 ? 'Ensuite : ' : ''}{t.effect(l + 1)}</span>}
                </div>
                <button className="btn gold" disabled={max || p.stars < t.cost(l)} onClick={() => e.buyTalent(t.id)}>
                  {max ? 'Max' : <><img src={icon('star')} alt="étoiles" />{t.cost(l)}</>}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </>
  )
}

export function TrophiesSection() {
  const e = useEngine()
  const s = e.state
  const list = [...TROPHIES].sort((a, b) => Number(trophyReady(s, b)) - Number(trophyReady(s, a)))
  return (
    <>
      <p className="muted small">Chaque palier donne +{TROPHY_BONUS * 100} % de recettes pour toujours. Bonus actuel : <b>+{Math.round(trophyCount(s) * TROPHY_BONUS * 100)} %</b>.</p>
      <TakeAll n={list.filter((t) => trophyReady(s, t)).length} onTake={() => e.claimAllTrophies()} />
      <ul className="objectives">
        {list.map((t) => {
          const tier = trophyTier(s, t.id)
          const goal = t.tiers[tier]
          const v = t.value(s)
          const fmt = (n: number) => (t.money ? eur(n) : Math.floor(n).toLocaleString('fr-FR'))
          const ready = trophyReady(s, t)
          const title = trophyTitle(t.id, tier)
          return (
            <li key={t.id} className={'trophy' + (ready ? ' done' : '')}>
              <img className={tier ? '' : 'off'} src={contentImg(TROPHY_TITLES[t.id].img)} alt="" loading="lazy" />
              <div className="grow">
                <b>{t.name} · palier {tier}/{t.tiers.length}</b>
                {title && <p className="small"><b>{title[0]}</b><br />{title[1]}</p>}
                {goal !== undefined
                  ? <><PBar v={v / goal} /><span className="muted">{fmt(Math.min(v, goal))} / {fmt(goal)} {t.what} · {trophyGems(tier)} gemmes</span></>
                  : <span className="muted">Tous les paliers sont atteints</span>}
              </div>
              {ready && <button className="btn gold" onClick={() => e.claimTrophy(t.id)}>Prendre</button>}
            </li>
          )
        })}
      </ul>
    </>
  )
}

/** Demandes de groupes pour demain. */
export function Bookings() {
  const e = useEngine()
  const s = e.state
  if (levelOf(s.xp) < BOOKING_LEVEL) return <p className="muted small"><img className="inline" src={icon('cadenas')} alt="" /> Les groupes réservent à partir du niveau {BOOKING_LEVEL}.</p>
  const today = acceptedFor(s, s.totalDays)
  const next = acceptedFor(s, s.totalDays + 1)
  const hour = (h: number) => `${Math.floor(h)} h${h % 1 ? ' 30' : ''}`
  return (
    <>
      <h3 className="section">Réservations de groupes</h3>
      {s.bookings.offers.length > 0 && <p className="muted small">{bookingMax(s)} groupes par jour au maximum. Un groupe content verse une prime ; un groupe déçu coûte 3 points de réputation. Ta satisfaction actuelle : <b>{Math.round(s.reputation)} %</b>.</p>}
      {[...today, ...next].map((b) => (
        <p key={b.id} className="event-box with-scene calm"><img className="group-pic" src={contentImg(letterImg(b.type))} alt="" /><span><b>{groupDef(b).name}</b> · {b.size} personnes, {b.day === s.totalDays ? (b.arrived ? 'au parc' : `aujourd’hui à ${hour(groupDef(b).hour)}`) : `demain à ${hour(groupDef(b).hour)}`} · {b.minSat} % attendus</span></p>
      ))}
      <ul className="rows partners">
        {s.bookings.offers.map((b) => (
          <li key={b.id}>
            <img className="group-pic" src={contentImg(letterImg(b.type))} alt="" loading="lazy" />
            <div className="grow">
              <b>{groupDef(b).name} · {b.size} personnes</b>
              <span className="muted">{eur(b.size * b.price)} + prime {eur(bookingBonus(b))} si {b.minSat} % de satisfaction</span>
              <span className="muted small">Demain {hour(groupDef(b).hour)} · veut {groupDef(b).wants}</span>
              <span className="muted small">{fr(`« ${requestLine(s, b.type)} »`)}</span>
              {happyVisits(s, b.type) > 0 && <span className="muted small">{visitLabel(s, b.type)}</span>}
            </div>
            <button className="btn green" disabled={next.length >= bookingMax(s)} onClick={() => e.acceptBooking(b.id)}>Accepter</button>
          </li>
        ))}
      </ul>
      {s.bookings.offers.length === 0 && next.length === 0 && <p className="muted small">Aucune demande aujourd’hui. De nouveaux groupes écrivent chaque matin.</p>}
      <Letters s={s} />
    </>
  )
}

/** Ce qui a le plus déplu hier, avec le remède. */
/** Plusieurs récompenses prêtes : un seul bouton pour toutes. */
export function TakeAll({ n, onTake }: { n: number; onTake: () => void }) {
  return n < 2 ? null : <button className="btn gold wide take-all" onClick={onTake}>Tout prendre · {n} récompenses</button>
}

/** Bouton qui emmène là où le problème se règle. */
export function GoButton({ goal }: { goal: Goal | null }) {
  const e = useEngine()
  return goal && <button className="btn green" onClick={() => goTo(e, goal)}>{goalVerb(goal)}</button>
}

export function Woes() {
  const e = useEngine()
  const s = e.state
  if (!s.lastDay) return null
  const list = topWoes(s.lastDay)
  return (
    <>
      <h3 className="section">Ce qui a déplu hier</h3>
      {sim.pickiness(s) > 1 && <p className="muted small">{fr(`Parc de niveau ${sim.parkLevel(s)} : les riders attendent mieux d’un parc connu. Attente, service absent ou chute leur déplaisent ${Math.round((sim.pickiness(s) - 1) * 100)} % de plus.`)}</p>}
      {list.length === 0 && <p className="muted">{fr(nothingWrong(s))}</p>}
      <ul className="rows">
        {list.map((w) => (
          <li key={w.key} className="woe">
            <div className="grow"><b>{w.label}</b>{complaint(s, w.key) && <span>{fr(`« ${complaint(s, w.key)} »`)}</span>}<span className="muted">−{w.pts.toLocaleString('fr-FR')} points de satisfaction par rider · {w.fix}</span></div>
            <GoButton goal={woeGoal(s, w.key)} />
          </li>
        ))}
      </ul>
    </>
  )
}

/** Libère l'emplacement d'un bâtiment, sans perdre ses améliorations. */
export function StoreBuilding({ id }: { id: BuildingId }) {
  const e = useEngine()
  const [confirm, setConfirm] = useState(false)
  const lot = lotOf(e.state, id)
  const cost = BUILDINGS[id].build?.cost
  if (!lot || lot.initial || !cost || e.state.lots[lot.id].buildLeft > 0) return null
  if (!confirm) return <button className="btn ghost wide" onClick={() => setConfirm(true)}>Libérer le terrain</button>
  return (
    <>
      <p className="muted small">Les améliorations et le gérant sont gardés. Reconstruire ce bâtiment coûtera {eur(cost)}.</p>
      <div className="row">
        <button className="btn gold" onClick={() => e.storeBuilding(id)}>Ranger</button>
        <button className="btn ghost" onClick={() => setConfirm(false)}>Annuler</button>
      </div>
    </>
  )
}

/** Avantages permanents achetés en gemmes. */
export function GemPerks() {
  const e = useEngine()
  const s = e.state
  return (
    <>
      <h3 className="section">Avantages permanents</h3>
      <p className="muted small">Gardés pour toujours sur cette montagne, même dans un nouveau parc.</p>
      <ul className="rows">
        {GEM_PERKS.map((p) => {
          const l = gemPerk(s, p.id)
          const max = l >= p.max
          return (
            <li key={p.id}>
              <div className="grow">
                <b>{p.name} · {l}/{p.max}</b>
                <span className="small">{fr(tale(PERK_TALES[p.id], l, p.max))}</span>
                <span className="muted">{p.effect(l)}</span>
                {!max && <span className="up small">{p.effect(l + 1)}</span>}
              </div>
              <button className="btn gem" disabled={max || s.gems < p.cost(l)} onClick={() => e.buyGemPerk(p.id)}>
                {max ? 'Max' : <><img src={icon('gemme')} alt="gemmes" />{p.cost(l)}</>}
              </button>
            </li>
          )
        })}
      </ul>
    </>
  )
}

/** Contrat : avancement, ou trois propositions. */
export function Contracts() {
  const e = useEngine()
  const s = e.state
  if (levelOf(s.xp) < CONTRACT_LEVEL) return <p className="muted small"><img className="inline" src={icon('cadenas')} alt="" /> Les contrats arrivent au niveau {CONTRACT_LEVEL}.</p>
  const c = s.contract.active
  const v = contractProgress(s)
  const left = contractDaysLeft(s)
  return (
    <>
      <h3 className="section">Contrat</h3>
      {c ? (
        <ul className="objectives partners">
          <li>
            <img className="staff-face" src={contentImg(partnerImg(c.kind))} alt="" />
            <div className="grow">
              <b>{CONTRACTS[c.kind].partner} · {CONTRACTS[c.kind].title(c.target)}</b>
              <PBar v={v / c.target} />
              <span className="muted">{Math.floor(v).toLocaleString('fr-FR')} / {c.target.toLocaleString('fr-FR')} · encore {left} jour{left > 1 ? 's' : ''}</span>
              <span className="muted small">Prime : {eur(c.money)}, {c.gems} gemmes et 1 étoile</span>
              <span className="muted small"><b>{PARTNERS[c.kind].who}</b> {fr(`« ${midwayLine(s, c.kind, v / c.target, (CONTRACT_DAYS - left) / CONTRACT_DAYS)} »`)}</span>
            </div>
          </li>
        </ul>
      ) : s.contract.offers.length ? (
        <>
          <p className="muted small">Choisis un but pour {CONTRACT_DAYS} jours. Aucune pénalité si tu le manques.</p>
          <ul className="rows partners">
            {s.contract.offers.map((o) => (
              <li key={o.kind}>
                <img className="staff-face" src={contentImg(partnerImg(o.kind))} alt="" loading="lazy" />
                <div className="grow">
                  <b>{CONTRACTS[o.kind].title(o.target)}</b>
                  <span className="muted">{PARTNERS[o.kind].who}, {CONTRACTS[o.kind].partner}</span>
                  <span className="muted small">{fr(`« ${offerLine(s, o.kind)} »`)}</span>
                  <span className="up small">{eur(o.money)}, {o.gems} gemmes et 1 étoile</span>
                </div>
                <button className="btn gold" onClick={() => e.signContract(o.kind)}>Signer</button>
              </li>
            ))}
          </ul>
        </>
      ) : <p className="muted small">De nouveaux contrats arrivent demain matin.</p>}
    </>
  )
}

/** Régler le flux : vente en ligne et tarif heures creuses. */
export function FlowControl() {
  const e = useEngine()
  const s = e.state
  if (sim.parkLevel(s) < sim.FLOW_LEVEL) return <p className="muted small"><img className="inline" src={icon('cadenas')} alt="" /> La vente en ligne et le tarif heures creuses arrivent au niveau {sim.FLOW_LEVEL}.</p>
  return (
    <>
      <h3 className="section">Régler le flux</h3>
      <p><b>Vente en ligne</b><br /><span className="muted">Ces riders évitent la caisse, mais le site garde {sim.ONLINE_FEE * 100} % du forfait et ils manquent l’accueil du guichet. Ils arrivent plus vite aux remontées.</span></p>
      <div className="chips" role="group" aria-label="Part des forfaits vendus en ligne">
        {sim.ONLINE_SHARE.map((n, i) => <button key={n} className={'pick' + (s.flow.online === i ? ' on' : '')} aria-pressed={s.flow.online === i} onClick={() => e.setOnline(i)}>{n ? `${n} %` : 'Non'}</button>)}
      </div>
      <label className="toggle-row">
        <span><b>Tarif heures creuses</b><br /><span className="muted">−{Math.round(sim.OFFPEAK_CUT * 100)} % après 11 h : les arrivées s’étalent sur la journée, donc moins de monde partout le matin.</span></span>
        <input type="checkbox" role="switch" checked={s.flow.offPeak} onChange={(ev) => e.setOffPeak(ev.target.checked)} />
      </label>
    </>
  )
}
