import type { BuildingId } from '../data'

/** Suite des mots laissés pendant ton absence : quatre de plus par gérant. */
export const MORE_NOTES: Partial<Record<BuildingId, [string, string, string, string]>> = {
  caisse: [
    'On t’a demandé. J’ai dit que tu étais en réunion. La réunion a beaucoup impressionné.',
    'J’ai arrosé ta plante. Elle était en plastique. Elle brille, maintenant.',
    'Une dame a voulu négocier le forfait enfant. Pour son mari. J’ai presque dit oui.',
    'Tout est encaissé, compté, rangé. Je me suis ennuyé quatre minutes. J’ai recompté.',
  ],
  cafe: [
    'J’ai inventé un café glacé. Enfin, je l’ai oublié sur le rebord de la fenêtre.',
    'Un client a attendu ton retour devant une tasse vide. Je lui ai mis un peu de mousse.',
    'La machine a chanté toute seule à quinze heures. En rythme. Je l’ai laissée finir.',
    'Deux inconnus ont partagé la dernière table. Ils cherchent maintenant un prénom pour leur équipe.',
  ],
  location: [
    'On m’a demandé un vélo pour poney. J’ai dit que je me renseignais. Je me renseigne.',
    'J’ai regonflé quarante pneus. Le quarante et unième m’a regonflé, lui, en éclatant de rire.',
    'Un casque est parti sans rider. Un rider est revenu sans casque. J’ai fait les présentations.',
    'Brigitte a eu une demande de location à l’année. Elle a refusé, je crois. Elle a grincé.',
  ],
  snack: [
    'On m’a commandé « la même chose que lui ». Lui attendait encore. J’ai improvisé deux fois.',
    'La sauce maison a gagné un concours. Je l’avais organisé, mais elle a bien gagné.',
    'Quarante sandwichs pour un groupe de douze. Je suis fier d’eux.',
    'J’ai rebaptisé le menu enfant « menu champion ». Trois pères l’ont pris.',
  ],
  atelier: [
    'J’ai supprimé un grincement. Le client est revenu : il ne reconnaît plus son vélo.',
    'Tout est réparé. Il me reste deux vis. Je préfère ne pas en parler.',
    'On m’a apporté une chaîne en trois morceaux et une excuse en quatre.',
    'J’ai aligné les tournevis. Quelqu’un a éternué. J’ai réaligné les tournevis.',
  ],
  boutique: [
    'J’ai conseillé le bleu. Elle a pris le rouge. Elle est revenue prendre le bleu.',
    'Trois maillots vendus à des gens qui n’ont pas de vélo. Ils en cherchent un, maintenant.',
    'Le mannequin de la vitrine a reçu un pourboire. Je l’ai mis de côté pour lui.',
    'J’ai soldé une chaussette seule. Elle est partie en dix minutes, avec un admirateur.',
  ],
  hebergement: [
    'On m’a demandé une chambre sans réveil. Je les ai tous rangés dans la 9. La 9 se plaint.',
    'Un client a rapporté la clé de 1998. Il s’est excusé pour le retard.',
    'Les confitures ont disparu cette nuit. La chambre 4 a des traces d’abricot, et aucun regret.',
    'Une famille a prolongé de deux jours. Puis de deux autres. J’ai mis leur nom sur la porte.',
  ],
  ecole: [
    'Un élève a réussi son premier virage. Il l’a refait onze fois pour vérifier.',
    'J’ai dit « suivez-moi ». Ils m’ont suivi. Jusqu’aux toilettes. Il faut que je précise.',
    'La plus petite du groupe a consolé le plus grand. Leçon terminée.',
    'On a travaillé l’équilibre. J’ai montré l’exemple. On a ensuite travaillé la chute.',
  ],
  lavage: [
    'J’ai trouvé un vélo rouge sous un vélo marron. C’était le même.',
    'Turbo a choisi un nouveau mur. Il l’étudie. J’ai mis un petit panneau.',
    'Quelqu’un a lavé son vélo quatre fois. Je crois qu’il voulait parler.',
    'Le jet a visé un nuage. Le nuage a répondu.',
  ],
  camping: [
    'Le vent a échangé deux tentes. Leurs propriétaires ont gardé les nouvelles.',
    'On m’a signalé un bruit suspect à minuit. C’était moi, je cherchais le bruit suspect.',
    'Un campeur a allumé son réchaud du premier coup. On l’applaudit encore.',
    'La table du fond a invité la table du milieu. J’ai dû prêter la mienne.',
  ],
  ebike: [
    'La 14 a démarré toute seule. Elle est allée jusqu’au portail, puis elle a eu un doute.',
    'Un grand-père a semé ses petits-enfants dans la montée. Il demande que cela reste écrit.',
    'J’ai rangé les chargeurs par ordre d’affection. La 14 est première, c’est comme ça.',
    'On m’a demandé si « l’assistance » était au téléphone. J’ai répondu qu’elle était dans la roue.',
  ],
  glacier: [
    'Un enfant a commandé une glace à la carotte. J’en ai fait une. On est deux à aimer.',
    'La cloche du camion a rameuté un club entier, qui était pourtant au milieu d’une descente.',
    'J’ai offert un cornet à un monsieur triste. Il est revenu avec sept amis tristes.',
    'La vanille s’est vendue la première. Elle fait semblant de ne pas y accorder d’importance.',
  ],
  photo: [
    'J’ai attendu la lumière. Elle est venue. J’avais laissé le cache sur l’objectif.',
    'Un rider a acheté sa chute en trois formats. Dont un pour sa belle-mère.',
    'J’ai une photo où tout le monde saute en même temps. Personne ne l’avait prévu, surtout pas eux.',
    'On m’a demandé d’effacer un arbre. J’ai refusé. Il était là avant.',
  ],
  musee: [
    'Un écolier a posé quarante questions. J’avais trente-neuf réponses. J’ai mal dormi.',
    'J’ai dépoussiéré le grand bi. Il est plus petit que je ne le croyais.',
    'Quelqu’un a oublié un vélo dans la salle 2. Trois visiteurs l’ont pris en photo, avec respect.',
    'J’ai retrouvé la sonnette de 1903. Elle sonne à l’ancienne, avec un temps de réflexion.',
  ],
  resto: [
    'La table six a demandé la recette. J’ai donné celle de la table quatre. Ils sont ravis.',
    'Le soufflé est monté. Tout le monde l’a vu. Il est redescendu dans l’intimité.',
    'Un critique est venu, ou alors un monsieur qui fronce les sourcils en mangeant. J’ai soigné la sauce.',
    'On a servi cent couverts. Il en manque un. Une petite cuillère. Je l’appelle encore.',
  ],
  tyrolienne: [
    'Une classe entière a crié le même prénom. C’était celui du professeur. Il était au bout du câble.',
    'Un monsieur a demandé un aller-retour. J’ai expliqué la pente. Il a pris deux allers.',
    'J’ai vérifié les harnais, puis les nœuds, puis si j’avais bien vérifié.',
    'Un drapeau s’est accroché au câble. On dirait que quelqu’un nous a conquis.',
  ],
  observatoire: [
    'J’ai montré Jupiter à une dame. Elle a dit : « Ils ont de la chance, ils ont de la place. »',
    'Trois étoiles filantes, quatre vœux. Quelqu’un a triché, je ne dirai pas qui.',
    'Un enfant a demandé où dormait le Soleil. J’ai dessiné. Il a corrigé mon dessin.',
    'La coupole a grincé sur une très belle note. Je n’ai pas osé la graisser.',
  ],
  spa: [
    'Un groupe a demandé un bain très calme. Ils ont fait un concours de bombes.',
    'J’ai ajouté de la lavande. Deux mollets ont pleuré de joie.',
    'Quelqu’un a oublié ses soucis au vestiaire. Je les ai pliés, au cas où.',
    'Le bain bouillonne tout seul depuis midi. Je n’ai rien touché. Je l’observe.',
  ],
}
