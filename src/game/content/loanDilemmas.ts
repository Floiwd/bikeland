// « Le vélo de personne » : une histoire en cinq étapes, commune aux trois montagnes. Trois personnes à qui le prêter, et deux fins.
import type { GameState } from '../state'
import type { Dilemma } from './dilemmas'

/** Marthe, la trace du matin et le vélo de personne : les trois histoires ont eu leur fin. */
const allTold = (s: GameState) => [['marthe6a', 'marthe6b'], ['trace4a', 'trace4b'], ['pret5a', 'pret5b']].every((ends) => ends.some((e) => s.content.seen[e] !== undefined))

export const LOAN_DILEMMAS: Dilemma[] = [
  {
    id: 'pret1', title: 'Le vélo de personne', img: 'histoires/velojaune', once: true, level: 7,
    text: 'Un vélo jaune attend au râtelier, sans antivol. Une étiquette pend au guidon : « Je ne suis à personne. Prêtez-moi à quelqu’un qui n’ose pas demander. » Un carnet vide est glissé sous la selle.',
    choices: [
      { label: 'Le prêter au plongeur du restaurant', text: 'Il lave les assiettes de ceux qui roulent depuis deux saisons. Il a dit non, puis il a demandé à quelle heure.', out: { sat: [3, 3], then: ['pret2a', 3] } },
      { label: 'Le prêter à l’homme du banc', text: 'Il vient tous les jeudis, il regarde, il rentre. Il a rougi. « C’est que je n’ai jamais appris. »', out: { rep: 2, then: ['pret2b', 3] } },
      { label: 'Le prêter à la dame aux sacs', cost: 0.01, text: 'Elle traverse le parc chaque jour avec ses courses. L’atelier a ajouté un panier. Elle a ajouté un poireau.', out: { rep: 2, then: ['pret2c', 3] } },
    ],
  },
  {
    id: 'pret2a', title: 'Première page du carnet', img: 'histoires/carnetjaune', followUp: true, once: true,
    text: '« Je connaissais les pistes par les taches sur les assiettes. Terre rouge, terre noire, gadoue. En vrai, c’est mieux. » C’est signé : le plongeur.',
    choices: [
      { label: 'Décaler son service d’une heure', cost: 0.03, text: 'La vaisselle attend un peu. Personne ne s’en plaint, surtout pas la vaisselle.', out: { sat: [4, 4], then: ['pret3', 5] } },
      { label: 'Lui laisser choisir le suivant', text: 'Il a cherché longtemps. Il a choisi le livreur, qui dit toujours « un jour ». Il lui a répondu : « Mardi. »', out: { rep: 3, then: ['pret3', 5] } },
    ],
  },
  {
    id: 'pret2b', title: 'Première page du carnet', img: 'histoires/carnetjaune', followUp: true, once: true,
    text: '« Cinquante-sept ans. Onze mètres sans poser le pied. Je note la date, parce que personne ne me croira. » En dessous, une monitrice a écrit : « Moi, je l’ai vu. »',
    choices: [
      { label: 'Peindre une ligne à onze mètres', cost: 0.01, text: 'Le lendemain, il est tombé à douze. Il s’est relevé en réclamant de la peinture.', out: { sat: [5, 3], then: ['pret3', 5] } },
      { label: 'Déplacer son banc plus loin', text: 'Vingt mètres plus loin, face au virage. Il a compris la plaisanterie, puis il y est allé à vélo.', out: { rep: 3, then: ['pret3', 5] } },
    ],
  },
  {
    id: 'pret2c', title: 'Première page du carnet', img: 'histoires/carnetjaune', followUp: true, once: true,
    text: '« Je rentre en huit minutes, au lieu de quarante. Il me reste trente-deux minutes. Je ne savais plus quoi en faire. J’ai pris la piste. » Une trace de tomate sert de signature.',
    choices: [
      { label: 'Lui offrir un casque à sa taille', cost: 0.02, text: 'Elle l’a choisi rouge. « Comme ça, on ne voit pas la tomate. »', out: { sat: [4, 3], then: ['pret3', 5] } },
      { label: 'Lui demander ce que valent les virages', text: '« Le deuxième est bon. Le quatrième casse les œufs. » L’équipe a repris le quatrième. On a testé avec des œufs.', out: { cond: 5, rep: 2, then: ['pret3', 5] } },
    ],
  },
  {
    id: 'pret3', title: 'Le vélo n’est pas rentré', img: 'histoires/inventaire', followUp: true, once: true,
    text: 'Le râtelier est vide depuis trois jours. Sept personnes l’ont eu, sept pages sont écrites, et la huitième n’a pas signé. À l’atelier, on commence à dire « je l’avais dit ».',
    choices: [
      { label: 'Attendre encore', text: 'Le quatrième jour, il est là, lavé, avec une sonnette neuve. « Pardon. Mon frère voulait essayer. Puis son voisin. »', out: { rep: 4, then: ['pret4', 5] }, risk: { chance: 0.3, text: 'Il revient au bout d’une semaine, une roue voilée et un mot confus. L’atelier râle, redresse la roue, et finit par rire du mot.', out: { rep: 1, sat: [2, 2], then: ['pret4', 5] } } },
      { label: 'Mettre une affiche', cost: 0.01, text: '« Cherche vélo de personne. » Onze appels, dont neuf pour proposer un autre vélo. Le jaune est rentré tout seul le lendemain.', out: { rep: 3, then: ['pret4', 5] } },
    ],
  },
  {
    id: 'pret4', title: 'Armande lit le carnet', img: 'histoires/armande', followUp: true, once: true,
    text: 'Une dame reconnaît le vélo, puis s’assoit dans l’atelier pour lire les vingt pages. « Il était à ma sœur. Elle le prêtait à tout le monde. Je ne savais pas comment continuer. »',
    choices: [
      { label: 'Ouvrir un râtelier de vélos à personne', cost: 0.08, text: 'Armande a peint le râtelier en jaune. Le soir même, quelqu’un y a laissé un vélo bleu, sans rien dire.', out: { rep: 4, sat: [4, 4], then: ['pret5a', 7] } },
      { label: 'Laisser le vélo continuer sa route', text: 'Armande a écrit l’adresse d’un autre parc sur l’étiquette. Le livreur l’a chargé entre deux caisses de tomates.', out: { rep: 5, then: ['pret5b', 7] } },
    ],
  },
  {
    id: 'pret5a', title: 'Quatorze vélos sans antivol', img: 'histoires/velosjaunes', followUp: true, once: true,
    text: 'Le râtelier jaune déborde. Des vélos arrivent la nuit, réparés, avec leur carnet. Aucun n’a été volé. L’assurance demande comment c’est possible.',
    choices: [
      { label: 'Fêter le centième emprunt', cost: 0.05, text: 'C’est l’homme du banc, qui vient chercher un vélo pour sa femme. Armande a coupé le ruban. Le ruban a été prêté aussi.', out: { gems: 7, demand: [16, 5], sat: [5, 4] } },
      { label: 'Répondre à l’assurance', text: '« Difficile de voler ce que l’on vous donne. » L’assurance a encadré la lettre. L’expert est venu emprunter un vélo.', out: { gems: 7, rep: 7, sat: [4, 4] } },
    ],
  },
  {
    id: 'pret5b', title: 'Des nouvelles du vélo jaune', img: 'histoires/photocopies', followUp: true, once: true,
    text: 'Un paquet contient des photocopies du carnet : soixante pages, quatre parcs, deux langues. Une mariée, un maire, un garçon qui n’osait pas. Le vélo a changé trois fois de selle et jamais de couleur.',
    choices: [
      { label: 'Lire les pages à voix haute, un soir', cost: 0.03, text: 'Armande a commencé. Puis le plongeur a pris la suite, puis la salle entière. On a fini à minuit, avec le nez qui coulait.', out: { gems: 7, sat: [7, 5], rep: 3 } },
      { label: 'Envoyer un deuxième vélo', cost: 0.05, text: 'Vert, cette fois. L’étiquette dit : « Je cherche un vélo jaune. Si vous le voyez, dites-lui que tout va bien. »', out: { gems: 7, rep: 8, demand: [8, 5] } },
    ],
  },
]

export const CROSSED_DILEMMAS: Dilemma[] = [
  {
    id: 'croisee', title: 'Trois histoires à la même table', img: 'histoires/banquet', once: true, priority: true, when: allTold,
    text: 'Le hasard, un orage et une seule table libre. Édith rentre de sa nuit, Armande a le carnet jaune sous le bras, et la boulangère pose le portrait de Marthe pour découper le pain.',
    choices: [
      { label: 'S’asseoir avec elles', text: 'Armande lit une page. Édith pleure un peu. La boulangère dit que Marthe prêtait aussi son vélo, tous les dimanches. Personne n’a vu l’orage finir.', out: { gems: 8, sat: [6, 6], rep: 3 } },
      { label: 'Garder cette table pour de bon', cost: 0.04, text: 'Un petit mot est gravé dessous : « Réservée à ceux qui ont quelque chose à raconter. » Elle n’est jamais vide.', out: { gems: 8, rep: 8, demand: [8, 5] } },
    ],
  },
]
