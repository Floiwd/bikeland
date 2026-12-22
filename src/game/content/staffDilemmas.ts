// Quand un gérant bien formé pousse la porte du bureau : une demande par gérant, une seule fois.
import type { BuildingId } from '../data'
import type { GameState } from '../state'
import { isBuilt } from '../sim'
import type { Dilemma } from './dilemmas'

const ask = (staff: BuildingId, img: string, d: Omit<Dilemma, 'id' | 'img' | 'once' | 'followUp' | 'staff'>): Dilemma => ({ id: 'gerant-' + staff, img: 'histoires/' + img, once: true, followUp: true, staff, ...d })

export const STAFF_DILEMMAS: Dilemma[] = [
  ask('caisse', 'carnet', {
    title: 'Maurice a une idée',
    text: 'En vingt ans de caisse, Maurice n’avait jamais eu d’idée. Il en a une : un carnet où chaque enfant dessine en attendant. Il rougit en le posant sur ton bureau.',
    choices: [
      { label: 'Commander deux cents carnets', cost: 0.1, text: 'Plus personne ne se plaint de la file. Un père a même demandé à repasser derrière, son dragon n’était pas fini.', out: { sat: [5, 7], rep: 3 } },
      { label: 'Commencer avec un seul carnet', text: 'Le carnet passe de main en main. À la fin de la semaine, il raconte une histoire complète, avec un requin et un mariage.', out: { sat: [3, 6], rep: 3 } },
    ],
  }),
  ask('cafe', 'cafetiere', {
    title: 'Le café de Gaspard est trop fort',
    text: 'Pétition au comptoir : onze signatures réclament un café plus léger. En dessous, d’une autre main : « Surtout pas. » Signé quarante-trois fois.',
    choices: [
      { label: 'Ne rien changer', text: 'Gaspard a encadré la pétition. Les onze sont revenus. Ils y ajoutent maintenant du lait, en cachette.', out: { rep: 4, demand: [10, 5] } },
      { label: 'Proposer un « café des onze »', text: 'Il est servi dans une tasse plus petite, avec un sourire plus grand. Gaspard ne le goûte pas. Question d’honneur.', out: { sat: [5, 6] } },
    ],
  }),
  ask('location', 'brocante', {
    title: 'Le grand ménage de Titouan',
    text: 'La réserve déborde de vieux vélos de location. Titouan refuse d’en jeter un seul : « On ne jette pas Jean-Claude. » Il propose de leur trouver une famille.',
    choices: [
      { label: 'Organiser une journée d’adoption', text: 'Chaque vélo est parti avec son prénom et son carnet de santé. Jean-Claude vit chez une boulangère. Il livre le pain.', out: { money: 0.35, rep: 4 } },
      { label: 'Les offrir à l’école du village', text: 'Quarante enfants, quarante vélos trop grands. « Ils vont grandir », a dit Titouan. Il parlait des enfants, je crois.', out: { rep: 7, demand: [8, 6] } },
    ],
  }),
  ask('snack', 'chili', {
    title: 'Momo contre le chef étoilé',
    text: 'Un chef étoilé a affirmé, à la radio, qu’« on mange mal au bord des pistes ». Momo a coupé la radio. Il lui a envoyé une invitation, et une serviette.',
    choices: [
      { label: 'Annoncer le duel partout', cost: 0.12, text: 'Trois cents curieux. Le chef a fini son assiette, celle de son voisin, puis il a demandé s’il y avait une place en cuisine l’été.', out: { demand: [26, 5], rep: 3 } },
      { label: 'Le recevoir discrètement', text: 'Ils ont parlé de leurs grands-mères jusqu’à la fermeture. À la radio, le lendemain, il a dit : « J’ai eu tort, et j’ai repris des frites. »', out: { rep: 7 } },
    ],
  }),
  ask('atelier', 'mecanos', {
    title: 'La photo de l’atelier',
    text: 'Édouard voudrait une photo d’équipe pour l’atelier. Une vraie, avec tout le monde propre en même temps. Cela ne s’est jamais produit.',
    choices: [
      { label: 'Fermer l’atelier une heure', text: 'Une heure de savon, une seconde de photo. Pendant qu’ils posaient, un pneu a éclaté. On voit très bien leur surprise. Elle est parfaite.', out: { sat: [4, 5], rep: 3 } },
      { label: 'Les prendre en plein travail', text: 'Cambouis jusqu’aux sourcils, quatre sourires. Ils ont profité de l’élan pour revoir toutes les pistes du parc.', out: { cond: 25 } },
    ],
  }),
  ask('boutique', 'maillots', {
    title: 'La collection de Josiane',
    text: 'Josiane a dessiné sept maillots, un par jour de la semaine. Celui du lundi est gris, « par honnêteté ». Elle attend ton avis, bras croisés.',
    choices: [
      { label: 'Lancer toute la collection', cost: 0.2, text: 'Le dimanche s’est vendu en une heure. Le lundi, en vingt minutes. On ne s’explique pas le succès du lundi.', out: { money: 0.45, demand: [12, 5] } },
      { label: 'Habiller l’équipe du parc avec', text: 'On sait maintenant quel jour on est en regardant le guichet. Trois personnes ont ainsi évité de rater un train.', out: { sat: [4, 6], rep: 3 } },
    ],
  }),
  ask('camping', 'guitare', {
    title: 'La guitare d’Aristide',
    text: 'Quelqu’un a oublié une guitare au camping. Aristide ne sait pas en jouer. Il s’entraîne pourtant, tard, derrière la remise. Les campeurs commencent à le savoir.',
    choices: [
      { label: 'Lui offrir des leçons', cost: 0.06, text: 'Il connaît maintenant trois accords, et donc quatre cents chansons. Le feu de camp affiche complet.', out: { demand: [14, 7], sat: [3, 5] } },
      { label: 'Chercher le propriétaire', text: 'Le propriétaire est venu, a écouté derrière la remise, puis est reparti sans rien dire. Il a laissé un étui et des cordes neuves.', out: { rep: 5, sat: [3, 5] } },
    ],
  }),
  ask('ecole', 'peur', {
    title: 'L’élève qui ne voulait pas descendre',
    text: 'Depuis une heure, Kévin est assis à côté d’un petit garçon, en haut de la verte. Le garçon a peur. Kévin a annulé ses deux cours suivants sans te le dire.',
    choices: [
      { label: 'Le laisser faire', text: 'Ils ont descendu la verte à la tombée du jour, au pas. En bas, le garçon a dit : « On la refait ? » Kévin a mis ses lunettes de soleil. Il faisait presque nuit.', out: { rep: 8 } },
      { label: 'Leur ouvrir la piste pour eux seuls', text: 'Une piste, deux vélos, et toute l’équipe cachée dans les buissons pour applaudir. L’un des buissons a éternué.', out: { rep: 5, sat: [4, 5] } },
    ],
  }),
  ask('observatoire', 'telescope', {
    title: 'Le ciel d’Aïssatou',
    text: 'Dans son ancien quartier, les enfants ne voient toujours que la Lune. Aïssatou voudrait en inviter une classe entière, une nuit, et elle a déjà compté les couvertures.',
    choices: [
      { label: 'Affréter un car', cost: 0.15, text: 'Vingt-huit enfants, allongés dans l’herbe, sans un bruit pendant six minutes. Leur maître n’avait jamais vu cela. Les étoiles non plus.', out: { rep: 7, sat: [6, 6] } },
      { label: 'Envoyer un télescope là-bas', cost: 0.05, text: 'Ils l’ont installé sur le toit de l’école. Le mercredi, tout l’immeuble monte. Aïssatou commente au téléphone.', out: { rep: 6, demand: [10, 6] } },
    ],
  }),
]
export const STAFF_LEVEL = 3
const REST = 4 // jours entre deux visites de gérants
/** Le soir : un gérant assez formé demande à te voir dans les deux jours. */
export function staffVisits(s: GameState) {
  const c = s.content
  if (s.totalDays - (c.seen['gerants'] ?? -99) < REST) return
  const d = STAFF_DILEMMAS.find((x) => isBuilt(s, x.staff!) && s.buildings[x.staff!].mlv >= STAFF_LEVEL && !c.flags[x.id])
  if (!d) return
  c.flags[d.id] = true
  c.seen['gerants'] = s.totalDays
  c.followUps.push({ id: d.id, day: s.totalDays + 2 })
}
