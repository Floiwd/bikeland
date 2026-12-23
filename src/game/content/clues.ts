// Ce que l'on raconte d'un objet posé au bord d'une piste avant de l'avoir vu : chaque annonce met sur la voie, sans jamais le nommer.
// Deux par objet de surprises.ts, dans l'ordre où on le retrouve. `{x}` : la piste.
import { MORE_CLUES } from './clues2'

export type Clue = [title: string, text: string]
export const CLUES_OF: Record<string, [Clue, Clue]> = {
  tronc: [
    ['Le chef d’équipe a retiré sa casquette', 'Il se recueille au bord de la piste, sur « {x} ». Il dit qu’il le connaissait debout.'],
    ['Un pivert proteste', 'Son adresse a changé pendant la nuit. Elle est maintenant à l’horizontale, sur « {x} ».'],
  ],
  brebis: [
    ['Quelqu’un refuse de se pousser', 'Sur « {x} », on a dit pardon, puis s’il vous plaît. On a reçu un regard, et un bêlement.'],
    ['Un pull qui marche tout seul', 'Un rider l’a vu brouter, sur « {x} ». Il a demandé à s’asseoir un moment.'],
  ],
  piano: [
    ['Une fausse note, puis une juste', 'Quelqu’un a freiné sur « {x} » et a joué deux mesures. Les suivants attendent la troisième.'],
    ['Quatre-vingt-huit touches', 'Un enfant les a comptées, sur « {x} ». Il a touché toutes les blanches, et presque toutes les noires.'],
  ],
  nain: [
    ['On cherche une toute petite personne', 'Barbe blanche, bonnet pointu. Sur « {x} », elle n’a répondu à aucun bonjour.'],
    ['Il était dans un jardin, hier', 'M. Bouvier a un trou entre deux rosiers. Sur « {x} », il y a quelqu’un de très immobile.'],
  ],
  matelas: [
    ['Une chute sans un bruit', 'Un rider est tombé sur « {x} ». Il va bien. Il a demandé cinq minutes, et une couverture.'],
    ['Les débutants visent tous au même endroit', 'Sur « {x} », on ne freine plus : on s’allonge. C’est rayé, et étonnamment ferme.'],
  ],
  parasol: [
    ['Un rond d’ombre, en plein soleil', 'Il est tombé du ciel sur « {x} », avec une odeur de crème et de vacances.'],
    ['Quelqu’un a réservé la vue', 'Sur « {x} », une place est prise. Avec une serviette, comme à l’hôtel.'],
  ],
  valise: [
    ['Un voyageur a oublié le voyage', 'Sur « {x} », il reste une poignée, deux fermoirs, et l’adresse d’un hôtel qui n’existe plus.'],
    ['Quelqu’un comptait rester', 'Il y a trois pulls au bord de la piste, sur « {x} ». Pliés. Dans quelque chose qui ferme mal.'],
  ],
  chariot: [
    ['Une roue qui couine', 'On l’entend depuis « {x} ». Quelqu’un a fait ses courses, et il est allé beaucoup trop loin.'],
    ['Il manque une pièce à quelqu’un', 'Elle est encore dans la fente, sur « {x} ». Trois riders réfléchissent à ce que dit la loi.'],
  ],
  cerfvolant: [
    ['Le ciel a perdu quelque chose', 'C’est tombé sur « {x} », avec une très longue ficelle. Deux riders sont déjà pris dedans.'],
    ['Le vent a lâché prise', 'Sur « {x} », il y a de la toile, des couleurs, et un nœud que personne ne sait défaire.'],
  ],
  canard: [
    ['Quelqu’un a pris un bain géant', 'Un rider a vu du jaune, sur « {x} ». Beaucoup de jaune. Avec un bec.'],
    ['Coin', 'C’est tout ce que l’on a pu tirer du témoin. Il revenait de la piste « {x} », et il était très calme.'],
  ],
  epouvantail: [
    ['Un signaleur que personne n’a engagé', 'Sur « {x} », il montre la gauche et la droite. Les riders obéissent aux deux.'],
    ['Les corbeaux ont porté plainte', 'Quelqu’un les regarde fixement depuis ce matin, sur « {x} ». Il a de la paille dans les manches.'],
  ],
  fauteuil: [
    ['On ronronne au bord de la piste', 'Le bruit vient de la piste « {x} ». Un rider s’est approché. On lui a fait comprendre que la place était prise.'],
    ['Il ne manque que la cheminée', 'Quelqu’un a installé son salon sur « {x} ». Le café est servi. Le propriétaire a des moustaches.'],
  ],
  meule: [
    ['Le meilleur temps de la journée', 'Trente kilos, aucun frein, et personne au guidon. L’arrivée a eu lieu dans l’herbe, sur « {x} ».'],
    ['Les randonneurs ont sorti le pain', 'Sans se concerter. L’odeur vient de la piste « {x} », et elle a au moins douze mois.'],
  ],
  cor: [
    ['Une note très longue', 'Elle est partie de la piste « {x} », elle a fait le tour des sommets et elle est revenue. Quelqu’un a soufflé trop fort.'],
    ['Une pipe pour géant', 'C’est la description d’un enfant de cinq ans, sur « {x} ». Son père fait non de la tête, puis il hésite.'],
  ],
  coucou: [
    ['Il est midi, sur une seule piste', 'Partout ailleurs, il est dix heures. Sur « {x} », on l’annonce douze fois, avec conviction.'],
    ['Une porte claque toutes les heures', 'Toute petite, la porte. Sur « {x} », quelqu’un sort, crie son nom et rentre.'],
  ],
  cabine: [
    ['Une montée qui ne monte plus', 'Rouge, vitrée, et des géraniums à l’intérieur. Sur « {x} », deux riders attendent le départ.'],
    ['Il manque un câble au-dessus', 'On a regardé en l’air, sur « {x} ». Puis en bas. Puis on s’est assis dedans.'],
  ],
  virevoltant: [
    ['Tout le monde freine au même virage', 'Il y a une étoile qui brille au bord de la piste, sur « {x} ». Personne ne veut d’ennuis.'],
    ['La loi a des brindilles', 'Un rider a présenté ses papiers, sur « {x} ». Le vent a répondu à la place de l’autorité.'],
  ],
  baignoire: [
    ['Des bulles, à neuf kilomètres de l’eau', 'Elles passent au-dessus de la piste « {x} ». Certains ont enlevé leurs chaussures.'],
    ['Occupé, ou presque', 'Sur « {x} », l’eau est encore chaude. Il y a un savon, une brosse, et personne.'],
  ],
  jukebox: [
    ['Un slow, en plein désert', 'Il vient de la piste « {x} ». On a cherché la prise. On a trouvé un lézard qui bat la mesure.'],
    ['Quelqu’un a de la monnaie ?', 'Les riders vident leurs poches, sur « {x} ». Cela clignote, et cela attend une pièce.'],
  ],
  galets: [
    ['Quelqu’un bronze sans bouger', 'Lunettes noires, teint gris, trois étages. Sur « {x} », on lui a demandé l’heure. Il a gardé le silence.'],
    ['Un air de vieille vedette', 'Sur « {x} », deux riders ont demandé un autographe à un inconnu. Il est resté de pierre.'],
  ],
  tonneau: [
    ['Un couvercle s’est soulevé', 'Sur « {x} », quelqu’un a emprunté un outil sans demander. Il a au moins trois bras de trop.'],
    ['L’atelier a perdu une clé', 'Une main l’a prise, sur « {x} ». Avec des ventouses. Le mécano a préféré ne pas insister.'],
  ],
  coco: [
    ['Un sourire, une paille', 'Un rider a trinqué avec quelqu’un, sur « {x} ». Ce quelqu’un était à moitié plein.'],
    ['Le cocotier nie tout', 'Beaucoup trop grosse, dit-il. Sur « {x} », elle sourit quand même à tous ceux qui passent.'],
  ],
  planche: [
    ['Quelqu’un attend la vague', 'Sur « {x} », tout est prêt : la cire, le collier de fleurs. Il ne manque que la mer.'],
    ['Très mal garé', 'Debout, sans ticket, en plein virage. Sur « {x} », on cherche le propriétaire. Il est sans doute mouillé.'],
  ],
  bouteille: [
    ['Du courrier, et pas de facteur', 'Il est posé au bord de la piste, sur « {x} ». On voit le message à travers. On ne voit pas comment l’ouvrir.'],
    ['La marée est montée très haut', 'Trois cents mètres, à vue de nez. Elle a laissé quelque chose sur « {x} », bien bouché.'],
  ],
}
/** L'annonce de l'objet du jour selon le nombre de fois où on l'a déjà ramassé : quatre à lui, et une fois sur trois rien, pour laisser parler les témoins ordinaires. */
export const clueFor = (id: string, times: number, piste: string): { title: string; text: string } | null => {
  const n = Math.max(0, Math.floor(times)) % 6
  const c = (n < 3 ? CLUES_OF : MORE_CLUES)[id]?.[n % 3]
  return c ? { title: c[0], text: c[1].replace('{x}', piste) } : null
}
