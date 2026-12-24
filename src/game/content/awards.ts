// Les Casques d'or : quatre prix remis à la fin d'une saison, ou quand le parc est transmis. Les lauréats viennent de la partie.
import { BUILDINGS, PISTES, elementById, type BuildingId } from '../data'
import type { GameState } from '../state'
import { isBuilt, pisteCombos, pisteFun } from '../sim'
import { STARS } from '../events'
import { GROUPS } from '../bookings'
import { MORE_WORDS_SAID } from './awards2'
import { inTurn } from './returning'
import { STAFF } from './staff'
import { happyVisits } from './letters'

export interface Award { prize: string; winner: string; word: string }
const top = <T>(list: T[], score: (x: T) => number): T | undefined => {
  const best = list.reduce<T | undefined>((a, x) => (a === undefined || score(x) > score(a) ? x : a), undefined)
  return best !== undefined && score(best) > 0 ? best : undefined
}
type Prize = (s: GameState) => Award | null
const open = (s: GameState) => PISTES.filter((p) => s.pistes[p.id].open)
const kids = ['Louis, 8 ans et demi', 'Basile, 10 ans', 'Ulysse, 9 ans', 'Zélie, 6 ans', 'Nino, 7 ans']

export const PRIZES: Prize[] = [
  (s) => { const p = top(open(s), (x) => pisteFun(s, x.id)); return p ? { prize: 'Casque d’or de la piste', winner: p.name, word: 'La piste n’a pas fait de discours. On l’a descendue une fois de plus, en guise de remerciement.' } : null },
  (s) => {
    const id = top((Object.keys(STAFF) as BuildingId[]).filter((b) => isBuilt(s, b) && s.buildings[b].manager), (b) => 1 + s.buildings[b].mlv)
    return id ? { prize: 'Casque d’or du gérant', winner: `${STAFF[id]!.name} (${BUILDINGS[id].name})`, word: 'Discours : « Merci. » Puis, après un long silence : « Il reste du monde, je dois y retourner. »' } : null
  },
  (s) => { const g = top(GROUPS, (x) => happyVisits(s, x.id)); return g ? { prize: 'Casque d’or du groupe le plus fidèle', winner: g.name, word: 'Ils sont tous montés sur scène. La scène a tenu, ce qui méritait un prix aussi.' } : null },
  (s) => { const x = top(STARS, (st) => s.stars[st.id]?.visits ?? 0); return x ? { prize: 'Casque d’or de l’invité', winner: x.name, word: `En visite ${s.stars[x.id].visits > 1 ? `${s.stars[x.id].visits} fois` : 'une fois'} au parc. Le trophée a été signé, puis perdu, puis retrouvé dans la navette.` } : null },
  (s) => {
    const n: Record<string, number> = {}
    for (const p of open(s)) for (const e of s.pistes[p.id].slots) if (e) n[e] = (n[e] ?? 0) + 1
    const id = top(Object.keys(n), (k) => n[k])
    return id ? { prize: 'Casque d’or du module', winner: elementById(id).name, word: 'Applaudissements nourris, surtout au premier rang, où l’on portait quelques pansements.' } : null
  },
  (s) => { const p = top(open(s), (x) => pisteCombos(s, x.id).length); return p ? { prize: 'Casque d’or de l’enchaînement', winner: `« ${pisteCombos(s, p.id)[0].name} », sur ${p.name}`, word: 'Le jury a demandé à revoir l’enchaînement. Neuf fois. Par conscience professionnelle.' } : null },
  (s) => { const r = Object.entries(s.content.records).filter(([k]) => PISTES.some((p) => k.endsWith(':' + p.id)))[0]; return r ? { prize: 'Casque d’or du chrono', winner: r[1].name, word: 'Le trophée a été remis en courant, pour rester dans le thème.' } : null },
  (s) => (s.content.flags.mascotte ? { prize: 'Casque d’or du public', winner: 'Dérailleur, chien', word: 'Élu à l’unanimité. Il a posé une patte sur le trophée, et le trophée par terre.' } : null),
  (s) => ({ prize: 'Casque d’or du plus beau sourire', winner: kids[s.content.yearbook.length % kids.length], word: 'Il manque deux dents à ce sourire, et c’est justement ce qui a emporté la décision.' }),
  () => ({ prize: 'Casque d’or de la chute la plus élégante', winner: 'Un rider qui préfère rester anonyme', word: 'Trois tours, une révérence, une fougère. Les juges ont donné 9,8. La fougère, 4.' }),
  () => ({ prize: 'Casque d’or de la persévérance', winner: 'La machine à café', word: 'Tombée en panne onze fois, repartie onze fois. Toute la salle s’est levée.' }),
]
export const AWARDS = 4
/** Les prix tournent d'une cérémonie à l'autre, pour que deux palmarès ne se ressemblent pas. */
export function giveAwards(s: GameState): Award[] {
  const n = s.content.yearbook.length
  const out: Award[] = []
  for (let i = 0; i < PRIZES.length && out.length < AWARDS; i++) {
    const at = (n * 3 + i) % PRIZES.length, a = PRIZES[at](s)
    if (!a) continue
    const times = s.content.yearbook.filter((p) => p.awards?.some((x) => x.prize === a.prize)).length
    out.push({ ...a, word: inTurn([a.word, ...MORE_WORDS_SAID[at]], times) })
  }
  return out
}
