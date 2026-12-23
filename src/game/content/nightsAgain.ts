// La suite du carnet de nuit : quand toutes les soirées ont été vécues, chacune revient une fois, plus tard, avec ce qu'elle est devenue.
// Seulement les textes : nights.ts choisit le soir. Toute nouvelle soirée doit avoir sa suite (testé).
export interface NightAgain { name: string; text: string }
export const NIGHTS_AGAIN: Record<string, NightAgain> = {
  frontale: { name: 'La première lampe', text: 'La débutante de la dernière lampe roule maintenant devant. Derrière elle, quelqu’un descend très lentement. Elle s’arrête à chaque virage, et elle applaudit.' },
  bougies: { name: 'Une lanterne de trop', text: 'Ils ont compté les lanternes au départ : trente. À l’arrivée : trente et une. Personne ne sait qui s’est ajouté. On l’a laissé rire avec les autres.' },
  etoiles: { name: 'Quelqu’un d’autre au télescope', text: 'Le rider qui avait vu Saturne est revenu avec son propre télescope. La dame s’est assise à côté. Ce soir, c’est lui qui prête, et elle qui oublie de redescendre.' },
  guitare: { name: 'Le quatrième accord', text: 'Il a joué un quatrième accord, par accident. Tout le monde s’est tu. Il s’est excusé et il est revenu aux trois autres. Ovation.' },
  bal: { name: 'Le bal n’est plus improvisé', text: 'La file s’était mise sur son trente et un. L’accordéon n’est pas venu. Alors Maurice a tapé sur la caisse, et la caisse sonnait très juste.' },
  film: { name: 'La suite du film muet', text: 'Le son était réparé. Le public a demandé qu’on le coupe. Le méchant a gardé l’accent du village, et il a fini par épouser la boulangère.' },
  thermos: { name: 'Assemblée générale', text: 'Le club du thermos a tenu sa première assemblée sur le même tronc. Trésorerie : deux sachets de thé. Adopté à l’unanimité, sauf une voix qui dormait.' },
  soupe: { name: 'La marmite a voyagé', text: 'La gardienne est descendue avec sa marmite, pour une fois. Elle a demandé où était la louche des riders. Chacun en a sorti une de son sac. Ils avaient espéré.' },
  ondes: { name: 'La voix rend visite', text: 'Un monsieur est resté près de la barrière jusqu’à la fermeture. En partant, il a dit : « Bien joué, vous tous. » On a reconnu la voix. La voiture était déjà loin.' },
  tambours: { name: 'La réponse aux tambours', text: 'Ce soir, les riders ont répondu, avec leurs pompes sur leurs cadres. Il y a eu un silence sur la plage. Puis les tambours ont repris, deux fois plus fort.' },
  feu: { name: 'Le balcon est complet', text: 'Il n’y avait pas de feu d’artifice, ce soir. Au virage du balcon, il y avait quand même du monde. « On garde la place », a expliqué quelqu’un.' },
  hibou: { name: 'Le passager a ses habitudes', text: 'Le hibou est revenu, même guidon, même silence. Le rider avait préparé un petit forfait en carton. Le hibou l’a pris dans son bec. Il est en règle.' },
  filantes: { name: 'Le vingt-quatrième vœu', text: 'Ils étaient de nouveau dans l’herbe. Une seule étoile est passée, très lente, très longue. C’était la navette, qui les attendait, tous phares allumés.' },
  herisson: { name: 'Le hérisson fait école', text: 'Il a retraversé, au même endroit. Derrière lui, il y en avait quatre, tout petits. Vingt-six minutes. Quelqu’un a posé son gilet jaune et a fait la circulation.' },
  pleinelune: { name: 'Les ombres en retard', text: 'Pleine lune encore. En bas, ils ont attendu leurs ombres une minute, par politesse. Un enfant a juré que la sienne était arrivée en souriant.' },
  lucioles: { name: 'Le poing ouvert', text: 'L’enfant est revenue sur la passerelle et a ouvert la main. Une luciole s’y est posée, d’elle-même. « Tu vois, a-t-elle dit à son père, elle avait retenu. »' },
  boulanger: { name: 'Erreur volontaire', text: 'Le boulanger s’est trompé d’heure pour la dixième fois. Sa femme l’accompagnait, pour vérifier. Elle a mangé deux pains au lait et elle a tout compris.' },
  saxo: { name: 'Duo avec la montagne', text: 'La montagne a joué une note de plus que lui, ce soir. Il a baissé son saxophone. De l’autre versant, quelqu’un d’autre répétait loin de ses voisins.' },
  veillee: { name: 'L’ambiance n’est pas en supplément', text: 'L’orage grondait, le courant tenait bon. Un client a demandé au mécano d’éteindre et de sortir les bougies. La réparation a pris deux heures. Il est ravi.' },
  guinguette: { name: 'Cinquante-trois ans', text: 'Ils sont revenus, un an de mariage en plus. Les ampoules étaient éteintes. Toute la file a allumé sa lampe et a formé un cercle. Ils ont dansé deux fois.' },
  biches: { name: 'Une place réservée', text: 'La famille est repassée. Quelqu’un avait accroché une pancarte : « Priorité aux abonnés. » Le cerf l’a lue, ou il l’a reniflée. Il est passé la tête haute.' },
  hamac: { name: 'Réservation du hamac', text: 'Il est revenu avec un oreiller, un réveil et un ami. Le réveil a sonné. Ils l’ont mis dans le casque, et le casque sous l’oreiller.' },
  fildor: { name: 'Le dernier point', text: 'La brume est remontée après la pluie. Chacun a suivi la lampe d’avant, comme l’autre fois. En bas, la dernière lampe s’est arrêtée : la montagne était recousue.' },
  antenne: { name: 'La file répond', text: 'La radio a demandé : « Ceux qui descendent encore, vous êtes là ? » La file a crié oui. Dans le studio, à onze kilomètres, ils jurent avoir entendu.' },
}
/** Le dernier soir : tout le monde revient en même temps. */
export const WHITE_NIGHT = {
  name: 'La nuit blanche', img: 'nuits/filantes', gems: 10,
  text: 'Ils sont tous revenus, le même soir, sans se prévenir : les trente et une lanternes, le hibou en règle, le club du thermos, les danseurs, le saxophone et son écho. Personne n’a voulu fermer. On a regardé le jour se lever sur les pistes, et on a rouvert.',
}
