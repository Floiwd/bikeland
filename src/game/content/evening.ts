// Le mot du soir : une phrase sur l'écran de fin de journée, dite par un gérant ou inspirée de ce qui vient de se passer.
// L'écran reste cinq secondes : tout tient en une ou deux lignes.
import { playedWord } from './playedWords'
import type { BuildingId } from '../data'
import type { GameState } from '../state'
import { isBuilt } from '../sim'
import { hasDog } from './dog'
import { MORE_DOG, MORE_PLAIN, MORE_SCENES, MORE_STAFF } from './evenings2'
import { goodnight } from './goodnights'
import { STAFF } from './staff'

const STAFF_WORDS: Partial<Record<BuildingId, string[]>> = {
  caisse: ['La caisse est juste. Je l’ai recomptée pour le plaisir.', 'Quelqu’un m’a dit “à demain”. Il n’a pas de forfait. J’attends de voir.', 'J’ai souri trois fois aujourd’hui. Je note, pour les archives.'],
  cafe: ['Il reste un café. Il est là depuis midi. Il a pris de l’assurance.', 'J’ai dessiné un vélo dans la mousse. On m’a félicité pour le hérisson.', 'La machine dort. Parlez bas.'],
  location: ['Tous les vélos sont rentrés. Un seul a pleuré.', 'Un casque est revenu avec un autocollant de pirate. Je le laisse.', 'Brigitte vous salue. Elle penche un peu.'],
  snack: ['Plus une frite. C’est ma définition d’une bonne journée.', 'Un petit a demandé un burger “comme pour papa”. Il l’a fini avant papa.', 'J’ai gardé une assiette au chaud. Elle est pour toi.'],
  atelier: ['Zéro bruit suspect depuis dix minutes. Ça m’inquiète.', 'La clé de dix est revenue. Personne n’a vu par où.', 'J’ai réparé une sonnette. Elle joue un fa. J’ai laissé le fa.'],
  boutique: ['J’ai vendu le maillot jaune à la seule personne à qui il allait. Quelle journée.', 'Une dame a acheté des gants pour son mari. À sa taille à elle.', 'Les cintres sont tous dans le même sens. Je peux partir.'],
  hebergement: ['Les clés sont au tableau, les ronfleurs au deuxième.', 'La chambre 12 a envoyé un bouquet à la chambre 11. Je ne demande rien.', 'J’ai laissé la lumière du couloir. Pour les grands, surtout.'],
  ecole: ['Douze élèves ce matin, douze ce soir. Je recompte toujours deux fois.', 'Une élève a lâché les freins pour la première fois. Moi aussi, un peu.', 'Leçon du jour, donnée par le plus petit : on peut tomber et réclamer un bonus.'],
  lavage: ['La boue du jour était excellente. Un peu ferme en fin de bouche.', 'J’ai rendu un vélo bleu à quelqu’un qui le croyait gris.', 'Turbo a fait un mètre vingt aujourd’hui. Il est lancé.'],
  camping: ['Les tentes sont montées. Une seule à l’envers, mais ils y tiennent.', 'Le feu est prêt, il manque quelqu’un qui sache trois accords.', 'Les grillons ont commencé en avance. J’ai fait une remarque.'],
  ebike: ['Tout est branché. Même la 14, qui a dit oui en clignotant.', 'Un monsieur est redescendu avec 80 % de batterie. Il avait oublié de l’allumer.', 'Trois personnes ont dit “juste pour essayer”. Trois réservations.'],
  glacier: ['Il reste une boule de pistache. On la joue à pile ou face ?', 'Un enfant a choisi pendant onze minutes. Il a pris vanille. Je respecte.', 'La cloche du camion a sonné neuf fois. Neuf, c’est beau.'],
  photo: ['Quarante-deux photos nettes, et une ratée magnifique. Je garde la ratée.', 'La lumière de ce soir, je n’ai même pas sorti l’appareil. Je l’ai regardée.', 'Un rider a demandé à être aminci. J’ai aminci la montagne.'],
  musee: ['Le guidon de 1890 n’a mordu personne. Une première cette semaine.', 'Un enfant a dit : “C’est vieux comme toi.” Il parlait du grand bi. J’ai choisi d’être flatté.', 'J’ai éteint salle par salle. Je dis bonsoir à chaque vélo, cela prend un moment.'],
  resto: ['La dernière table refait le parcours avec les couverts. Je n’ose pas débarrasser le virage.', 'On m’a commandé “comme d’habitude”. C’était leur première visite. J’ai improvisé.', 'Les nappes sont propres. J’ai donc fait mettre celles en couleur boue.'],
  tyrolienne: ['Trente-quatre cris aujourd’hui, dont un en harmonie.', 'Une dame de soixante-dix ans a demandé s’il y avait plus haut. Je cherche.', 'J’ai vérifié le câble une quatrième fois. On ne se refait pas.'],
  spa: ['Le bain chaud est vide. Je dis cela sans aucune arrière-pensée.', 'Quelqu’un a dormi deux heures dans le hammam. Il est parfaitement repassé.', 'Tous les mollets du parc vous remercient. Ils me l’ont chuchoté.'],
  observatoire: ['Le ciel ouvre dans une heure. Entrée gratuite, vue imprenable.', 'Un petit a trouvé la Grande Ourse avant moi. Je l’embauche en 2040.', 'Éteignez en partant. La Voie lactée n’aime pas la concurrence.'],
}
export const EVENING_STAFF = Object.fromEntries(Object.entries(STAFF_WORDS).map(([b, l]) => [b, [...l, ...MORE_STAFF[b as BuildingId]!]])) as Partial<Record<BuildingId, string[]>>
export interface Evening { who: string; img: string; text: string }
interface Scene { id: string; img: string; when: (s: GameState) => boolean; lines: string[]; often?: true }
const before = (s: GameState) => s.history[s.history.length - 2]
/** Du plus rare au plus courant : la première scène qui convient est la bonne. */
const SCENES: Scene[] = [
  { id: 'course', img: 'histoires/podium-relais', when: (s) => !!s.competition?.done && s.lastCompetition === s.totalDays, lines: ['On démonte le podium. Quelqu’un dort sur la deuxième marche.', 'Il y a encore des confettis dans le café. Personne ne s’en plaint.', 'La banderole d’arrivée est rangée. Trois enfants la franchissent encore, sans elle.'] },
  { id: 'record', img: 'histoires/mareecasques', when: (s) => s.history.length > 1 && s.lastDay!.riders > 0 && s.history.slice(0, -1).every((d) => d.riders < s.lastDay!.riders), lines: ['Jamais vu autant de monde. Le portail a chaud.', 'Plus une place au parking. On a garé un vélo dans un arbre, il a l’air bien.', 'Record de visiteurs. L’équipe est assise par terre, avec le sourire.'] },
  { id: 'orage', img: 'histoires/bougies', when: (s) => s.weather === 'orage', lines: ['L’orage s’éloigne. Il a gardé un parasol en souvenir.', 'Tout le monde s’est serré sous le même toit. Il en est sorti deux amitiés et un rhume.', 'Le tonnerre a applaudi une chute. C’était mérité.'] },
  { id: 'pluie', often: true, img: 'histoires/bottes', when: (s) => s.weather === 'pluie', lines: ['Les bottes sèchent en rang devant la porte. Il en manque une.', 'La pluie a rebaptisé trois flaques en étangs.', 'Ceux qui sont venus aujourd’hui sont les vrais. Ils sont aussi très mouillés.'] },
  { id: 'ravis', often: true, img: 'histoires/habitues', when: (s) => s.lastDay!.satisfaction >= 88 && s.lastDay!.riders > 0, lines: ['Les gens traînent au portail. Personne ne veut partir le premier.', 'Quelqu’un a laissé un mot sur le comptoir : « Merci. » Sans signature.', 'Ils se sont retournés au bout du chemin, pour regarder encore une fois.'] },
  { id: 'grognons', img: 'histoires/file', when: (s) => s.lastDay!.satisfaction < 50 && s.lastDay!.riders > 0, lines: ['Journée difficile. La montagne, elle, n’a rien dit.', 'On a entendu quelques soupirs. Demain, on leur trouvera une réponse.', 'Les files étaient longues. Les visages aussi.'] },
  { id: 'calme', img: 'histoires/parkingvide', when: (s) => !!before(s) && s.lastDay!.riders < before(s).riders * 0.7, lines: ['Journée tranquille. On a entendu pousser l’herbe.', 'Peu de monde aujourd’hui. Un écureuil en a profité pour visiter.', 'Le chemin est resté propre. On a presque hâte qu’il soit sale.'] },
]
export const EVENING_SCENES = SCENES.map((x) => ({ ...x, lines: [...x.lines, ...MORE_SCENES[x.id]] }))
const CLOSE = 'histoires/carnet'
export const EVENING_PLAIN = ['Le portail grince une dernière fois. Il faudrait l’huiler. On s’y est attaché.', 'Le soleil passe derrière la crête. Les pistes refroidissent doucement.', 'Une gourde oubliée, un gant orphelin, et le silence. Bonne journée.', 'On balaie, on ferme, on regarde une minute de plus. C’est la meilleure.', 'Quelques traces de pneus au portail. Elles vont toutes dans le bon sens.', ...MORE_PLAIN]
export const EVENING_DOG = ['Dérailleur a fait le tour du parc. Tout est en ordre, sauf une saucisse.', 'Dérailleur dort en travers de l’entrée. Officiellement, il monte la garde.', 'Dérailleur a rapporté un gant. Puis l’autre. Puis un troisième, on enquête.', ...MORE_DOG]

/** Change chaque soir, sans rien garder dans la sauvegarde. */
export function eveningWord(s: GameState): Evening | null {
  if (!s.lastDay) return null
  const n = Math.max(0, Math.floor(s.totalDays))
  const pick = (list: string[], turn = n) => list[turn % list.length]
  const scene = EVENING_SCENES.find((x) => (!x.often || n % 3 === 1) && x.when(s))
  const staff = (Object.keys(EVENING_STAFF) as BuildingId[]).filter((b) => s.buildings[b]?.manager && isBuilt(s, b))
  // un habitué rencontré aujourd'hui passe avant tout, sauf un soir rare (course, record, orage…)
  const bye = !scene || scene.often ? goodnight(s) : null
  if (bye) return bye
  // puis ce que le joueur a fait de ses mains aujourd'hui
  const played = !scene || scene.often ? playedWord(s) : null
  if (played) return played
  // un soir sur trois au moins reste aux gérants, même par temps de pluie
  if (scene && (!staff.length || n % 3)) {
    // le rang de la soirée parmi celles où une scène peut sortir : sinon des phrases ne viendraient jamais
    const rank = scene.often ? Math.floor(n / 3) : staff.length ? Math.floor(n / 3) * 2 + (n % 3) - 1 : n
    return { who: '', img: scene.img, text: pick(scene.lines, rank) }
  }
  const talkers = staff.length + (hasDog(s) ? 1 : 0)
  const turn = n % (talkers + 1)
  const round = Math.floor(n / (talkers + 1))
  if (turn < staff.length) return { who: STAFF[staff[turn]]!.name, img: 'gerants/' + staff[turn], text: pick(EVENING_STAFF[staff[turn]]!, round) }
  if (turn < talkers) return { who: '', img: 'chien/patte', text: pick(EVENING_DOG, round) }
  return { who: '', img: CLOSE, text: pick(EVENING_PLAIN, round) }
}
