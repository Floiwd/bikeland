// « Le trou » : une histoire en cinq étapes, commune aux trois montagnes. Trois façons de mener l'enquête, deux fins.
import type { Dilemma } from './dilemmas'

export const HOLE_DILEMMAS: Dilemma[] = [
  {
    id: 'trou1', title: 'Un trou dans le talus', img: 'histoires/petittrou', once: true, level: 6,
    text: 'Il est apparu lundi, au bord du deuxième virage. Rond, net, profond comme une botte. Mardi, comme deux bottes. L’équipe le rebouche chaque soir. Chaque matin, il est revenu.',
    choices: [
      { label: 'Tendre un fil et une clochette', text: 'Elle a sonné à seize heures vingt, en plein jour. Le temps d’arriver, il ne restait qu’une petite cuillère, plantée bien droite.', out: { rep: 2, then: ['trou2a', 3] } },
      { label: 'Faire venir un spécialiste des taupes', cost: 0.03, text: 'Il a reniflé le trou, il a hoché la tête, il a rangé son matériel. « Ce n’est pas une taupe. Une taupe ne laisse pas de miettes. »', out: { sat: [3, 3], then: ['trou2b', 3] } },
      { label: 'Ne plus le reboucher, pour voir', text: 'Jeudi, il fait trois bottes. Vendredi, quatre. Samedi, quelqu’un a posé un petit seau et une pancarte : « Travaux. Merci. »', out: { sat: [4, 2], then: ['trou2c', 3] } },
    ],
  },
  {
    id: 'trou2a', title: 'La piste de la cuillère', img: 'histoires/cuisine', followUp: true, once: true,
    text: 'C’est une cuillère à dessert, et le cuisinier est formel : il lui en manque onze. Il les compte depuis dimanche. Il commençait à se soupçonner lui-même.',
    choices: [
      { label: 'Compter les desserts servis', text: 'Un seul client prend sa mousse au chocolat « à emporter ». Il a huit ans, et de la terre jusqu’aux coudes.', out: { rep: 3, then: ['trou3', 4] } },
      { label: 'Laisser une douzième cuillère', text: 'Une grande, en bois, avec un mot : « Celle-ci ne plie pas. » Le soir, le trou avait doublé, et le mot disait merci.', out: { sat: [4, 3], then: ['trou3', 4] } },
    ],
  },
  {
    id: 'trou2b', title: 'Des miettes de goûter', img: 'histoires/miettes', followUp: true, once: true,
    text: 'Le spécialiste est resté, par curiosité. Il a suivi les miettes jusqu’au parking, puis jusqu’à un siège enfant, puis jusqu’à un regard très innocent.',
    choices: [
      { label: 'Ne rien dire et sourire', text: 'Le regard innocent a tenu quatre secondes. Puis il a demandé si l’on avait une échelle. « Pour une affaire. »', out: { sat: [4, 3], then: ['trou3', 4] } },
      { label: 'Analyser les miettes', cost: 0.01, text: 'Sablé, beurre, un peu de framboise. Le café a reconnu sa recette, et son plus fidèle client de seize heures.', out: { rep: 3, then: ['trou3', 4] } },
    ],
  },
  {
    id: 'trou2c', title: 'Un chantier bien tenu', img: 'histoires/travaux', followUp: true, once: true,
    text: 'Le trou a maintenant une bâche, un planning et une boîte à idées. Quelqu’un y a glissé : « Il faudrait un ascenseur. » Quelqu’un d’autre : « Il faudrait un adulte. »',
    choices: [
      { label: 'Signer le planning', text: 'Dans la case « adulte », il n’y avait que des points d’interrogation. Le lendemain, on t’avait réservé un casque et la tranche de seize heures.', out: { sat: [5, 3], then: ['trou3', 4] } },
      { label: 'Faire contrôler les parois', cost: 0.03, text: 'Le chef d’équipe est descendu avec un niveau. Il est remonté songeur. « C’est mieux étayé que ma cave. »', out: { cond: 5, then: ['trou3', 4] } },
    ],
  },
  {
    id: 'trou3', title: 'Félix, huit ans, pressé', img: 'histoires/felix', followUp: true, once: true,
    text: 'Il est assis au bord, les pieds dans le vide. Sa meilleure amie a déménagé de l’autre côté de la Terre. Il a regardé sur le globe : « C’est tout droit. »',
    choices: [
      { label: 'Descendre dans le trou et creuser avec lui', text: 'Une heure, quarante centimètres, trois vers de terre très surpris. Il a fait le calcul : à ce rythme, il aura fini avant la retraite.', out: { sat: [5, 4], then: ['trou4', 5] } },
      { label: 'Lui apporter un vrai globe et une ficelle', text: 'Vous avez mesuré. C’est loin, par n’importe quel bout. Il a gardé la ficelle. « Au moins, maintenant, je sais combien. »', out: { rep: 3, then: ['trou4', 5] } },
    ],
  },
  {
    id: 'trou4', title: 'Que faire du trou ?', img: 'histoires/grandtrou', followUp: true, once: true,
    text: 'Il fait la taille d’un vélo, à présent, et l’équipe ne peut plus passer devant sans soupirer. Félix a posé sa cuillère. Il attend ta décision, très droit, comme au tribunal.',
    choices: [
      { label: 'Le finir : un passage sous la piste', cost: 0.12, text: 'Il ne va pas au bout du monde. Il va de l’autre côté du virage. Félix a dessiné l’entrée, et l’équipe a creusé pour de vrai.', out: { sat: [4, 4], rep: 2, then: ['trou5a', 6] } },
      { label: 'Y enfouir une lettre pour elle', text: 'Félix l’a écrite en entier, sans une faute, sauf « dépêche ». On a rebouché. Puis, sans le lui dire, l’équipe a mis une copie à la poste.', out: { rep: 4, then: ['trou5b', 6] } },
    ],
  },
  {
    id: 'trou5a', title: 'L’autre côté', img: 'histoires/tunnel', followUp: true, once: true,
    text: 'Le passage ouvre ce matin. Au-dessus de l’entrée, Félix a peint : « L’autre côté de la Terre, 6 mètres. » Un appareil est posé à la sortie, avec un visage dedans. Elle est debout en pleine nuit pour voir ça.',
    choices: [
      { label: 'Le laisser passer le premier', text: 'Il a roulé six mètres dans le noir. À la sortie, elle a crié « tu y es ! ». Personne n’a rien ajouté pendant un bon moment.', out: { gems: 7, sat: [7, 6], rep: 3 } },
      { label: 'Faire passer tout le parc', text: 'Deux cents riders, un par un, et chacun dit bonjour à l’écran. Elle a fini par s’endormir au cent quarantième, avec un grand sourire.', out: { gems: 7, demand: [16, 5], sat: [5, 4] } },
    ],
  },
  {
    id: 'trou5b', title: 'Une réponse est sortie de terre', img: 'histoires/enveloppe', followUp: true, once: true,
    text: 'Félix a trouvé une enveloppe plantée dans le talus, avec des timbres jamais vus. L’équipe regarde ailleurs, tous en même temps. « J’ai commencé à creuser aussi », écrit-elle. « On se retrouve au milieu. »',
    choices: [
      { label: 'Installer une boîte aux lettres dans le talus', cost: 0.02, text: 'Elle est ronde, et profonde comme une botte. D’autres enfants s’en servent. Le facteur fait semblant de ne pas savoir.', out: { gems: 7, sat: [6, 6], rep: 4 } },
      { label: 'L’inviter pour les vacances', cost: 0.05, text: 'Elle est arrivée par la route, avec sa propre cuillère. Félix l’a examinée longtemps, puis il a dit que c’était du bon matériel.', out: { gems: 7, rep: 8, sat: [4, 4] } },
    ],
  },
]
