// Le mot du shaper, la suite : trois phrases de plus par humeur, pour les pistes que l'on regarde tous les jours.
import type { WorldId } from '../data'
import type { TrailMood } from './shapers'

export const MORE_SHAPER: Record<WorldId, Record<TrailMood, string[]>> = {
  alpes: {
    vide: [
      'Je viens m’asseoir ici le midi. Je regarde la pente, elle me regarde. On négocie.',
      'Pour l’instant, seules les marmottes l’utilisent. Elles freinent très mal.',
      'J’ai planté trois bâtons. Ce n’est pas un tracé, c’est un début de conversation.',
    ],
    usee: [
      'On me demande si ces trous sont voulus. Je réponds toujours oui, puis je pleure un peu.',
      'Les freins ont creusé des vagues. C’est joli sur un lac.',
      'J’ai prêté ma pelle à un rider qui se plaignait. Il se plaint moins, il creuse mal.',
    ],
    pluie: [
      'Mes bottes font un bruit de ventouse. C’est le bruit du bon travail.',
      'J’ouvre une rigole, l’eau me remercie, et dévale. On se comprend.',
      'J’ai mis ma veste jaune. Un enfant m’a prise pour un panneau. Il a tourné au bon endroit.',
    ],
    complete: [
      'On m’a demandé ce que j’allais ajouter. Rien. J’ai eu du mal à le dire.',
      'Je l’ai descendue sans outil, pour une fois. J’avais les mains vides, c’était bizarre et bien.',
      'Du haut en bas, il ne manque rien. Sauf un banc, pour moi, au quatrième virage.',
    ],
    combo: [
      'On sort du premier avec juste assez d’élan pour l’autre. J’ai mesuré avec un sac de pommes de terre.',
      'Tout le monde fait « ouh » au même endroit. J’ai planté un petit drapeau.',
      'C’est une phrase avec deux verbes. Il ne faut pas freiner sur la virgule.',
    ],
    soignee: [
      'Pas un caillou qui dépasse. J’en ai un dans la poche, au cas où elle s’ennuie.',
      'J’ai tout lissé, puis j’ai éternué. Il a fallu refaire un mètre.',
      'Une dame a enlevé ses chaussures avant de traverser. Je l’aurais embrassée.',
    ],
    nuit: [
      'J’ai réglé la dernière lampe à l’échelle. Un hibou m’a donné son avis.',
      'Sous les lampes, on voit la terre respirer. C’est de la buée, mais laisse-moi rêver.',
      'Je fais un dernier tour quand tout s’éteint. Je connais chaque bosse par le genou.',
    ],
    reste: [
      'J’ai dessiné la suite sur une serviette du snack. Il y a de la sauce, mais on comprend.',
      'On passe là en se demandant ce qui manque. Moi, je sais. J’attends ton signal.',
      'J’ai déjà mis la terre de côté. Elle prend le soleil en attendant.',
    ],
  },
  canyon: {
    vide: [
      'J’ai soufflé sur la poussière. Dessous, il y avait de la poussière plus ancienne.',
      'Un cactus et un caillou. Le caillou est plus bavard.',
      'Donne-moi une semaine et un thermos. Le rocher fera le reste, il a le temps.',
    ],
    usee: [
      'Le vent emporte ce que je pose. On travaille ensemble, mais lui, il est de nuit.',
      'Celle-ci a pris un coup de vieux. Je compatis, j’ai le même genou.',
      'J’ai suivi une ornière jusqu’au bout. J’y ai trouvé une gourde et deux bonnes raisons de réparer.',
    ],
    pluie: [
      'L’eau a couru plus vite que tout le monde. Je lui ai donné un dossard.',
      'Sens-moi ça. La terre mouillée, ici, c’est jour de fête.',
      'Un crapaud est sorti de nulle part. Il attendait la pluie depuis plus longtemps que moi.',
    ],
    complete: [
      'Il n’y a plus rien à mettre. J’ai rangé mon râteau, il m’a regardé bizarrement.',
      'Un vieux copain est venu la voir. Il n’a rien dit pendant dix minutes. C’est son maximum.',
      'Chaque pierre a sa place. Moi aussi : là-haut, à l’ombre, avec la vue sur la file.',
    ],
    combo: [
      'Tu passes le premier, tu crois que c’est fini. Et là, le second te dit bonsoir.',
      'J’ai mis trois jours à trouver la bonne distance. La réponse, c’était deux chapeaux de plus.',
      'Quand ils sont pris d’un seul élan, je lève mon chapeau. J’ai mal au bras, le samedi.',
    ],
    soignee: [
      'Un serpent l’a traversée tout droit. Même lui n’a pas osé faire de virage.',
      'J’ai mis plus de temps à la ratisser qu’à me raser. Ça se voit des deux côtés.',
      'Le vent est passé, il n’a rien trouvé à redire. Il reviendra vérifier.',
    ],
    nuit: [
      'Les papillons suivent les lampes, les riders suivent les papillons. Ça tourne bien.',
      'Quand tout s’éteint, il reste les étoiles. Je n’ai jamais eu à changer une ampoule là-haut.',
      'Il fait frais, enfin. C’est l’heure où mes meilleures idées sortent, avec les scorpions.',
    ],
    reste: [
      'J’ai fait un croquis dans le sable. Le vent l’a corrigé. Il n’avait pas tort.',
      'Là, au milieu, il y a un silence. J’ai de quoi le remplir.',
      'J’ai trois idées pour cet endroit. Deux sont raisonnables. Choisis la troisième.',
    ],
  },
  ile: {
    vide: [
      'J’ai dessiné un virage avec mon orteil. La marée des idées est haute.',
      'Une feuille de palmier, un bout de corde, et déjà je vois un départ.',
      'Mon cousin dit que c’est juste une pente. Mon cousin vend des glaces.',
    ],
    usee: [
      'Un crabe s’est installé dans un trou. Il a mis une coquille devant. On va devoir parler.',
      'Tout le monde l’aime trop, cette piste. Ça se voit au milieu des virages.',
      'J’ai rebouché avec du sable noir et une chanson. Le sable tient mieux.',
    ],
    pluie: [
      'Les fougères applaudissent. Ou alors c’est l’eau. Je prends quand même.',
      'J’ai mis une feuille de bananier sur la tête. C’est l’équipement officiel.',
      'Il pleut chaud. J’ai creusé une rigole et pris une douche, d’un seul geste.',
    ],
    complete: [
      'J’ai compté deux fois : tout est là. La troisième fois, c’était pour le plaisir.',
      'On m’a demandé le secret. Du sable, du temps, et ma tante qui crie « plus haut ».',
      'Je l’ai descendue avec un collier de fleurs. Il est arrivé avant moi.',
    ],
    combo: [
      'C’est comme deux vagues. Si tu prends bien la première, la seconde t’attend.',
      'Entre les deux, on a le temps de dire « oh ». Pas « oh là là ». J’ai chronométré.',
      'J’ai déplacé une bosse d’une main. Large, la main. Maintenant, ça chante.',
    ],
    soignee: [
      'J’ai soufflé les feuilles une par une. Enfin, les trois dernières.',
      'Un gecko glisse dessus. Il remonte pour recommencer. C’est bon signe.',
      'Elle brille au soleil. J’ai dû mettre mes lunettes pour la regarder.',
    ],
    nuit: [
      'J’ai accroché la dernière lampe en chantant. Le volcan n’a rien dit, il a bon goût.',
      'Une chauve-souris suit les riders jusqu’en bas. Elle a un meilleur chrono que moi.',
      'Avec les lampes, la fumée du volcan devient rose. Personne ne regarde la piste. Roule doucement.',
    ],
    reste: [
      'J’ai mis une noix de coco à cet endroit, pour ne pas oublier. On me l’a mangée.',
      'Il y a un vide, là. Ma grand-mère dirait : « Mets-y une fleur. » Moi, je dirais une bosse.',
      'J’attends ton idée. J’ai la mienne, mais je suis poli.',
    ],
  },
}
