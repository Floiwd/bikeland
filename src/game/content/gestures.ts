// Les petits gestes de tous les jours : une phrase qui change, à la place de « Amélioration faite ».
import { STYLE, type Style } from '../data'
import type { PerkId, TalentId } from '../progress'

export const GESTURES = {
  repare: ['Les ornières sont parties. Elles reviendront, on se connaît.', 'Trois brouettes, deux râteaux, un air sifflé.', 'La piste a retrouvé son visage du premier jour.', 'Le premier passage après la réparation est toujours le plus beau.', 'Un caillou a résisté. On l’a laissé, par respect.', 'Propre comme un sentier neuf. Vite, quelqu’un pour la salir.'],
  renforce: ['Plus haut, plus lisse, plus solide. Même forme, autre caractère.', 'On a retassé la terre jusqu’à ce qu’elle dise oui.', 'Une planche de plus, et des riders qui crient plus fort.', 'Les anciens diront que c’était mieux avant. Ils referont la queue.', 'Renforcé. On a sauté dessus à quatre pour vérifier.'],
  places: ['Il a fallu pousser les murs. Ils ont compris.', 'Un peu plus de monde à la fois, un peu moins de soupirs dans la file.', 'Livré ce matin, déjà occupé.', 'On a trouvé de la place là où il n’y en avait pas.', 'Plus grand. On s’y perd déjà un peu, c’est bon signe.'],
  prix: ['Meilleur, donc un peu plus cher. Personne n’a sourcillé.', 'La nouvelle ardoise est écrite sans une seule rature.', 'On paie, on goûte, on comprend.', 'La qualité a monté d’un cran, l’étiquette l’a suivie.', 'Un client a relu le prix, puis il en a pris deux.'],
  rythme: ['Plus rapide. On n’a même plus le temps de s’ennuyer.', 'Un peu d’huile, un peu de réglage, beaucoup de fierté.', 'La file avance si bien que certains la refont pour le plaisir.', 'Réglé au quart de tour, puis au huitième.'],
  soin: ['Un détail de plus. Ce sont les détails que l’on raconte.', 'Mieux qu’hier, et hier était déjà pas mal.', 'Quelqu’un a dit « oh » en entrant. Objectif atteint.', 'Fini juste avant l’arrivée des riders. Comme toujours.', 'L’équipe a reculé de trois pas pour admirer. Puis de quatre.'],
  flow: ['Ça tourne tout seul. La terre a l’air d’accord.', 'Un arrondi de plus dans un monde plein d’angles.', 'La forme est douce, la vitesse un peu moins.'],
  saut: ['Un peu plus de ciel sur cette piste.', 'Décollage autorisé. Atterrissage recommandé.', 'La gravité a été prévenue par courrier.'],
  technique: ['Ici, on ralentit, on réfléchit, on passe. Dans cet ordre.', 'Les coudes ouverts, le regard loin, et tout ira bien.', 'Un bon endroit pour découvrir que l’on savait faire.'],
  chantier: ['Chantier lancé ! Le premier coup de pelle est pour toi.', 'Chantier lancé ! Le plan est à l’endroit, nous avons vérifié.', 'Chantier lancé ! Quelqu’un a déjà demandé quand on ouvre.'],
  presse: ['Terminé ! L’équipe refuse d’expliquer comment.', 'Terminé ! La peinture sèche en marchant.', 'Terminé ! Le chef de chantier en a perdu son sifflet.'],
  course: ['Course prévue demain ! Les dossards sèchent sur un fil.', 'Course prévue demain ! Les riders dorment déjà en tenue.', 'Course prévue demain ! La craie de la ligne d’arrivée est prête.'],
  groupe: ['Le groupe arrive demain. Ils ont déjà demandé où l’on mange.', 'Le groupe arrive demain. Quelqu’un s’entraîne à compter les têtes.', 'Le groupe arrive demain. On a sorti le grand « Bienvenue ».'],
  contrat: ['Signé : tu as 10 jours. Le stylo a tenu, c’est bon signe.', 'Signé : tu as 10 jours. On a encadré la poignée de main.', 'Signé : tu as 10 jours. Le premier est toujours le plus long.'],
  defi: ['Défi réussi ! Papi Roger a hoché la tête, deux fois.', 'Défi réussi ! Papi Roger cherche déjà plus difficile.', 'Défi réussi ! Papi Roger dit qu’il l’avait toujours su.'],
  gemmes: ['Échangé. Les gemmes brillaient, les euros travaillent.', 'Échangé. Le comptable a gardé la plus jolie en photo.'],
  equipe: ['Une équipe veille sur tes pistes. Tu entends ? Ce sont des râteaux.', 'L’équipe d’entretien est là. Elle a apporté ses propres pelles.'],
} as const
export const TALENT_LINES: Record<TalentId, string> = {
  partenaires: 'On te suit les yeux fermés, et le carnet de chèques ouvert.',
  renom: 'Ton nom voyage plus vite que toi, et sans bagages.',
  fonds: 'La prochaine fois, le premier café sera déjà payé.',
  equipe: 'Ils ont fait leurs valises avant même que tu demandes.',
  traces: 'Les plans sont roulés dans un tube. La terre fera le reste.',
  chantiers: 'Tes équipes ont appris à ne plus chercher le marteau.',
  nuit: 'Tu dors, le parc non. Vous vous complétez bien.',
  formation: 'On parle de toi. En bien, et avec les mains.',
  entretien: 'Ta terre tient mieux. Tu lui as parlé, avoue.',
  mecene: 'Quelqu’un laisse une gemme sur ton bureau chaque matin. Ne demande pas qui.',
}
export const PERK_LINES: Record<PerkId, string> = {
  horsligne: 'L’équipe de nuit est au complet. Elle a sa propre cafetière.',
  sponsor: 'Un logo de plus sur le maillot. Il reste un peu de tissu.',
  campagne: 'L’affiche fait la taille d’une grange. On la voit du train.',
  groupes: 'Le téléphone a maintenant deux personnes pour décrocher.',
}
export type Gesture = keyof typeof GESTURES
/** La phrase tient quelques secondes : un achat répété au doigt ne fait pas défiler les textes. */
export const gesture = (g: Gesture, now = Date.now()) => {
  const list: readonly string[] = GESTURES[g]
  return list[Math.floor(now / 5000) % list.length]
}
const PRICES = ['tarif', 'menu', 'gamme', 'nuit', 'cours', 'nuitee', 'cornet', 'tirage', 'billet', 'carte', 'ticket', 'seance', 'soin', 'qualite', 'panorama', 'sponsors', 'caisse', 'coffre']
const ROOM = ['places', 'guichets', 'flotte', 'equipe', 'chambres', 'eleves', 'postes', 'emplacements', 'tables', 'cabines', 'taille', 'appareils', 'bains', 'panneaux', 'cables']
export const upgradeGesture = (up: string): Gesture => (PRICES.includes(up) ? 'prix' : ROOM.includes(up) ? 'places' : up === 'vitesse' || up === 'debit' ? 'rythme' : 'soin')
export const elementGesture = (id: string): Gesture => STYLE[id] as Style
