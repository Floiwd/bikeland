// Les campagnes de pub : chacune a son idée, son affiche, son slogan, et ce qu'on en raconte pendant qu'elle court.
import { WORLD_ID, type WorldId } from '../data'
import type { GameState } from '../state'

export interface Campaign { name: string; slogan: string; img: string; heard: [string, string, string] }
export const CAMPAIGNS: Record<WorldId, Campaign[]> = {
  alpes: [
    { name: 'La grande palissade', slogan: 'Montez. Le reste descend tout seul.', img: 'histoires/fresque', heard: ['Le facteur a fait un détour pour la voir. Il l’appelle déjà « le tableau ».', 'Quelqu’un a ajouté une moustache à l’oiseau. On la garde.', 'Un couple s’est donné rendez-vous devant. Ils sont venus rouler ensemble.'] },
    { name: 'L’égérie à cornes', slogan: 'Elle, elle reste. Et vous ?', img: 'histoires/vache', heard: ['La vache reçoit du courrier. Elle mange les enveloppes.', 'Le fermier demande si elle doit se faire un nom de scène.', 'Trois enfants sont venus pour la vache. Ils sont repartis avec un vélo.'] },
    { name: 'La tournée du bus', slogan: 'On vous emmène. On vous ramène, si vous voulez.', img: 'histoires/car', heard: ['Le bus est rentré avec deux passagers de plus qu’au départ. Personne ne se plaint.', 'À l’arrière du bus, on chante. Le chauffeur a appris la deuxième voix.', 'Un village entier attendait à l’arrêt. Il n’y avait pas d’arrêt.'] },
    { name: 'La journée en tutu', slogan: 'Le ridicule n’a jamais freiné personne.', img: 'histoires/tutu', heard: ['La mercerie n’a plus de tulle. Elle réclame un pourcentage.', 'Une banane a doublé une abeille dans le troisième virage. Tout est filmé.', 'Un notaire est venu en girafe. Il reviendra en notaire, dit-il, mais plus tard.'] },
    { name: 'La photo ratée', slogan: 'Ici, même les chutes sont belles.', img: 'histoires/photochute', heard: ['Le monsieur de la photo signe des autographes. De la main gauche.', 'Quelqu’un a demandé la même, en poster. Pour sa salle d’attente.', 'Des riders essaient de refaire la chute exacte. On leur a demandé d’arrêter.'] },
    { name: 'Le petit film', slogan: 'Moteur. Enfin, non : pédales.', img: 'histoires/tournage', heard: ['Le film passe avant les séances au village. On applaudit la bande-annonce.', 'Un figurant se reconnaît de dos. Il a invité toute sa famille.', 'La réalisatrice veut une suite. Elle veut aussi un café.'] },
  ],
  canyon: [
    { name: 'Radio Désert', slogan: 'Vous nous entendez ? Alors vous êtes presque arrivés.', img: 'histoires/radio', heard: ['L’annonce passe entre la météo et une chanson triste. La chanson est moins triste.', 'Un routier a klaxonné le slogan. En morse, paraît-il.', 'Quelqu’un a appelé la radio pour dire qu’il était perdu, et très content.'] },
    { name: 'Le ciel est à nous', slogan: 'Levez les yeux. Puis regardez la piste.', img: 'histoires/montgolfieres', heard: ['Un ballon a atterri sur le parking. Il a payé sa place.', 'Des gens suivent les ballons en voiture depuis deux jours. Ils viennent d’arriver.', 'Le pilote lâche des prospectus. Un vautour en collectionne.'] },
    { name: 'L’enseigne du motel', slogan: 'Prochaine sortie : la meilleure.', img: 'histoires/motel', heard: ['La flèche montre le parc, le hibou montre l’heure.', 'Le motel affiche complet. Le hibou aussi.', 'Des touristes photographient l’enseigne, puis suivent la flèche. Elle fait son métier.'] },
    { name: 'L’étalon', slogan: 'Vous n’en avez qu’un ? Nous louons les autres.', img: 'histoires/mustang', heard: ['Le mustang a refusé de poser. La photo est donc très naturelle.', 'Quelqu’un est venu avec une selle. On lui a expliqué, doucement.', 'Il passe chaque matin devant sa propre affiche. Il ralentit un peu.'] },
    { name: 'Le désert en fleurs', slogan: 'Dix jours par an. Dépêchez-vous lentement.', img: 'histoires/desert', heard: ['Une fleuriste a fait quatre heures de route pour regarder sans cueillir.', 'Les riders freinent pour les fleurs. Les fleurs sont flattées.', 'Une abeille a suivi l’affiche jusqu’au village.'] },
    { name: 'La Voie lactée', slogan: 'Venez pour les pistes. Restez pour le plafond.', img: 'histoires/telescope', heard: ['Un astronome a réservé. Il demande si le vélo est obligatoire.', 'On nous a écrit de très loin, d’une ville où l’on ne voit plus les étoiles.', 'Un enfant a compté jusqu’à neuf cents. Il revient demain pour la suite.'] },
  ],
  ile: [
    { name: 'La criée du port', slogan: 'Vélos frais du jour.', img: 'histoires/bateau', heard: ['Le poissonnier crie notre slogan entre deux daurades. Il vend mieux les deux.', 'Des vélos sont arrivés par le bateau du matin, et leurs propriétaires par celui du soir.', 'Un marin a demandé si nos pistes tanguaient. On a dit : « Seulement la noire. »'] },
    { name: 'La bouteille à la mer', slogan: 'Si vous lisez ceci, venez.', img: 'histoires/bouteille', heard: ['Une bouteille est revenue avec une réponse : « J’arrive. »', 'Deux bouteilles se sont retrouvées sur la même plage. Leurs lecteurs aussi.', 'Un phare a répondu. C’est la première fois qu’il écrit.'] },
    { name: 'Les lanternes', slogan: 'Suivez la lumière. L’autre, c’est le volcan.', img: 'histoires/lanternes', heard: ['Vues du large, les lanternes ont fait changer de cap un voilier.', 'Le gardien du phare trouve la concurrence charmante.', 'Une mamie a compté les lanternes pour s’endormir. Elle est venue, plutôt.'] },
    { name: 'Le grand hamac', slogan: 'Se fatiguer ici, c’est déjà se reposer.', img: 'nuits/hamac', heard: ['On demande le modèle du hamac. On demande rarement le modèle du vélo.', 'Un client est venu pour le hamac. Il a fait une piste, par politesse, puis neuf.', 'Le hamac de l’affiche est réservé jusqu’à dimanche.'] },
    { name: 'La grande pirogue', slogan: 'Tout le monde pagaie. Après, tout le monde descend.', img: 'histoires/pirogue', heard: ['Douze riders ont essayé la pirogue. Onze préfèrent le vélo, un a disparu, très heureux.', 'On chante le slogan au rythme des pagaies. Il a gagné un couplet.', 'La pirogue a fait le tour de l’île avec l’affiche. Elle est rentrée sans.'] },
    { name: 'Le cocotier', slogan: 'Attention à la tête. Pour le reste, tout va bien.', img: 'histoires/cocotier', heard: ['Une noix est tombée juste à côté de l’affiche. Personne n’y croit.', 'Les casques se vendent très bien. L’affiche y est pour quelque chose.', 'Le cocotier a maintenant une corde et une file d’attente pour la photo.'] },
  ],
}
const num = (s: GameState, k: string) => (Number.isFinite(s.content.counters[k]) ? s.content.counters[k] : 0)
const at = (n: number) => { const l = CAMPAIGNS[WORLD_ID]; return l[((n % l.length) + l.length) % l.length] }
/** Celle qui partira au prochain achat. */
export const nextCampaign = (s: GameState) => at(num(s, 'campagnes'))
/** Celle qui court, si l'affluence en plus vient bien d'une campagne (une star peut aussi en amener). */
export const runningCampaign = (s: GameState) => (s.boost > 0 && num(s, 'campagnes') > 0 && s.totalDays < num(s, 'campagne-fin') ? at(num(s, 'campagnes') - 1) : null)
export const heardToday = (s: GameState, c: Campaign) => c.heard[Math.abs(s.totalDays) % c.heard.length]
/** Une campagne vient d'être achetée. */
export function launchCampaign(s: GameState) {
  const c = nextCampaign(s)
  s.content.counters.campagnes = num(s, 'campagnes') + 1
  s.content.counters['campagne-fin'] = s.totalDays + s.boost
  s.news.push({ title: c.name, text: `Sur les affiches : « ${c.slogan} »`, img: c.img })
}
