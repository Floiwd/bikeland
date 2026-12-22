// Ce que tes exploits déclenchent : une décision après le Guide, le carnet nature, les cartes signées, les objets trouvés, Dérailleur et les duels.
// Leur programmation est dans deeds.ts.
import type { Dilemma } from './dilemmas'

export const DEED_DILEMMAS: Dilemma[] = [
  {
    id: 'exploit-moustache', title: 'La moustache oubliée', img: 'histoires/moustache', followUp: true, deed: true,
    text: 'L’inspecteur du Guide est revenu, à quatre pattes dans le deuxième virage. Il a perdu sa moustache. La vraie fausse. Celle de son père.',
    choices: [
      { label: 'Fermer le virage et chercher', cost: 0.05, text: 'Trente riders en ligne, le nez dans l’herbe. Une fillette l’a trouvée : un écureuil la portait très bien. L’inspecteur l’a laissée au parc.', out: { sat: [5, 4], rep: 4 } },
      { label: 'Lui en offrir une neuve', text: 'Elle est rousse et trop grande. Il ne la quitte plus. Un mois plus tard, l’ancienne est réapparue dans une chaussure.', out: { rep: 3, gems: 5 } },
    ],
  },
  {
    id: 'exploit-plaque', title: 'Où accrocher la plaque ?', img: 'histoires/plaque', followUp: true, deed: true,
    text: 'La plaque du Guide des Sentiers est arrivée. L’équipe a déjà sorti l’échelle, le niveau à bulle et trois avis différents.',
    choices: [
      { label: 'Une inauguration avec tout le village', cost: 0.2, text: 'Le maire a coupé le ruban, puis la rallonge de la sono. Son discours n’en a été que meilleur.', out: { demand: [18, 6], rep: 5 } },
      { label: 'Au-dessus de la caisse', text: 'On la voit de loin. On voit aussi qu’elle penche. Personne ne veut remonter sur l’échelle.', out: { demand: [10, 7] } },
      { label: 'Dans la salle de l’équipe', text: 'C’est leur travail, c’est leur mur. Le lendemain, tout le monde est arrivé en avance.', out: { sat: [6, 7] } },
    ],
  },
  {
    id: 'exploit-cuisine', title: 'L’inspecteur change de métier', img: 'histoires/cuisine', followUp: true, deed: true,
    text: 'Trois sapins, il n’avait jamais fait mieux. Alors il a démissionné. Il veut un tablier, une plancha et « enfin être noté par les autres ».',
    choices: [
      { label: 'L’embaucher à l’essai', cost: 0.15, text: 'Il se met une note après chaque burger. Il est sévère. Les burgers, eux, sont remarquables.', out: { demand: [15, 8], sat: [4, 8] }, risk: { chance: 0.25, text: 'Il note aussi les clients. Un monsieur a reçu deux étoiles et une remarque sur sa façon de mâcher.', out: { demand: [10, 6], sat: [-2, 2] } } },
      { label: 'Un dimanche par mois', text: 'On réserve trois semaines à l’avance. Il porte la toque et, par nostalgie, les lunettes noires.', out: { demand: [12, 6], gems: 8 } },
    ],
  },
  {
    id: 'exploit-photographe', title: 'Sous le filet', img: 'histoires/camoufle', followUp: true, deed: true,
    text: 'Un photographe a vu ton carnet nature. Il s’est couché sous un filet il y a deux jours et il attend le renard. Le renard attend derrière lui.',
    choices: [
      { label: 'Exposer ses photos au parc', cost: 0.15, text: 'Douze tirages géants le long de la file d’attente. Pour la première fois, des gens demandent à attendre.', out: { sat: [6, 7], demand: [8, 5] } },
      { label: 'Lui dire de se retourner', text: 'Il s’est retourné. Ils se sont regardés longtemps. Il n’a pas pris la photo, et il dit que c’est la plus belle.', out: { rep: 5, gems: 8 } },
    ],
  },
  {
    id: 'exploit-reserve', title: 'Un coin pour eux', img: 'histoires/reserve', followUp: true, deed: true,
    text: 'Ton carnet nature est complet. La garde de la réserve pose une carte sur la table : la prairie, là-bas, pourrait rester sans piste, sans bruit, et à eux.',
    choices: [
      { label: 'Signer pour la prairie', cost: 0.3, text: 'Un piquet, une corde, et un silence tout neuf. Au matin, quatre paires d’oreilles dépassaient de l’herbe.', out: { rep: 12, demand: [10, 14], gems: 15 } },
      { label: 'Un sentier d’observation à pied', cost: 0.1, text: 'On y marche lentement et on chuchote. Même les adolescents. Surtout les adolescents.', out: { sat: [6, 10], rep: 6 } },
      { label: 'Fermer la prairie le matin seulement', text: 'Les animaux ont compris les horaires en deux jours. Les riders, en neuf.', out: { rep: 4, sat: [3, 6] } },
    ],
  },
  {
    id: 'exploit-mur', title: 'Le mur des signatures', img: 'histoires/dedicaces', followUp: true, deed: true,
    text: 'Neuf coureurs ont signé leur carte ici. Le menuisier propose d’en faire un mur, avec des cadres. Il a déjà acheté les clous.',
    choices: [
      { label: 'Un vrai petit musée', cost: 0.25, text: 'Maillots, cartes, et la pédale de Sam Okafor sous une vitrine. L’autre pédale est encore dans l’arbre.', out: { demand: [15, 9], rep: 5 } },
      { label: 'Laisser un feutre au public', text: 'Les visiteurs signent aussi. Au milieu des champions, une certaine Mamie Jo a écrit : « Première et unique descente. Merci, non. »', out: { sat: [7, 7] } },
    ],
  },
  {
    id: 'exploit-encheres', title: 'Vente aux enchères', img: 'histoires/encheres', followUp: true, deed: true,
    text: 'L’étagère des objets trouvés déborde. Certains attendent leur propriétaire depuis si longtemps qu’ils ont pris leurs habitudes. Et si on les vendait ?',
    choices: [
      { label: 'Une grande vente pour l’école', text: 'Le nain de jardin est parti à trois cent dix euros, après un duel terrible entre deux grands-mères. L’école aura ses vélos.', out: { rep: 9, demand: [8, 4] } },
      { label: 'Une vente pour le parc', text: 'Le commissaire-priseur a vendu le canard, le cactus, puis son propre marteau. Il était lancé.', out: { money: 0.6 } },
      { label: 'Tout garder, on ne sait jamais', text: 'Tu avais raison. Le lendemain, quelqu’un est venu chercher une échelle de trois mètres.', out: { rep: 3, gems: 6 } },
    ],
  },
  {
    id: 'exploit-concours', title: 'Dérailleur a du talent', img: 'histoires/concourschien', followUp: true, deed: true,
    text: 'Le concours canin du canton cherche un candidat. Dérailleur connaît cinq tours. Le favori, un caniche nommé Excellence, en connaît six et a un attaché de presse.',
    choices: [
      { label: 'L’inscrire', cost: 0.05, text: 'Il a donné la patte au jury, un par un, avec beaucoup de politesse. Premier prix. Excellence demande un recomptage.', out: { demand: [18, 5], gems: 8 }, risk: { chance: 0.35, text: 'Il a vu un écureuil. Dernier au classement, premier dans tous les cœurs, et l’écureuil va bien.', out: { sat: [6, 5], rep: 4 } } },
      { label: 'Organiser le concours ici', cost: 0.25, text: 'Quarante chiens, un seul bac à sable. Dérailleur, président du jury, s’est endormi pendant le discours.', out: { demand: [25, 4], rep: 4 } },
      { label: 'Il n’a rien à prouver', text: 'Il a semblé soulagé. Puis il a fait ses cinq tours, d’affilée, juste pour toi.', out: { sat: [5, 6] } },
    ],
  },
  {
    id: 'exploit-treve', title: 'Un banc pour deux', img: 'histoires/treve', followUp: true, deed: true,
    text: 'Le directeur de Mega Ride a perdu quatre fois contre toi. Il est assis sur ton banc, avec un thermos et deux tasses. « Je ne viens pas espionner. Bon. J’ai déjà fini. »',
    choices: [
      { label: 'Un forfait commun pour les deux parcs', cost: 0.2, text: 'Ses clients découvrent les vrais virages, les tiens découvrent les escaliers roulants. Chacun rentre chez soi convaincu.', out: { demand: [20, 8] } },
      { label: 'Lui apprendre à rouler', text: 'Première chute au bout de onze mètres. Il a ri si fort que ses employés ont envoyé quelqu’un vérifier.', out: { rep: 7, sat: [4, 5] } },
      { label: 'Boire le café et ne rien dire', text: 'Le soleil est descendu derrière la plus haute des pistes. « Vous ne vous lassez jamais ? » Non. Lui non plus, finalement.', out: { rep: 5, gems: 10 } },
    ],
  },
]
