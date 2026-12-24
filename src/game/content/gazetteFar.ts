// Les petites annonces à suivre du canyon et de l'île : deux feuilletons du pays, avant ceux que toutes les gazettes partagent.
import type { WorldId } from '../data'

export const LOCAL_SAGA: Partial<Record<WorldId, string[]>> = {
  canyon: [
    // le chapeau de Dusty
    'PERDU chapeau, feutre marron, emporté par le vent en haut des pistes. Il connaît son nom. Dusty.',
    'VU un chapeau passer devant la caisse à vive allure. Il ne s’est pas arrêté. La caisse.',
    'À LA CAISSE. A-t-il pris à gauche ou à droite ? Dusty.',
    'À DUSTY. Au milieu. Il roule mieux que beaucoup de nos clients. La caisse.',
    'UN CHAPEAU a fini la descente du matin en tête. Nous cherchons sa catégorie. Les chronométreurs.',
    'TROIS JOURS que je cours derrière mon chapeau. J’ai perdu quatre kilos et trouvé un raccourci. Dusty.',
    'TROUVÉ chapeau, feutre marron, sur la tête d’un cactus. Il lui va très bien. Une randonneuse.',
    'À LA RANDONNEUSE. Ne bougez pas. Surtout, que le cactus ne bouge pas. Dusty.',
    'À DUSTY. Nous vous avons attendu jusqu’au coucher du soleil. Le cactus est de bonne compagnie. La randonneuse.',
    'J’AI MON CHAPEAU. J’ai aussi vingt-deux épines, et un dîner mardi. Dusty.',
    'CHERCHONS un deuxième chapeau, feutre marron, taille cactus. Dusty et la randonneuse.',
    'LE CACTUS porte maintenant chapeau toute l’année. Merci de le saluer : il répond, les jours de vent. Dusty et la randonneuse.',
    // la porte du plateau
    'QUI a posé une porte au milieu du plateau ? Juste une porte, avec son cadre. Elle est fermée. Un promeneur.',
    'J’AI FAIT LE TOUR. Derrière la porte, il y a le même plateau. Un promeneur.',
    'J’AI FRAPPÉ, par politesse. Personne. Un promeneur.',
    'PERDU clé de porte. C’est une longue histoire. La dame du motel.',
    'À LA DAME DU MOTEL. Racontez : j’attends la navette. Un promeneur.',
    'AU PROMENEUR. Mon mari voulait une maison avec vue. Il a commencé par la porte. La dame du motel.',
    'À LA DAME. Et la maison ? Un promeneur.',
    'AU PROMENEUR. On était si bien dehors qu’on n’a jamais continué. La dame du motel.',
    'TROUVÉ une clé sous le paillasson. Il y avait donc un paillasson. L’équipe des pistes.',
    'LA PORTE EST OUVERTE, tous les soirs, au coucher du soleil. Entrez, sortez, c’est le même endroit, en plus beau. La dame du motel.',
  ],
  ile: [
    // le coq
    'À L’ÉCHANGE un coq. Il chante à trois heures, à quatre heures, et à chaque saut réussi. Une famille fatiguée.',
    'ON A PRIS LE COQ. Il est très poli. Où est le bouton ? Un couple en vacances.',
    'À L’ÉCHANGE un coq, avec ses bagages. Un couple qui ne dort plus.',
    'LE COQ a fait six maisons cette semaine. Il commence à avoir ses préférences. Le facteur.',
    'AVIS. Hier, le coq a chanté AVANT le saut. Le saut a été réussi. Nous étudions la question. L’équipe des pistes.',
    'C’EST CONFIRMÉ. Quand il se tait, mieux vaut freiner. L’équipe des pistes.',
    'À L’ÉQUIPE. Nous aimerions récupérer le coq, finalement. Nous ne savions pas. Une famille reposée.',
    'À LA FAMILLE. Il faut le lui demander. Il a un perchoir au départ, et un petit casque. L’équipe des pistes.',
    'NOUS SOMMES VENUS LE VOIR. Il a fait semblant de ne pas nous connaître, puis il a chanté trois fois. La famille.',
    'LE COQ dort à la maison et travaille au parc. Il prend la navette de six heures. La famille et l’équipe.',
    'SUPPRIMEZ la navette de six heures. Un couple qui ne dort plus.',
    'NOUS MAINTENONS la navette de six heures. Il a payé son abonnement. En maïs. La navette.',
    // la barque dans les fougères
    'TROUVÉ une ancre au milieu de la piste, à deux kilomètres de la mer. L’équipe des pistes.',
    'CE N’EST PAS LA MIENNE. J’ai vérifié, j’ai la mienne. Un pêcheur.',
    'L’ANCRE a une corde. La corde part dans les fougères. On n’ose pas tirer. L’équipe des pistes.',
    'TIREZ. Un enfant de sept ans.',
    'ON A TIRÉ. Au bout, il y a une barque. Dans la barque, une dame lit. Elle a demandé le silence. L’équipe des pistes.',
    'À LA DAME DE LA BARQUE. Comment êtes-vous montée si haut ? Un pêcheur.',
    'AU PÊCHEUR. À pied, la barque sur le dos. En mer, on me parle tout le temps. La dame de la barque.',
    'À LA DAME. Je ne parlerai pas. J’ai des bananes et un livre. Un pêcheur.',
    'MERCI de contourner la barque par la gauche, tout doucement. Ils en sont au chapitre douze. L’équipe des pistes.',
    'À LOUER une place dans une barque. Vue sur les fougères, aucun départ prévu. La dame et le pêcheur.',
  ],
}
