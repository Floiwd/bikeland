// Courrier des groupes : chaque groupe écrit après sa visite. Bien reçu, il revient, et ses lettres racontent la suite.
import { LOYAL_WORDS } from './loyalWords'
import { MADE_UP } from './madeUp'
import { HAPPY_TITLES, MORE_LOYAL } from './loyalWords2'
import { WORLD_ID } from '../data'
import { GROUPS } from '../bookings'
import type { GameState } from '../state'
import { addJournal, count } from './state'

/** Trois lettres de visites réussies, dans l'ordre, puis une lettre de déception. */
interface Mail { img: string; from: string; good: [string, string, string]; bad: string }
export const LOYAL_VISITS = 3
export const LOYAL_GEMS = 8

export const LETTERS: Record<string, Mail> = {
  scolaire: {
    img: 'histoires/minibus', from: 'La classe de CM1',
    good: [
      'Vingt-quatre élèves, vingt-quatre sourires, une seule chaussette perdue. Merci !',
      'La chaussette était à Léo. Il est revenu exprès, et il en a perdu une autre.',
      'Nous avons écrit une rédaction sur votre parc. Dix-neuf élèves veulent devenir ouvreurs de pistes, et la maîtresse aussi.',
    ],
    bad: 'Les enfants ont surtout retenu l’attente. L’an prochain, ce sera peut-être le musée du timbre.',
  },
  club: {
    img: 'histoires/an-clubs', from: 'Le président du club régional',
    good: [
      'Belles pistes, bon café. Notre trésorier a souri, ce qui n’était pas arrivé depuis 2019.',
      'Nous avons voté pour choisir la sortie du mois. Votre parc a gagné contre la plage, à une voix près.',
      'Votre parc figure désormais dans nos statuts, article 4 : « On y retourne chaque saison. »',
    ],
    bad: 'Trois heures de route pour cela. Dans le minibus du retour, personne n’a mis de musique.',
  },
  famille: {
    img: 'histoires/an-familles', from: 'Tante Odile, pour toute la famille',
    good: [
      'Quatre générations sur la même piste. Mamie a freiné tout du long, mais elle est arrivée première.',
      'Les cousins fâchés depuis Noël ont partagé une gaufre. Nous ne savons pas ce que vous mettez dedans.',
      'La réunion de famille aura lieu chez vous tous les ans. C’est la première décision prise à l’unanimité.',
    ],
    bad: 'L’oncle Gérard avait dit que ce serait raté. Il a eu raison, et il va en parler dix ans.',
  },
  entreprise: {
    img: 'histoires/seminaire', from: 'Le service des ressources humaines',
    good: [
      'La comptable a doublé le directeur dans le dernier virage. L’ambiance au bureau est excellente.',
      'Nos réunions du lundi commencent maintenant par le récit des chutes. Elles n’ont jamais été aussi suivies.',
      'Le directeur a remplacé sa voiture de fonction par un VTT. Merci, je crois.',
    ],
    bad: 'Le séminaire portait sur la gestion des imprévus. De ce point de vue, il a été très complet.',
  },
  agence: {
    img: 'histoires/vacanciers', from: 'L’agence de voyage',
    good: [
      'Nos clients demandent déjà les dates de l’année prochaine. Nous n’avons même pas eu le temps d’imprimer le questionnaire.',
      'Votre parc passe en page 3 de notre catalogue, juste avant les pyramides.',
      'Vous êtes en couverture. Les pyramides ont très mal pris la nouvelle.',
    ],
    bad: 'Nous avons reçu onze réclamations, dont une en vers. Nous vous joignons la meilleure.',
  },
  equipe: {
    img: 'histoires/sprint', from: 'L’entraîneuse nationale',
    good: [
      'Terrain exigeant, atelier efficace. Mes athlètes se sont plaints des jambes : c’était le but.',
      'Nous avons gagné quatre secondes sur nos temps de référence. J’en garde deux pour moi, on ne sait jamais.',
      'Trois podiums depuis notre dernier stage. Le quatrième athlète demande s’il peut habiter chez vous.',
    ],
    bad: 'Une équipe nationale se prépare au détail près. Il en manquait plusieurs.',
  },
  colonie: {
    img: 'histoires/scolaire', from: 'Les moniteurs de la colonie',
    good: [
      'Quarante enfants couchés à vingt heures, sans un bruit. Nous avons vérifié deux fois qu’ils respiraient.',
      'Ils ont inventé une chanson sur votre parc. Elle a dix-sept couplets. Nous la connaissons tous, hélas.',
      'Une ancienne de la colonie est devenue monitrice pour revenir ici. Elle a appris le dix-huitième couplet aux petits.',
    ],
    bad: 'Quarante enfants affamés dans un car, pendant deux heures. Nous vous laissons imaginer.',
  },
  aines: {
    img: 'histoires/habitues', from: 'Le bureau du club des aînés',
    good: [
      'Moyenne d’âge : soixante-douze ans. Moyenne de fous rires : très supérieure.',
      'Raymond a rangé sa canne dans le garage. Elle lui servait surtout à montrer les gens du doigt.',
      'Nous avons abandonné le loto du jeudi. La salle des fêtes nous en veut, mais elle n’a pas de virages relevés.',
    ],
    bad: 'Nous en avons vu d’autres, vous savez. Mais avec un café chaud, d’habitude.',
  },
  celibataire: {
    img: 'histoires/tutu', from: 'Les témoins des mariés',
    good: [
      'Le futur marié a descendu la bleue en tutu rose. Il a refusé de le rendre.',
      'Le mariage a eu lieu. Sur la photo officielle, on voit bien le tutu sous le costume.',
      'Un autre ami se marie, juste pour pouvoir revenir. Nous avons prévenu sa fiancée.',
    ],
    bad: 'Le futur marié a passé l’après-midi à chercher un sandwich. Le mariage tient toujours, de peu.',
  },
  secouristes: {
    img: 'histoires/secours', from: 'Le chef de l’équipe de secours',
    good: [
      'Exercice réussi : fausse victime trouvée en six minutes. Elle dormait, preuve que le terrain est accueillant.',
      'La fausse victime s’est portée volontaire pour l’exercice suivant. C’est la première fois en vingt ans.',
      'Vos pistes sont si bien tenues que nous n’avons jamais servi à rien. C’est le plus beau compliment du métier.',
    ],
    bad: 'Nous étions venus pour un exercice. Nous avons ouvert la vraie trousse à deux reprises.',
  },
  handisport: {
    img: 'histoires/handisport', from: 'La section handisport',
    good: [
      'Quatre roues, zéro obstacle. Pour une fois, on nous a parlé de trajectoires, et pas de fauteuils.',
      'Inès a pris votre virage relevé si vite que son coach a demandé à revoir la vidéo. Trois fois.',
      'Nous ouvrons une école de fauteuil tout-terrain, et vos pistes sont dans le programme de la première leçon.',
    ],
    bad: 'Une piste mal entretenue, sur quatre roues, cela se sent dans chaque vertèbre. Nous les avons comptées.',
  },
  guides: {
    img: 'histoires/randonneurs', from: 'La compagnie des guides',
    good: [
      'Nous passons notre vie à monter. Personne ne nous avait dit que descendre était aussi bien.',
      'Un de nos guides a proposé d’installer un refuge au bout de la plus longue piste. Il a déjà choisi sa chambre.',
      'Le plus ancien de la compagnie a accroché son piolet au mur, et son casque de VTT à côté. À la même hauteur.',
    ],
    bad: 'La montagne nous a appris la patience. Votre organisation l’a mise à l’épreuve.',
  },
  fouilles: {
    img: 'histoires/paleontologue', from: 'La responsable des fouilles',
    good: [
      'Après trois mois à genoux avec un pinceau, dévaler un canyon fait un bien immense.',
      'Une stagiaire est tombée, le nez sur une empreinte de dinosaure. Nous la félicitons pour sa méthode.',
      'Le nouveau fossile porte le nom de votre parc. Il est petit, grognon, et nous l’aimons beaucoup.',
    ],
    bad: 'Nous datons cette journée du Jurassique, tant elle nous a paru longue.',
  },
  croisiere: {
    img: 'histoires/bateau', from: 'La commissaire de bord',
    good: [
      'Tous les passagers sont remontés à bord, couverts de poussière et ravis. Le pont, lui, est à refaire.',
      'Deux passagers ont manqué le départ. Nous les soupçonnons de l’avoir fait exprès.',
      'Le commandant a rallongé l’escale de trois heures, pour raisons météo. Il faisait grand soleil.',
    ],
    bad: 'Le buffet du bateau a été pris d’assaut à dix-sept heures. Cela en dit long sur l’escale.',
  },
}

const KEY = 'groupe:', ANGRY = 'groupe-fache:'
export const MADE_UP_REP = 2
export const happyVisits = (s: GameState, id: string) => s.content.counters[KEY + id] ?? 0
export const loyalGroups = (s: GameState) => GROUPS.filter((g) => happyVisits(s, g.id) >= LOYAL_VISITS).length
export const letterImg = (id: string) => LETTERS[id].img
export function visitLabel(s: GameState, id: string) {
  const n = happyVisits(s, id)
  return n >= LOYAL_VISITS ? `Groupe fidèle, ${n} visites réussies` : `Déjà venu, ${n} visite${n > 1 ? 's' : ''} réussie${n > 1 ? 's' : ''} sur ${LOYAL_VISITS}`
}

/** Une citation dans une lettre déjà entre guillemets : guillemets intérieurs. */
const inner = (t: string) => t.replace(/«\s?/g, '“').replace(/\s?»/g, '”')
/** La fin du titre quand un groupe repart content, à lire avant de noter la visite. */
export const happyTitle = (s: GameState, id: string) => HAPPY_TITLES[happyVisits(s, id) % HAPPY_TITLES.length]
/** Note la visite et renvoie la lettre reçue (un mot plus court quand le groupe a déjà tout écrit). */
export function groupLetter(s: GameState, id: string, happy: boolean): string {
  const mail = LETTERS[id]
  if (!happy) s.content.counters[ANGRY + id] = 1
  if (!happy) return ` « ${inner(s.totalDays % 2 ? mail.bad : LOYAL_WORDS[id].bad)} » ${mail.from}.`
  count(s, KEY + id)
  const n = happyVisits(s, id)
  // la visite d'avant s'était mal passée : le groupe le dit, sauf le jour où il devient fidèle
  if (s.content.counters[ANGRY + id] && n !== LOYAL_VISITS) {
    delete s.content.counters[ANGRY + id]
    s.reputation = Math.min(100, s.reputation + MADE_UP_REP)
    return ` « ${inner(MADE_UP[id])} » ${mail.from}. Réconciliés : +${MADE_UP_REP} réputation.`
  }
  if (n > LOYAL_VISITS) { const back = [...LOYAL_WORDS[id].back, ...MORE_LOYAL[id]]; return ` « ${inner(back[(n - LOYAL_VISITS - 1) % back.length])} » ${mail.from}.` }
  const text = mail.good[n - 1]
  if (n < LOYAL_VISITS) return ` « ${text} » ${mail.from}.`
  s.gems += LOYAL_GEMS
  s.content.followUps.push({ id: 'fidele-' + id, day: s.totalDays + 3 }) // sa proposition (groupDilemmas.ts)
  addJournal(s, `Groupe fidèle : ${GROUPS.find((g) => g.id === id)!.name}`, `« ${text} »`, mail.img)
  return ` « ${text} » ${mail.from}. Ce groupe est maintenant fidèle : +${LOYAL_GEMS} gemmes.`
}

/** Le courrier gardé au bureau, groupe par groupe : seulement les lettres déjà reçues. */
export const mailbox = (s: GameState) => GROUPS.filter((g) => !g.world || g.world === WORLD_ID).map((g) => ({
  group: g, mail: LETTERS[g.id], read: LETTERS[g.id].good.slice(0, happyVisits(s, g.id)),
}))
