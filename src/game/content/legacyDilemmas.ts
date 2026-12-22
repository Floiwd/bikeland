// La saga des parcs : ce qui n'arrive qu'à ceux qui ont déjà laissé un ou plusieurs parcs derrière eux.
// Prioritaires : la réserve de décisions est si grande qu'on ne les verrait presque jamais.
import type { GameState } from '../state'
import type { Dilemma } from './dilemmas'

/** Au moins n parcs transmis, et l'histoire précédente déjà vécue. */
const parks = (n: number, after?: string) => (s: GameState) => s.prestige.count >= n && (!after || s.content.seen[after] !== undefined)

export const LEGACY_DILEMMAS: Dilemma[] = [
  // --- Ambre, l'apprentie ---
  {
    id: 'ambre2', title: 'La colline d’Ambre déborde', img: 'histoires/ambre1', once: true, priority: true, when: parks(3, 'apprentie'),
    text: 'Ambre, à qui tu as appris le métier, a ouvert sa colline. Elle attendait trente riders, il en est venu quatre cents. Elle t’appelle, la voix un peu haute.',
    choices: [
      { label: 'Lui envoyer deux navettes', cost: 0.2, text: 'Tes navettes ramènent chez toi ceux qui ne tenaient plus chez elle. Tout le monde a roulé, personne n’a attendu.', out: { demand: [20, 4], rep: 3 } },
      { label: 'La rassurer au téléphone', text: '« Ouvre une deuxième caisse, distribue de l’eau, respire. » Elle a fait les trois, dans le désordre. Ça a marché.', out: { rep: 5 } },
    ],
  },
  {
    id: 'ambre3', title: 'Le duel des collines', img: 'histoires/ambre2', once: true, priority: true, when: parks(4, 'ambre2'), level: 4,
    text: 'Ambre te lance un défi : ses riders contre les tiens, une manche chez elle, une chez toi. Le perdant porte le maillot de l’autre pendant une semaine.',
    choices: [
      { label: 'Aligner tes meilleurs riders', text: 'Victoire d’une demi-seconde. Ambre porte ton maillot avec beaucoup de dignité, et à l’envers.', out: { demand: [20, 6], rep: 3 }, risk: { chance: 0.45, text: 'Défaite d’une demi-seconde. Le maillot d’Ambre est orange vif. On te voit de très loin, et on vient te voir de plus près.', out: { demand: [16, 6], sat: [4, 4] } } },
      { label: 'Tirer les équipes au sort', text: 'Des débutants, des champions et un facteur dans chaque camp. Personne n’a compté les points, sauf le facteur.', out: { sat: [6, 6], demand: [10, 4] } },
    ],
  },
  {
    id: 'ambre4', title: 'Ambre rend le carnet', img: 'histoires/ambre3', once: true, priority: true, when: parks(5, 'ambre3'),
    text: 'Ambre revient avec ton vieux carnet. Les dernières pages sont remplies de son écriture. « Quelqu’un m’a demandé conseil ce matin », dit-elle.',
    choices: [
      { label: 'Lui dire de le transmettre', text: 'Le carnet repart vers une troisième colline. À l’intérieur, ton nom est désormais le premier d’une liste.', out: { rep: 8, gems: 10 } },
      { label: 'Écrire la dernière page ensemble', text: 'Deux cafés froids, une seule phrase : « Commencer par écouter la pente. » Vous l’affichez dans vos deux parcs.', out: { sat: [6, 7], demand: [15, 7] } },
    ],
  },
  // --- le premier parc ---
  {
    id: 'banc-premier', title: 'Un banc par la route', img: 'histoires/vieuxbanc', once: true, priority: true, when: parks(2, 'ancien-parc'),
    text: 'Un camion livre un colis encombrant : le tout premier banc de ton premier parc. L’équipe là-bas en a mis un neuf et pense que celui-ci te revient.',
    choices: [
      { label: 'L’installer face à la meilleure piste', text: 'Il grince toujours au même endroit. Les anciens s’y assoient sans regarder, comme avant.', out: { sat: [5, 6] } },
      { label: 'Organiser une vraie inauguration', cost: 0.1, text: 'Un ruban, un discours de neuf secondes, puis tout le monde veut essayer le banc en même temps.', out: { demand: [16, 5], rep: 2 } },
    ],
  },
  {
    id: 'premiere-nuit', title: 'Une nuit sur la première piste', img: 'histoires/premiernuit', once: true, priority: true, when: parks(5), level: 5,
    text: 'L’équipe a une idée : remonter dormir une nuit en haut de ta toute première piste, sans banderole et sans photographe.',
    choices: [
      { label: 'Y aller avec toute l’équipe', cost: 0.15, text: 'Un thermos, quatre frontales, zéro discours. Au matin, vous descendez dans la rosée sans dire un mot, puis vous parlez tous en même temps.', out: { sat: [8, 7], cond: 10, gems: 5 } },
      { label: 'Inviter aussi les habitués', text: 'Vous étiez quatre, vous êtes soixante. Il a fallu refaire du café trois fois, et raconter la navette sans chauffeur quatre fois.', out: { demand: [22, 6], rep: 4 } },
    ],
  },
  // --- le passeport des parcs ---
  {
    id: 'passeport', title: 'Un tampon par parc', img: 'histoires/passeport', once: true, priority: true, when: parks(2), level: 3,
    text: 'La caissière propose un passeport à faire tamponner dans chacun de tes parcs. Elle a déjà dessiné les tampons, avec une gomme et un cutter.',
    choices: [
      { label: 'Imprimer mille passeports', cost: 0.2, text: 'Il n’en reste plus le samedi soir. Certains se font tamponner la main, d’autres le casque.', out: { demand: [18, 7], then: ['passeport2', 14] } },
      { label: 'Commencer avec cinquante', text: 'Cinquante passeports, cinquante collectionneurs. Ils se reconnaissent entre eux et se comparent les pages.', out: { rep: 4, sat: [2, 4], then: ['passeport2', 14] } },
    ],
  },
  {
    id: 'passeport2', title: 'Le premier passeport complet', img: 'histoires/passeport', followUp: true,
    text: 'Nino, 8 ans, pose son passeport sur le comptoir. Tous les tampons y sont. Il a convaincu ses grands-parents de changer trois fois de lieu de vacances.',
    choices: [
      { label: 'Lui offrir l’accès à vie', text: 'Il demande si « à vie » compte aussi quand il aura trente ans. Oui, Nino. Même quarante.', out: { rep: 6, sat: [4, 5] } },
      { label: 'Lui faire dessiner le prochain tampon', text: 'Un vélo avec des ailes et trois roues. Il explique la troisième roue pendant dix minutes. On l’imprime tel quel.', out: { demand: [18, 6], sat: [3, 4] } },
    ],
  },
  // --- la réputation ---
  {
    id: 'virage-copie', title: 'Le virage qu’on recopie', img: 'histoires/virage', once: true, priority: true, when: parks(3), level: 3,
    text: 'Deux constructeurs venus de très loin mesurent ton plus beau virage au centimètre. L’un photographie, l’autre avoue : « C’est pour faire le même. »',
    choices: [
      { label: 'Leur donner les plans', text: 'Trois mois plus tard, une photo arrive : le même virage, sous des palmiers. Ils lui ont donné ton nom.', out: { rep: 7 } },
      { label: 'Leur vendre une formation', text: 'Quatre jours de pelle et de patience, facturés au juste prix. Ils repartent avec des ampoules et le sourire.', out: { money: 0.6, rep: 2 } },
      { label: 'Leur dire que c’est un secret', text: 'Ils ont bien ri, puis ils sont restés rouler jusqu’à la fermeture pour percer le mystère.', out: { sat: [2, 2], demand: [8, 3] } },
    ],
  },
  {
    id: 'deux-maires', title: 'Deux maires, une seule chaise', img: 'histoires/maires', once: true, priority: true, when: parks(4), level: 6,
    text: 'Deux communes veulent ton prochain parc. Leurs maires sont arrivés en même temps, chacun avec une carte plus grande que la table.',
    choices: [
      { label: 'Les faire rouler ensemble', text: 'Après deux chutes et un fou rire, ils proposent un parc à cheval sur les deux communes. Ils ont déjà réservé pour dimanche.', out: { rep: 6, sat: [3, 4] } },
      { label: 'Laisser monter les enchères', text: 'Une subvention, puis une plus grosse subvention. Tu n’as rien demandé, tu as seulement resservi du café.', out: { money: 0.8 }, risk: { chance: 0.3, text: 'Ils se sont mis d’accord dans le couloir. Pour te demander, à toi, de participer.', out: { money: -0.2, rep: 1 } } },
    ],
  },
  {
    id: 'sacha-chef', title: 'Le stagiaire a bien grandi', img: 'histoires/sacha', once: true, priority: true, when: parks(3, 'stagiaire'),
    text: 'Tu te souviens de Sacha, le stagiaire qui s’ennuyait ? Il dirige aujourd’hui les remontées d’une grande station. Il cherche où former ses équipes.',
    choices: [
      { label: 'Les accueillir gratuitement', text: 'Vingt mécaniciens révisent tout ce qui tourne dans ton parc, pour apprendre. Même la machine à glaces.', out: { cond: 25, rep: 4 } },
      { label: 'Échanger contre une campagne d’affiches', text: 'Ton parc est affiché dans chaque cabine de sa station. Huit minutes de montée, ça laisse le temps de lire.', out: { demand: [22, 7] } },
    ],
  },
  {
    id: 'ecole-nom', title: 'Une école à ton nom', img: 'histoires/ecolenom', once: true, priority: true, when: parks(4), level: 5,
    text: 'Le village de ton deuxième parc a rouvert son école : trop d’enfants, grâce aux familles venues pour le vélo. Il manque un nom sur la plaque. Ils pensent au tien.',
    choices: [
      { label: 'Accepter, très ému', text: 'Tu avais préparé un discours. Tu as dit « merci » et tu as montré le garage à vélos. C’était parfait.', out: { rep: 9 } },
      { label: 'Proposer le nom du chef shaper', text: 'Il a dit que c’était ridicule, puis il est allé voir la plaque tous les jours pendant une semaine.', out: { sat: [7, 7], cond: 12 } },
      { label: 'Laisser voter les enfants', text: 'L’école s’appelle désormais « École du Grand Saut ». Tu as terminé deuxième, juste derrière.', out: { demand: [18, 6], sat: [3, 4] } },
    ],
  },
  {
    id: 'maquette', title: 'Tous tes parcs sur une table', img: 'histoires/maquette', once: true, priority: true, when: parks(5), level: 6,
    text: 'Un musée prépare une exposition : tous tes parcs en maquette, au millimètre. Il manque un détail, dit le maquettiste : celui que toi seul connais.',
    choices: [
      { label: 'Lui parler du caillou', text: 'Le caillou du premier virage, celui que tout le monde évite et que personne n’a jamais voulu enlever. Il y est, gros comme un grain de riz.', out: { rep: 7, gems: 8 } },
      { label: 'Emmener le maquettiste rouler', cost: 0.1, text: 'Il découvre la vraie pente, pâlit, puis recommence toute la maquette « avec plus de peur dedans ». Elle est superbe.', out: { demand: [24, 7], sat: [3, 4] } },
    ],
  },
]
