// Ce que l'événement du jour change vraiment, en clair : annonce du matin, étiquette en haut de l'écran, bilan.
import type { EventDef } from './dayEvents'

const pct = (x: number) => Math.round(Math.abs(x - 1) * 100)
const clock = (min: number) => `${Math.floor(min / 60)} h${min % 60 ? ' ' + String(min % 60).padStart(2, '0') : ''}`

export function eventEffects(ev: EventDef): string {
  const out: string[] = []
  if (pct(ev.demand)) out.push(`${ev.demand > 1 ? '+' : '−'}${pct(ev.demand)} % d’affluence`)
  if (ev.sat) out.push(`${ev.sat > 0 ? '+' : '−'}${Math.abs(ev.sat)} point${Math.abs(ev.sat) > 1 ? 's' : ''} de satisfaction`)
  if (ev.wear && pct(ev.wear)) out.push(`pistes usées ${pct(ev.wear)} % ${ev.wear > 1 ? 'plus' : 'moins'} vite`)
  if (ev.group) out.push(`un groupe vers ${clock(ev.group.at)}`)
  const text = out.join(', ')
  return text ? `${text.charAt(0).toUpperCase()}${text.slice(1)}.` : ''
}
export const eventText = (ev: EventDef) => [ev.desc, eventEffects(ev)].filter(Boolean).join(' ')
