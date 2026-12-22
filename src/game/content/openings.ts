// Ouvertures : la petite cérémonie quand un bâtiment sort de terre ou qu'une piste est inaugurée.
import { BUILDINGS, PISTES, WORLD_ID, type BuildingId, type WorldId } from '../data'
import type { GameState } from '../state'

export const BUILDING_OPENINGS: Partial<Record<BuildingId, string>> = {
  telesiege: 'Premier siège, premier passager : un monsieur avec un parapluie. Il voulait juste voir.',
  teleski: 'Trois personnes sur quatre sont tombées au départ. La quatrième tenait la perche des autres.',
  telecabine: 'Dans la première cabine, onze personnes et un silence. Au sommet, onze personnes et beaucoup de bruit.',
  cafe: 'Premier café servi. Le client a grimacé, puis il en a commandé un deuxième.',
  location: 'Les vélos sont alignés, les casques aussi. Quelqu’un a déjà demandé le plus rapide.',
  snack: 'La friteuse a chanté à midi pile. Une file s’est formée avant même le menu.',
  toilettes: 'Pas de ruban, pas de discours. Mais jamais une ouverture n’a été aussi sincèrement applaudie.',
  atelier: 'Le premier vélo est arrivé avant la porte. On l’a réparé dehors, devant tout le monde.',
  boutique: 'La vitrine est prête. Un mannequin porte déjà un casque à l’envers, et personne n’ose le lui dire.',
  secours: 'Premier patient : le ruban d’inauguration, coupé un peu trop près du doigt du maire.',
  hebergement: 'La première nuit affiche complet. À vingt-deux heures, tout le monde parlait encore de demain.',
  ecole: 'Neuf élèves, neuf dossards trop grands. Le premier exercice : retrouver ses mains.',
  pumptrack: 'Aucun pédalier n’a tourné de l’après-midi. Les parents ont essayé aussi, à la nuit tombée.',
  lavage: 'Le premier vélo est ressorti d’une autre couleur. Son propriétaire a demandé à revoir le premier.',
  camping: 'Douze tentes, onze maillets perdus. Le douzième fait le tour des emplacements.',
  bureau: 'Un vrai bureau, avec une vraie porte. Quelqu’un a frappé, juste pour voir si cela marchait.',
  parking2: 'La première voiture a pris deux places, par habitude. La deuxième a klaxonné, par habitude aussi.',
  solaire: 'Les panneaux ont été branchés à midi. À midi une, tout le monde regardait passer les nuages d’un autre œil.',
  piquenique: 'Une famille a inauguré la première table. Une fourmi a inauguré la famille.',
  ebike: 'Au premier essai, une grand-mère a doublé son petit-fils. Il demande une enquête.',
  parcenfants: 'Ouvert depuis dix minutes, et déjà un chef, deux clans et un trésor enterré.',
  glacier: 'Premier cornet, première chute de cornet, premier cornet offert. Tout fonctionne.',
  photo: 'La première photo est floue, de travers, et tout le monde y rit. Elle est accrochée à l’entrée.',
  airbag: 'Le premier à sauter a crié. Le deuxième a crié plus fort. Le coussin, lui, a soupiré.',
  scene: 'Essai de micro : « Un, deux. » Le public a répondu « trois ». Ce sera un bon public.',
  musee: 'Les portes s’ouvrent. Un ancien s’arrête devant une vitrine et dit : « C’est le mien. »',
  resto: 'La première table a choisi la vue. La deuxième aussi. Il va falloir plus de fenêtres.',
  tyrolienne: 'Premier départ, premier cri. On l’a entendu au village. Il y a eu trois réservations.',
  observatoire: 'À la tombée du jour, la coupole a tourné pour la première fois. Tout le monde a baissé la voix.',
  spa: 'Premier bain chaud. Quelqu’un a dit « deux minutes ». C’était il y a une heure.',
}
/** Quand le bâtiment a déjà été inauguré : autre parc, ou autre emplacement. */
export const REOPENINGS = [
  'L’équipe connaît la recette. Le ruban a été coupé avec les ciseaux de la dernière fois.',
  'Les premiers visiteurs étaient devant la porte avant la fin des travaux. L’un d’eux tenait le ruban.',
  'Même enseigne, nouvelle vue. Quelqu’un a remis la petite plante à côté de la porte.',
  'Tout était prêt en avance. On a quand même applaudi, par tradition.',
]
type Opened = 'foret' | 'rouge' | 'noire'
export const TRAIL_OPENINGS: Record<WorldId, Record<Opened, [string, string]>> = {
  alpes: {
    foret: ['Le maire cherchait encore ses ciseaux. Un rider est passé sous le ruban, et la piste était ouverte.', 'Le maire a gardé ses ciseaux dans sa poche toute la semaine. Cette fois, il a été le plus rapide.'],
    rouge: ['Deux shapers tenaient le ruban trop haut, pour rire. Il a été franchi quand même, et largement.', 'Le ruban était encore plus haut. Il y a eu un silence, puis une ovation.'],
    noire: ['Trois volontaires, un ruban noir, et une longue hésitation. La marmotte, elle, est descendue sans discuter.', 'Les trois mêmes, au bord de la même pente. Ils ont laissé passer la marmotte, par politesse.'],
  },
  canyon: {
    foret: ['Le ruban a été coupé avec des ciseaux à moutons. Les moutons ont reculé d’un pas.', 'Les ciseaux à moutons ont repris du service. Un mouton a tenu à être sur la photo.'],
    rouge: ['Le premier rider a emporté le ruban. Un coyote a couru à côté jusqu’en bas, et personne n’a gagné.', 'Le coyote attendait déjà au départ. Il s’était échauffé.'],
    noire: ['Le vautour s’est posé sur le poteau du départ. Les trois premiers riders ont trouvé cela peu délicat.', 'Le vautour est revenu avec un ami. Tout le monde est arrivé en bas, ils sont repartis vexés.'],
  },
  ile: {
    foret: ['La doyenne a coupé le ruban à la machette, d’un seul geste. Les crabes ont traversé les premiers.', 'La doyenne a prêté sa machette. Elle a aussi donné quelques conseils de trajectoire.'],
    rouge: ['Un perroquet a volé un bout du ruban, le premier rider a gardé l’autre. Ils sont arrivés ensemble.', 'Le perroquet connaissait le chemin. Il a commenté chaque virage, sans être tendre.'],
    noire: ['Le volcan a fumé pendant le discours. Le discours a été raccourci.', 'Le volcan n’a rien dit. Tout le monde a trouvé cela encore plus impressionnant.'],
  },
}
const visits = (s: GameState, key: string) => {
  const n = s.content.counters[key]
  s.content.counters[key] = (Number.isFinite(n) ? n : 0) + 1
  return s.content.counters[key] - 1
}
/** Un chantier vient de finir. */
export function openBuilding(s: GameState, b: BuildingId) {
  const first = BUILDING_OPENINGS[b]
  if (!first) return false
  const n = visits(s, 'ouvert:' + b)
  s.news.push({ title: `${BUILDINGS[b].name} : c’est ouvert !`, text: n ? REOPENINGS[(n + b.length) % REOPENINGS.length] : first, img: 'b:' + b })
  return true
}
export const trailOpeningImg = (id: string, w: WorldId = WORLD_ID) => `histoires/ouvre-${w}-${id}`
/** Une piste vient d'être achetée. */
export function openTrail(s: GameState, id: string) {
  const texts = TRAIL_OPENINGS[WORLD_ID][id as Opened]
  if (!texts) return false
  const n = visits(s, 'inauguree:' + id)
  s.news.push({ title: `${PISTES.find((p) => p.id === id)!.name} : inauguration !`, text: texts[Math.min(n, 1)], img: trailOpeningImg(id) })
  return true
}
