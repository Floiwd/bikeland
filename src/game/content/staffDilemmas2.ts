// Les demandes des neuf gérants qui n'étaient encore jamais venus au bureau. Tout nouveau gérant doit avoir la sienne ici.
import type { BuildingId } from '../data'
import type { Dilemma } from './dilemmas'

export const ask = (staff: BuildingId, img: string, d: Omit<Dilemma, 'id' | 'img' | 'once' | 'followUp' | 'staff'>): Dilemma => ({ id: 'gerant-' + staff, img: 'histoires/' + img, once: true, followUp: true, staff, ...d })

export const MORE_STAFF_DILEMMAS: Dilemma[] = [
  ask('hebergement', 'premiernuit', {
    title: 'La vérité sur la chambre 12',
    text: 'Archibald avoue enfin : la légende de la chambre 12, c’est lui. Il l’a inventée un jour de pluie. Elle est réservée jusqu’à l’an prochain, et cela l’empêche de dormir.',
    choices: [
      { label: 'Inventer une légende à chaque chambre', cost: 0.05, text: 'La 4 porte chance, la 7 fait rêver de virages, et dans la 9, dit-on, un poète a perdu ses chaussettes. Tout est complet.', out: { demand: [14, 7], rep: 2 } },
      { label: 'Dire la vérité aux clients', text: 'Archibald a tout raconté, debout, au petit déjeuner. On l’a applaudi. Puis dix-sept personnes ont demandé la 12.', out: { rep: 6, sat: [3, 5] } },
    ],
  }),
  ask('lavage', 'boue', {
    title: 'Colette garde la boue',
    text: 'Colette a rempli quarante bocaux de boue, étiquetés par virage et par saison. Elle voudrait une étagère. Elle précise que celui de mars a « beaucoup de caractère ».',
    choices: [
      { label: 'Lui construire son étagère', cost: 0.06, text: 'La Bibliothèque de la boue a ouvert ce matin. Une professeure de géologie y est entrée pour cinq minutes. On lui apporte à dîner.', out: { rep: 6, demand: [9, 5] } },
      { label: 'Confier les bocaux aux shapers', text: 'Ils ont lu les étiquettes comme un livre de recettes. Chaque virage a retrouvé exactement la terre qu’il aimait.', out: { cond: 28, rep: 2 } },
    ],
  }),
  ask('ebike', 'electriques', {
    title: 'La batterie numéro 14',
    text: 'La batterie 14 refuse de se charger depuis lundi. Damien l’a posée sur ton bureau, enveloppée dans une écharpe. « Elle ne s’éteint pas. Elle se repose. »',
    choices: [
      { label: 'La mettre à la retraite, en beauté', text: 'Elle alimente désormais une guirlande de onze ampoules, au-dessus du comptoir. Damien lui dit bonsoir en partant. Elle clignote.', out: { sat: [4, 6], rep: 3 } },
      { label: 'Laisser Damien essayer encore', text: 'Il a passé la nuit à lui parler. Au matin, elle affichait cent pour cent. Personne ne sait ce qu’il lui a dit, et lui ne veut pas le répéter.', out: { rep: 5, demand: [8, 5] } },
    ],
  }),
  ask('glacier', 'glacier', {
    title: 'Luigi a perdu un parfum',
    text: 'Luigi a créé hier la meilleure glace de sa vie. Il n’a rien noté. Il se souvient d’une cuillère en bois, d’une chanson, et d’avoir été interrompu par un chien.',
    choices: [
      { label: 'Tout refaire à l’identique', cost: 0.05, text: 'Même cuillère, même chanson, même chien. À la quatorzième tentative, Luigi s’est assis par terre. C’était elle. Le chien aussi l’avait reconnue.', out: { demand: [16, 6], sat: [4, 5] } },
      { label: 'Inviter les clients à chercher avec lui', text: 'Cent vingt personnes ont goûté, discuté, crié « plus de citron ! ». On n’a pas retrouvé le parfum. On en a trouvé six autres.', out: { sat: [7, 6], rep: 3 } },
    ],
  }),
  ask('photo', 'photochute', {
    title: 'Le tiroir d’Irma',
    text: 'Irma ouvre un tiroir : trois cents photos que personne n’est venu chercher. Des sourires, des chutes, des dos. Elle ne supporte plus de les entendre attendre.',
    choices: [
      { label: 'Les exposer sur la grande barrière', cost: 0.04, text: 'Les gens se sont reconnus un par un. « C’est moi, là ! J’avais encore cette chaussure ! » Le soir, la barrière était vide et Irma souriait.', out: { sat: [6, 6], rep: 4 } },
      { label: 'Les envoyer par la poste', cost: 0.1, text: 'Trois cents enveloppes. Deux cents réponses, dont quarante promesses de retour et une photo d’Irma, prise de dos, par un inconnu.', out: { demand: [15, 7], rep: 3 } },
    ],
  }),
  ask('musee', 'prototype', {
    title: 'Théodule a trouvé une erreur',
    text: 'Le vélo le plus célèbre du musée n’a jamais appartenu au champion. Théodule vient de le découvrir. C’était celui de sa sœur, et c’est elle qui avait gagné la course.',
    choices: [
      { label: 'Refaire l’étiquette, en grand', text: 'Elle s’appelait Berthe. Le musée ne désemplit pas. Une vieille dame est restée longtemps devant la vitrine : « Maman disait toujours que c’était elle. »', out: { rep: 9 } },
      { label: 'Ouvrir toute une salle sur Berthe', cost: 0.18, text: 'Ses lettres, ses gants, son dossard cousu à la main. La presse est venue. Théodule a répondu à tout, d’une voix qui tremblait à peine.', out: { rep: 6, demand: [18, 6] } },
    ],
  }),
  ask('resto', 'banquet', {
    title: 'La table vide de Gontran',
    text: 'Tous les vendredis, Gontran garde une table libre près de la fenêtre, même quand on refuse du monde. Le cuisinier s’en plaint. Gontran, lui, ne dit rien, et arrange les fleurs.',
    choices: [
      { label: 'Lui laisser sa table', text: 'Un vendredi, un monsieur seul est entré sans réservation. « Je n’osais plus revenir sans elle. » Gontran a tiré la chaise. Le couvert était mis.', out: { rep: 7, sat: [3, 5] } },
      { label: 'Lui demander pourquoi', text: '« Il y a toujours quelqu’un qui n’a pas osé réserver. » Le cuisinier a écouté depuis la porte. Il a dressé une deuxième table, et ne s’est plus jamais plaint.', out: { rep: 5, demand: [9, 6] } },
    ],
  }),
  ask('tyrolienne', 'mamie', {
    title: 'Le grand secret de Zacharie',
    text: 'L’équipe a appris que Zacharie avait le vertige. Il propose sa démission, très droit, le harnais plié sous le bras. Derrière la porte, tout le monde écoute.',
    choices: [
      { label: 'Déchirer la lettre', text: 'On a entendu « ouf » à travers la porte, en chœur. Zacharie a rouvert la tyrolienne dix minutes plus tard, et un petit mot remercie chaque jour « celui qui sait ».', out: { rep: 6, sat: [4, 5] } },
      { label: 'Créer « l’heure de ceux qui ont peur »', cost: 0.04, text: 'Pas de musique, pas de file, et Zacharie qui parle doucement. C’est l’heure la plus demandée. La plupart reviennent ensuite à l’heure des autres.', out: { demand: [15, 7], rep: 4 } },
    ],
  }),
  ask('spa', 'bains', {
    title: 'Ondine veut courir',
    text: 'Dix ans après son genou, Ondine s’est inscrite à une course. Elle te demande deux matinées par semaine. Elle a parlé si bas que tu l’as fait répéter, et elle a souri.',
    choices: [
      { label: 'Lui donner ses matinées', cost: 0.05, text: 'Elle a fini soixante-douzième. À l’arrivée, toute l’équipe, en peignoir, avec une banderole un peu humide. Elle dit que c’est sa plus belle victoire.', out: { sat: [6, 7], rep: 4 } },
      { label: 'Courir avec elle, le soir', text: 'Tu tiens un kilomètre. Elle rit, elle ralentit, elle t’attend. Des clients vous ont suivis, puis d’autres. Le jeudi soir, vous êtes trente.', out: { demand: [11, 7], rep: 5 } },
    ],
  }),
]
