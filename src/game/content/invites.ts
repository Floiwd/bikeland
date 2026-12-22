// Les invitations : quand un bâtiment ouvre, une phrase dit ce qu'on peut y jouer. Et un matin, une seule fois, pour ceux qui n'y ont jamais joué.
import type { BuildingId } from '../data'
import { isBuilt } from '../sim'
import type { GameState } from '../state'

/** `day` : le compteur du dernier jour joué ; `line` : l'invitation. Toute activité de bâtiment doit y être. `here` : ne se joue que sur la fiche. */
export const INVITES: Partial<Record<BuildingId, { day: string; title: string; line: string; here?: true }>> = {
  atelier: { day: 'diagnostic-jour', title: 'Trois vélos font du bruit', line: 'Édouard te prête son tabouret : chaque jour, trois pannes à deviner.' },
  snack: { day: 'coup-de-feu-jour', title: 'Momo cherche un coup de main', line: 'À midi, trois commandes à servir de tête. Momo a perdu son carnet.' },
  secours: { day: 'secours-jour', title: 'Un pansement, vite', line: 'Trois bobos par jour, et les vrais bons gestes à trouver.' },
  photo: { day: 'cliche-jour', title: 'Irma te tend l’appareil', line: 'Chaque jour, un sujet à trouver et à cadrer. Irma juge en silence.' },
  lavage: { day: 'boue-jour', title: 'Il y a quelque chose dessous', line: 'Frotte la boue du doigt et devine l’objet. Colette fournit le seau.' },
  musee: { day: 'frise-jour', title: 'Trois dates en désordre', line: 'Théodule a fait tomber sa frise. Trois dates par jour à remettre en place.' },
  pumptrack: { day: 'pump-jour', title: 'Pousse, ne pédale pas', line: 'Chaque jour, un élève à guider en rythme, de creux en creux.' },
  airbag: { day: 'saut-jour', title: 'Yolande a taillé son crayon', line: 'Trois sauts à guider du doigt, et un cri à noter de un à dix.' },
  scene: { day: 'rappel-jour', title: 'Il manque un musicien', line: 'Un groupe joue, tu répètes, et la phrase s’allonge. Quatre instruments.' },
  parcenfants: { day: 'rangement-jour', title: 'Le coffre à jouets a cédé', line: 'Huit objets à retrouver dans l’herbe avant le goûter. Marius compte sur toi.' },
  tyrolienne: { day: 'colis-jour', title: 'Du courrier par les airs', line: 'Cinq colis à lâcher du câble, sur le bon toit. Attention au vent.' },
  resto: { day: 'table-jour', title: 'Gontran a perdu son plan de table', line: 'Cinq stars à asseoir, cinq vœux à respecter, et une seule nappe propre.', here: true },
  camping: { day: 'camp-jour', title: 'Aristide a un pré vide', line: 'Une tente à côté de chaque lanterne, sans qu’elles se touchent. Tu plantes ?', here: true },
  hebergement: { day: 'coffre-jour', title: 'Un coffre fermé, et pas de code', line: 'Archibald a racheté douze coffres. Quatre dessins à trouver, sans perceuse.', here: true },
  spa: { day: 'casier-jour', title: 'Pagaille silencieuse au spa', line: 'Douze casiers, six paires à retrouver de mémoire. Ondine compte sur toi.', here: true },
  solaire: { day: 'panneau-jour', title: 'Des panneaux regardent leurs pieds', line: 'Neuf panneaux à remettre au soleil. Chacun entraîne ses voisins, comme partout.', here: true },
  piquenique: { day: 'bancale-jour', title: 'La table penche encore', line: 'Un accordéon à gauche, un fromage à droite. À toi de trouver l’équilibre.', here: true },
  bureau: { day: 'dossier-jour', title: 'La photocopieuse a encore frappé', line: 'Les lettres sont là, l’ordre non. Trois mots du métier à retrouver.', here: true },
  glacier: { day: 'parfum-jour', title: 'Luigi cherche un parfum', line: 'Quelqu’un a une envie très précise. Trois couches à choisir, un cornet.', here: true },
  observatoire: { day: 'ciel-jour', title: 'Aïssatou ouvre la coupole', line: 'Une vraie constellation à retrouver, étoile par étoile.' },
}
const key = (id: string) => 'invite:' + id
const known = (s: GameState, id: BuildingId) => s.content.counters[key(id)] > 0
/** À la première ouverture : la phrase à ajouter à l'annonce, ou rien. */
export function invitation(s: GameState, id: BuildingId): string {
  const x = INVITES[id]
  if (!x || known(s, id)) return ''
  s.content.counters[key(id)] = 1
  return ` ${x.line} Touche le bâtiment pour jouer.`
}
/** Le matin : au plus une invitation, pour un bâtiment ouvert depuis longtemps où l'on n'a jamais joué. */
export function invitePlay(s: GameState) {
  const id = (Object.keys(INVITES) as BuildingId[]).find((b) => isBuilt(s, b) && !known(s, b) && !Number.isFinite(s.content.counters[INVITES[b]!.day]))
  if (!id) return
  const { title, line, here } = INVITES[id]!
  s.content.counters[key(id)] = 1
  s.news.push({ title, text: `${line} Touche le bâtiment${here ? ' pour jouer' : ', ou passe par Gestion, onglet Vie'}.`, img: 'b:' + id })
}
