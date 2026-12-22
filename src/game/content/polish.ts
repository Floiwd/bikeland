// Dernière relecture d'un texte assemblé à partir de morceaux : l'élision devant un nom propre et les guillemets l'un dans l'autre.
/** Les prénoms du jeu dont le h ne s'entend pas : « d’Hippolyte », mais « de Hina » reste tel quel. */
const MUTE_H = 'Hippolyte|Huguette|Hugo|Honoré|Hortense|Henri|Hélène'
const ELISION = new RegExp(`(^|[^\\p{L}])([Dd]|[Qq]u|[Jj]usqu)e (?=[AEIOUÉÈÊÎÔ]\\p{Ll}|(?:${MUTE_H})(?!\\p{L}))`, 'gu')

export function polish(t: string): string {
  return nest(t.replace(ELISION, '$1$2’'))
}
/** « a « b » c » devient « a “b” c ». Un texte mal équilibré n'est pas touché. */
function nest(t: string): string {
  if (t.indexOf('«') === t.lastIndexOf('«')) return t
  let depth = 0
  const out = t.replace(/«[ \u00a0]?|[ \u00a0]?»/g, (m) => {
    if (m[0] === '«') return ++depth > 1 ? '“' : m
    return depth-- > 1 ? '”' : m
  })
  return depth === 0 ? out : t
}
