// Le mot laissé par un gérant pendant que le joueur n'était pas là.
import type { BuildingId } from '../data'
import type { GameState } from '../state'
import { isBuilt } from '../sim'
import { MORE_NOTES } from './absence2'
import { STAFF } from './staff'

const FIRST: Partial<Record<BuildingId, [string, string, string]>> = {
  caisse: [
    'Rien à signaler. Si : quelqu’un a payé en pièces de deux centimes. Il en restait quand je suis parti me coucher.',
    'Un monsieur a demandé la direction. J’ai dit « elle réfléchit ». C’est ce que je dis toujours.',
    'J’ai retrouvé ton stylo. Il était dans ma poche. Depuis mars.',
  ],
  cafe: [
    'La machine a fait un bruit. J’ai fait le même. Elle s’est calmée.',
    'Trois cafés t’attendent sur le comptoir. Je pensais que tu reviendrais plus tôt. Ils sont encore forts.',
    'J’ai tenu une conversation entière avec un client en lui répondant seulement « serré ? ».',
  ],
  location: [
    'Tous les vélos sont rentrés. L’un d’eux avec un bouquet dans le panier. On n’a pas de panier.',
    'Brigitte est sortie deux fois. Elle est rentrée seule la deuxième.',
    'J’ai compté les casques : il y en a un de plus qu’hier. Je n’ose pas enquêter.',
  ],
  snack: [
    'Il ne reste plus de frites. Il ne reste plus de clients non plus, ils dorment dans l’herbe.',
    'J’ai testé un burger au fromage dans le fromage. C’était trop de fromage. J’en refais demain.',
    'Un chien de passage a eu une saucisse. Il repasse demain, il me l’a fait comprendre.',
  ],
  atelier: [
    'Onze réparations, une clé de dix introuvable. Je précise que je n’accuse personne. Encore.',
    'Un client est venu pour un petit bruit. C’était un oiseau. Il a suivi le vélo jusqu’ici.',
    'La clé de dix était dans la machine à café. Personne ne sait. Tout le monde a l’air gêné.',
  ],
  boutique: [
    'Vendu quatorze maillots. Refusé d’en vendre un : le vert, à ce monsieur, non, vraiment.',
    'La vitrine a été refaite. Une dame est restée devant dix minutes. Elle attendait le bus.',
    'Quelqu’un a essayé des gants pendant une heure. Il est reparti avec un bonnet, et mon numéro de tailleur.',
  ],
  hebergement: [
    'Tout le monde dort. Un ronfleur au deuxième. Un deuxième ronfleur au deuxième. Ils se répondent.',
    'La chambre 12 a été réservée jusqu’à l’année prochaine. Je n’ai toujours rien expliqué.',
    'Quelqu’un a laissé un mot dans le livre : « Le matelas m’a pardonné la piste rouge. »',
  ],
  ecole: [
    'Huit élèves, zéro larme. Si l’on ne compte pas les miennes : ils ont tous réussi.',
    'Une élève m’a demandé si j’avais mon diplôme. J’ai montré le diplôme. Elle a demandé s’il était vrai.',
    'La leçon du jour était « freiner ». Très bon cours. Un peu court, pour certains.',
  ],
  lavage: [
    'Lavé vingt vélos et un monsieur qui passait. Il a dit merci.',
    'Turbo l’escargot a traversé toute la station. Nous avons fermé le poste 2 pendant quarante minutes.',
    'La boue du jour était d’excellente qualité. Je t’en ai gardé.',
  ],
  camping: [
    'Nuit calme. Deux tentes montées à l’envers, une montée avec quelqu’un dedans.',
    'Un hérisson s’est installé près du bloc sanitaire. Il a payé en regards.',
    'Ils ont chanté jusqu’à vingt-deux heures. Moi aussi. C’est moi qui ai dû me rappeler à l’ordre.',
  ],
  ebike: [
    'Batteries pleines, et moi vidé. On devrait pouvoir faire l’inverse.',
    'La batterie du 14 ne boude plus. Je lui ai fait écouter de la musique. Je ne plaisante pas.',
    'Une dame a fait trois fois le tour du parc. Elle avait oublié qu’on pouvait s’arrêter.',
  ],
  glacier: [
    'Parfum du jour : lavande. Il y a eu des regards, puis il y a eu la queue.',
    'Un petit garçon a demandé « toutes ». Nous avons négocié à quatre boules.',
    'Il a fait si chaud que j’ai servi de la soupe à la fraise. Énorme succès. Je nie l’avoir fait exprès.',
  ],
  photo: [
    'Développé quarante photos. Trente-neuf yeux fermés. C’est un record.',
    'J’ai pris une photo du parc vide, à six heures. On t’y attend, je trouve.',
    'Une mouche est sur toutes les photos de la matinée. La même. Elle a un vrai talent.',
  ],
  musee: [
    'Aucun incident. Un visiteur a lu toutes les étiquettes. Toutes. Je l’ai invité à dîner.',
    'Le grand-bi a bougé de trois millimètres. J’ai passé la soirée à le surveiller. Il ne recommence pas quand je regarde.',
    'Un enfant a demandé où était l’écran. J’ai montré la vitrine. Il est resté une heure devant.',
  ],
  resto: [
    'Service complet. Un client a demandé une table « loin de la vue ». J’ai dû m’asseoir.',
    'Le dessert du jour a été applaudi. Le cuisinier s’est caché. On le cherche.',
    'Quelqu’un a commandé « comme d’habitude ». C’était sa première visite. Je lui ai servi la mienne.',
  ],
  tyrolienne: [
    'Soixante passages, soixante cris. J’ai noté un beau « maman » en do majeur.',
    'Un directeur est passé. Petit « ah » poli. Puis il a repris trois tickets.',
    'Le vent a tourné à midi. J’ai fermé une heure et regardé les nuages. Ils n’ont pas de harnais, eux.',
  ],
  observatoire: [
    'Ciel couvert hier. J’ai raconté les étoiles de mémoire. Trois personnes ont applaudi un nuage.',
    'Saturne a eu beaucoup de succès. Un monsieur a demandé si elle était livrée avec les anneaux.',
    'Une chouette s’est installée dans la coupole. Elle regarde dans le télescope quand j’ai le dos tourné.',
  ],
  spa: [
    'Tout le monde s’est endormi. J’ai chuchoté « on ferme » pendant une heure, sans résultat.',
    'Un rider a voulu entrer dans le bain avec son casque. Il a expliqué. C’était presque convaincant.',
    'Le silence était si beau que j’ai enregistré. Sur la bande, on entend quelqu’un manger une pomme.',
  ],
}
export const NOTES = Object.fromEntries(Object.entries(FIRST).map(([b, l]) => [b, [...l, ...MORE_NOTES[b as BuildingId]!]])) as Partial<Record<BuildingId, string[]>>
/** `seed` : la durée d'absence, pour garder le même mot tant que la fenêtre est ouverte. */
export function absenceNote(s: GameState, seed: number): { id: BuildingId; from: string; text: string } | null {
  const ids = (Object.keys(NOTES) as BuildingId[]).filter((b) => s.buildings[b].manager && isBuilt(s, b))
  if (!ids.length) return null
  const n = Math.abs(Math.floor(seed))
  const id = ids[n % ids.length]
  return { id, from: STAFF[id]!.name, text: NOTES[id]![Math.floor(n / ids.length) % NOTES[id]!.length] }
}
