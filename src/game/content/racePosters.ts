// L'affiche d'une course avant de l'organiser : une scène, le mot du speaker, et ce que change chaque niveau de compétition.
import { WORLD_ID, type WorldId } from '../data'
import type { FormatId } from './races'

const CLASSIC: Record<WorldId, [img: string, speaker: string]> = {
  alpes: ['cloche', 'En 1974, le gagnant avait un vélo de facteur et le vent dans le dos. Le record tient toujours !'],
  canyon: ['falaise', 'Au départ, écoutez bien. Si le coyote hurle, partez. S’il se tait, partez plus vite !'],
  ile: ['lanternes', 'Le départ est chaud, l’arrivée est mouillée. Entre les deux, débrouillez-vous !'],
}
/** La scène de l'affiche (jamais la photo du podium, qui se gagne) et l'accroche du speaker. */
export const POSTERS: Record<FormatId, [img: string, speaker: string]> = {
  descente: ['an-jeux', 'Un départ, une arrivée, et le moins de temps possible entre les deux. J’ai tout dit, je bois un coup.'],
  slopestyle: ['tournage', 'Ici, on ne demande pas « combien de temps ? ». On demande « combien de tours ? ».'],
  enduro: ['ornieres', 'Si vous arrivez propre, c’est que vous vous êtes trompé de course.'],
  xc: ['sansmoteur', 'Ça monte ! Oui, madame, volontairement. Encouragez-les, ils ont payé pour ça.'],
  nocturne: ['nuit', 'Baissez la voix, levez les lampes. Le premier qui éblouit l’arbitre recommence.'],
  fourcross: ['victoire', 'Quatre au départ, un virage, trois excuses. Je les connais toutes, je les lirai à l’antenne.'],
  relais: ['an-clubs', 'Passez le bidon ! Pas la gourde, le bidon ! Non, monsieur, pas votre femme non plus !'],
  classique: CLASSIC[WORLD_ID],
  eliminatoire: ['sprint', 'Le dernier est éliminé. L’avant-dernier respire. Pas longtemps.'],
  epoque: ['an-retro', 'Admirez ce fluo ! On le voit depuis la vallée. On l’entend presque.'],
  duo: ['duo', 'Le petit donne le rythme, le champion porte le goûter. Ne vous trompez pas de vedette.'],
  gadoue: ['boue', 'Je commenterai les dossards tant que je les verrai. Soit onze secondes.'],
  chaudfroid: ['arcenciel', 'Oubliez l’obstacle d’avant. Oubliez aussi le suivant. Voilà, vous êtes prêts !'],
  refrain: ['pumpages', 'Vous l’avez vu ? Le revoilà ! Reprenez avec moi, je bats la mesure !'],
}
/** Qui se déplace, selon le niveau : trois variantes, une par jour. Même ordre que COMPET_TIERS (testé). */
export const TIER_WORDS: [string, string, string][] = [
  ['Le maire tient le chrono. Sa sœur tient la buvette.', 'Le dossard 4 est aussi le boulanger. Arrive tôt.', 'Tout le monde se connaît. C’est pire.'],
  ['Une télé, deux camions, et un monsieur avec trois badges.', 'Les mécanos ont des mécanos.', 'On joue l’hymne. Quelqu’un a apporté le bon, cette fois.'],
  ['Le monde entier regarde. Il a réservé tout l’hôtel.', 'Un hélicoptère demande où se garer.', 'Onze langues au départ, un seul mot à l’arrivée : « Aïe ! »'],
]
export const tierWord = (tier: number, day: number) => TIER_WORDS[tier][Math.max(0, Math.floor(day)) % 3]
