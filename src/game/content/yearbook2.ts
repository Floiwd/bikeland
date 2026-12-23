// Les titres du livre du parc et le nom de sa cérémonie : une saison qui ressemble à une autre n'en reprend pas le titre.
/** Par genre de saison, dans l'ordre où ils servent. */
export const SEASON_TITLES: Record<'equipe' | 'records' | 'grandi' | 'courses' | 'choix' | 'debut' | 'calme', string[]> = {
  equipe: ['La saison de l’équipe', 'La saison des maillots assortis', 'L’année où l’équipe a pris la grande table', 'La saison des coudes serrés', 'Tous pour un vélo'],
  records: ['La saison des records', 'L’année où le chrono a eu chaud', 'La saison des secondes en moins', 'Plus vite que l’an dernier', 'La saison où l’on a changé les plaques'],
  grandi: ['La saison où tout a grandi', 'L’année où il a fallu des chaises', 'La saison du deuxième parking', 'Du monde, et encore du monde', 'La saison où l’on s’est compté deux fois'],
  courses: ['La saison des dossards', 'L’année des épingles à nourrice', 'La saison des lignes d’arrivée', 'Trois, deux, un, toute l’année', 'La saison qui sentait le podium'],
  choix: ['La saison où il a fallu trancher', 'La saison des grandes questions', 'L’année des oui, des non et des peut-être', 'La saison du dernier mot', 'L’année où l’on a tiré à pile ou face, une fois'],
  debut: ['Là où tout a commencé'],
  calme: ['Une saison de plus, et pas une de trop', 'Une saison bien rangée', 'L’année où le banc a servi', 'Rien à signaler, sauf le bonheur', 'Une saison à garder dans la poche'],
}
/** L'annonce de la cérémonie, une saison après l'autre. */
export const CEREMONIES = ['Les Casques d’or', 'Les Casques d’or, tapis compris', 'Silence, on remet les Casques d’or', 'Les Casques d’or sont tombés', 'Casques d’or : les noms sont connus', 'Une soirée, quatre Casques d’or']
