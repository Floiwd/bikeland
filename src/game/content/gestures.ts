// Les petits gestes de tous les jours : une phrase qui change, à la place de « Amélioration faite ».
import { STYLE, type Style } from '../data'
import type { PerkId, TalentId } from '../progress'

export const GESTURES = {
  repare: ['Les ornières sont parties. Elles reviendront, on se connaît.', 'Trois brouettes, deux râteaux, un air sifflé.', 'La piste a retrouvé son visage du premier jour.', 'Le premier passage après la réparation est toujours le plus beau.', 'Un caillou a résisté. On l’a laissé, par respect.', 'Propre comme un sentier neuf. Vite, quelqu’un pour la salir.'],
  places: ['Il a fallu pousser les murs. Ils ont compris.', 'Un peu plus de monde à la fois, un peu moins de soupirs dans la file.', 'Livré ce matin, déjà occupé.', 'On a trouvé de la place là où il n’y en avait pas.', 'Plus grand. On s’y perd déjà un peu, c’est bon signe.', 'On a déplacé une cloison. Elle ne s’y attendait pas.', 'Une rangée de plus. Les habitués ont déjà choisi leur place.', 'On respire mieux, et pourtant on est plus nombreux.', 'La file a perdu trois mètres. Personne ne les cherche.', 'Un peu de bois, un peu de vis, beaucoup de coudes en moins.', 'Le plan disait impossible. On a tourné le plan.'],
  prix: ['Meilleur, donc un peu plus cher. Personne n’a sourcillé.', 'La nouvelle ardoise est écrite sans une seule rature.', 'On paie, on goûte, on comprend.', 'La qualité a monté d’un cran, l’étiquette l’a suivie.', 'Un client a relu le prix, puis il en a pris deux.', 'Un cran au-dessus. On l’a su en voyant les sourcils se lever, contents.', 'Le bon goût a un prix. Il est écrit en petit, avec élégance.', 'On a changé la recette, puis l’étiquette, dans cet ordre.', 'Trois clients ont comparé avec ailleurs. Ils sont restés ici.', 'Le travail est plus beau. Le ticket aussi, il a une bordure.', 'Quelqu’un a demandé si c’était vraiment ce prix, puis a souri.'],
  rythme: ['Plus rapide. On n’a même plus le temps de s’ennuyer.', 'Un peu d’huile, un peu de réglage, beaucoup de fierté.', 'La file avance si bien que certains la refont pour le plaisir.', 'Réglé au quart de tour, puis au huitième.', 'On a gagné trois secondes. Personne ne sait où elles étaient.', 'Le moteur ronronne. On a arrêté de lui parler, il se concentre.', 'Une goutte d’huile bien placée vaut un long discours.', 'Ça file. Les derniers arrivés sont déjà les premiers partis.', 'Tout le monde monte plus vite. Même les excuses sont plus courtes.'],
  tiroir: ['Plus de place pour la recette. Les pièces ont chacune leur coin.', 'Le tiroir ferme sans qu’on pousse. Pour l’instant.', 'On récolte moins souvent, on récolte mieux.', 'Un tiroir plus profond. Un bras ne suffit plus.', 'Les billets sont à plat. Ils n’avaient jamais connu cela.', 'Le tiroir a grandi. La recette a promis d’en faire autant.', 'Une serrure neuve, et une clé que tout le monde a déjà essayée.'],
  cote: ['On parle du parc un peu plus loin que la semaine dernière.', 'Le mot est passé. Il a même pris de la vitesse.', 'Quelqu’un a dit « ah oui, là-bas ». Le métier rentre.', 'Un accord de plus, scellé avec une poignée de main et un café.', 'Le facteur apporte plus de lettres. Il a demandé un vélo.'],
  soin: ['Un détail de plus. Ce sont les détails que l’on raconte.', 'Mieux qu’hier, et hier était déjà pas mal.', 'Quelqu’un a dit « oh » en entrant. Objectif atteint.', 'Fini juste avant l’arrivée des riders. Comme toujours.', 'L’équipe a reculé de trois pas pour admirer. Puis de quatre.', 'On a poncé, verni, puis regardé sécher. C’était très bien.', 'Un client a pris une photo sans raison. C’était la raison.', 'Un petit rien de plus. Les petits riens se sont mis d’accord.', 'On a redressé le cadre. Tout le reste a suivi.', 'C’est plus joli, et cela ne se remarque pas. C’est voulu.'],
  flow: ['Ça tourne tout seul. La terre a l’air d’accord.', 'Un arrondi de plus dans un monde plein d’angles.', 'La forme est douce, la vitesse un peu moins.', 'On entre à droite, on sort en souriant.', 'Pas un coup de frein. On a écouté, pour être sûrs.', 'La pente et la courbe se sont serré la main.', 'Ça ondule juste ce qu’il faut.', 'Une ligne si ronde qu’on la suivrait les yeux fermés. Garde-les ouverts.'],
  saut: ['Un peu plus de ciel sur cette piste.', 'Décollage autorisé. Atterrissage recommandé.', 'La gravité a été prévenue par courrier.', 'La rampe est prête. L’air l’était déjà.', 'On a mesuré l’envol avec les bras. Ils n’ont pas suffi.', 'Les roues vont quitter le sol. Elles ont donné leur accord.', 'Un oiseau est venu regarder. Il a pris des notes.', 'Ça monte, ça plane, ça redescend. L’ordre est important.'],
  technique: ['Ici, on ralentit, on réfléchit, on passe. Dans cet ordre.', 'Les coudes ouverts, le regard loin, et tout ira bien.', 'Un bon endroit pour découvrir que l’on savait faire.', 'Rien ne dépasse, sauf ce qui doit dépasser.', 'On a posé chaque obstacle à la main. Il en est resté un, il voulait venir.', 'Le vélo sait déjà passer. Il reste à le convaincre de t’emmener.', 'Un passage qui se lit avant de se rouler.', 'Petit braquet, grande fierté.'],
  chantier: ['Chantier lancé ! Le premier coup de pelle est pour toi.', 'Chantier lancé ! Le plan est à l’endroit, nous avons vérifié.', 'Chantier lancé ! Quelqu’un a déjà demandé quand on ouvre.', 'Chantier lancé ! La bétonnière a trouvé son rythme avant tout le monde.', 'Chantier lancé ! Deux retraités ont installé leurs chaises en face.', 'Chantier lancé ! Le mètre ruban a déjà disparu.'],
  presse: ['Terminé ! L’équipe refuse d’expliquer comment.', 'Terminé ! La peinture sèche en marchant.', 'Terminé ! Le chef de chantier en a perdu son sifflet.', 'Terminé ! Le dernier clou est encore tiède.', 'Terminé ! On a retiré l’échafaudage en courant.', 'Terminé ! Même le devis n’a pas eu le temps de changer.'],
  course: ['Course prévue demain ! Les dossards sèchent sur un fil.', 'Course prévue demain ! Les riders dorment déjà en tenue.', 'Course prévue demain ! La craie de la ligne d’arrivée est prête.', 'Course prévue demain ! Le mégaphone fait ses vocalises.', 'Course prévue demain ! On compte les épingles, il en manque toujours une.', 'Course prévue demain ! Le podium a été essayé, par l’équipe, plusieurs fois.'],
  groupe: ['Le groupe arrive demain. Ils ont déjà demandé où l’on mange.', 'Le groupe arrive demain. Quelqu’un s’entraîne à compter les têtes.', 'Le groupe arrive demain. On a sorti le grand « Bienvenue ».', 'Le groupe arrive demain. Leur car a déjà son nom sur le parking.', 'Le groupe arrive demain. Le café a commandé plus de tasses.', 'Le groupe arrive demain. On a répété le mot d’accueil devant un miroir.'],
  contrat: ['Signé : tu as 10 jours. Le stylo a tenu, c’est bon signe.', 'Signé : tu as 10 jours. On a encadré la poignée de main.', 'Signé : tu as 10 jours. Le premier est toujours le plus long.', 'Signé : tu as 10 jours. Le calendrier a été prévenu.', 'Signé : tu as 10 jours. On a entouré la date en rouge, puis en plus rouge.'],
  defi: ['Défi réussi ! Papi Roger a hoché la tête, deux fois.', 'Défi réussi ! Papi Roger cherche déjà plus difficile.', 'Défi réussi ! Papi Roger dit qu’il l’avait toujours su.', 'Défi réussi ! Papi Roger applaudit d’une main. L’autre tient son café.', 'Défi réussi ! Papi Roger raconte déjà qu’il t’a tout appris.', 'Défi réussi ! Papi Roger a sifflé. Le chien d’un visiteur est venu.'],
  gemmes: ['Échangé. Les gemmes brillaient, les euros travaillent.', 'Échangé. Le comptable a gardé la plus jolie en photo.', 'Échangé. Une gemme de moins sur l’étagère, un projet de plus sur la table.', 'Échangé. Le tiroir a brillé une dernière fois.'],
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
const PRICES = ['tarif', 'menu', 'gamme', 'nuit', 'cours', 'nuitee', 'cornet', 'tirage', 'billet', 'carte', 'ticket', 'seance', 'soin', 'qualite', 'panorama']
const TILLS = ['caisse', 'coffre'], FAME = ['campagnes', 'sponsors', 'affiche']
const ROOM = ['places', 'guichets', 'flotte', 'equipe', 'chambres', 'eleves', 'postes', 'emplacements', 'tables', 'cabines', 'taille', 'appareils', 'bains', 'cables']
export const upgradeGesture = (up: string): Gesture => (TILLS.includes(up) ? 'tiroir' : FAME.includes(up) ? 'cote' : PRICES.includes(up) ? 'prix' : ROOM.includes(up) ? 'places' : up === 'vitesse' || up === 'debit' ? 'rythme' : 'soin')
export const elementGesture = (id: string): Gesture => STYLE[id] as Style
