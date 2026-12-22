// Quelques jours après la fin de son histoire, quelqu'un écrit à propos de l'habitué : l'ami, la sœur, le canard…
import type { GameState } from '../state'
import { REGULARS, storyDone } from './regulars'
import { addJournal } from './state'

export const EPILOGUES: Record<string, { from: string; text: string }> = {
  firmin: { from: 'Lucien', text: 'Trente et un ans à lui en vouloir, et j’avais lu à l’envers. Je lui ai offert une montre neuve. Il préfère la vieille. Moi aussi, je crois : c’est elle qui nous a retrouvés.' },
  odette: { from: 'La nièce d’Odette', text: 'Ma tante m’a envoyé la recette. J’ai pris un vélo, comme c’est écrit. Maman est revenue à table, le temps d’une part. Il en reste une. On vous la garde.' },
  wanda: { from: 'Le plus petit de la classe, dix-huit secondes', text: 'J’ai battu Wanda d’une seconde. Elle a crié plus fort que moi. Le canard est retourné chez elle pour les vacances. Je lui ai mis une écharpe.' },
  ulysse: { from: 'La dame des tarifs', text: 'Il croit que je n’avais pas compris, pour la chanson. J’avais compris au premier accord. J’ai attendu le quatrième, pour être sûre. Venez mardi, il y aura du bonbon.' },
  perle: { from: 'Quelqu’un qui s’est arrêté', text: 'J’ai suivi la carte de Perle jusqu’au blanc du milieu, là où c’est écrit « ici ». J’y suis resté une heure. Je n’ai rien fait. C’était mon meilleur moment de l’année.' },
  kevin: { from: 'Les neuf pieds nus', text: 'Kévin nous a invités à dîner. On est venus en chaussettes, par élégance. Il est tombé de sa chaise, à droite. On a applaudi debout.' },

  earl: { from: 'Le marchand de carottes', text: 'Je me demandais qui vidait mon étal à la tombée du jour. J’ai suivi monsieur Earl. J’ai vu un lapin attendre à côté du vélo. Je n’ai rien dit. Je livre, maintenant.' },
  juanita: { from: 'Celui aux gants épais', text: 'Je voulais lui dire que je n’aime pas tellement les cactus. Puis Pedro a fleuri quand je suis arrivé. J’ai deux échardes et une fiancée. Je recommande.' },
  virgil: { from: 'La petite fille au rayon tordu', text: 'Papa a voulu changer ma roue. J’ai dit : c’est un instrument. Virgil lui a joué le morceau sans moi, avec le trou. Papa a remis la roue tout de suite.' },
  mabel: { from: 'Le bureau du shérif', text: 'Suite à vos nombreux signalements, nous avons vérifié : Mabel n’a plus aucun pouvoir. Nous avons tous payé nos amendes quand même. Le capitaine a fait un clafoutis.' },
  cole: { from: 'Le père de Cole', text: 'Oui, j’avais mal calé le vélo. Trois fois. Les deux premières, il regardait ailleurs. Ne lui dites pas. Il lance mieux que moi à son âge, et ça, vous pouvez le lui dire.' },
  rosa: { from: 'L’inconnu à l’appareil', text: 'Elle m’a demandé une seule photo, j’avais les mains moites. J’ai coupé ses pieds. Elle dit que son grand-père les coupait aussi. Depuis, je ne corrige plus rien.' },

  tino: { from: 'La maman de Tino', text: 'Il raconte que je double tout le monde. C’est faux : j’en laisse passer un, le dimanche. Il a mis mon portrait sur les noix. On m’a reconnue à la pharmacie.' },
  hina: { from: 'La laverie', text: 'Nous avons retrouvé le ticket : c’est bien nous qui avions échangé les deux paquets. Nous nous excusons. Nous sommes invités au mariage. Nous apportons le repassage.' },
  nahele: { from: 'Sa monitrice de vélo', text: 'Sous l’eau, j’ai cherché les freins. Il m’a montré comment faire : on arrête de bouger, et c’est tout. J’ai essayé en réunion. Ça marche aussi.' },
  oceane: { from: 'L’université', text: 'Nous avons reçu l’étude. Quatre mille deux cent douze poissons, un par un, avec leur humeur. Nous n’avions demandé qu’une estimation. Nous l’avons encadrée.' },
  raoul: { from: 'La femme de Raoul', text: 'Je lui avais dit de bouger. Il est redescendu quatorze fois. Il crie tellement que les oiseaux ont changé de versant. Reprenez-le quand vous voulez. Je garde la chaise.' },
  vaimiti: { from: 'Sa sœur, de l’île d’en face', text: 'De chez moi, on voyait trente rubans descendre la montagne. J’ai cru à une rivière. J’ai pris le bateau pour la voir de près. C’était ma sœur, et tout votre parc.' },
}
export const EPILOGUE_DAYS = 4
export const EPILOGUE_GEMS = 3
const key = (id: string) => 'lettre:' + id
/** À noter quand l'histoire se termine ; sans date (partie plus ancienne), la lettre est déjà en route. */
export const markEnd = (s: GameState, id: string) => { s.content.counters['fin:' + id] = s.totalDays }
export const epiloguesRead = (s: GameState) => REGULARS.filter((x) => s.content.counters[key(x.id)] === 1).map((x) => ({ who: x, ...EPILOGUES[x.id] }))

/** Une lettre par matin au plus. */
export function tickEpilogues(s: GameState) {
  const x = REGULARS.find((r) => storyDone(s, r) && s.content.counters[key(r.id)] !== 1 && Math.abs(s.totalDays - (s.content.counters['fin:' + r.id] || 0)) >= EPILOGUE_DAYS)
  if (!x) return
  const { from, text } = EPILOGUES[x.id]
  s.content.counters[key(x.id)] = 1
  s.gems += EPILOGUE_GEMS
  s.news.push({ title: `Une lettre à propos de ${x.name}`, text: `« ${text} » ${from}. +${EPILOGUE_GEMS} gemmes.`, img: x.img })
  addJournal(s, `Une lettre à propos de ${x.name}`, `« ${text} » ${from}.`, x.img)
}
