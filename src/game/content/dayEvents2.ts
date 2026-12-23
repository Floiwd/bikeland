// Deuxième série d'événements du jour : douze pour toutes les montagnes, quatre pour chacune.
import type { EventDef } from './dayEvents'

const H = (h: number) => h * 60

export const MORE_EVENTS: EventDef[] = [
  { id: 'mariage', scene: 'maries', name: 'Un mariage à vélo', desc: 'Les mariés descendent en tenue, les invités suivent à 11 h. La traîne a son propre numéro de dossard.', demand: 1.1, sat: 4, group: { size: 14, kind: 'debutant', at: H(11) }, icon: 'sat-bon', months: [1, 2, 3, 4, 5] },
  { id: 'concours-chiens', scene: 'concourschien', name: 'Concours du meilleur chien de piste', desc: 'Trois épreuves : assis, couché, ne pas suivre le vélo. Personne n’a réussi la troisième. +20 % d’affluence.', demand: 1.2, sat: 4, icon: 'star', weight: 0.8 },
  { id: 'handi', scene: 'handisport', name: 'Journée handisport', desc: 'Dix pilotes de fauteuils tout-terrain arrivent à 10 h. Les autres riders cherchent encore leurs trajectoires.', demand: 1.15, sat: 5, group: { size: 10, kind: 'confirme', at: H(10) }, icon: 'competition', level: 3 },
  { id: 'retro-fluo', scene: 'an-retro', name: 'Journée fluo', desc: 'Tenue des années 90 exigée. On voit le parc depuis la vallée voisine : +25 % d’affluence.', demand: 1.25, sat: 3, icon: 'marketing' },
  { id: 'pumptrack', scene: 'pumpages', name: 'Trois générations sur les bosses', desc: 'Les petits-enfants montrent, les grands-parents essaient. Douze familles arrivent à 10 h 30.', demand: 1.05, sat: 3, group: { size: 12, kind: 'debutant', at: H(10.5) }, icon: 'riders' },
  { id: 'moto-perdus', scene: 'motos', name: 'Des motards se sont trompés de parc', desc: 'Ils cherchaient le terrain de cross, ils ont loué des vélos. Ils demandent où est l’accélérateur.', demand: 1.05, wear: 1.2, group: { size: 8, kind: 'confirme', at: H(10) }, icon: 'riders', weight: 0.7 },
  { id: 'grillades', scene: 'cuisine', name: 'Concours de grillades', desc: 'Six équipes, un seul barbecue, beaucoup d’avis. L’odeur descend jusqu’à la route : +20 % d’affluence.', demand: 1.2, sat: 3, icon: 'star', months: [1, 2, 3, 4, 5], weather: ['soleil', 'nuageux'] },
  { id: 'transats', scene: 'sieste', name: 'Tournoi de sieste', desc: 'Le vainqueur a dormi trois heures au bord de la piste. Il ne sait pas encore qu’il a gagné.', demand: 0.95, sat: 7, icon: 'sat-bon', months: [2, 3, 4], weather: ['soleil'] },
  { id: 'mecanos-invites', scene: 'mecanos', name: 'Les mécanos font portes ouvertes', desc: 'Réglage gratuit pour tous. Un rider a retrouvé une vitesse qu’il n’avait jamais utilisée.', demand: 1.15, sat: 5, icon: 'personnel', level: 3 },
  { id: 'maillots-neufs', scene: 'maillots', name: 'Échange de maillots', desc: 'Chacun vient avec un maillot et repart avec un autre. Le jaune a changé onze fois de propriétaire.', demand: 1.15, sat: 3, icon: 'riders' },
  { id: 'chasse-metaux', scene: 'detecteur', name: 'Les chercheurs de trésors perdus', desc: 'Ils ont trouvé quarante vis, douze clés et une alliance. La moitié du parc est venue récupérer ses affaires.', demand: 1.1, sat: 2, icon: 'chrono', weight: 0.8 },
  { id: 'pause-abeilles', scene: 'essaim', name: 'Des abeilles à la caisse', desc: 'Un essaim s’est posé sur le guichet. L’apicultrice arrive. En attendant, on paie en chuchotant.', demand: 0.9, sat: 1, icon: 'cloud', months: [1, 2, 3], weight: 0.6 },
  // --- Alpes ---
  { id: 'champignonneurs', scene: 'champignons', name: 'Le matin des champignons', desc: 'Les paniers sont pleins et les coins sont secrets. Personne ne dira pourquoi il freine toujours au même virage.', demand: 1.1, sat: 4, icon: 'star', world: ['alpes'], months: [5, 6] },
  { id: 'randonneurs-perdus', scene: 'randonneurs', name: 'Des randonneurs cherchent le GR', desc: 'Il passe de l’autre côté de la montagne. Onze d’entre eux louent un vélo à 11 h plutôt que de remonter.', demand: 1.05, group: { size: 11, kind: 'debutant', at: H(11) }, icon: 'riders', world: ['alpes'] },
  { id: 'bancs-du-village', scene: 'vieuxbanc', name: 'Le village prête ses bancs', desc: 'Les anciens les ont suivis, pour vérifier. Ils commentent chaque descente, notes à l’appui.', demand: 1.1, sat: 4, icon: 'personnel', world: ['alpes'] },
  { id: 'velo-train', scene: 'train', name: 'Record du plus long train de vélos', desc: 'Trente-deux vélos attachés dans la grand-rue. Le premier est arrivé, le dernier n’est pas encore parti : +25 %.', demand: 1.25, sat: 2, icon: 'competition', world: ['alpes'], level: 3 },
  // --- Canyon ---
  { id: 'rodeo-jour', scene: 'rodeo', name: 'Rodéo au saloon', desc: 'Huit secondes sur le taureau mécanique donnent droit à un tour de navette. Le taureau mène largement : +20 %.', demand: 1.2, sat: 4, icon: 'competition', world: ['canyon'] },
  { id: 'ruee-or', scene: 'orpailleur', name: 'La petite ruée vers l’or', desc: 'Quelqu’un a trouvé une paillette dans la rivière. Le parking est plein, la rivière aussi : +30 % d’affluence.', demand: 1.3, icon: 'argent', world: ['canyon'], weight: 0.7 },
  { id: 'virevoltants-jour', scene: 'virevoltants', name: 'Passage de virevoltants', desc: 'Ils roulent plus vite que certains riders et ne paient pas de forfait. On les chronomètre quand même.', demand: 0.95, sat: 3, icon: 'cloud', world: ['canyon'], weather: ['soleil', 'nuageux'] },
  { id: 'os-geant', scene: 'fossile', name: 'Un os long comme un vélo', desc: 'Une équipe de fouilles s’installe derrière un cordon. Les enfants veulent tous devenir paléontologues pilotes.', demand: 1.2, sat: 3, icon: 'star', world: ['canyon'], level: 4 },
  // --- Île ---
  { id: 'crabes-migration', scene: 'crabes', name: 'La marche des crabes', desc: 'Des milliers de crabes traversent vers la mer. Ils ont la priorité, et ils le savent.', demand: 1.05, sat: 6, wear: 0.8, icon: 'riders', world: ['ile'], weight: 0.8 },
  { id: 'course-pirogues', scene: 'pirogue', name: 'Régate de pirogues', desc: 'Les équipages rament le matin et roulent l’après-midi. Neuf rameurs arrivent à 11 h, déjà mouillés.', demand: 1.2, group: { size: 9, kind: 'confirme', at: H(11) }, icon: 'competition', world: ['ile'] },
  { id: 'tortue-piste', scene: 'tortuepiste', name: 'Une tortue sur la piste', desc: 'Elle a mis quarante minutes à traverser. Personne n’a osé doubler. Tout le monde a pris une photo.', demand: 1.05, sat: 6, icon: 'chrono', world: ['ile'] },
  { id: 'noix-coco', scene: 'recoltecoco', name: 'Récolte des noix de coco', desc: 'Casque obligatoire, même à pied. Le jus est offert à l’arrivée : +15 % d’affluence.', demand: 1.15, sat: 4, icon: 'star', world: ['ile'], weather: ['soleil', 'nuageux'] },
]
