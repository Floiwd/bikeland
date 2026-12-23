// Les habitués se croisent : chacun rencontre le suivant de la liste, une fois leurs deux histoires bien lancées.
import type { GameState } from '../state'
import { addJournal } from './state'
import { REGULARS, chaptersOf } from './regulars'

/** Par premier habitué : son compère, un titre et la scène. Six par montagne, en ronde. */
export const DUOS: Record<string, { with: string; title: string; text: string }> = {
  firmin: { with: 'odette', title: 'Dix-sept minutes de cuisson', text: 'Firmin a sorti sa montre, Odette a sorti son gâteau. Il attendait quelqu’un, elle attendait la fin de la cuisson. Ils ont attendu ensemble. C’était bien plus court.' },
  odette: { with: 'wanda', title: 'Le juge a goûté', text: 'Le canard de Wanda a noté le gâteau. Il est tombé dedans. Odette considère que c’est une bonne note.' },
  wanda: { with: 'ulysse', title: 'Une seconde en do majeur', text: 'Ulysse joue tant que Wanda tient sur la roue arrière. La chanson dure une seconde. On la redemande.' },
  ulysse: { with: 'perle', title: 'Le banc aux trois accords', text: 'Perle a noté sur sa carte l’endroit où Ulysse s’arrête pour chercher ses paroles. Il y a déjà onze croix. On y est très bien.' },
  perle: { with: 'kevin', title: 'La carte aux chaussettes', text: 'Perle a dessiné tous les endroits où Loris a cherché sa chaussette. En reliant les points, on obtient une chaussette. Il en a eu les larmes aux yeux.' },
  kevin: { with: 'firmin', title: 'À gauche, dix heures dix-sept', text: 'Loris est tombé à gauche, juste devant Firmin. Firmin a noté l’heure. Loris a noté le côté. Ils se sont donné rendez-vous demain, même endroit.' },

  earl: { with: 'juanita', title: 'Le cheval et le cactus', text: 'Earl a présenté son vélo à Pedro. Pedro n’a rien dit. Le vélo non plus. « Ils s’entendent bien », a conclu Earl.' },
  juanita: { with: 'virgil', title: 'Musique pour une plante', text: 'Virgil a joué pour Pedro, avec le trou au milieu. Juanita jure que le cactus a penché la tête. Il penche depuis.' },
  virgil: { with: 'mabel', title: 'Tapage diurne', text: 'Mabel a verbalisé Virgil pour note manquante. Il a demandé un délai pour la retrouver. Accordé, avec rappel en musique.' },
  mabel: { with: 'cole', title: 'Port de lasso', text: 'Mabel a demandé à Cole son permis de lasso. Il a lancé, il a attrapé le carnet de contraventions. Elle lui a mis la meilleure note.' },
  cole: { with: 'rosa', title: 'Le portrait qui bouge', text: 'Cole a posé pour Rosa. Elle n’a pas appuyé, elle a dit qu’elle s’en souviendrait. Il a gardé la pose jusqu’au soir, au cas où.' },
  rosa: { with: 'earl', title: 'Botte au soleil', text: 'Rosa a regardé la botte d’Earl sous tous les angles. « Celle-ci a vécu », a-t-elle dit. Earl a rougi. Il croyait qu’elle parlait de lui.' },

  tino: { with: 'hina', title: 'Une noix sur les fleurs', text: 'Tino a renversé un jus de coco sur la chemise de Hina. Elle a dit qu’elle n’était pas à elle. Il a dit que le jus n’était pas à lui. Ils ont ri, la tache aussi.' },
  hina: { with: 'nahele', title: 'L’enquête sous l’eau', text: 'Hina a demandé à Nahele si la chemise lui disait quelque chose. Il retenait son souffle. Elle a attendu la réponse une minute quarante.' },
  nahele: { with: 'oceane', title: 'Recensement', text: 'Océane a vu une palme passer et l’a comptée. Nahele figure donc dans l’étude, entre un mérou et une sardine. Il en a parlé à sa mère.' },
  oceane: { with: 'raoul', title: 'L’ombre idéale', text: 'Raoul a prêté la moitié de son parasol à Océane. Elle comptait les poissons, il comptait les siestes. Ils sont arrivés au même nombre.' },
  raoul: { with: 'vaimiti', title: 'Parasol en vol', text: 'Le vent a pris le parasol de Raoul. Vaimiti a lu le message : « Tout va bien, mais il fait chaud. » L’île d’en face a envoyé des éventails.' },
  vaimiti: { with: 'tino', title: 'Commande par les airs', text: 'Vaimiti a commandé deux cocos à Tino, par cerf-volant. Il en a livré cinq et un poulet. Le vocabulaire est encore jeune.' },
}
export const DUO_FROM = 2 // chapitres entendus chez l'un et chez l'autre
export const DUO_GEMS = 2
const key = (id: string) => 'duo:' + id
export const duoSeen = (s: GameState, id: string) => s.content.counters[key(id)] === 1
export const duoWith = (id: string) => REGULARS.find((x) => x.id === DUOS[id].with)!
/** À la fin d'une conversation : l'habitué rencontré a-t-il aussi croisé son compère ? */
export function crossPaths(s: GameState, id: string) {
  const d = DUOS[id]
  if (!d || duoSeen(s, id) || chaptersOf(s, id) <= DUO_FROM || chaptersOf(s, d.with) < DUO_FROM) return null
  s.content.counters[key(id)] = 1
  s.gems += DUO_GEMS
  addJournal(s, d.title, d.text, duoWith(id).img)
  return { ...d, img: duoWith(id).img }
}
