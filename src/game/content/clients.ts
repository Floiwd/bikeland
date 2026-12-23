// Le centième client, le millième… Chaque service garde le souvenir de quatre clients pas comme les autres.
import { BUILDINGS, REVENUE_BUILDINGS, WORLD_ID, type BuildingId } from '../data'
import type { GameState } from '../state'
import { CLIENTS_FAR } from './clientsFar'

export const CLIENT_AT = [100, 1000, 10000, 50000]
export const CLIENT_GEMS = [1, 2, 3, 6]
export const CLIENTS_ALPES: Partial<Record<BuildingId, [string, string, string, string]>> = {
  caisse: [
    'Le centième a demandé un reçu, puis l’a plié en avion. Il vole bien.',
    'La millième a payé en pièces de dix centimes. Personne n’a soupiré, sauf la caisse.',
    'Le dix millième voulait seulement demander l’heure. Il est resté la journée.',
    'La cinquante millième était déjà la centième. Elle a rapporté l’avion.',
  ],
  cafe: [
    'La centième a commandé un café « comme à la maison ». On a mis la radio trop fort.',
    'Le millième a lu l’avenir dans sa mousse. Elle prévoyait une deuxième tasse.',
    'Le dix millième s’est endormi avant la première gorgée. On l’a réveillé avec un croissant.',
    'La cinquante millième a offert une tournée. Il y avait cent douze personnes. Elle a gardé le sourire.',
  ],
  location: [
    'Le centième a rendu le vélo en lui disant au revoir. Le vélo a basculé un peu.',
    'La millième avait oublié comment on freine. Elle s’en est souvenue au bon moment.',
    'Le dix millième a loué un tandem pour lui tout seul. Il voulait de la place.',
    'La cinquante millième a demandé le même vélo que sa mère. On l’avait encore.',
  ],
  snack: [
    'Le centième a tout pris, sauf les cornichons. Les cornichons ont compris.',
    'La millième a trempé une frite dans sa glace. Depuis, c’est à la carte.',
    'Le dix millième a mangé debout, à cloche-pied, pour un pari. Il a gagné un burger.',
    'La cinquante millième a demandé la recette de la sauce. On lui a répondu par une autre question.',
  ],
  atelier: [
    'Le centième vélo avait une chaîne, deux pneus et trois propriétaires.',
    'Le millième est arrivé en morceaux dans un sac de sport. Il est reparti en roulant.',
    'Le dix millième n’avait rien. On l’a gardé en observation, pour rassurer sa cliente.',
    'Le cinquante millième était le tout premier de l’atelier. Il tenait encore. On s’est serré la pince.',
  ],
  boutique: [
    'Le centième cherchait des lacets. Il est reparti avec une tente.',
    'La millième a essayé onze maillots, et acheté celui qu’elle portait en entrant.',
    'Le dix millième a demandé s’il existait un miroir qui mincit. On a baissé la lumière.',
    'La cinquante millième a acheté la dernière casquette du présentoir. Le présentoir l’a suivie.',
  ],
  hebergement: [
    'Au centième dormeur, on a compris d’où venait le bruit : il chantait.',
    'La millième a fait son lit, puis celui des voisins, puis la réception.',
    'Le dix millième a laissé ses pantoufles. Il dit que c’est pour marquer sa place.',
    'La cinquante millième est venue pour une nuit. Elle connaît maintenant le facteur.',
  ],
  ecole: [
    'Le centième élève a demandé si les virages étaient obligatoires.',
    'La millième a appris en une heure. Elle a aussi appris à son moniteur à siffler.',
    'Le dix millième avait quatre-vingt-un ans et un casque neuf. Il a voulu une image, comme les petits.',
    'La cinquante millième est la fille du centième. Elle, elle demande plus de virages.',
  ],
  lavage: [
    'Le centième vélo était vert. On a d’abord cru que c’était de la mousse.',
    'Le millième a rendu l’eau si brune qu’un monsieur a demandé un chocolat.',
    'Le dix millième est ressorti propre, et son rider aussi. Il ne s’était pas poussé.',
    'Au cinquante millième, on a retrouvé la bague d’une cliente et la patience d’un autre.',
  ],
  camping: [
    'Le centième campeur a planté la tente des voisins en quatre minutes, puis la sienne en deux heures.',
    'La millième a partagé son réchaud avec tout le rang. Le dîner a duré jusqu’au petit déjeuner.',
    'Le dix millième a retrouvé la sardine perdue par le centième. Les deux se sont écrit.',
    'La cinquante millième dort sans tente. Elle dit que le toit gâchait le plafond.',
  ],
  ebike: [
    'Le centième a doublé son moniteur dans la montée. Il s’est excusé en haut.',
    'La millième a regardé derrière elle pour voir qui poussait.',
    'Le dix millième a rapporté le vélo à plat. Il avait fait le tour de la vallée, par politesse.',
    'La cinquante millième a offert ses mollets à la science. La science a dit : « Pas mal, pour des mollets reposés. »',
  ],
  glacier: [
    'Le centième a choisi très vite, puis regretté très longtemps. On lui a fait goûter l’autre.',
    'La millième glace est tombée. La mille et unième a été offerte. Le chien confirme les deux.',
    'Le dix millième a demandé une boule chaude. On y travaille.',
    'La cinquante millième a partagé son cornet avec quelqu’un. Ils ont pris deux cuillères et un rendez-vous.',
  ],
  photo: [
    'Le centième avait les yeux fermés. Il l’a encadrée. Il se trouve paisible.',
    'La millième photo montre un nuage. Le rider jure qu’il était dessous.',
    'Le dix millième a souri avant, pendant et après le saut. Même l’atterrissage n’a rien pu y faire.',
    'La cinquante millième est floue, penchée et mal cadrée. C’est celle que tout le monde veut.',
  ],
  musee: [
    'Le centième visiteur a reconnu son propre vélo d’enfance. On a baissé la voix.',
    'La millième a demandé où étaient les dinosaures. On lui a montré le grand bi.',
    'Le dix millième a corrigé une étiquette. Il avait raison. Il a maintenant son nom dessus.',
    'La cinquante millième est venue avec un tournevis, « au cas où ». Le vélo de 1890 roule de nouveau.',
  ],
  resto: [
    'Le centième a demandé le plat du jour. On lui a demandé quel jour.',
    'La millième a saucé son assiette, celle du voisin, et félicité les deux.',
    'Le dix millième a renvoyé son plat en cuisine, avec un mot : « Encore. »',
    'La cinquante millième a commandé tout en français, sauf le dessert. Le dessert, elle l’a montré du doigt.',
  ],
  tyrolienne: [
    'Le centième a crié avant le départ, pour s’en débarrasser.',
    'La millième a fait la traversée en lisant. Elle a tourné la page au milieu.',
    'Le dix millième a perdu une chaussure. Elle est arrivée la première.',
    'La cinquante millième a demandé un aller-retour. On lui a montré le sentier.',
  ],
  spa: [
    'La centième est entrée raide comme un cadre. On l’a repliée pour la sortie.',
    'Le millième a ronflé dans le hammam. La vapeur suivait le rythme.',
    'La dix millième a gardé ses gants de vélo. Elle a dit : « Ils sont fatigués aussi. »',
    'Le cinquante millième est ressorti sans savoir quel jour on était. On ne lui a pas dit.',
  ],
  observatoire: [
    'La centième a fait un vœu sur un avion. Il s’est réalisé quand même.',
    'Le millième a vu Saturne et a chuchoté « bravo ».',
    'La dix millième a compté les étoiles jusqu’à quatre cents, puis elle a offert les autres.',
    'Le cinquante millième a demandé si, là-haut, quelqu’un nous regardait. On a tous fait coucou.',
  ],
}
/** Ceux de la montagne où l'on joue. */
export const CLIENTS = WORLD_ID === 'alpes' ? CLIENTS_ALPES : CLIENTS_FAR[WORLD_ID]
const num = (s: GameState, key: string) => {
  const v = s.content.counters[key]
  return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0
}
export const clientsKey = (id: BuildingId) => 'clients:' + id // compté dans sim.ts, à chaque vente
export const clientsOf = (s: GameState, id: BuildingId) => num(s, clientsKey(id))
export const clientTier = (s: GameState, id: BuildingId) => Math.min(CLIENT_AT.length, num(s, 'client-n:' + id))
/** Un client mémorable par jour, à tour de rôle parmi ceux déjà passés, et le prochain attendu. */
export function clientBook(s: GameState, id: BuildingId) {
  const list = CLIENTS[id]
  if (!list) return null
  const tier = clientTier(s, id)
  const day = Math.max(0, Math.floor(s.totalDays) || 0)
  return { total: clientsOf(s, id), text: tier ? list[day % tier] : '', next: CLIENT_AT[tier] ?? 0, gems: CLIENT_GEMS[tier] ?? 0 }
}
export const clientsRemembered = (s: GameState) => REVENUE_BUILDINGS.reduce((n, b) => n + clientTier(s, b), 0)
/** Le soir : deux annonces au plus, pour ne pas noyer le reste ; les autres attendent le lendemain. */
export function rememberClients(s: GameState) {
  let left = 2
  for (const id of REVENUE_BUILDINGS) {
    const tier = clientTier(s, id), list = CLIENTS[id]
    if (!left || !list || tier >= CLIENT_AT.length || clientsOf(s, id) < CLIENT_AT[tier]) continue
    left--
    s.content.counters['client-n:' + id] = tier + 1
    s.gems += CLIENT_GEMS[tier]
    s.news.push({ title: `${BUILDINGS[id].name} : client n° ${CLIENT_AT[tier].toLocaleString('fr-FR')}`, text: `${list[tier]} +${CLIENT_GEMS[tier]} gemme${CLIENT_GEMS[tier] > 1 ? 's' : ''}.`, img: 'b:' + id, minor: true })
  }
}
