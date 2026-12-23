// Souvenirs : certaines histoires laissent un objet dans la vitrine du parc. Les visiteurs viennent le voir, pour toujours.
import type { WorldId } from '../data'

export interface Souvenir {
  from: string // décision qui le donne, quel que soit le choix, ou « tresor-… » (treasure.ts)
  name: string
  img: string // souvenirs/*.png
  hint: string
  world?: WorldId[]
}
export const SOUVENIR_DEMAND = 1 // % d'affluence permanent par souvenir

export const SOUVENIRS: Souvenir[] = [
  { from: 'bague2', name: 'La photo de l’alliance', img: 'alliance', hint: 'Quelqu’un a perdu gros dans les graviers' },
  { from: 'retro2', name: 'Le casque de 1995', img: 'casque', hint: 'Un cadre rose et turquoise' },
  { from: 'pelle', name: 'La pelle du chef', img: 'pelle', hint: 'Une affaire d’équipe' },
  { from: 'classe-verte', name: 'Le dessin de la classe', img: 'dessin', hint: 'Un car s’est trompé de parc' },
  { from: 'docu3', name: 'Le clap du documentaire', img: 'clap', hint: 'Une histoire en trois épisodes' },
  { from: 'vingt-quatre', name: 'La lampe de Solène', img: 'lampe', hint: 'Une très longue nuit' },
  { from: 'banc-premier', name: 'Le premier banc', img: 'banc', hint: 'Il vient de ton tout premier parc' },
  { from: 'passeport2', name: 'Le passeport de Nino', img: 'carnetpasseport', hint: 'Un tampon dans chacun de tes parcs' },
  { from: 'an-retro', name: 'Les lunettes fluo', img: 'lunettes', hint: 'Une année très, très colorée' },
  { from: 'an-anciens', name: 'L’album des premiers', img: 'albumphoto', hint: 'L’année des retrouvailles' },
  { from: 'vieux-rival', name: 'Le micro de Roger', img: 'micro', hint: 'Deux commentateurs très assis' },
  { from: 'demande2', name: 'Le bonnet de Lison', img: 'bonnet', hint: 'Un oui, puis un peu de patience' },
  { from: 'piste-fresque', name: 'Le pinceau de Salomé', img: 'pinceau', hint: 'Un wallride demande de la couleur' },
  { from: 'piste-cadenas', name: 'Le cadenas de 1987', img: 'cadenas', hint: 'Le pont suspendu devient un peu lourd' },
  { from: 'piste-charpentier', name: 'Le maillet d’Augustin', img: 'maillet', hint: 'Quelqu’un a posé chaque planche du northshore' },
  { from: 'piste-rocher', name: 'Le petit frère de Gérard', img: 'gerard', hint: 'Compte bien les rochers du jardin' },
  { from: 'piste-bol', name: 'Le compteur d’Odile', img: 'compteur', hint: 'Elle tourne dans le bol depuis ce matin' },
  { from: 'piste-escalier', name: 'La sacoche du facteur', img: 'sacoche', hint: 'Il monte l’escalier de granit, le jeudi' },
  { from: 'exploit-moustache', name: 'La fausse moustache', img: 'moustache', hint: 'Démasque l’inspecteur du Guide' },
  { from: 'exploit-reserve', name: 'L’appareil de la garde', img: 'appareil', hint: 'Complète le carnet nature' },
  { from: 'exploit-encheres', name: 'Le marteau des enchères', img: 'marteau', hint: 'Retrouve dix objets perdus' },
  { from: 'tresor-alpes', name: 'La sonnette d’Anatole', img: 'sonnette', hint: 'Au bout de la carte au trésor', world: ['alpes'] },
  { from: 'tresor-canyon', name: 'La selle de June', img: 'selle', hint: 'Au bout de la carte au trésor', world: ['canyon'] },
  { from: 'tresor-ile', name: 'La couronne de Coralie', img: 'couronne', hint: 'Au bout de la carte au trésor', world: ['ile'] },
  { from: 'saga-lucette4', name: 'La perche numéro un', img: 'perche', hint: 'Quelque chose dort sous les ronces depuis 1970', world: ['alpes'] },
  { from: 'saga-radio4', name: 'Le disque de onze heures', img: 'vinyle', hint: 'Une voix passe la nuit sur les talkies-walkies', world: ['canyon'] },
  { from: 'saga-bouteille4', name: 'La bouteille de Teva', img: 'bouteille', hint: 'Elle est arrivée avec la marée', world: ['ile'] },
  { from: 'cloche2', name: 'La petite cloche', img: 'cloche', hint: 'On l’entend depuis la chapelle', world: ['alpes'] },
  { from: 'champignons', name: 'Le panier de Fernand', img: 'panier', hint: 'Un secret de cinquante ans', world: ['alpes'] },
  { from: 'refuge2', name: 'La clé du refuge', img: 'cle', hint: 'Là où la soupe est bonne', world: ['alpes'] },
  { from: 'fromage', name: 'La tomme d’honneur', img: 'tomme', hint: 'Onze candidates, un juré', world: ['alpes'] },
  { from: 'ane2', name: 'Le collier d’Ouragan', img: 'collier', hint: 'Il ne bouge pas facilement', world: ['alpes', 'canyon'] },
  { from: 'fossile', name: 'Le moulage de l’os', img: 'os', hint: 'Sous un coup de pelle', world: ['canyon'] },
  { from: 'puits2', name: 'La lettre du puits', img: 'lettre', hint: 'Tout au fond', world: ['canyon'] },
  { from: 'mustang2', name: 'Le fer du mustang', img: 'fer', hint: 'Il est revenu avec des amis', world: ['canyon'] },
  { from: 'orpailleur', name: 'La pépite de Clarence', img: 'pepite', hint: 'Dans une main fermée', world: ['canyon'] },
  { from: 'telescope', name: 'La longue-vue d’Odile', img: 'longuevue', hint: 'Il faut éteindre la lumière', world: ['canyon'] },
  { from: 'rodeo', name: 'La boucle du rodéo', img: 'boucle', hint: 'Neuf secondes, pas plus', world: ['canyon'] },
  { from: 'phare2', name: 'La lanterne du phare', img: 'lanterne', hint: 'Une nuit très éclairée', world: ['ile'] },
  { from: 'epave2', name: 'La carte de l’épave', img: 'lettre', hint: 'Dans les filets', world: ['ile'] },
  { from: 'chapeaux2', name: 'Le chapeau de Léontine', img: 'chapeau', hint: 'Il n’y en a pas deux pareils', world: ['ile'] },
  { from: 'cacao2', name: 'La première tablette', img: 'chocolat', hint: 'Elle a poussé sur le volcan', world: ['ile'] },
  { from: 'pirogue', name: 'La pagaie du village', img: 'pagaie', hint: 'L’équipe sait-elle ramer ?', world: ['ile'] },
  { from: 'bateau', name: 'Le flotteur du naufrage', img: 'flotteur', hint: 'Quatorze vélos, une vague', world: ['ile'] },
  // les grandes histoires : leurs personnages laissent un objet en repassant donner des nouvelles (aftermath.ts)
  { from: 'nouvelles-marthe1', name: 'Le deuxième carnet de Marthe', img: 'recettes', hint: 'Elle a laissé plus d’un carnet derrière un mur' },
  { from: 'nouvelles-trace1', name: 'La montre d’Édith', img: 'montre', hint: 'Une trace toute fraîche, avant l’aube' },
  { from: 'nouvelles-pret1', name: 'La clé au ruban', img: 'rubancle', hint: 'Un vélo jaune passe de main en main' },
  { from: 'nouvelles-dernier1', name: 'Le sablier d’Honoré', img: 'sablier', hint: 'Il arrive toujours après tout le monde' },
  { from: 'nouvelles-trou1', name: 'Le premier trou de Félix', img: 'bocal', hint: 'Quelqu’un creuse, très sérieusement' },
  { from: 'nouvelles-case1', name: 'Le tampon d’Ambroise', img: 'tampon', hint: 'Un formulaire a une case de trop' },
  { from: 'nouvelles-file1', name: 'Le ticket de Praline', img: 'ticket', hint: 'Elle fait la queue comme tout le monde', world: ['alpes'] },
  { from: 'nouvelles-pot1', name: 'Le pot de Milo', img: 'petitpot', hint: 'Un arbre a demandé à monter', world: ['alpes'] },
  { from: 'nouvelles-reponse1', name: 'L’entonnoir d’Opal', img: 'entonnoir', hint: 'Le canyon ne répète pas toujours la même chose', world: ['canyon'] },
  { from: 'nouvelles-relais1', name: 'Le cygne de Loretta', img: 'cygne', hint: 'Une enseigne dit « chambre libre »', world: ['canyon'] },
  { from: 'nouvelles-ilot1', name: 'La guirlande des deux villages', img: 'guirlande', hint: 'Deux villages, un îlot, et un jeudi', world: ['ile'] },
  { from: 'nouvelles-tambour1', name: 'Le seau du septième tambour', img: 'seau', hint: 'Le soir, quelqu’un frappe sur l’île', world: ['ile'] },
]
type WithSeen = { content: { seen: Record<string, number>; dilemma: string | null; flags: Record<string, true> } }
/** Acquis dès que la décision a été prise (les anciennes parties retrouvent donc leurs souvenirs). */
export const hasSouvenir = (s: WithSeen, from: string) => 
  !!s.content.flags['souvenir-' + from] || (s.content.seen[from] !== undefined && s.content.dilemma !== from)
export const souvenirCount = (s: WithSeen) => SOUVENIRS.filter((x) => hasSouvenir(s, x.from)).length
export const souvenirOf = (id: string) => SOUVENIRS.find((x) => x.from === id)
