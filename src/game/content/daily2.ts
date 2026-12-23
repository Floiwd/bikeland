import type { Weather, WorldId } from '../data'

/** Suite des phrases du Bilan et des Forfaits, relues chaque jour : réclamations, météo du lendemain, mot de la caisse. */
export const MORE_COMPLAINTS: Record<string, [string, string, string]> = {
  'file:caisse': ['J’ai avancé d’un mètre. J’ai envoyé une photo à ma famille.', 'Derrière moi, un bébé a appris à marcher.', 'J’ai laissé passer quelqu’un. Je le regrette encore.'],
  'file:navette': ['J’ai vu la navette sourire en fermant ses portes.', 'La file était si longue qu’elle avait un milieu, une fin et des traditions.', 'Je connais par cœur la plaque d’immatriculation. Je peux la réciter.'],
  'file:telesiege': ['J’ai fait plus de kilomètres dans la file que sur la piste.', 'Un siège est passé vide. On a tous crié.', 'J’ai tricoté mentalement une écharpe entière.'],
  'file:teleski': ['J’ai tendu la main à la perche. Elle a pris celle d’un autre.', 'On m’a demandé si j’attendais. J’ai dû réfléchir.', 'J’étais le prochain pendant vingt minutes.'],
  'file:telecabine': ['La cabine a emporté mon vélo, mais pas moi. Il a passé une belle journée.', 'J’ai eu droit à la vue depuis le bas. En détail.', 'On m’avait promis une montée. J’ai surtout eu des nouvelles des gens.'],
  'manque:cafe': ['J’ai léché un bonbon au café. J’en suis là.', 'Mes yeux étaient ouverts. Le reste, je ne garantis pas.', 'J’ai demandé un café. On m’a tapé sur l’épaule, avec tendresse.'],
  'manque:snack': ['J’ai regardé un oiseau manger. Il m’a tourné le dos.', 'J’ai déjeuné d’un chewing-gum. En deux services.', 'Mon casque a une odeur de noisette. J’y ai pensé trop longtemps.'],
  'manque:toilettes': ['On m’a dit de faire comme les ours. Je n’ai pas osé demander.', 'J’ai gardé la même position pendant trois descentes. Mon moniteur a félicité ma posture.', 'Joli parc. J’y reviendrai après être passé chez moi.'],
  'manque:atelier': ['J’ai resserré un boulon avec les dents. J’ai rendez-vous mardi.', 'Mon frein couinait. Maintenant il se tait, et c’est pire.', 'Une roue voilée, cela fait danser. Je n’étais pas venu danser.'],
  'complet:cafe': ['J’ai commandé en criant. J’ai reçu le café de quelqu’un d’autre. Merci, Sylvie.', 'La mousse était finie. Le lait aussi. Il restait la tasse.', 'J’ai attendu une table. Elle est partie avec un autre.'],
  'complet:snack': ['On m’a servi quand je n’avais plus faim. J’ai mangé par principe.', 'Il restait un cornichon. On était quatre dessus.', 'J’ai suivi une frite tombée jusqu’au parking.'],
  'complet:toilettes': ['On a formé un comité. J’étais trésorier.', 'La porte s’est ouverte. Tout le monde a applaudi le monsieur.', 'J’ai croisé les jambes si fort que j’ai changé de pied d’appui.'],
  'complet:atelier': ['On m’a dit « on s’en occupe ». C’était à un autre vélo.', 'J’ai tenu la lampe pour la réparation d’avant. Et de celle d’avant.', 'Mon vélo s’est fait des amis dans la salle d’attente.'],
  'complet:boutique': ['Il y avait tant de monde que j’ai essayé un maillot à deux.', 'J’ai acheté des gants. Je voulais un porte-clés, on m’a poussé.', 'La cabine était prise. Depuis dix heures. Par le même monsieur.'],
  chute: ['J’ai fait un très beau vol. L’escale était dure.', 'Mon vélo est arrivé avant moi. Il ne m’a pas attendu.', 'J’ai laissé une empreinte dans le talus. Elle est ressemblante.'],
  prix: ['J’ai demandé si l’on pouvait payer une demi-journée de vue.', 'Le ticket est joli. Je vais l’encadrer, je n’ai plus de quoi acheter autre chose.', 'J’ai compté les descentes, puis divisé. Je n’aurais pas dû diviser.'],
  meteo: ['Le vent a pris ma casquette. Il pouvait au moins demander.', 'J’étais trempé avant de descendre. Après, je ne saurais pas dire.', 'J’ai essoré mes gants. Il en est sorti une grenouille, ou l’idée d’une grenouille.'],
  ennui: ['J’ai croisé un bâilleur. Je lui ai répondu.', 'La piste est très bien pour réfléchir. Je n’étais pas venu réfléchir.', 'J’ai pédalé en descente, pour qu’il se passe quelque chose.'],
}
export const MORE_NOTHING = [
  'La boîte est vide. On l’a secouée, par conscience professionnelle.',
  'Une seule remarque : « Trop court. » On parlait de la journée.',
  'Pas une plainte. L’équipe se regarde, un peu inquiète.',
  'Quelqu’un a demandé le registre pour y dessiner un cœur.',
  'Rien. Maurice a relu les réclamations de l’an dernier, pour le souvenir.',
]
export const MORE_BULLETIN: Record<WorldId, Record<Weather, [string, string, string]>> = {
  alpes: {
    soleil: ['Les hirondelles volent si haut qu’elles paient l’altitude. Demain, plein soleil.', 'Mes fromages transpirent d’avance. Prévois de l’eau, et des casquettes.', 'La doyenne du troupeau a pris la place à l’ombre. Elle ne se trompe jamais.'],
    nuageux: ['Le sommet a mis son foulard. Il le gardera demain, par coquetterie.', 'Les brebis broutent sans se presser. Temps gris, moral vert.', 'On ne verra pas la crête. Elle, elle nous verra sûrement.'],
    pluie: ['Les limaces ont pris le sentier. Elles ont une journée d’avance sur la pluie.', 'J’ai rentré le bois, le linge et le chien. Dans cet ordre, il m’en veut.', 'Il va pleuvoir droit. C’est la bonne pluie, celle qui lave les pistes.'],
    orage: ['La crème a tourné toute seule. Demain, le ciel fera de même.', 'Les cloches tintent sans vent. Je n’aime pas cela, les brebis non plus.', 'Ce soir, on ferme les volets. Demain, on comptera les tuiles.'],
  },
  canyon: {
    soleil: ['Le lézard a pris une avance sur sa sieste. Grand soleil demain, et du bon.', 'Même mon arrosoir cherche l’ombre. Garde des boissons fraîches.', 'Le ciel est bleu jusque dans les coins. Je n’ai rien à ajouter, lui non plus.'],
    nuageux: ['Trois nuages en visite. On leur a montré le canyon, ils restent demain.', 'La lumière sera douce. Les cactus en profitent pour les photos.', 'Le soleil prend sa matinée. Il l’a bien méritée.'],
    pluie: ['La terre rouge a déjà la bouche ouverte. Demain, elle boit.', 'J’ai sorti toutes mes casseroles sur le toit. Demain, concert.', 'Les fourmis rehaussent leur porte. Je fais pareil avec la mienne.'],
    orage: ['Mon plus vieux cactus s’est penché. Il ne se penche que pour le tonnerre.', 'L’air sent l’allumette. Demain, pas de cerf-volant.', 'La falaise bourdonne. Elle répète déjà l’écho.'],
  },
  ile: {
    soleil: ['Le coquillage rit tout seul. Demain, chapeau pour tout le monde.', 'Les tortues sont remontées prendre le soleil. Elles réservent toujours la veille.', 'L’horizon est net comme un trait de crayon. Belle journée devant nous.'],
    nuageux: ['Le ciel a tiré le rideau, mais pas jusqu’au bout. On roulera au frais.', 'Mes filets sèchent mal. Du gris, demain, et une mer bavarde.', 'Les oiseaux volent en rond, sans avis précis. Moi non plus, donc : nuages.'],
    pluie: ['Les bananiers applaudissent d’avance. Demain, il pleut, et ils adorent.', 'J’entends la pluie dans le coquillage. Elle est encore loin, elle marche vite.', 'Demain, les gouttières chanteront. Mets une chaise dessous, c’est joli.'],
    orage: ['Les crabes ont fermé leurs trous à clé. Je ne savais pas qu’ils avaient des clés.', 'La houle parle dans son sommeil. Demain, elle criera.', 'Attache tout ce que tu aimes. Le vent, demain, voudra l’emprunter.'],
  },
}
export const MORE_TILL = {
  bas: ['Une famille a repris un deuxième forfait, juste pour le plaisir de me revoir.', 'Un monsieur a glissé un billet de plus sous la vitre. Il avait des remords.', 'On me demande si c’est le tarif d’un jour ou d’une saison. Je tousse.', 'La file est longue, joyeuse et un peu suspicieuse.'],
  juste: ['On m’a dit « très bien, merci ». C’est le bruit que fait un bon prix.', 'Personne n’a négocié. J’avais pourtant préparé une réponse.', 'Un père a payé en racontant ses vacances. Il n’a pas regardé le ticket.', 'Le tiroir se ferme tout doucement. Quand le prix est juste, il ne claque pas.'],
  haut: ['Un couple a joué au plus fort pour savoir qui paierait. Tous les deux ont perdu.', 'Une dame a relu le tarif à voix haute, très lentement. Je me suis senti tout petit.', 'Trois personnes ont fait demi-tour. La troisième m’a plaint.', 'On m’a tendu un billet sans le lâcher tout de suite.'],
}
