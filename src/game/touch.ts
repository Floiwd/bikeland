// Toucher la carte avec un doigt : on accepte d'appuyer un peu à côté, quel que soit le zoom.

export interface TouchTarget {
  x: number
  y: number
  /** demi-largeur et demi-hauteur de ce qui se voit, en unités de la carte */
  w: number
  h: number
  act: () => void
}

/** Pixels d'écran entre le doigt et le bord visible de la cible (0 : le doigt est dessus). */
export function gap(t: Pick<TouchTarget, 'x' | 'y' | 'w' | 'h'>, x: number, y: number, scale: number): number {
  const dx = x - t.x, dy = y - t.y
  const k = Math.hypot(dx / t.w, dy / t.h)
  return k <= 1 ? 0 : Math.hypot(dx, dy) * (1 - 1 / k) * scale
}

/** La cible la plus proche du doigt, à moins de `reach` pixels d'écran de son bord. */
export function nearest<T extends TouchTarget>(targets: T[], x: number, y: number, scale: number, reach: number): T | null {
  let best: T | null = null, bestGap = reach, bestDist = Infinity
  for (const t of targets) {
    const g = gap(t, x, y, scale), d = Math.hypot(x - t.x, y - t.y)
    if (g < bestGap || (g === bestGap && d < bestDist)) { best = t; bestGap = g; bestDist = d }
  }
  return best
}
