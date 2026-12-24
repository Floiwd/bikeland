// Écriteaux de la carte (noms des bâtiments, prix des terrains, panneaux de piste) :
// ils gardent une taille lisible quand on dézoome, et le moins important s'efface si deux se touchent.

/** Taille d'écriture sur la carte, et taille minimale visée à l'écran, en pixels. */
const FONT = 12, READABLE = 11, MAX = 2.2

/** Agrandissement à donner à un écriteau pour ce zoom : 1 dès qu'il se lit tout seul. */
export const tagScale = (zoom: number, font = FONT) => Math.max(1, Math.min(MAX, READABLE / (font * zoom)))

export interface Tag {
  x: number
  y: number
  /** encombrement à l'échelle 1, autour de (x, y) */
  w: number
  top: number
  bottom: number
  /** 0 passe devant tout le reste */
  rank: number
  scale: (k: number) => void
  show: (on: boolean) => void
}

/** Ceux qui restent affichés à cette échelle, les plus importants d'abord. */
export function visibleTags<T extends Pick<Tag, 'x' | 'y' | 'w' | 'top' | 'bottom' | 'rank'>>(tags: T[], k: number): Set<T> {
  const kept: T[] = []
  for (const a of [...tags].sort((p, q) => p.rank - q.rank)) {
    const free = kept.every((b) => Math.abs(a.x - b.x) * 2 >= (a.w + b.w) * k || a.y + a.top * k >= b.y + b.bottom * k || b.y + b.top * k >= a.y + a.bottom * k)
    if (free) kept.push(a)
  }
  return new Set(kept)
}

export function createTags() {
  let tags: (Tag & { group: string })[] = []
  let last = 0
  return {
    /** À vider avant de redessiner un groupe. */
    clear(group: string) { tags = tags.filter((t) => t.group !== group); last = 0 },
    add(group: string, tag: Tag) { tags.push({ ...tag, group }); last = 0 },
    /** Ne recalcule que si le zoom ou les écriteaux ont changé. */
    update(zoom: number) {
      if (zoom === last) return
      last = zoom
      const k = tagScale(zoom)
      const on = visibleTags(tags, k)
      for (const t of tags) { t.scale(k); t.show(on.has(t)) }
    },
  }
}
