// Décisions de tous les jours : les voisins du parc, les saisons, et quelques visiteurs qu'on n'oublie pas.
import type { Dilemma } from './dilemmas'

export const SEASON_DILEMMAS: Dilemma[] = [
  {
    id: 'randonneurs', title: 'Qui a la priorité ?', img: 'histoires/randonneurs', level: 2,
    text: 'Une famille de randonneurs remonte la piste à pied, à contresens. Le premier rider a freiné à deux mètres. Le second, à un mètre.',
    choices: [
      { label: 'Tracer un sentier à part', cost: 0.12, text: 'Trois jours de débroussaillage, et chacun son chemin. Les marcheurs s’arrêtent maintenant au bord des pistes pour applaudir.', out: { rep: 5, sat: [4, 5] } },
      { label: 'Poser des panneaux', cost: 0.02, text: '« Vélos seulement », avec un dessin. Presque tout le monde le comprend.', out: { rep: 2 } },
      { label: 'Ne rien faire', text: 'Le lendemain, un bâton de marche finit dans une roue avant. Plus de peur que de mal.', out: { rep: -3 }, risk: { chance: 0.4, text: 'Ils ne sont jamais revenus. Tu ne sauras pas si c’est une bonne nouvelle.', out: {} } },
    ],
  },
  {
    id: 'champignons', title: 'Le coin à champignons', img: 'histoires/champignons', months: [4, 5, 6], world: ['alpes'], once: true,
    text: 'Fernand cueille des cèpes ici depuis cinquante ans. Son meilleur coin est exactement dans le virage que tes shapers veulent élargir.',
    choices: [
      { label: 'Décaler le virage', cost: 0.06, text: 'Quatre mètres plus haut, le virage est même meilleur. Une omelette pour douze attend l’équipe à midi.', out: { rep: 3, sat: [5, 4] } },
      { label: 'Élargir comme prévu', text: 'Le virage est superbe. Fernand passe tous les matins le regarder en silence, avec son panier vide.', out: { cond: 6, rep: -3 } },
      { label: 'Lui demander où sont les autres', text: 'Il t’a longuement regardé, puis il t’a indiqué une direction. Il n’y a jamais eu de cèpes là-bas.', out: { sat: [2, 2] } },
    ],
  },
  {
    id: 'panne-courant', title: 'Plus de courant', img: 'histoires/panne', level: 3,
    text: 'Un transformateur a lâché au village. La remontée s’est arrêtée net, la caisse aussi, et l’électricien parle de « deux heures, ou demain ».',
    choices: [
      { label: 'Louer un groupe électrogène', cost: 0.15, text: 'Il fait un bruit de tracteur, mais tout repart en vingt minutes. Personne n’a eu le temps de râler.', out: { sat: [3, 2], rep: 2 } },
      { label: 'Faire monter les gens en navette', cost: 0.05, text: 'Le chauffeur bat son record de rotations. On chante dans le bus.', out: { sat: [2, 2] } },
      { label: 'Attendre l’électricien', text: 'C’était demain.', out: { demand: [-20, 1], sat: [-4, 1] }, risk: { chance: 0.45, text: 'C’était un fusible. Une demi-heure, et un café pour l’électricien.', out: { sat: [1, 1] } } },
    ],
  },
  {
    id: 'electriques', title: 'Le débat des batteries', img: 'histoires/electriques', level: 4, once: true,
    text: 'Les uns veulent des bornes pour vélos électriques. Les autres jurent qu’ils partiront si une seule prise apparaît. Les deux groupes boivent leur café à la même table.',
    choices: [
      { label: 'Installer des bornes', cost: 0.2, text: 'Les plus fâchés du matin demandent à essayer l’après-midi. Ils ne disent plus rien.', out: { demand: [15, 6], sat: [2, 3] } },
      { label: 'Une journée d’essai pour tous', cost: 0.07, text: 'Tout le monde a souri dans la montée. Le débat continue, mais en souriant.', out: { demand: [12, 3], rep: 3 } },
      { label: 'Laisser les choses comme elles sont', text: 'Le café refroidit. Le débat, non.', out: { sat: [-1, 2] } },
    ],
  },
  {
    id: 'perdu', title: 'Un petit casque vert tout seul', img: 'histoires/perdu', level: 2,
    text: 'Malo, six ans, a perdu son papa. Il n’a pas peur du tout, il précise d’ailleurs que c’est son papa qui est perdu.',
    choices: [
      { label: 'Faire une annonce au micro', text: '« Le papa de Malo est attendu à la caisse par Malo. » Il arrive en courant, rouge comme un feu.', out: { sat: [4, 2], rep: 2 } },
      { label: 'Créer un point de rendez-vous', cost: 0.04, text: 'Un grand totem au pied des pistes. Il sert depuis tous les jours, surtout aux adultes.', out: { sat: [3, 6], rep: 3 } },
    ],
  },
  {
    id: 'bague', title: 'Une alliance dans les graviers', img: 'histoires/detecteur', level: 2, once: true,
    text: 'Karim a perdu son alliance dans la descente. Il est revenu avec un détecteur de métaux et un regard très inquiet. Sa femme rentre dimanche.',
    choices: [
      { label: 'Fermer la piste une heure pour chercher', cost: 0.05, text: 'Trente riders à quatre pattes, en ligne. On trouve deux clés, un dérailleur, et pas l’alliance. Karim repart touché quand même.', out: { rep: 4, then: ['bague2', 12] } },
      { label: 'Le laisser chercher à la fermeture', text: 'On voit sa lampe monter et descendre jusqu’à minuit. Il a rempli un seau de vis.', out: { cond: 4, then: ['bague2', 12] } },
    ],
  },
  {
    id: 'bague2', title: 'Ça brille dans le tamis', img: 'histoires/tamis', followUp: true, once: true,
    text: 'En refaisant un appel, un shaper a trouvé un anneau en or. Gravé à l’intérieur : « K + S ». Douze jours après.',
    choices: [
      { label: 'Appeler Karim tout de suite', text: 'Silence au téléphone. Puis : « Je lui ai dit la vérité, elle a ri pendant dix minutes. » Ils viennent samedi, à deux.', out: { rep: 4, sat: [3, 3] } },
      { label: 'Organiser une petite remise officielle', cost: 0.05, text: 'Sur le podium, musique comprise. Elle lui a repassé l’anneau au doigt, avec un élastique en plus.', out: { rep: 5, demand: [10, 3] } },
    ],
  },
  {
    id: 'vingt-quatre', title: 'Vingt-quatre heures en selle', img: 'histoires/nuit', level: 5, once: true, months: [1, 2, 3, 4, 5],
    text: 'Solène veut rouler vingt-quatre heures d’affilée ici, pour l’hôpital des enfants. Il lui faut la piste, de la lumière, et beaucoup de soupe.',
    choices: [
      { label: 'Lui ouvrir le parc toute la nuit', cost: 0.18, text: 'À quatre heures du matin, ils étaient encore cinquante à rouler avec elle. Au lever du jour, trois cents.', out: { rep: 8, demand: [20, 4] } },
      { label: 'Prêter des lampes et un thermos', cost: 0.03, text: 'Elle a tenu vingt-quatre heures et onze minutes. « Je n’avais pas vu l’heure. »', out: { rep: 4, sat: [3, 3] } },
      { label: 'Dire non pour la sécurité', text: 'Elle comprend. Elle l’a fait dans le parc d’à côté, et le journal aussi.', out: { rep: -3 } },
    ],
  },
  {
    id: 'retro', title: 'Un VTT de 1995', img: 'histoires/retro', once: true,
    text: 'Pascal se présente avec son vélo d’époque : cadre rose et turquoise, zéro suspension, combinaison assortie. Il veut faire la rouge.',
    choices: [
      { label: 'Le laisser faire', text: 'Il descend en hurlant de joie, perd une cocotte et deux plombages. Il recommence.', out: { sat: [5, 3], then: ['retro2', 14] }, risk: { chance: 0.3, text: 'La fourche a dit stop au deuxième saut. Pascal va bien, la fourche est exposée à l’atelier.', out: { sat: [2, 2], then: ['retro2', 14] } } },
      { label: 'Lancer une journée rétro', cost: 0.08, text: 'Deux cents vélos fluo, des bandanas partout, et une odeur de vieux caoutchouc. Personne ne freinait vraiment.', out: { demand: [18, 3], sat: [4, 3], then: ['retro2', 14] } },
    ],
  },
  {
    id: 'retro2', title: 'Pascal a vidé son garage', img: 'histoires/retro', followUp: true, once: true,
    text: 'Il arrive avec une camionnette : onze VTT des années 90, tous roulants, tous plus voyants les uns que les autres. « Ma femme m’a donné jusqu’à ce soir. »',
    choices: [
      { label: 'Ouvrir un petit musée à l’entrée', cost: 0.1, text: 'Les parents s’arrêtent devant chaque vélo en disant « j’avais le même ». Les enfants attendent.', out: { sat: [5, 8], rep: 3 } },
      { label: 'Les prêter aux courageux', text: 'La file d’attente est longue. Les cris aussi.', out: { demand: [12, 4], cond: -5 } },
      { label: 'Lui rendre la camionnette', text: 'Il a loué un box. Sa femme croit qu’il a tout vendu.', out: { sat: [1, 2] } },
    ],
  },
  {
    id: 'motos', title: 'Des moteurs dans la nuit', img: 'histoires/motos', level: 4, world: ['alpes', 'canyon'],
    text: 'Deux motos ont pris la rouge cette nuit. Les appels sont éventrés et le voisin a appelé trois fois.',
    choices: [
      { label: 'Poser des barrières', cost: 0.12, text: 'Des chicanes en bois où un vélo passe et une moto non. La nuit redevient silencieuse.', out: { cond: -4, rep: 3 } },
      { label: 'Aller leur parler', text: 'Ils ont dix-sept ans et cherchent juste un terrain. Tu leur trouves celui du cousin de la gardienne. Ils viennent réparer dimanche.', out: { cond: 8, rep: 3 }, risk: { chance: 0.35, text: 'Ils sont partis avant la fin de ta phrase, en projetant beaucoup de terre.', out: { cond: -12 } } },
      { label: 'Reboucher et espérer', text: 'L’espoir a duré jusqu’à vendredi soir.', out: { cond: -10 } },
    ],
  },
  {
    id: 'aube', title: 'Ouvrir avant le soleil', img: 'histoires/aurore', level: 3, months: [1, 2, 3, 4, 5],
    text: 'Demain, la météo promet une mer de nuages au sommet. Des habitués demandent une ouverture à cinq heures et demie.',
    choices: [
      { label: 'Ouvrir et offrir le café', cost: 0.07, text: 'Personne n’a parlé pendant dix minutes. Puis tout le monde a dévalé en même temps.', out: { sat: [7, 3], rep: 3 } },
      { label: 'Une sortie payante, vingt places', text: 'Complet en neuf minutes. Le lever du soleil, lui, a pris son temps.', out: { money: 0.12 }, risk: { chance: 0.25, text: 'Brouillard complet. Vingt personnes ont regardé du gris, à cinq heures et demie.', out: { money: 0.06, rep: -2 } } },
      { label: 'Garder les horaires', text: 'Les photos prises d’en face étaient très belles.', out: { sat: [-1, 1] } },
    ],
  },
  {
    id: 'calendrier-mecanos', title: 'Le calendrier de l’atelier', img: 'histoires/calendriermecanos', needs: 'atelier', once: true, months: [4, 5, 6],
    text: 'Les mécanos veulent faire un calendrier. Douze mois, douze poses très sérieuses avec une clé de douze. Ils ont déjà choisi la musique.',
    choices: [
      { label: 'Payer un vrai photographe', cost: 0.08, text: 'Le mois de mars est un chef-d’œuvre. On le trouve encadré jusque dans la salle d’attente du dentiste.', out: { money: 0.12, demand: [8, 5] } },
      { label: 'Le faire au téléphone', text: 'On voit un pouce sur sept photos. Il se vend quand même, justement pour ça.', out: { money: 0.05, sat: [2, 3] } },
    ],
  },
  {
    id: 'ane', title: 'L’âne du versant', img: 'histoires/ane', once: true, world: ['alpes', 'canyon'],
    text: 'Un âne gris s’est installé au milieu de la piste. Il s’appelle Ouragan, d’après sa médaille. Il n’a pas bougé depuis ce matin.',
    choices: [
      { label: 'Négocier avec une carotte', cost: 0.01, text: 'Neuf carottes plus tard, il te suit jusqu’à l’atelier. Il porte même une roue. Il a l’air de trouver ça normal.', out: { sat: [4, 3], then: ['ane2', 10] } },
      { label: 'Dévier la piste autour de lui', text: 'La déviation est si drôle que les riders demandent à la garder. Ouragan aussi.', out: { cond: -3, sat: [5, 3], then: ['ane2', 10] } },
    ],
  },
  {
    id: 'ane2', title: 'Ouragan a un propriétaire', img: 'histoires/ane', followUp: true, once: true,
    text: 'Une dame âgée vient le chercher. Elle l’a cherché dix jours. Elle regarde son âne, l’équipe autour de lui, puis son âne encore.',
    choices: [
      { label: 'L’embaucher officiellement', cost: 0.06, text: 'Trois jours par semaine, il monte les outils là où aucun engin ne passe. Elle vient chaque fois, avec un thermos.', out: { cond: 14, rep: 4 } },
      { label: 'Le laisser rentrer chez lui', text: 'Il est parti sans se presser. Dimanche, il était de nouveau au milieu de la piste.', out: { sat: [5, 5], rep: 2 } },
    ],
  },
  {
    id: 'canicule-caisse', title: 'Quarante degrés dans la file', img: 'histoires/canicule', months: [2, 3, 4], weather: ['soleil'],
    text: 'Le goudron colle aux chaussures et la file d’attente n’a pas un mètre d’ombre. Un casque posé sur le muret a un peu ramolli.',
    choices: [
      { label: 'Tendre des voiles et distribuer de l’eau', cost: 0.07, text: 'On fait maintenant la queue exprès, pour l’ombre.', out: { sat: [6, 3] } },
      { label: 'Installer un arroseur', cost: 0.02, text: 'Les enfants d’abord, les parents ensuite, le comptable en dernier et tout habillé.', out: { sat: [4, 2] } },
      { label: 'Conseiller de venir plus tôt', text: '« Plus tôt que quand ? » a demandé la dame, arrivée à sept heures.', out: { sat: [-3, 1], rep: -1 } },
    ],
  },
  {
    id: 'citrouille', title: 'La plus grosse citrouille', img: 'histoires/halloween', months: [6],
    text: 'Pour Halloween, le village propose un concours : descendre la bleue avec une citrouille sur le porte-bagages. La plus grosse pèse quarante kilos.',
    choices: [
      { label: 'Accepter et fournir la soupe', cost: 0.06, text: 'Une seule citrouille est arrivée entière. La soupe, elle, était excellente et très abondante.', out: { demand: [15, 2], sat: [5, 3], cond: -4 } },
      { label: 'Un concours de déguisements', text: 'Le squelette a gagné, devant la mariée à VTT. Le squelette avait neuf ans.', out: { sat: [4, 2] } },
    ],
  },
  {
    id: 'bourse', title: 'La bourse aux vélos', img: 'histoires/brocante', level: 3, months: [0, 1, 5, 6],
    text: 'Le club local cherche un parking pour sa bourse aux vélos. Le tien est plat, grand, et il est à toi.',
    choices: [
      { label: 'Prêter le parking', text: 'Cent trente vélos changent de garage. La moitié est essayée sur tes pistes dans l’heure.', out: { demand: [16, 2], rep: 3 } },
      { label: 'Louer les emplacements', text: 'La caisse est contente. Le club un peu moins, mais il revient.', out: { money: 0.1, rep: -1 } },
      { label: 'Tenir aussi un stand du parc', cost: 0.05, text: 'Les vieilles roues de l’atelier partent en lampes de salon. Qui l’eût cru.', out: { money: 0.1, sat: [2, 2], demand: [8, 2] } },
    ],
  },
  {
    id: 'neige-avril', title: 'Dix centimètres pendant la nuit', img: 'histoires/neige', months: [0], world: ['alpes'],
    text: 'Le parc est blanc ce matin. Les pistes sont dessous, en principe.',
    choices: [
      { label: 'Déneiger à la pelle', cost: 0.08, text: 'À onze heures, la verte est ouverte. À midi, la neige avait fondu toute seule.', out: { sat: [3, 2], cond: 4 } },
      { label: 'Ouvrir quand même', text: 'On n’a jamais autant glissé, ni autant ri. La boue de l’après-midi est moins drôle.', out: { sat: [5, 1], cond: -10 } },
      { label: 'Concours de bonshommes de neige', text: 'Le vainqueur porte un casque intégral. Il a tenu jusqu’au jeudi.', out: { sat: [3, 2], demand: [-8, 1] } },
    ],
  },
  {
    id: 'batteur', title: 'Il manque un batteur', img: 'histoires/concert', level: 3, months: [2, 3, 4],
    text: 'Le groupe du village joue ce soir au pied des pistes. Le batteur s’est foulé le poignet, sur ta rouge, d’ailleurs.',
    choices: [
      { label: 'Proposer la mécano au tambour', text: 'Deux bidons, une clé à molette, un sens du rythme insoupçonné. Le rappel a duré une demi-heure.', out: { sat: [6, 2], rep: 2 } },
      { label: 'Engager un professionnel', cost: 0.09, text: 'Il est très bon. Le groupe aussi, soudain. On entend la soirée jusqu’au village voisin.', out: { demand: [16, 3], sat: [3, 2] } },
    ],
  },
  {
    id: 'classe-verte', title: 'Quarante-deux élèves, une heure', img: 'histoires/scolaire', level: 2, months: [0, 1, 2, 5, 6],
    text: 'Un car s’arrête sans prévenir. La maîtresse avait réservé, mais dans un autre parc. Quarante-deux visages sont collés aux vitres.',
    choices: [
      { label: 'Les accueillir gratuitement', cost: 0.04, text: 'Une heure de pumptrack, quarante-deux dessins le lendemain dans la boîte aux lettres.', out: { rep: 6, demand: [10, 4] } },
      { label: 'Proposer un tarif de groupe', text: 'La maîtresse paie avec la caisse de l’école, en pièces. L’équipe a compté longtemps.', out: { money: 0.06, sat: [1, 1] } },
      { label: 'Leur indiquer la bonne route', text: 'Ils font au revoir de la main jusqu’au dernier virage. C’était presque pire.', out: { rep: -2 } },
    ],
  },
]
