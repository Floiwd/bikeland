// Les gérants : chacun a un nom, un caractère, et une histoire qui avance quand on le forme.
import type { BuildingId } from '../data'
import type { GameState } from '../state'

export interface Staff { name: string; lines: [string, string, string, string] }
/** Niveaux de formation où le gérant raconte la suite. */
export const STAFF_STEPS = [0, 2, 5, 9]
export const STAFF: Partial<Record<BuildingId, Staff>> = {
  caisse: { name: 'Maurice', lines: [
    'Bonjour, un forfait, merci, bonne journée. Voilà. Je peux tenir comme ça jusqu’à dix-huit heures.',
    'Je reconnais les riders à leur façon de chercher leur carte. Poche gauche : habitué. Toutes les poches : débutant.',
    'Une petite fille m’a payé en boutons. J’ai encaissé, et complété de ma poche. Le bouton rouge est dans mon portefeuille.',
    'On m’a proposé la caisse d’un grand théâtre. J’ai demandé si l’on y voyait la montagne. Je suis donc toujours là.',
  ] },
  cafe: { name: 'Gaspard', lines: [
    'Je fais le café comme mon père : trop fort. Les gens grimacent, puis ils montent deux fois plus vite.',
    'J’ai appris à dessiner dans la mousse. Un cœur, une montagne. Le vélo ressemble encore à des lunettes.',
    'Mon père est venu goûter. Il a dit « mouais ». Chez nous, c’est un discours.',
    'Il m’a envoyé son vieux moulin par la poste, sans un mot. Le café est encore plus fort. Je pleurais, c’était la vapeur.',
  ] },
  location: { name: 'Titouan', lines: [
    'Chaque vélo a un prénom. Ne prenez pas Brigitte, elle tire à droite.',
    'J’ai redressé Brigitte. Elle tire maintenant à gauche. On progresse.',
    'Un client a ramené Brigitte en pleurant. Il voulait l’adopter. J’ai dit non, puis je lui ai montré des photos d’elle jeune.',
    'Brigitte a pris sa retraite au-dessus de la porte. Elle regarde droit devant, pour la première fois.',
  ] },
  snack: { name: 'Momo', lines: [
    'Ma règle est simple : personne ne redescend le ventre vide. Même ceux qui disent « juste un verre d’eau ».',
    'Le burger du jour est là pour la semaine. Il a trop de succès pour changer.',
    'Un critique est venu, déguisé en rider. Il avait mis son casque à l’envers. Je lui ai offert les frites.',
    'J’ai refusé de vendre ma sauce à une grande marque. La recette est dans ma tête, et ma tête est au snack.',
  ] },
  atelier: { name: 'Édouard', lines: [
    'Un vélo ne ment jamais. Il grince. Son propriétaire, lui, dit « ça fait ça depuis ce matin ».',
    'J’ai rangé les clés par taille. Quelqu’un les a rangées par couleur. Nous sommes trois à avoir un alibi.',
    'J’ai réparé le vélo d’un gamin avec une pièce du mien. Le mien roule très bien sans. Enfin, il roule.',
    'Le gamin est revenu. Il a dix-huit ans, une caisse à outils, et il commence lundi.',
  ] },
  boutique: { name: 'Josiane', lines: [
    'Je ne vends pas de maillots. J’annonce aux gens, avec tact, que le jaune ne leur va pas.',
    'Trois clients sont repartis sans rien acheter, mais très bien conseillés. Ils sont revenus avec leurs amis.',
    'J’ai cousu moi-même le premier maillot du parc. La manche gauche est plus longue. Tout le monde veut le même.',
    'Une collection porte mon nom. Les manches gauches sont plus longues. On appelle cela « une signature ».',
  ] },
  hebergement: { name: 'Archibald', lines: [
    'Bienvenue. Le petit déjeuner est à sept heures, les vélos dorment au chaud, les ronfleurs au deuxième.',
    'La chambre 12 est demandée des mois à l’avance. Elle est identique aux autres. J’ai seulement dit le contraire, une fois.',
    'Un couple est revenu fêter ses dix ans, dans la même chambre. J’avais gardé leur parapluie.',
    'J’ai enfin dormi dans la chambre 12. Je présente mes excuses aux autres chambres : elle est vraiment mieux.',
  ] },
  ecole: { name: 'Kévin', lines: [
    'Première leçon : regarder loin. Deuxième leçon : pas si loin, il y a un arbre.',
    'Mon plus jeune élève a quatre ans. Il m’a expliqué ma technique de freinage. Il avait raison.',
    'J’avais peur de sauter, avant. Je ne l’ai dit à personne. Mes élèves m’ont fait une banderole.',
    'Un ancien élève est monté sur un podium. Il a remercié « le monsieur qui dit de regarder loin ». Je regardais loin, justement. J’avais les yeux humides.',
  ] },
  lavage: { name: 'Colette', lines: [
    'La boue, je la connais par son prénom. Celle-ci vient du troisième virage, il a plu mardi.',
    'On m’a apporté un vélo marron. Après le lavage, il était vert, et son propriétaire très ému.',
    'J’ai trouvé une alliance dans un pédalier, une dent dans un pneu et un escargot heureux. J’ai tout rendu, sauf l’escargot.',
    'L’escargot s’appelle Turbo. Il a son panneau. Les enfants viennent le voir avant les pistes.',
  ] },
  camping: { name: 'Aristide', lines: [
    'Silence à vingt-deux heures. Les grillons ont une dérogation.',
    'J’ai monté quarante tentes à la place des gens. Ils tiennent la notice, je tiens le reste.',
    'Une nuit d’orage, j’ai fait entrer tout le monde dans la cuisine. On a joué aux cartes. Il ne pleuvait plus depuis longtemps, personne n’est sorti.',
    'Le camping a son livre de chansons, écrit par les gens de cette nuit-là. Page une : « Aristide, remets du bois ».',
  ] },
  ebike: { name: 'Damien', lines: [
    'Non, l’e-bike n’est pas de la triche. C’est de l’amitié avec une prise.',
    'Une batterie bien traitée vit huit ans. Je leur parle le soir. Celle du 14 boude.',
    'Un monsieur de quatre-vingt-un ans est monté au sommet pour la première fois depuis sa jeunesse. Il a mis un temps fou : il s’arrêtait à chaque vue.',
    'Il m’a laissé sa vieille carte de randonnée. J’ai ajouté les bornes de recharge au crayon. Il a trouvé cela « moderne, mais propre ».',
  ] },
  glacier: { name: 'Luigi', lines: [
    'Vanille, fraise, chocolat. Le quatrième parfum est un secret, surtout pour moi : je cherche encore.',
    'J’ai essayé pin et citron. Les enfants ont dit « ça goûte la forêt ». Je l’ai pris comme un compliment.',
    'Ma grand-mère faisait une glace au lait et au miel. J’ai retrouvé le goût ce matin. J’ai fermé dix minutes, pour être seul avec.',
    'Le parfum s’appelle Nonna. Quand quelqu’un en reprend, je sonne la cloche du camion. Elle aurait détesté le bruit, et adoré la raison.',
  ] },
  photo: { name: 'Irma', lines: [
    'Ne souriez pas en plein saut, vous avaleriez une mouche. Souriez après, quand vous serez surpris d’être vivant.',
    'La photo la plus vendue est une chute. La deuxième est le même monsieur, une seconde plus tard, très digne.',
    'J’ai photographié le même garçon tous les étés. J’ai aligné les tirages. On le voit grandir, et son vélo rétrécir.',
    'J’ai une exposition à la ville. J’ai refusé d’y accrocher ma plus belle photo : c’est l’équipe, un soir, qui balaie en riant.',
  ] },
  musee: { name: 'Théodule', lines: [
    'Merci de ne pas toucher. Je dis cela pour vous : ce guidon de 1890 mord.',
    'Un visiteur a corrigé une date sur une étiquette. J’ai vérifié toute la nuit. Il avait tort. J’ai très bien dormi.',
    'On m’a confié un vélo d’enfant, sans valeur, avec une lettre. Je l’ai mis au centre de la salle, à la place du champion.',
    'Le livre du musée est paru. Deux cents pages. La plus lue est celle du petit vélo. Il n’y a que la lettre, et je n’ai rien ajouté.',
  ] },
  resto: { name: 'Gontran', lines: [
    'Une table avec vue ? Elles ont toutes la vue, monsieur. C’est une montagne.',
    'Des riders entrent couverts de boue. J’ai fait coudre des housses de chaise assorties à la boue.',
    'Un soir de panne, nous avons servi à la bougie. Trois demandes en mariage. J’ai demandé à l’électricien de ne pas trop se presser.',
    'Chaque année, à la même date, je coupe le courant dix minutes. Ces trois couples ont leur table. Il y a maintenant des chaises hautes.',
  ] },
  tyrolienne: { name: 'Zacharie', lines: [
    'Le harnais est vérifié trois fois. La troisième, c’est pour moi, cela me détend.',
    'Tout le monde crie. Il y a le cri aigu, le cri grave, et le petit « ah » poli des directeurs.',
    'J’ai le vertige. Voilà, c’est dit. Je vis à trente mètres du sol parce que d’en haut, je vois arriver ceux qui ont peur, et je sais quoi leur dire.',
    'J’ai sauté, hier, à la fermeture. Personne ne regardait. J’ai fait le petit « ah » poli.',
  ] },
  observatoire: { name: 'Aïssatou', lines: [
    'Lampe rouge, voix basse, et on ne souffle pas sur Jupiter. Pour le reste, installez-vous.',
    'Un rider m’a demandé à quoi servaient les étoiles. J’ai répondu : « À remonter le soir sans se plaindre. » Il a noté.',
    'J’ai enseigné trente ans dans une ville où l’on ne voyait que la Lune. Mes élèves dessinaient les autres de mémoire. La mienne.',
    'Ils sont venus, hier. Onze de mes anciens élèves, avec des cheveux gris. J’ai éteint toutes les lampes et je n’ai rien dit. Ils ont compté à voix haute.',
  ] },
  spa: { name: 'Ondine', lines: [
    'Ici, on chuchote. Même les mollets, au bout d’un moment, arrêtent de se plaindre.',
    'Un champion s’est endormi dans le bain froid. Nous l’avons laissé. Il a gagné le lendemain, et réservé pour la vie.',
    'J’étais coureuse, avant. Genou droit. Je sais exactement où chacun a mal, et combien il va minimiser.',
    'J’ai redescendu la verte ce matin, très doucement, dix ans après. Mon genou a grogné. Je lui ai promis un bain.',
  ] },
}
/** Ce que le gérant a déjà raconté, selon sa formation. */
export const staffLines = (id: BuildingId, mlv: number) => STAFF[id]?.lines.filter((_, i) => mlv >= STAFF_STEPS[i]) ?? []
export const staffNext = (mlv: number) => STAFF_STEPS.find((n) => n > mlv)
/** À l'embauche et à chaque formation qui débloque une confidence : le gérant prend la parole. */
export function introduce(s: GameState, id: BuildingId) {
  const who = STAFF[id]
  const { mlv } = s.buildings[id]
  const step = STAFF_STEPS.indexOf(mlv)
  if (!who || step < 0) return false
  s.news.push({ title: step ? `${who.name} se confie` : `${who.name} rejoint l’équipe`, text: `« ${who.lines[step]} »`, img: 'gerants/' + id })
  return true
}
