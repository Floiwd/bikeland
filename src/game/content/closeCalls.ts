// Le diagnostic corsé : pour chaque panne, deux autres qui lui ressemblent mais que la plainte écarte. Toute nouvelle panne doit y être (testé).
export const CLOSE_CALLS: Record<string, [string, string]> = {
  chaine: ['galet', 'gaine'], purge: ['etrier', 'plaquettes'], disque: ['etrier', 'gras'], direction: ['potence', 'poignee'], plaquettes: ['gras', 'rodage'],
  patte: ['gaine', 'maillon'], pincement: ['epine', 'valve'], epine: ['pincement', 'surgonfle'], preventif: ['claquepneu', 'valve'], rayon: ['moyeu', 'disque'],
  fourche: ['jointfourche', 'talonne'], detente: ['talonne', 'bielle'], boitier: ['selle', 'galet'], selle: ['nezselle', 'boitier'], indexation: ['butee', 'plateau'],
  butee: ['indexation', 'maillon'], gras: ['rodage', 'disque'], chaineseche: ['galet', 'maillon'], tigetele: ['nezselle', 'selle'], moyeu: ['axe', 'rayon'],
  rouelibre: ['chaine', 'boitier'], etrier: ['disque', 'gras'], pneuusure: ['surgonfle', 'detente'], surgonfle: ['pneuusure', 'detente'], pedale: ['manivelle', 'boitier'],
  manivelle: ['pedale', 'boitier'], galet: ['rouelibre', 'selle'], jointfourche: ['purge', 'fourche'], potence: ['direction', 'cintre'], bielle: ['detente', 'talonne'],
  glacage: ['rodage', 'disque'], rodage: ['glacage', 'etrier'], liquide: ['plaquettes', 'etrier'], talonne: ['detente', 'bielle'], claquepneu: ['epine', 'pincement'],
  valve: ['epine', 'pincement'], maillon: ['chaine', 'indexation'], plateau: ['chaine', 'galet'], batterie: ['aimant', 'gaine'], aimant: ['batterie', 'rouelibre'],
  axe: ['moyeu', 'rayon'], cintre: ['potence', 'direction'], nezselle: ['tigetele', 'selle'], gaine: ['indexation', 'patte'], poignee: ['cintre', 'gaine'],
}
