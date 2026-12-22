// Les accusés de réception : chaque colis bien livré par la tyrolienne vaut un mot de son destinataire, rangé dans l'album.
import type { GameState } from '../state'

/** `note` : écrit au premier colis livré ; `extra` : ajouté quand un colis tombe dans le mille. */
export const RECEIPTS: Record<string, { from: string; note: string; extra: string }> = {
  snack: { from: 'Momo', note: 'Rouleau bien reçu. La pâte s’est rendue sans combattre. Il y a une part pour toi, elle ne tiendra pas jusqu’à ce soir.', extra: 'Tombé pile sur le plan de travail ! J’ai ajouté une deuxième part. Il en reste une.' },
  cafe: { from: 'Gaspard', note: 'La montre marche. J’ai découvert que je faisais le café depuis vingt-six minutes. Les clients ne dormiront plus avant jeudi.', extra: 'Atterrie dans la soucoupe. Mon père a dit « mouais ». Encadre ce papier.' },
  atelier: { from: 'Édouard', note: 'Clé reçue et rangée par taille. Ce matin, elle est rangée par couleur. L’enquête reprend.', extra: 'Elle est tombée dans la bonne case. La seule fois de l’histoire de cet atelier.' },
  secours: { from: 'Solange', note: 'L’ourson a deux pansements, dont un avec des dinosaures. Il n’a pas pleuré. Le livreur suivant, si.', extra: 'Livraison en douceur, aucun point de suture. J’en ferais presque un métier plus calme.' },
  camping: { from: 'Aristide', note: 'Le chausson gauche a retrouvé le droit, devant tout le camping. On a chanté. C’était avant vingt-deux heures.', extra: 'Tombé devant la bonne tente, dans le bon sens. Il n’y avait plus qu’à mettre le pied dedans.' },
  observatoire: { from: 'Aïssatou', note: 'Avec ces lunettes, je vois enfin mes propres notes. J’avais écrit : « Acheter des lunettes ».', extra: 'Trajectoire parfaite. Une comète aurait fait moins propre. Je l’ai inscrite dans le registre.' },
  musee: { from: 'Théodule', note: 'Le dentier est en vitrine, entre deux guidons. Un visiteur l’a reconnu. Nous négocions.', extra: 'Il est arrivé entier et souriant. Je n’en demande pas tant à mes visiteurs.' },
  boutique: { from: 'Josiane', note: 'Nœud papillon posé à temps. Le client portait toujours du jaune, mais on ne regardait plus le jaune.', extra: 'Il s’est posé sur le mannequin, déjà droit. Je t’embauche quand tu veux. Pas en jaune.' },
  parcenfants: { from: 'Marius', note: 'Le canard a été élu vice-président. Je reste président, jusqu’au goûter. Il a de bonnes idées, il parle peu.', extra: 'En plein dans la mare, avec une éclaboussure notée neuf par un jury de six enfants.' },
  hebergement: { from: 'Archibald', note: 'La chambre 12 a eu son gâteau, et presque toute sa bougie. Les autres chambres demandent si elles ont droit au vélo volant.', extra: 'La bougie brûlait encore. J’ai fait comme si c’était dans le prix de la chambre.' },
  photo: { from: 'Irma', note: 'La moumoute est arrivée avant son propriétaire. J’ai fait un portrait d’elle, seule. Il se vend très bien.', extra: 'Elle s’est posée sur la bonne tête, en vol. J’avais le doigt sur le bouton. Je n’ai plus rien à prouver.' },
  ecole: { from: 'Kévin', note: 'Le nain est en place dans le slalom. Il regarde loin, lui. Je le donne en exemple.', extra: 'Il est tombé debout, exactement au troisième piquet. Mes élèves pensent que c’est moi qui l’ai appris au nain.' },
  lavage: { from: 'Colette', note: 'Chaussette lavée. Elle est bien bleue, je l’avais dit. J’ai pris l’air surpris quand même, pour ne pas la vexer.', extra: 'Dans le seau, du premier coup ! Turbo a rentré ses cornes, puis il a applaudi à l’intérieur.' },
  resto: { from: 'Gontran', note: 'Le sandwich a été identifié. Je connais cette morsure. Le coupable dînera debout.', extra: 'Livré sur l’assiette. J’ai ajouté un brin de persil et je l’ai mis à la carte, pour rire. Trois commandes.' },
  spa: { from: 'Ondine', note: 'Masque et tuba reçus. On a retrouvé un champion au fond du bain froid. Il allait bien, il réfléchissait.', extra: 'Tombé dans l’eau sans un bruit. Ici, c’est le plus beau compliment que l’on puisse faire à un colis.' },
  glacier: { from: 'Luigi', note: 'J’ai goûté la glace au cactus. Je cherche toujours le quatrième parfum. Je cherche aussi une pince à épiler.', extra: 'Posé droit dans son pot, entre la vanille et la fraise. Il a l’air chez lui. Je lui sonne la cloche le matin.' },
  scene: { from: 'Cyprien', note: 'La flûte a joué ce soir. Le flûtiste aussi, mais surtout la flûte. Un, deux, merci.', extra: 'Elle est tombée pendant le silence du deuxième morceau. Le public a cru que c’était écrit.' },
}
const K = 'accuse:'
/** 0 : rien, 1 : livré, 2 : dans le mille au moins une fois. */
export const receipt = (s: GameState, to: string) => { const v = s.content.counters[K + to]; return v >= 2 ? 2 : v >= 1 ? 1 : 0 }
/** Un colis arrivé : vrai si le destinataire écrit quelque chose de nouveau. */
export function signReceipt(s: GameState, to: string, spotOn: boolean): boolean {
  const level = spotOn ? 2 : 1
  if (!RECEIPTS[to] || receipt(s, to) >= level) return false
  s.content.counters[K + to] = level
  return true
}
export const receiptText = (s: GameState, to: string) => {
  const { from, note, extra } = RECEIPTS[to]
  return `${from} : ${note} ${receipt(s, to) === 2 ? extra : 'Vise le milieu du toit : il reste de la place sur la feuille.'}`
}
