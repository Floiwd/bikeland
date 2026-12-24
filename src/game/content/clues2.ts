// Deux annonces de plus par objet posé au bord d'une piste : un objet qui revient n'est plus raconté avec les mêmes mots.
// Mêmes règles que dans clues.ts : on met sur la voie, sans jamais nommer l'objet. `{x}` : la piste.
import type { Clue } from './clues'

export const MORE_CLUES: Record<string, [Clue, Clue]> = {
  tronc: [
    ['Cent vingt cernes sous les yeux', 'Un enfant les a comptés à voix haute, sur « {x} ». À soixante, il a demandé une pause.'],
    ['Quelqu’un s’est allongé en travers', 'De tout son long, sur « {x} », sans casque et sans excuse. L’équipe cherche une grande scie.'],
  ],
  brebis: [
    ['Elle a mangé le règlement', 'Il était affiché au bord de la piste, sur « {x} ». Elle a laissé l’article quatre, sur les horaires.'],
    ['Un débat, et une seule réponse', 'Un rider argumente depuis dix minutes, sur « {x} ». En face, on mâche.'],
  ],
  piano: [
    ['On demande un partenaire à quatre mains', 'Un monsieur a retiré ses gants sur « {x} ». Il connaît la moitié gauche.'],
    ['Le tabouret était déjà réglé', 'À la bonne hauteur, sur « {x} ». Personne ne sait pour qui. Tout le monde s’est essuyé les doigts.'],
  ],
  nain: [
    ['Il ne dépasse pas la roue avant', 'Il surveille « {x} » avec beaucoup de sérieux. Une enfant lui a laissé la moitié de son goûter.'],
    ['Quelqu’un a perdu un locataire', 'Trente centimètres, bottes comprises. Aperçu sur « {x} », l’air de connaître un raccourci.'],
  ],
  matelas: [
    ['Il a rebondi deux fois', 'Puis il est resté là, sur « {x} », les bras en croix, à regarder passer les nuages. Il dit que ça va très bien.'],
    ['Quelqu’un a dormi sur place', 'L’empreinte est encore là, sur « {x} ». Une grande, et une petite avec un doudou.'],
  ],
  parasol: [
    ['La plage a avancé pendant la nuit', 'D’un seul mètre carré, sur « {x} ». Il y a même du sable. Personne n’ose marcher dessus en chaussures.'],
    ['Un livre est resté ouvert', 'Page quarante, face contre une serviette, sur « {x} ». Trois riders veulent connaître la fin.'],
  ],
  valise: [
    ['Il manque un train à cette histoire', 'Sur « {x} », tout est prêt pour partir : les étiquettes, la sangle, les pulls. Il ne manque que quelqu’un.'],
    ['Une seule palme, taille quarante-trois', 'Elle dépasse, sur « {x} ». Deux riders ont proposé leur pied. Aucun ne convient.'],
  ],
  chariot: [
    ['Le rayon le plus haut du pays', 'Quelqu’un a laissé une liste de courses, sur « {x} » : « Œufs, farine, revenir. »'],
    ['Trois roues, et beaucoup de volonté', 'Cela a doublé un débutant ce matin, sur « {x} ». Sans conducteur, et avec un paquet de biscottes.'],
  ],
  cerfvolant: [
    ['Il avait une vue imprenable', 'Il l’a échangée contre un buisson, sur « {x} ». Sa queue fait encore quelques signes.'],
    ['Au bout du fil, personne', 'Un rider a tiré doucement, sur « {x} ». Cela a tiré aussi. Il a lâché le premier.'],
  ],
  canard: [
    ['Il regarde la pente depuis ce matin', 'Il ne cligne pas des yeux, sur « {x} ». Les plus braves lui ont pincé une aile. Cela a fait pouêt.'],
    ['Taille unique : immense', 'Une dame l’a mesuré avec son vélo, sur « {x} ». Il fait un vélo de haut, et il flotte probablement.'],
  ],
  epouvantail: [
    ['Il porte mieux le casque que nous', 'Bien droit, bien attaché, sur « {x} ». Un moniteur l’a montré en exemple avant de lui serrer la manche.'],
    ['Les bras ouverts, toute la journée', 'Une petite fille lui a fait un câlin, sur « {x} ». Elle a des brindilles plein les cheveux.'],
  ],
  fauteuil: [
    ['Deux oreilles dépassent de l’accoudoir', 'Elles se tournent à chaque coup de frein, sur « {x} ». Elles n’ont pas l’air satisfaites.'],
    ['On s’essuie les gants avant de caresser', 'On l’a laissé faire, sur « {x} ». Quatre secondes. Puis une patte a mis fin à l’entretien.'],
  ],
  meule: [
    ['Elle a pris tous les virages', 'Par l’intérieur, d’après les témoins, sur « {x} ». Elle roulait sans selle et sans pneus.'],
    ['Quelqu’un a sorti un couteau, très poliment', 'Il voulait seulement vérifier l’affinage, sur « {x} ». Il vérifie depuis vingt minutes.'],
  ],
  cor: [
    ['Il a fallu trois paires de poumons', 'Sur « {x} », ils ont soufflé ensemble. Un troupeau entier est arrivé, croyant qu’on l’appelait.'],
    ['Trop long pour la voiture', 'Son propriétaire a essayé dans tous les sens. Il l’a posé sur « {x} », le temps de réfléchir.'],
  ],
  coucou: [
    ['Il crie, il salue, il rentre', 'Un rider attend qu’il ressorte, sur « {x} ». Il a manqué trois montées, mais il veut comprendre.'],
    ['Vingt minutes de retard, et très fier', 'Sur « {x} », tout le monde a vérifié sa montre. Puis tout le monde l’a réglée sur lui.'],
  ],
  cabine: [
    ['Quatre places assises, vue sur les roues', 'Deux dames ont composté leur ticket, sur « {x} ». Elles disent que la montée est très douce.'],
    ['Elle a dû descendre toute seule', 'En 1962, elle allait au sommet. Ce matin, elle est sur « {x} », et elle sent le géranium.'],
  ],
  virevoltant: [
    ['Il a arrêté le vent', 'Du moins, il en a l’air, sur « {x} ». Chapeau incliné, posture ferme, et pas un mot.'],
    ['Excès de vitesse constaté', 'Par une boule d’herbes, sur « {x} ». Le rider a proposé de plaider coupable.'],
  ],
  baignoire: [
    ['Un canard en plastique est resté seul', 'Un petit, celui-là. Il fait des tours dans la mousse, sur « {x} ». L’eau fume encore.'],
    ['On cherche une personne très propre', 'Elle a laissé ses pantoufles bien rangées, sur « {x} », et des traces de pas qui s’arrêtent.'],
  ],
  jukebox: [
    ['Trois riders ont dansé dans la poussière', 'Sur « {x} », il a suffi d’un caillou dans la fente. La chanson parlait d’un train.'],
    ['Il change de disque tout seul', 'Quand un débutant tombe, sur « {x} », il passe un air plus doux. On n’a pas trouvé l’explication.'],
  ],
  galets: [
    ['Trois étages, et aucun ascenseur', 'Il garde ses lunettes même à l’ombre, sur « {x} ». Un photographe lui a demandé de sourire.'],
    ['Quelqu’un tient en équilibre depuis l’aube', 'Sur « {x} », on retient son souffle en passant. On le relâche au virage suivant.'],
  ],
  tonneau: [
    ['Huit façons de dire bonjour', 'Un enfant a tendu la main au bord de la piste, sur « {x} ». Il a fallu un moment pour la récupérer.'],
    ['Il a rendu le tournevis', 'Pas la clé. Sur « {x} », le mécano négocie avec un crabe et une petite boîte de sardines.'],
  ],
  coco: [
    ['Elle a trouvé sa place à l’ombre', 'Ronde, joyeuse, un peu penchée, sur « {x} ». On lui a posé un chapeau. Il lui va.'],
    ['Quelqu’un a bu la moitié', 'L’enquête avance, sur « {x} ». Le principal suspect a encore la paille au coin de la bouche.'],
  ],
  planche: [
    ['Il y a encore du sel dessus', 'Un rider a passé le doigt, sur « {x} », puis il a goûté. Il confirme. Il est surpris aussi.'],
    ['Un collier de fleurs, sans personne dedans', 'Il est accroché très haut, sur « {x} ». En bas, quelqu’un a écrit dans la terre : « Je reviens. »'],
  ],
  bouteille: [
    ['Le bouchon résiste à tout le monde', 'Trois riders ont essayé, sur « {x} ». Le quatrième a lu à travers le verre. Il a souri, sans rien dire.'],
    ['Quelqu’un attend une réponse', 'Depuis longtemps, d’après les coquillages. C’est arrivé sur « {x} », et le facteur jure que ce n’est pas lui.'],
  ],
}
