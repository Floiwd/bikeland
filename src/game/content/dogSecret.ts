// Le secret de Dérailleur : une fois ses huit tours appris, il disparaît chaque soir. Un chapitre tous les dix points de complicité, puis son neuvième tour.
// Seulement les textes et la lecture : dog.ts compte les points.
export interface SecretPage { title: string; img: string; text: string }
export const SECRET_FROM = 90, SECRET_STEP = 10, SECRET_GEMS = 2
export const SECRET: SecretPage[] = [
  { title: 'Dix-neuf heures', img: 'patte', text: 'Depuis quelques jours, à dix-neuf heures pile, Dérailleur se lève, s’étire, et s’en va. Il revient une heure plus tard avec l’air de celui qui n’a rien fait.' },
  { title: 'La gamelle intacte', img: 'gamelle', text: 'Il est parti sans finir sa gamelle. C’est la première fois. L’équipe a convoqué une réunion. La gamelle était à l’ordre du jour.' },
  { title: 'Première filature', img: 'balle', text: 'Quelqu’un l’a suivi, caché derrière un arbuste. Dérailleur s’est assis à côté de l’arbuste et a attendu poliment qu’on ait fini.' },
  { title: 'Un gant qui n’est à personne', img: 'gant', text: 'Il est rentré avec un petit gant bleu, taille huit ans. Il ne l’a donné à personne. Il l’a posé près de la porte, bien à plat.' },
  { title: 'Il apprend les visages', img: 'calin', text: 'Le matin, il se couche à l’entrée et regarde passer chaque rider. Pas les vélos : les visages. Certains le saluent. Il a l’air de cocher quelque chose.' },
  { title: 'La lampe du dernier virage', img: 'casque', text: 'Un rider raconte : il faisait presque nuit, sa lampe est morte, et un chien casqué a marché devant lui jusqu’en bas. « Il se retournait à chaque virage. »' },
  { title: 'Le petit gant retrouve sa main', img: 'laisse', text: 'Une fillette est revenue avec une seule main au chaud. Dérailleur était déjà debout, le gant dans la gueule. Il l’attendait depuis neuf jours.' },
  { title: 'Deuxième filature', img: 'saut', text: 'Cette fois, on l’a suivi de loin. Il remonte toutes les pistes, une par une, truffe au sol. En haut de chacune, il s’assoit et il écoute.' },
  { title: 'Ce qu’il cherche', img: 'secours', text: 'Ce soir-là, il s’est arrêté net. En contrebas, quelqu’un avait déraillé et n’osait pas appeler. Dérailleur a aboyé deux fois. Il n’aboie jamais.' },
  { title: 'Neuvième tour : ne laisser personne', img: 'drapeau', text: 'On a compris. Il compte les riders le matin, et il les recompte le soir. Quand le dernier est rentré, il rentre aussi. Personne ne lui a appris. Désormais, à dix-neuf heures, l’équipe remonte avec lui.' },
]
export const secretAt = (i: number) => SECRET_FROM + i * SECRET_STEP
/** Chapitres connus pour ce nombre de points de complicité. */
export const secretPages = (bond: number) => Math.max(0, Math.min(SECRET.length, Math.floor((bond - SECRET_FROM) / SECRET_STEP) + 1))
