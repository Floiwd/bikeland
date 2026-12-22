// Finesse du dessin : si le téléphone ne suit pas, on affiche un peu moins de points plutôt que de saccader.
const SLOW = 21 // ms par image : en dessous de ~48 images par seconde
const STEPS = [1, 0.8, 0.65]

/** Mesure le temps entre les images par tranches de 2 s et choisit la finesse. */
export class Quality {
  private step = 0
  private sum = 0
  private n = 0
  private slow = 0
  private before = 0
  private settled = false

  constructor(private apply: (ratio: number) => void) {}

  frame(ms: number) {
    if (this.settled || ms > 250) return // retour d'arrière-plan, chargement : ne compte pas
    this.sum += ms
    if (++this.n, this.sum < 2000) return
    const avg = this.sum / this.n
    this.sum = this.n = 0
    if (this.before) {
      // l'étape précédente n'a rien changé (mode économie d'énergie à 30 images par seconde) : on rend la netteté
      if (avg > this.before * 0.9) { this.step--; this.apply(STEPS[this.step]); this.settled = true; return }
      this.before = 0
    }
    this.slow = avg > SLOW ? this.slow + 1 : 0
    if (this.slow < 2) return
    this.slow = 0
    if (this.step === STEPS.length - 1) { this.settled = true; return }
    this.before = avg
    this.apply(STEPS[++this.step])
  }
}
