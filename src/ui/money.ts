/** Montant en euros ; à partir du million, format court : « 12,4 M€ ». Arrondi vers le bas, pour ne jamais promettre plus que la caisse. */
export const eur = (n: number) => {
  const a = Math.abs(n)
  if (a < 1e6) return `${Math.floor(n).toLocaleString('fr-FR')}\u00a0€`
  const [div, unit] = a < 1e9 ? [1e6, 'M€'] : [1e9, 'Md€']
  const v = n / div, k = Math.abs(v) < 100 ? 100 : 10
  return `${(Math.floor(v * k) / k).toLocaleString('fr-FR', { maximumFractionDigits: 2 })}\u00a0${unit}`
}
