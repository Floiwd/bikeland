// Podiums : une scène par format de course, et la photo à garder dans l'album.
import { WORLD_ID, type WorldId } from '../data'
import type { GameState } from '../state'

/** La grande classique a sa propre photo sur chaque montagne. */
const CLASSIC_NOTE: Record<WorldId, string> = {
  alpes: 'La cloche du village a sonné si longtemps que le curé est venu vérifier s’il y avait un mariage.',
  canyon: 'Le chapeau du vainqueur est resté coincé sur son casque. Il assure que c’est voulu.',
  ile: 'Photo prise juste avant le plongeon. Le vélo a été repêché, la coupe aussi.',
}
/** Légende de la photo, dans l'album. */
export const PODIUM_NOTES: Record<string, string> = {
  descente: 'Trois casques, deux bouteilles, et un photographe trempé qui n’a pas vu la troisième.',
  slopestyle: 'Le vainqueur a tenu quarante secondes sur les mains. Les juges ont ajouté un demi-point, par politesse.',
  enduro: 'Personne ne souriait avant qu’on leur dise que c’était fini. La roue n’a pas pu être sauvée.',
  xc: 'La dame aux oranges n’est dans aucune organisation. Elle vient, elle épluche, elle repart.',
  nocturne: 'La photo devait être prise sans flash. Les papillons, eux, étaient prévus nulle part.',
  fourcross: 'Un podium à trois places, quatre coureurs. Personne n’a voulu descendre, alors personne n’est descendu.',
  relais: 'Le bidon sert de témoin, puis de trophée. Il y restait un fond de sirop, partagé en six.',
  classique: CLASSIC_NOTE[WORLD_ID],
  eliminatoire: 'Seul sur le podium, face à toute la buvette. Il a surtout demandé s’il restait des frites.',
  epoque: 'Les moustaches ne sont pas réglementaires. Elles sont vivement conseillées.',
  duo: 'Le trophée pèse quatre kilos, l’enfant dix-neuf. Il a refusé toute assistance.',
  gadoue: 'Les noms ont été ajoutés après lavage. Il a fallu corriger deux fois.',
  chaudfroid: 'Le vainqueur a ri, pleuré, puis demandé un café glacé et un café chaud.',
  refrain: 'Le photographe a pris la même photo sept fois. Pour une fois, c’était dans le thème.',
}
/** Les deux derniers formats empruntent une scène existante. */
const BORROWED: Record<string, string> = { chaudfroid: 'histoires/victoire', refrain: 'histoires/casques-or' }
export const podiumImg = (format: string) => BORROWED[format] ?? 'histoires/podium-' + format + (format === 'classique' ? '-' + WORLD_ID : '')
export const notePodium = (s: GameState, format: string) => { s.content.counters['podium:' + format] = podiums(s, format) + 1 }
/** Nombre de podiums de ce format au parc. */
export const podiums = (s: GameState, format: string) => {
  const n = s.content.counters['podium:' + format]
  return Number.isFinite(n) ? n : 0
}
