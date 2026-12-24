// Le caractère des terrains : chaque terrain a un atout, et chaque bâtiment travaille mieux avec certains atouts.
import { BUILDINGS, LOTS, WORLD_ID, type BuildingId, type WorldId } from './data'
import type { GameState } from './state'

export type Trait = 'passage' | 'pistes' | 'calme' | 'vue'
export const TRAITS: Record<Trait, { name: string; hint: string; why: string }> = {
  passage: { name: 'Lieu de passage', hint: 'Tout le monde passe devant : parfait pour vendre.', why: 'là où tout le monde passe' },
  pistes: { name: 'Près des pistes', hint: 'Les riders s’y arrêtent entre deux descentes.', why: 'à deux pas des pistes' },
  calme: { name: { alpes: 'Grand pré calme', canyon: 'Grand plateau calme', ile: 'Grande clairière calme' }[WORLD_ID], hint: 'De la place et du silence : on s’y installe, on y dort.', why: 'au calme, avec de la place' },
  vue: { name: 'Belle vue', hint: 'On vient pour le panorama, et on y dépense volontiers.', why: 'face au panorama' },
}
/** Dans l'ordre des terrains à vendre de LOTS ; chaque montagne a son relief, donc ses atouts. */
const P: Trait = 'passage', B: Trait = 'pistes', C: Trait = 'calme', V: Trait = 'vue'
const TRAITS_OF: Record<WorldId, Trait[]> = {
  alpes: [P, P, B, B, C, P, P, B, C, C, C, C, B, V, V, V, V, V],
  canyon: [P, P, B, B, C, P, P, B, C, C, V, C, B, C, V, V, V, V],
  ile: [P, P, B, B, P, P, C, B, C, C, V, C, C, B, V, V, V, V],
}
export const FOR_SALE = LOTS.filter((l) => !l.initial).map((l) => l.id)
export const traitOf = (lotId: string, world: WorldId = WORLD_ID): Trait | undefined => TRAITS_OF[world][FOR_SALE.indexOf(lotId)]

/** Les atouts qui conviennent à chaque bâtiment. */
export const LIKES: Partial<Record<BuildingId, Trait[]>> = {
  cafe: [P, V], snack: [P, B], location: [P], toilettes: [P, B], atelier: [B], boutique: [P], secours: [B],
  hebergement: [C, V], ecole: [B, C], pumptrack: [B], lavage: [P, B], camping: [C], bureau: [P], solaire: [V, C],
  parking2: [C, P], piquenique: [C, V], ebike: [P, B], parcenfants: [C], glacier: [P], photo: [B, V], airbag: [B],
  scene: [C], musee: [P, C], resto: [V], tyrolienne: [V, B], spa: [V, C], observatoire: [V], telecabine: [V, B],
}
export const SPOT_BONUS = 0.4
export const suits = (b: BuildingId, lotId: string) => { const t = traitOf(lotId); return !!t && !!LIKES[b]?.includes(t) }
/** Le terrain où se trouve un bâtiment, chantier compris. */
const homeOf = (s: GameState, b: BuildingId) => LOTS.find((l) => s.lots[l.id].building === b)
/** Recettes et effets d'un bâtiment bien placé : +40 %. Jamais de malus ailleurs. */
export const spotMult = (s: GameState, b: BuildingId) => { const l = homeOf(s, b); return l && suits(b, l.id) ? 1 + SPOT_BONUS : 1 }

/** Ce qu'un bâtiment à construire apporterait chaque jour sur ce terrain, d'après l'affluence de la veille. */
export function promise(s: GameState, b: BuildingId, lotId: string, riders: number): { money: number; demand: number; sat: number } {
  const def = BUILDINGS[b], k = suits(b, lotId) ? 1 + SPOT_BONUS : 1
  const val = (id: string | number | undefined) => (typeof id === 'number' ? id : id ? def.upgrades.find((u) => u.id === id)!.values[s.buildings[b].levels[id] ?? 0] : 0)
  const NEED = { pause: 0.45, faim: 0.25, toilettes: 0.4, reparation: 0.1, shopping: 0.27 }
  let money = 0
  if (def.service?.price) money += riders * NEED[def.service.need] * val(def.service.price)
  if (b === 'location') money += Math.min(val('flotte'), riders * 0.28) * val('tarif')
  if (b === 'hebergement') money += riders * (val('chambres') / 100) * 0.8 * val('nuit')
  const p = def.perk
  if (p?.sale) money += riders * (val(p.sale.chance) / 100) * val(p.sale.price)
  if (p?.nightly) money += riders * (val(p.nightly.count) / 100) * 0.8 * val(p.nightly.price)
  if (p?.daily) money += val(p.daily)
  const demand = val(p?.demand) * k + (b === 'location' ? 15 : b === 'hebergement' ? 12 : 0)
  return { money: money * k, demand: Math.round(demand), sat: Math.round(val(p?.sat) * k) }
}
