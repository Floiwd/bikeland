// Album : tout ce que le joueur a découvert, rangé par pages, avec une récompense tous les quarts de page.
import { COMBOS, CONSTRUCTIBLES, ELEMENTS, EVENTS, PISTES, WORLD_ID } from '../data'
import { STARS } from '../events'
import type { GameState } from '../state'
import { isBuilt, pisteCombos } from '../sim'
import { DILEMMAS } from './dilemmas'
import { SOUVENIRS, SOUVENIR_DEMAND, hasSouvenir } from './souvenirs'

export interface AlbumItem { key: string; name: string; img: string; hint: string }
export interface AlbumPage { id: string; name: string; note?: string; items: AlbumItem[]; found: (s: GameState, key: string) => boolean }

const levels = new Set(PISTES.map((p) => p.level))
const elements = ELEMENTS.filter((e) => e.levels.some((l) => levels.has(l)))
const elIds = new Set(elements.map((e) => e.id))
const elName = (id: string) => elements.find((e) => e.id === id)?.name ?? ''
const noted = (s: GameState, key: string) => !!s.content.album[key]

export const ALBUM: AlbumPage[] = [
  {
    id: 'souvenirs', name: 'Vitrine des souvenirs', found: hasSouvenir,
    note: `Certaines décisions laissent un objet au parc. Chacun attire ${SOUVENIR_DEMAND} % de visiteurs en plus, pour toujours.`,
    items: SOUVENIRS.filter((x) => !x.world || x.world.includes(WORLD_ID)).map((x) => ({ key: x.from, name: x.name, img: 'souvenirs/' + x.img, hint: x.hint })),
  },
  {
    id: 'elements', name: 'Éléments de piste', found: noted,
    items: elements.map((e) => ({ key: 'el-' + e.id, name: e.name, img: e.id, hint: e.parkLevel ? `Niveau ${e.parkLevel}` : 'À poser sur une piste' })),
  },
  {
    id: 'batiments', name: 'Bâtiments', found: noted,
    items: CONSTRUCTIBLES.map((b) => ({ key: 'ba-' + b.id, name: b.name, img: 'b:' + b.id, hint: `Niveau ${b.build.level}` })),
  },
  {
    id: 'combos', name: 'Combos', found: noted,
    // un combo se devine : on donne le premier élément, pas le second
    items: COMBOS.filter((c) => c.a.some((x) => elIds.has(x)) && c.b.some((x) => elIds.has(x))).map((c) => {
      const first = c.a.find((x) => elIds.has(x))!
      return { key: 'co-' + c.name, name: c.name, img: first, hint: `Commence par : ${elName(first).toLowerCase()}` }
    }),
  },
  {
    id: 'stars', name: 'Riders stars', found: (s, k) => !!s.stars[k],
    items: STARS.map((st) => ({ key: st.id, name: st.name, img: st.file.replace('.png', ''), hint: 'Attends sa visite' })),
  },
  {
    id: 'evenements', name: 'Événements', found: (s, k) => s.content.seen[k] !== undefined,
    items: EVENTS.filter((e) => !e.world || e.world.includes(WORLD_ID)).map((e) => ({ key: 'ev-' + e.id, name: e.name, img: e.scene ? 'histoires/' + e.scene : 'ico-' + (e.icon ?? 'calendrier'), hint: 'Pas encore vécu' })),
  },
  {
    // sans les suites ni les histoires qu'un choix ou une construction peut faire manquer pour toujours
    id: 'histoires', name: 'Histoires du parc', found: (s, k) => s.content.seen[k] !== undefined,
    items: DILEMMAS.filter((d) => !d.followUp && !d.missing && (!d.world || d.world.includes(WORLD_ID))).map((d) => ({ key: d.id, name: d.title, img: d.img, hint: 'Pas encore vécue' })),
  },
]

/** Note ce qui est posé et construit en ce moment : reste acquis même après un remplacement ou un nouveau parc. */
export function noteAlbum(s: GameState) {
  const a = s.content.album
  for (const p of PISTES) {
    for (const el of s.pistes[p.id].slots) if (el) a['el-' + el] = true
    for (const c of pisteCombos(s, p.id)) a['co-' + c.name] = true
  }
  for (const b of CONSTRUCTIBLES) if (isBuilt(s, b.id)) a['ba-' + b.id] = true
}

export const ALBUM_GEMS = [5, 10, 15, 40] // récompenses au quart, à la moitié, aux trois quarts et à la page complète
export const pageCount = (s: GameState, p: AlbumPage) => p.items.filter((i) => p.found(s, i.key)).length
/** Nombre de quarts atteints (0 à 4). */
const quarters = (s: GameState, p: AlbumPage) => Math.floor((pageCount(s, p) / p.items.length) * 4)
export const albumReady = (s: GameState, p: AlbumPage) => (s.content.albumClaimed[p.id] ?? 0) < quarters(s, p)
export const albumsReady = (s: GameState) => ALBUM.filter((p) => albumReady(s, p)).length
export const nextGems = (s: GameState, p: AlbumPage) => ALBUM_GEMS[s.content.albumClaimed[p.id] ?? 0] as number | undefined
export const nextGoal = (s: GameState, p: AlbumPage) => Math.ceil((p.items.length * ((s.content.albumClaimed[p.id] ?? 0) + 1)) / 4)
export function claimAlbum(s: GameState, id: string): number {
  const p = ALBUM.find((x) => x.id === id)
  if (!p || !albumReady(s, p)) return 0
  const gems = nextGems(s, p)!
  s.content.albumClaimed[id] = (s.content.albumClaimed[id] ?? 0) + 1
  s.gems += gems
  return gems
}
