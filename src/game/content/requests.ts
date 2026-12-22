// Demandes des groupes : le mot joint à chaque réservation. Première fois, groupe déjà venu, groupe fidèle.
import type { GameState } from '../state'
import { happyVisits, LOYAL_VISITS } from './letters'

export const REQUESTS: Record<string, [string, string, string]> = {
  scolaire: [
    'Les élèves ont préparé une liste de questions. La première est : « Est-ce qu’on a le droit de tomber ? »',
    'Les enfants se souviennent du chemin. Le chauffeur du car aussi, malheureusement pour lui.',
    'Nous avons essayé de proposer l’aquarium. Il y a eu une pétition.',
  ],
  club: [
    'Nous cherchons des pistes amusantes et un café qui ne sorte pas d’un thermos.',
    'Le vote pour la prochaine sortie a duré quatre secondes. D’habitude, il dure la soirée.',
    'Article 4 des statuts, vous connaissez. Nous apportons les gâteaux.',
  ],
  famille: [
    'Nous serons nombreux, de six à quatre-vingt-un ans. Prévoyez des chaises et un sujet de conversation neutre.',
    'Mamie réclame la même piste. Elle a parlé d’un record à battre.',
    'Le cousin d’Amérique vient exprès. Personne ne savait qu’il existait.',
  ],
  entreprise: [
    'Objectif de la journée : souder l’équipe. Le mot est du directeur, il faut le lui pardonner.',
    'La comptable a demandé la même date que le directeur. Elle s’entraîne.',
    'Nous avons supprimé la présentation du matin. Tout le monde a applaudi debout.',
  ],
  agence: [
    'Nos clients veulent de l’authentique, avec une boutique à la sortie.',
    'Nous avons vendu ce séjour en une matinée. Nous ne savons plus quoi faire de l’après-midi.',
    'Les pyramides ont proposé une remise. Nos clients vous préfèrent.',
  ],
  equipe: [
    'Il nous faut des pistes au top et un atelier rapide. Mes athlètes, je m’en charge.',
    'Même programme, en plus dur. Ne le leur dites pas avant l’échauffement.',
    'Stage final avant les championnats. Nous le faisons ici, parce que nous sommes superstitieux.',
  ],
  colonie: [
    'Quarante enfants, trois moniteurs. Nous avons fait le calcul, et nous préférons ne pas en parler.',
    'Ils chantent déjà. Nous partons demain.',
    'Dix-neuvième couplet en cours d’écriture. Vous y êtes cité deux fois.',
  ],
  aines: [
    'Nous arrivons tôt. À notre âge, neuf heures et demie, c’est le milieu de la journée.',
    'Raymond a acheté des gants. Il les porte à table.',
    'Nous venons à vingt-huit. Le club compte vingt-deux membres, mais la nouvelle a circulé.',
  ],
  celibataire: [
    'Le futur marié croit qu’il va visiter une cave à fromage. Merci de ne rien dire.',
    'Il reste un tutu, taille unique. Nous le remettons en jeu.',
    'C’est la troisième fois et nous n’avons plus d’amis célibataires. Nous en cherchons.',
  ],
  secouristes: [
    'Si vous voyez quelqu’un allongé avec du ketchup sur le genou, c’est normal. Vérifiez quand même.',
    'La fausse victime a demandé une couverture et un coussin. Nous avons dit oui pour la couverture.',
    'Exercice de routine. Entre nous, c’est surtout pour les crêpes.',
  ],
  handisport: [
    'Nos fauteuils ont quatre roues, de bons freins, et personne à l’intérieur qui sache s’en servir.',
    'Inès a fait changer ses pneus. Prévenez votre virage relevé.',
    'Les élèves de l’école viennent voir leurs profs tomber. C’est au programme.',
  ],
  guides: [
    'Nous monterons à pied, par principe. Pour la descente, nous n’avons plus de principes.',
    'Le plus ancien dit qu’il vient seulement regarder. Il a déjà mis son casque.',
    'Le bureau des guides sera fermé demain. Raison officielle : reconnaissance du terrain.',
  ],
  fouilles: [
    'Nous avons besoin de prendre l’air. De préférence sans pinceau.',
    'La stagiaire voudrait retourner exactement au même endroit. Avec un casque, cette fois.',
    'Le petit fossile grognon vous salue. Nous l’avons installé sur le tableau de bord.',
  ],
  croisiere: [
    'Une escale, trois heures, et des passagers qui n’ont pas vu une côte depuis une semaine.',
    'Les mêmes passagers ont repris la même croisière. Ils n’ont pas défait leurs valises.',
    'Le commandant descend avec eux. Il a laissé la barre à quelqu’un de très sérieux.',
  ],
}
/** Le mot joint à la demande, selon l'histoire déjà partagée avec ce groupe. */
export const requestLine = (s: GameState, type: string) => {
  const n = happyVisits(s, type)
  return REQUESTS[type][n >= LOYAL_VISITS ? 2 : n >= 1 ? 1 : 0]
}
