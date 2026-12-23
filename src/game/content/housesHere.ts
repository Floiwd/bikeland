// Les bâtiments du canyon et de l'île : la phrase de leur fiche, et leur nom quand celui des Alpes sent trop la montagne.
// Mêmes prix, mêmes effets ; un nom garde le genre de celui des Alpes.
export interface HouseHere { name?: string; desc: string }
type Told = Record<string, HouseHere>

const CANYON: Told = {
  caisse: { desc: 'Vend les forfaits à l’ombre d’un auvent. La recette s’accumule dans le coffre, au frais.' },
  navette: { desc: 'Monte les riders au bord du plateau, fenêtres ouvertes. Le trajet est compris dans le forfait.' },
  cafe: { desc: 'Du café froid et une place à l’ombre entre deux descentes. Les riders reviennent contents.' },
  location: { desc: 'Loue des VTT à ceux qui sont venus sans le leur, ou à cheval. Attire plus de débutants.' },
  snack: { desc: 'Burgers, frites et une sauce qui pique : les riders affamés y déjeunent.' },
  toilettes: { desc: 'Les cactus ne remplacent rien : sans elles, les riders repartent mécontents.' },
  atelier: { desc: 'Retire les épines des pneus et le sable des chaînes. Sans atelier, un rider en panne rentre chez lui.' },
  boutique: { desc: 'Maillots, gants, chapeaux à large bord : un souvenir avant de reprendre la route.' },
  secours: { desc: 'De l’eau, de l’ombre et des pansements : moins de riders mécontents, et les familles ont confiance.' },
  hebergement: { name: 'Hôtel du canyon', desc: 'On dort derrière des murs épais : la recette des nuits tombe chaque soir, et le parc attire de plus loin.' },
  ecole: { desc: 'On y apprend à freiner sur la poussière. Plus de monde, et des cours payants.' },
  pumptrack: { desc: 'Une boucle de dunes en miniature, pour patienter avant la navette. On arrive de meilleure humeur.' },
  lavage: { desc: 'La poussière rouge repart avec l’eau, et la couleur du vélo revient. Petit prix, beaucoup de clients.' },
  camping: { desc: 'Des tentes et des vans sous les étoiles du désert. Des nuitées chaque soir, et des riders venus de loin.' },
  bureau: { desc: 'Affiches le long de la route et partenaires : le parc se fait connaître, les sponsors paient chaque soir.' },
  solaire: { desc: 'Du soleil presque tous les jours, autant qu’il travaille : l’électricité revendue rapporte chaque soir.' },
  parking2: { desc: 'Le désert ne manque pas de place, il fallait juste des lignes : plus de riders peuvent venir.' },
  piquenique: { desc: 'Des tables sous le seul grand auvent à la ronde. Gratuit et apprécié, surtout à midi.' },
  ebike: { desc: 'Des VTT électriques haut de gamme pour les côtes en plein soleil. Cher, mais les riders adorent.' },
  parcenfants: { desc: 'Draisiennes et petites pistes dans le sable tendre : les familles viennent en nombre.' },
  glacier: { desc: 'Il faut manger vite. Les ventes s’envolent au soleil et fondent sous la pluie.' },
  photo: { desc: 'Un saut, une roche rouge, un clic. Peu résistent à leur propre exploit.' },
  airbag: { desc: 'Un énorme coussin d’air, plus tendre que la roche, pour apprendre les figures. Les jeunes en raffolent.' },
  scene: { desc: 'Des guitares au coucher du soleil, quand il fait enfin bon. On vient pour rouler, on reste pour danser.' },
  musee: { desc: 'Grands-bis, prototypes et selles de tous les cuirs. Il y fait frais, et c’est idéal les jours de pluie.' },
  resto: { desc: 'Une grande terrasse au-dessus du vide rouge. La réservation est vivement conseillée.' },
  tyrolienne: { desc: 'Vingt-cinq mètres de haut, quatre cents mètres de câble, et l’écho qui rend chaque cri.' },
  observatoire: { desc: 'Pas une lampe à la ronde : on lève la tête. Des séances payantes chaque soir, et des nocturnes pleines d’histoires.' },
  spa: { name: 'Spa des Sources', desc: 'L’eau sort chaude de la roche, on a seulement ajouté des serviettes. Personne n’a jamais voulu en sortir.' },
  telecabine: { desc: 'Les promeneurs survolent le canyon, même sans vélo. Un nouveau public pour le parc.' },
}
const ILE: Told = {
  caisse: { desc: 'Vend les forfaits à la descente du bateau. La recette s’accumule dans un coffre étanche.' },
  navette: { desc: 'Monte les riders en haut de l’île, entre les fougères. Le trajet est compris dans le forfait.' },
  cafe: { desc: 'Une noix de coco, une paille, une pause entre deux descentes. Les riders reviennent contents.' },
  location: { desc: 'Loue des VTT à ceux qui n’ont pas pu prendre le leur sur le bateau. Attire plus de débutants.' },
  snack: { desc: 'Burgers, frites et poisson du matin : les riders affamés y déjeunent.' },
  toilettes: { desc: 'La mer n’est pas une réponse : sans elles, les riders repartent mécontents.' },
  atelier: { desc: 'Répare les crevaisons et chasse le sel des chaînes. Sans atelier, un rider en panne rentre chez lui.' },
  boutique: { desc: 'Maillots, gants, chemises à fleurs : un souvenir avant le dernier bateau.' },
  secours: { desc: 'Chutes, coups de soleil, orteils pincés : moins de riders mécontents, et les familles ont confiance.' },
  hebergement: { name: 'Hôtel du lagon', desc: 'On s’endort au bruit des vagues : la recette des nuits tombe chaque soir, et le parc attire de plus loin.' },
  ecole: { desc: 'On y apprend à prendre un virage comme une vague. Plus de monde, et des cours payants.' },
  pumptrack: { desc: 'Une houle en terre pour s’amuser en attendant la navette. Les riders arrivent de meilleure humeur.' },
  lavage: { desc: 'La boue, le sable et le sel partent avant le bateau. Petit prix, beaucoup de clients.' },
  camping: { desc: 'Des tentes sous les palmes, assez loin de la marée. Des nuitées chaque soir, et des riders venus de loin.' },
  bureau: { desc: 'Cartes postales, réseaux et partenaires : l’île se fait connaître, et les sponsors paient chaque soir.' },
  solaire: { desc: 'Des panneaux tournés vers le large : l’électricité revendue rapporte chaque soir, surtout entre deux averses.' },
  parking2: { desc: 'Plus de places pour les voitures, et les pirogues restent sur l’eau : plus de riders peuvent venir.' },
  piquenique: { desc: 'Des tables sous les palmes, loin des noix. Gratuit et apprécié.' },
  ebike: { desc: 'Des VTT électriques haut de gamme pour monter vers le volcan. Cher, mais les riders adorent.' },
  parcenfants: { desc: 'Draisiennes et petites pistes entre les fleurs : les familles viennent en nombre.' },
  glacier: { desc: 'Les fruits viennent du jardin d’à côté. Les ventes s’envolent au soleil et fondent sous la pluie.' },
  photo: { desc: 'Un saut, la mer derrière, un clic. Peu résistent à leur propre exploit.' },
  airbag: { desc: 'Un énorme coussin d’air, pour apprendre les figures aussi bien qu’en tombant à l’eau. Les jeunes en raffolent.' },
  scene: { desc: 'Tambours, ukulélés et pieds nus en fin de journée. On vient pour rouler, on reste pour danser.' },
  musee: { desc: 'Grands-bis, prototypes et un vélo repêché dans le port. Idéal les jours de pluie.' },
  resto: { desc: 'Une grande terrasse face au large. La réservation est vivement conseillée.' },
  tyrolienne: { desc: 'Vingt-cinq mètres de haut, quatre cents mètres de câble, la mer au bout et beaucoup de cris.' },
  observatoire: { desc: 'Le soir, les étoiles se voient deux fois, en haut et dans l’eau. Séances payantes, et nocturnes pleines d’histoires.' },
  spa: { name: 'Spa du Volcan', desc: 'C’est le volcan qui chauffe les bains, il ne demande rien. Personne n’a jamais voulu en sortir.' },
  telecabine: { desc: 'Les promeneurs montent voir la mer de tous les côtés, même sans vélo. Un nouveau public pour le parc.' },
}
export const HOUSES_HERE = { canyon: CANYON, ile: ILE }

/** Les bâtiments tels qu'on les présente sur cette montagne. */
export function housesHere<K extends string, B extends { name: string; desc: string }>(all: Record<K, B>, world: string): Record<K, B> {
  if (world !== 'canyon' && world !== 'ile') return all
  const told = HOUSES_HERE[world]
  return Object.fromEntries(Object.entries<B>(all).map(([id, b]) => [id, { ...b, ...told[id] }])) as Record<K, B>
}
