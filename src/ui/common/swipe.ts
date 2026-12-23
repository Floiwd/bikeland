/** Glissement de côté : 1 = onglet suivant, -1 = précédent, 0 = défilement, hésitation ou geste « retour » d'iOS (parti du bord). */
export function swipeDir(startX: number, dx: number, dy: number, ms: number, width: number): -1 | 0 | 1 {
  if (startX < 24 || startX > width - 24) return 0
  if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy) * 2 || ms > 600) return 0
  return dx < 0 ? 1 : -1
}
