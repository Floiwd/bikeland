// Contrats : un partenaire fixe un but sur 10 jours (un nouveau parc revient tous les 12 à 25 jours et
// remet le contrat à zéro, il doit donc tenir dedans). On en choisit un parmi trois ; réussi, il paie
// une prime, des gemmes et une étoile ; manqué, il s'arrête sans pénalité.
import { PISTES, levelOf } from './data'
import { tended } from './content/care'
import { celebrate, consolation, GRACE, PARTNERS, partnerImg } from './content/partners'
import type { GameState } from './state'

export const CONTRACT_LEVEL = 6
export const CONTRACT_DAYS = 10
/** Tout près du but, le partenaire laisse deux jours de plus, une seule fois. */
export const GRACE_DAYS = 2
export const GRACE_AT = 0.75
export type ContractKind = 'riders' | 'recette' | 'satisfaction' | 'groupes' | 'courses' | 'sentiers'
export interface ContractOffer { kind: ContractKind; target: number; money: number; gems: number }
export interface ActiveContract extends ContractOffer { from: number; until: number; base: number; days: number; longer?: boolean }

interface KindDef { name: string; partner: string; title: (n: number) => string; value: (s: GameState) => number; target: (s: GameState) => number; share: number; gems: number }
const recent = (s: GameState) => s.history.slice(-7)
const avg = (s: GameState, k: 'revenue' | 'riders') => { const h = recent(s); return h.length ? h.reduce((a, d) => a + d[k], 0) / h.length : 0 }
const round2 = (n: number) => { const p = 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, n))) - 1); return Math.ceil(n / p) * p }
export const SAT_GOAL = 80
export const TRAIL_GOAL = 70
/** Contrats qui comptent des journées réussies, jugées chaque soir. */
const DAY_COUNT: Partial<Record<ContractKind, (s: GameState) => boolean>> = {
  satisfaction: (s) => s.lastDay!.satisfaction >= SAT_GOAL,
  sentiers: (s) => Object.values(s.pistes).some((p) => p.open) && PISTES.every((p) => !s.pistes[p.id].open || tended(s, p.id, TRAIL_GOAL)),
}
export const CONTRACTS: Record<ContractKind, KindDef> = {
  riders: { name: 'Objectif affluence', partner: 'Office du tourisme', title: (n) => `Accueille ${n.toLocaleString('fr-FR')} riders`, value: (s) => s.stats.riders, target: (s) => round2(avg(s, 'riders') * CONTRACT_DAYS * 1.25), share: 1, gems: 10 },
  recette: { name: 'Objectif recette', partner: 'Banque du Cochon d’or', title: (n) => `Encaisse ${n.toLocaleString('fr-FR')} €`, value: (s) => s.stats.revenue, target: (s) => round2(avg(s, 'revenue') * CONTRACT_DAYS * 1.4), share: 1.3, gems: 10 },
  satisfaction: { name: 'Label qualité', partner: 'Fédération de cyclisme', title: (n) => `Termine ${n} jours à ${SAT_GOAL} % de satisfaction ou plus`, value: (s) => s.contract.active?.days ?? 0, target: () => 7, share: 1.2, gems: 15 },
  groupes: { name: 'Tourisme de groupe', partner: 'Agences de voyage', title: (n) => `Rends ${n} groupes heureux`, value: (s) => s.stats.groups, target: () => 4, share: 1.2, gems: 15 },
  courses: { name: 'Saison de courses', partner: 'Marque de vélos', title: (n) => `Organise ${n} courses`, value: (s) => s.stats.races, target: () => 2, share: 1, gems: 12 },
  sentiers: { name: 'Sentiers soignés', partner: 'Gardes des sentiers', title: (n) => `Termine ${n} jours avec toutes tes pistes à ${TRAIL_GOAL} % d’état, ou réparées dans la journée`, value: (s) => s.contract.active?.days ?? 0, target: () => 6, share: 1.1, gems: 14 },
}
/** Avancement du contrat en cours, borné au but. */
export const contractProgress = (s: GameState) => {
  const c = s.contract.active
  if (!c) return 0
  return Math.max(0, Math.min(c.target, CONTRACTS[c.kind].value(s) - c.base))
}
export const contractDaysLeft = (s: GameState) => (s.contract.active ? Math.max(0, s.contract.active.until - s.totalDays) : 0)

/** Trois propositions, à la taille du parc. */
export function rollContracts(s: GameState) {
  if (levelOf(s.xp) < CONTRACT_LEVEL || s.contract.active || s.contract.offers.length || !s.history.length) return
  const kinds = (Object.keys(CONTRACTS) as ContractKind[]).sort(() => Math.random() - 0.5).slice(0, 3)
  s.contract.offers = kinds.map((kind) => {
    const k = CONTRACTS[kind]
    return { kind, target: Math.max(1, k.target(s)), money: round2(avg(s, 'revenue') * k.share), gems: k.gems }
  })
}
export function signContract(s: GameState, kind: ContractKind): { ok: true } | { ok: false; reason: string } {
  const o = s.contract.offers.find((x) => x.kind === kind)
  if (!o || s.contract.active) return { ok: false, reason: 'Ce contrat n’est plus proposé' }
  s.contract.active = { ...o, from: s.totalDays, until: s.totalDays + CONTRACT_DAYS, days: 0, base: DAY_COUNT[kind] ? 0 : CONTRACTS[kind].value(s) }
  s.contract.offers = []
  return { ok: true }
}
const nearly = (n: number, target: number) => n > 0 && (n >= target * GRACE_AT || target - n <= 1)
const score = (s: GameState) => `Ton contrat en est à ${Math.floor(contractProgress(s)).toLocaleString('fr-FR')} sur ${s.contract.active!.target.toLocaleString('fr-FR')}.`
/** Bilan du soir : compte la journée, puis paie ou clôt le contrat. */
export function settleContract(s: GameState) {
  const c = s.contract.active
  if (!c) return
  if ((s.lastDay?.riders ?? 0) > 0 && DAY_COUNT[c.kind]?.(s)) c.days++
  if (contractProgress(s) >= c.target) {
    s.money += c.money
    s.gems += c.gems
    s.prestige.stars++
    s.prestige.earned++
    s.stats.contracts++
    s.news.push({ title: `Contrat réussi : ${PARTNERS[c.kind].who}`, text: `${celebrate(s, c.kind)} +${c.money.toLocaleString('fr-FR')} €, +${c.gems} gemmes et +1 étoile. De nouveaux contrats t’attendent demain.`, img: partnerImg(c.kind) })
  } else if (s.totalDays + 1 < c.until) return
  else if (!c.longer && nearly(contractProgress(s), c.target)) {
    c.longer = true
    c.until += GRACE_DAYS
    s.news.push({ title: `Deux jours de plus : ${PARTNERS[c.kind].who}`, text: `${GRACE[c.kind]} ${score(s)}`, img: partnerImg(c.kind) })
    return
  } else s.news.push({ title: `Contrat terminé : ${PARTNERS[c.kind].who}`, text: `${consolation(s, c.kind)} ${score(s)} Aucune pénalité, et de nouveaux contrats t’attendent demain.`, img: partnerImg(c.kind) })
  s.contract.active = null
}
