/** Le mot laissé en partant par un groupe déjà fidèle (il a écrit toutes ses lettres), et un second mot des mauvais jours. Tout nouveau groupe doit y être (testé). */
export const LOYAL_WORDS: Record<string, { back: [string, string, string, string]; bad: string }> = {
  scolaire: { back: [
    'La chaussette de Léo reste au parc cette fois. Il dit qu’elle garde sa place.',
    'La dictée de demain parlera de virages relevés. Personne ne s’est plaint.',
    'La maîtresse a crié plus fort que les enfants. Elle nie, nous avons vingt-quatre témoins.',
    'Un élève a compté les bosses, un autre les goûters. Les deux comptes sont faux, et tout le monde a eu dix.',
  ], bad: 'Dans les rédactions, le mot « parking » revient plus souvent que le mot « vélo ».' },
  club: { back: [
    'Compte rendu de sortie : tout le monde a gagné. Le vote a été serré.',
    'Le trésorier a payé les cafés. Nous avons gardé le ticket, il sera encadré.',
    'Le président a proposé d’ajouter un article 5 : « On y retourne aussi en semaine. »',
    'Un seul désaccord dans le minibus du retour : quel virage raconter en premier.',
  ], bad: 'L’article 4 de nos statuts sera relu à la prochaine réunion. Avec un crayon rouge.' },
  famille: { back: [
    'Mamie demande si vous faites des abonnements à vie. Elle précise : une longue vie.',
    'L’oncle Gérard a dit que c’était bien. Nous lui avons fait répéter devant témoins.',
    'Personne ne s’est fâché avant le dessert. C’est un record, et le dessert était à seize heures.',
    'Le petit dernier a fait sa première descente. On a pleuré à onze, lui réclamait une gaufre.',
  ], bad: 'Nous nous sommes disputés pour savoir à qui revenait l’idée. Personne n’en veut plus.' },
  entreprise: { back: [
    'Le directeur a signé trois augmentations en haut de la piste. En bas, il tremblait encore.',
    'La comptable a classé la journée en « dépense indispensable ». Elle a souligné deux fois.',
    'Nous avons recruté quelqu’un sur le remonte-pente. Très bon équilibre, très bon dossier.',
    'La réunion de demain est déplacée à jamais. Tout a été décidé dans la file du café.',
  ], bad: 'Un tableau de trente lignes a été fait dans le car. La colonne « à revoir » est pleine.' },
  agence: { back: [
    'Vous gardez la couverture. Les pyramides proposent un arrangement.',
    'Un client a pris notre circuit de dix jours, et il en a passé neuf chez vous.',
    'Le guide au parapluie rouge a fermé son parapluie. Nous ne l’avions jamais vu faire cela.',
    'Le questionnaire est revenu avec un seul mot, « encore », dans quatre langues.',
  ], bad: 'Nous avons appelé les pyramides. Elles se sont montrées très compréhensives.' },
  equipe: { back: [
    'Séance validée. Personne n’a souri, et c’est bon signe : ils n’avaient plus de souffle.',
    'J’ai demandé une dernière descente. Ils en ont fait quatre, en croyant que je ne comptais pas.',
    'Le quatrième athlète a apporté sa brosse à dents. Il faudra que nous en parlions.',
    'Une seconde de mieux sur le bas de la piste. Je leur dirai demain, ils dormiraient moins bien.',
  ], bad: 'J’ai rempli une page de notes. Aucune ne concerne mes athlètes.' },
  colonie: { back: [
    'La chanson en est au vingt-deuxième couplet. Il parle de vous, et de notre migraine.',
    'Nous sommes repartis avec quarante enfants. Pas forcément les mêmes casquettes.',
    'Extinction des feux à vingt heures. À vingt heures une, les moniteurs dormaient aussi.',
    'Ils ont écrit à leurs parents. Une carte sur deux dit seulement : « Pas le temps. »',
  ], bad: 'Ils ont trouvé une rime à « déçus ». Le car l’a chantée jusqu’à l’arrivée.' },
  aines: { back: [
    'Raymond a demandé une piste plus raide. Nous avons demandé un médecin, puis nous l’avons suivi.',
    'Nous avons doublé un groupe de jeunes. Nous nous sommes excusés, avec beaucoup de plaisir.',
    'La sieste est passée à dix-huit heures. C’est donc une soirée, et nous l’assumons.',
    'Deux inscriptions de plus au club. Ils n’ont que soixante-cinq ans, il faudra les ménager.',
  ], bad: 'La salle des fêtes nous a gardé nos places au loto. Nous y réfléchissons.' },
  celibataire: { back: [
    'Le tutu en est à son troisième marié. Il tient mieux la route qu’eux.',
    'Un témoin a fait sa demande en bas de la piste. Il faudra donc revenir.',
    'Discours prêt pour samedi : quarante minutes, dont trente-huit sur cette journée.',
    'Personne n’a perdu d’alliance. Une première, nous avons vérifié dans le tutu.',
  ], bad: 'Le futur marié était de mauvaise humeur. Sa fiancée nous a demandé des comptes, et des photos.' },
  secouristes: { back: [
    'Fausse victime introuvable pendant une heure. Elle refaisait une descente.',
    'Le brancard n’a servi qu’à porter les goûters. Matériel jugé très polyvalent.',
    'Exercice de nœuds terminé. Il reste un collègue attaché, il dit qu’il est bien.',
    'Rien à signaler. Nous l’avons écrit en grand, cela fait joli dans un rapport.',
  ], bad: 'Rapport du jour : quatre pages. D’habitude, nous dessinons dans la marge.' },
  handisport: { back: [
    'Inès a battu son record. Son coach a rangé le chronomètre, il ne le croit plus.',
    'L’école affiche complet. Trois élèves viennent sans fauteuil, on leur en prête un.',
    'Une roue voilée, douze sourires. Nous acceptons cet échange chaque semaine.',
    'On nous a encore demandé si c’était dur. Oui : il faut s’arrêter à la fermeture.',
  ], bad: 'Inès n’a rien dit de tout le retour. Ceux qui la connaissent se sont inquiétés.' },
  guides: { back: [
    'Nous avons encore pris la navette pour monter. Que cela reste entre nous.',
    'Le doyen a donné un nom à chaque virage. Il s’est arrêté au dernier, pour garder un but.',
    'Un client voulait un sommet. Nous l’avons amené ici. Il ne parle plus du sommet.',
    'La corde est restée dans le sac toute la journée. Elle nous en veut un peu.',
  ], bad: 'Nous avons connu des bivouacs plus confortables. Certains étaient en pleine tempête.' },
  fouilles: { back: [
    'La stagiaire est retombée. Un os de plus. Nous envisageons d’en faire une méthode officielle.',
    'Nous avons brossé nos vélos avec nos pinceaux. Il a fallu quatre heures, par habitude.',
    'Le petit fossile grognon a sa vitrine. Un enfant a dit qu’il ressemblait à la responsable.',
    'Soixante-dix millions d’années pour en arriver à ce virage. Cela valait la peine d’attendre.',
  ], bad: 'Nous avons creusé pour trouver un point positif. Nous sommes pourtant du métier.' },
  croisiere: { back: [
    'Le commandant annonce encore du mauvais temps. Il est en short et il a son casque.',
    'Quatre passagers ont manqué le départ. Leurs valises étaient déjà à terre.',
    'Il y a des traces de pneus sur le pont supérieur. L’équipage dit qu’il ne sait rien.',
    'La prochaine escale a été annulée à main levée. Le bateau repasse chez vous.',
  ], bad: 'Pour la première fois, tout le monde était à bord avant l’heure. Ce n’est pas bon signe.' },
}
