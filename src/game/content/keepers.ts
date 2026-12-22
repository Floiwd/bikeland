// Ceux qui s'occupent des lieux sans gérant. Ils n'encaissent rien, ne se forment pas, et avancent quand on améliore le bâtiment.
import type { BuildingId } from '../data'
import type { GameState } from '../state'
import { houseStage } from './houseNames'
import { KEEPER_DAYS } from './keepers2'

export interface Keeper { name: string; role: string; lines: [string, string, string, string] }
/** Une phrase par étape d'amélioration, comme les surnoms des bâtiments. */
export const KEEPERS: Partial<Record<BuildingId, Keeper>> = {
  navette: { name: 'Clotaire', role: 'au volant', lines: [
    'Je connais chaque trou de cette route. J’évite les grands, je salue les petits.',
    'Depuis qu’on a rajouté des sièges, j’ai rajouté des anecdotes.',
    'Un petit m’a demandé si j’étais pilote. J’ai mis la casquette. Je ne l’enlève plus.',
    'Quarante ans de route, et j’ai enfin raté un virage : il y avait un coucher de soleil. Tout le bus a dit merci.',
  ] },
  telesiege: { name: 'Marceline', role: 'au départ', lines: [
    'Genoux pliés, on s’assoit, on respire. Dans la vie aussi, ça marche.',
    'J’attrape les distraits par le sac à dos. J’en ai une très belle collection.',
    'Un couple s’est formé sur le siège 22. Je le fais briller le dimanche.',
    'Ils ont voulu me donner un bureau. J’ai répondu que le mien avait cent sièges, et la vue.',
  ] },
  teleski: { name: 'Ferdinand', role: 'à la perche', lines: [
    'On ne s’assoit pas dessus. Je le dis deux cents fois par jour. On s’assoit dessus.',
    'Je tends la perche. C’est mon métier, et mon caractère.',
    'Celle qui tombait toujours au troisième pylône est arrivée en haut. J’ai arrêté la machine pour applaudir.',
    'Une perche, c’est une main tendue avec un ressort. J’ai mis du temps à le formuler.',
  ] },
  telecabine: { name: 'Apolline', role: 'aux portes', lines: [
    'Attention à la fermeture. Attention à l’ouverture. Entre les deux, regardez dehors.',
    'J’ai compté : la montée dure exactement une chanson et demie.',
    'Une dame a fait six tours sans descendre. Elle apprenait le paysage par cœur, avant de déménager.',
    'La cabine 9 ne monte plus à vide. J’y ai mis une plante. Elle adore l’altitude.',
  ] },
  toilettes: { name: 'Paulette', role: 'aux clés', lines: [
    'On rit de mon métier jusqu’à midi. Après, on me cherche.',
    'J’ai mis des fleurs. On m’a dit : « Ici ? » Justement, ici.',
    'Quelqu’un a écrit « merci » sur le miroir, au savon. Je nettoie autour depuis trois semaines.',
    'Un guide nous a donné trois étoiles. J’ai fait encadrer la page, et je l’ai mise là où l’on a le temps de lire.',
  ] },
  secours: { name: 'Solange', role: 'aux pansements', lines: [
    'Montrez-moi où ça fait mal. Non, là, c’est votre fierté.',
    'Le pansement avec les dinosaures guérit deux fois plus vite. J’ai des chiffres.',
    'Un grand costaud m’a serré la main tout le long. C’était pour une écharde. Je n’ai rien dit à personne, sauf à vous.',
    'La journée sans un seul blessé, j’en rêvais. Elle est venue. Je me suis ennuyée comme jamais, et j’étais heureuse.',
  ] },
  pumptrack: { name: 'Lino', role: 'au balai', lines: [
    'On ne pédale pas, on pompe. Répétez. Voilà, vous pédalez encore.',
    'Je balaie à cinq heures. À cinq heures dix, il y a déjà une trace. Toute petite.',
    'Les grands apprennent ici ce que les petits savent. Ça fait des conversations.',
    'Je l’ai fait en entier sans un coup de pédale, un soir. Un hérisson peut témoigner.',
  ] },
  bureau: { name: 'Eugénie', role: 'aux dossiers', lines: [
    'J’ai deux piles : « urgent » et « très urgent ». Celle du milieu, c’est mon sandwich.',
    'J’ai retrouvé le contrat de 1987. Il était sous la plante. La plante a tout lu.',
    'Quelqu’un m’a demandé à quoi je servais. J’ai pris un jour de congé. On ne me l’a plus demandé.',
    'Tout est classé. Je suis restée là, à regarder les étagères. J’ai pleuré un peu, par ordre alphabétique.',
  ] },
  parking2: { name: 'Gilbert', role: 'aux grands gestes', lines: [
    'Encore, encore, encore, stop. Voilà. C’est tout, et c’est un art.',
    'J’ai fait garer un camping-car entre deux arbres. Il a fallu le consoler après. Le conducteur, pas l’arbre.',
    'Je reconnais les gens à leur créneau. Je n’en parle jamais.',
    'Le parking était plein, droit, parfait. Je suis monté sur le talus pour le voir. Puis quelqu’un est parti.',
  ] },
  solaire: { name: 'Nestor', role: 'aux panneaux', lines: [
    'Mon patron se lève à l’est. Il n’a jamais été en retard.',
    'Je passe le chiffon à l’aube. C’est comme faire les vitres du ciel.',
    'Un nuage est resté trois heures. Je lui ai parlé. Il avait ses raisons.',
    'Le café, la musique, les lampes du soir : tout ça, c’est de l’après-midi mis de côté.',
  ] },
  piquenique: { name: 'Suzette', role: 'aux tables', lines: [
    'Je ne surveille pas les pique-niques. Je les admire, de près.',
    'J’ai ajouté une table bancale. Les gens se penchent, se parlent, et finissent par la caler ensemble.',
    'On m’invite toujours pour « un petit bout ». Je n’ai pas fait de courses depuis avril.',
    'Une famille a gravé quatre prénoms sous la table 3. L’année d’après, un cinquième, tout petit.',
  ] },
  parcenfants: { name: 'Marius', role: 'à la cabane', lines: [
    'Je suis le seul adulte admis. J’ai passé un examen. Il y avait des grimaces.',
    'On m’a nommé dragon, ce matin. Hier, j’étais une porte. Je progresse.',
    'Un grand de douze ans est revenu voir « si c’était toujours aussi haut ». Il a monté l’échelle quand même.',
    'Ils ont voté. Je suis président à vie, jusqu’au goûter.',
  ] },
  airbag: { name: 'Yolande', role: 'au coussin', lines: [
    'Sautez. Il vous rattrape, et moi je note le cri.',
    'J’ai une échelle des cris, de un à dix. La direction est à onze.',
    'Une petite a attendu quarante minutes en haut. J’ai éteint la musique, je me suis assise. Elle a sauté quand elle a voulu.',
    'J’ai fini par sauter. Ma note est de quatre. On m’a dit que j’étais sévère.',
  ] },
  scene: { name: 'Cyprien', role: 'aux lumières', lines: [
    'Un, deux. Un, deux. Je n’ai jamais eu besoin du trois.',
    'Le secret d’un bon concert : des câbles rangés et un batteur nourri.',
    'Une chanteuse a oublié ses paroles. Tout le monde les savait. J’ai juste monté un peu la lumière sur le public.',
    'Un soir, après le démontage, j’ai chanté. Pour les chaises. L’une d’elles a grincé en rythme.',
  ] },
}
/** Un jour sur deux la phrase de l'étape, l'autre jour un petit rien de la journée. */
export function keeperLine(s: GameState, id: BuildingId): string {
  const keeper = KEEPERS[id], days = KEEPER_DAYS[id]
  if (!keeper) return ''
  return days && s.totalDays % 2 === 0 ? days[(s.totalDays / 2) % days.length] : keeper.lines[houseStage(s, id)]
}
