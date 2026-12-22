// L'équipe, la fin de saison, et ce que devient l'ancien parc quand on en lance un nouveau.
import type { GameState } from '../state'
import type { Dilemma } from './dilemmas'

const crew = (s: GameState) => s.crew
const newPark = (n: number) => (s: GameState) => s.prestige.count >= n
const managers = (n: number) => (s: GameState) => Object.values(s.buildings).filter((b) => b.manager).length >= n

export const TEAM_DILEMMAS: Dilemma[] = [
  // --- l'équipe ---
  {
    id: 'pelle', title: 'La pelle du chef', img: 'histoires/pelle', once: true, when: crew,
    text: 'La pelle préférée du chef shaper s’est cassée net. Il la tenait de son père, et il n’a pas dit un mot depuis ce matin.',
    choices: [
      { label: 'La faire réparer', cost: 0.05, text: 'Le menuisier refait le manche à l’identique. Le chef creuse trois virages d’un trait, en sifflant.', out: { cond: 15, sat: [2, 3] } },
      { label: 'L’accrocher dans l’atelier', text: 'Avec une plaque à son nom. Le chef passe la saluer chaque matin, puis prend une pelle neuve.', out: { rep: 2, cond: 6 } },
    ],
  },
  {
    id: 'vestiaire', title: 'Le mystère du frigo', img: 'histoires/frigo', when: managers(2),
    text: 'Quelqu’un mange le dessert des autres dans le frigo de l’équipe. L’ambiance est au soupçon et les post-it se multiplient.',
    choices: [
      { label: 'Un dessert pour tout le monde', cost: 0.04, text: 'Le vendredi devient le jour du gâteau. Le coupable ne se dénonce pas, mais il fait la vaisselle.', out: { sat: [3, 4] } },
      { label: 'Mener l’enquête', text: 'C’était la chienne du voisin, qui sait ouvrir les portes. Elle est officiellement nommée agente de sécurité.', out: { sat: [2, 3], rep: 1 }, risk: { chance: 0.3, text: 'L’enquête conclut que c’était toi, un soir de fatigue. Tu paies ta tournée.', out: { sat: [3, 2], money: -0.02 } } },
    ],
  },
  {
    id: 'promotion', title: 'Deux candidats, un poste', img: 'histoires/equipe', once: true, when: managers(3), level: 5,
    text: 'Il te faut un responsable d’équipe. Sam connaît tout le monde. Inès connaît tous les chiffres.',
    choices: [
      { label: 'Choisir Sam', text: 'Le planning est un peu flou, mais personne ne veut plus rater une journée de travail.', out: { sat: [5, 6] } },
      { label: 'Choisir Inès', text: 'Elle trouve trois abonnements que personne n’utilisait. Le parc respire.', out: { money: 0.5 } },
      { label: 'Les nommer tous les deux', cost: 0.2, text: 'Ils se complètent, se chamaillent, et finissent les phrases l’un de l’autre.', out: { sat: [4, 6], rep: 3 } },
    ],
  },
  {
    id: 'saisonniere', title: 'La saisonnière de juillet', img: 'histoires/benevoles', months: [2, 3], level: 2,
    text: 'Elle sait skier, coudre, conduire un tracteur et parler islandais. Elle n’a jamais touché un vélo et te l’annonce avec le sourire.',
    choices: [
      { label: 'L’embaucher', cost: 0.08, text: 'En trois jours, elle tient la caisse, répare la bâche et rassure un groupe d’Islandais.', out: { sat: [5, 4] } },
      { label: 'Lui prêter un vélo', text: 'Elle revient le soir, couverte de boue, et prend un abonnement pour la saison.', out: { demand: [6, 4] } },
    ],
  },
  // --- la fin de saison ---
  {
    id: 'inventaire', title: 'Le grand inventaire', img: 'histoires/inventaire', months: [6],
    text: 'Fin de saison : on compte tout. Il manque deux casques, il y a trois guitares en trop et personne ne sait d’où vient le canoë.',
    choices: [
      { label: 'Tout vendre aux enchères', text: 'Le canoë déclenche une bataille mémorable. Le parc ferme ses comptes avec le sourire.', out: { money: 0.4 } },
      { label: 'Donner au village', text: 'L’école reçoit les guitares. On les entend depuis les pistes. On les entend beaucoup.', out: { rep: 5 } },
    ],
  },
  {
    id: 'derniere-descente', title: 'La dernière descente', img: 'histoires/bougies', months: [6], level: 3,
    text: 'L’équipe voudrait fermer la saison par une descente à la bougie, tous ensemble, visiteurs compris.',
    choices: [
      { label: 'Offrir la soirée', cost: 0.15, text: 'Des centaines de petites flammes descendent en silence. On se dit à l’an prochain, et on le pense.', out: { rep: 5, sat: [6, 4] } },
      { label: 'Le faire entre soi', text: 'Vingt bougies, vingt personnes, une seule photo. Elle est accrochée dans le bureau.', out: { sat: [4, 4] } },
    ],
  },
  // --- après un nouveau parc ---
  {
    id: 'ancien-parc', title: 'Une lettre de l’ancien parc', img: 'histoires/carnet', once: true, priority: true, when: newPark(1),
    text: 'L’équipe qui a repris ton premier parc t’écrit. Tout va bien, mais personne n’ose toucher à ton virage préféré sans ton accord.',
    choices: [
      { label: 'Aller leur montrer', cost: 0.1, text: 'Tu passes la journée là-bas, une pelle à la main. Au retour, une dizaine de riders t’ont suivi.', out: { demand: [14, 5], sat: [2, 3] } },
      { label: 'Leur faire confiance', text: '« Changez tout, si vous voulez. » Ils n’ont rien changé, sauf le panneau : il porte ton nom.', out: { rep: 5 } },
    ],
  },
  {
    id: 'habitues', title: 'Les habitués débarquent', img: 'histoires/habitues', once: true, priority: true, when: newPark(1), level: 2,
    text: 'Un minibus se gare. Ce sont les fidèles de ton ancien parc, avec leurs chaises pliantes et leur place attitrée dans la file.',
    choices: [
      { label: 'Leur offrir la journée', cost: 0.12, text: 'Ils racontent tes débuts à qui veut l’entendre. L’histoire grossit à chaque version.', out: { rep: 4, demand: [12, 5] } },
      { label: 'Leur demander leur avis', text: 'Onze pages. Dont neuf sur l’emplacement des toilettes. Ils n’ont pas tort.', out: { sat: [5, 5] } },
    ],
  },
  {
    id: 'livre', title: 'On veut écrire ton histoire', img: 'histoires/carnet', once: true, priority: true, when: newPark(3),
    text: 'Un éditeur te propose un livre sur tes parcs. Il a déjà le titre : « Une pelle et beaucoup de patience ».',
    choices: [
      { label: 'Tout raconter', text: 'Même la fois où la navette est partie sans chauffeur. Surtout celle-là. Le livre est un succès.', out: { demand: [22, 7], gems: 10 } },
      { label: 'Laisser parler l’équipe', text: 'Chacun écrit un chapitre. Le plus beau est celui du chien.', out: { rep: 8, sat: [4, 5] } },
    ],
  },
  {
    id: 'apprentie', title: 'Quelqu’un veut se lancer', img: 'histoires/carnet', once: true, priority: true, when: newPark(2),
    text: 'Ambre, 24 ans, a acheté une colline vide à deux vallées d’ici. Elle a un carnet, un café froid et mille questions pour toi.',
    choices: [
      { label: 'Lui ouvrir tes carnets', text: 'Elle recopie tout, même les ratures. Six mois plus tard, elle t’invite à couper son ruban.', out: { rep: 7 } },
      { label: 'Lui prêter une équipe', cost: 0.25, text: 'Ses premiers virages ressemblent un peu aux tiens. Vos deux parcs s’envoient leurs visiteurs.', out: { demand: [18, 8], rep: 3 } },
    ],
  },
]
