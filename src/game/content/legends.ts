// La légende des pistes : chaque piste a son histoire, qui se dévoile à mesure qu'on la fait grandir.
import { PISTES, WORLD_ID, type WorldId } from '../data'
import type { GameState } from '../state'
import { addJournal } from './state'

type Legend = [open: string, full: string, strong: string, lit: string]
export const LEGEND_GEMS = 3
/** Une scène par chapitre : l'album, la malle, le vieux vélo, puis la veillée. */
export const LEGEND_IMGS = ['histoires/legende-album', 'histoires/legende-malle', 'histoires/legende-velo', 'histoires/legende-feu']
export const LEGENDS: Record<WorldId, Record<string, Legend>> = {
  alpes: {
    myrtilles: [
      'Au départ, c’était le chemin de Joséphine, qui descendait vendre ses myrtilles au marché avec un vélo sans freins. Elle freinait avec les pieds, et avec beaucoup de caractère.',
      'Joséphine ajoutait une bosse chaque été, « pour réveiller les fruits ». Le curé, qui passait par là à bicyclette, a écrit trois lettres à l’évêque.',
      'On raconte qu’elle n’a renversé son panier qu’une seule fois. À cet endroit précis pousse depuis un buisson énorme. Personne n’ose y toucher.',
      'Les soirs d’été, on entend parfois une sonnette, tout en haut, et personne n’arrive. Les anciens lèvent leur verre. « C’est Joséphine. Laissez-lui la place. »',
    ],
    lac: [
      'Le sentier fait un grand détour autour du lac. Personne ne sait pourquoi : la ligne droite serait plus courte de deux cents mètres.',
      'La réponse était dans les archives : le traceur, Anselme, était amoureux de la gardienne du lac. Il a dessiné un détour pour passer deux fois devant sa fenêtre.',
      'La gardienne s’appelait Lucie. Dans son cahier, à la date de l’ouverture, on lit : « Encore passé. N’ose pas s’arrêter. J’ai planté des fleurs dans le virage pour qu’il ralentisse. »',
      'Il a fini par s’arrêter, un soir, à cause d’une crevaison. Un clou, tout neuf, planté bien droit. Lucie n’a jamais avoué. Ils ont été mariés cinquante et un ans.',
    ],
    foret: [
      'Les bûcherons descendaient ici leurs troncs sur des luges. Les virages sont si bien dessinés parce qu’un tronc de deux tonnes ne négocie pas.',
      'Le meilleur lugeur s’appelait Barnabé. Il descendait debout sur le tronc, les bras croisés, en sifflant. Sa mère descendait à pied derrière, sans siffler.',
      'Un hiver, Barnabé a parié qu’il arriverait avant l’écho de son propre cri. Les témoins sont formels : ils ont vu le tronc d’abord, et entendu le « ouh » après.',
      'La nuit, sous les lampes, les arbres font une ombre qui a la forme d’un homme debout, les bras croisés. Les riders la saluent. Elle, elle ne salue pas : elle siffle.',
    ],
    rouge: [
      'La crête servait de raccourci aux facteurs. Le courrier arrivait en quarante minutes au village d’en bas, souvent un peu décoiffé.',
      'Le facteur Octave notait ses temps au dos des lettres. Une dame a reçu les vœux de sa sœur avec la mention : « 38 min 12, vent de face ».',
      'Le jour de ses soixante ans, Octave a battu son record avec une armoire normande sur le dos. Elle était destinée à la mairie. Elle y est toujours, et la porte ferme encore.',
      'Sa dernière tournée s’est faite de nuit, à la lampe. Tout le village l’attendait en bas avec des lanternes. Il a dit : « Pas de courrier ce soir. Je voulais juste descendre. »',
    ],
    noire: [
      'Sur les vieilles cartes, il n’y a rien à cet endroit. Seulement une petite croix et la mention, au crayon : « Non ».',
      'La première à la descendre fut une géomètre, Hortense, venue mesurer la pente. L’instrument est tombé. Elle est allée le chercher. Elle a trouvé cela « instructif ».',
      'Dans son rapport, Hortense a écrit que la pente était « impraticable ». Elle l’a redescendue onze fois pour en être certaine.',
      'Sa petite-fille a retrouvé la carte d’origine. Sous le « Non », gommé mais encore lisible à la lampe, il y avait un deuxième mot : « Non, pas sans moi. »',
    ],
  },
  canyon: {
    t1: [
      'Les dunes ont avancé de trois mètres en un siècle. La piste avance avec elles, et personne n’a jamais pensé à prévenir le cadastre.',
      'Un marchand de tapis, Saturnin, y a perdu sa cargaison lors d’une tempête. En dévalant pour la rattraper, assis sur le dernier tapis, il a inventé la glisse et abandonné le commerce.',
      'Chaque printemps, le vent découvre un bout de tapis rouge. On le photographie, on le recouvre. La règle est simple : on ne tire pas dessus.',
      'La nuit, le sable refroidit et chante. Les savants parlent de grains qui frottent. Les anciens, eux, disent que Saturnin compte encore ses tapis.',
    ],
    t2: [
      'L’Arche tient debout depuis douze millions d’années. Passer dessous à vélo dure une seconde et demie. Tout le monde baisse la tête, alors qu’il reste vingt mètres.',
      'Deux familles se disputaient le canyon. Elles se sont retrouvées sous l’Arche pour régler l’affaire. Il pleuvait : elles sont restées trois jours au sec, et ont fini par jouer aux cartes.',
      'La partie n’a jamais été terminée. Le jeu est encore dans une boîte en fer, au creux de la roche, avec un mot : « À Dolorès de jouer. »',
      'Les descendantes de Dolorès viennent une fois l’an, à la lanterne. Elles soulèvent la boîte, regardent les cartes, et la reposent. « Elle réfléchit encore. »',
    ],
    t3: [
      'La Corniche servait aux mules de la mine. Une seule, Impératrice, acceptait de passer la première. Les autres avaient leurs raisons.',
      'Impératrice s’arrêtait toujours au même virage, et refusait d’avancer pendant exactement une minute. Les mineurs râlaient. Un jour, le rocher d’après est tombé, pendant la minute.',
      'Depuis, les mineurs ont observé la minute. La mine a fermé, les mules sont parties, mais au bord du virage il reste un banc, un abreuvoir et une plaque : « On attend Impératrice. »',
      'À la nuit tombée, sous les lampes, on distingue des traces de sabots dans le grès. Elles vont toutes vers le bas, sauf une paire, tournée vers la vue.',
    ],
  },
  ile: {
    t1: [
      'Les fougères de cette piste repoussent en une nuit. Le premier jardinier de l’île a tenu une semaine. Le deuxième s’est assis, a regardé, et a déclaré que c’était très bien comme ça.',
      'Ce deuxième jardinier, Célestin, a tracé le chemin en suivant sa tortue. Il a fallu quatre mois. La tortue connaissait tous les passages plats.',
      'La tortue s’appelait Rapide. Elle a fait la descente complète une seule fois, sur un porte-bagages. Elle a gardé les yeux ouverts tout du long, ce que peu de riders peuvent dire.',
      'Les soirs de lampes, une grosse pierre ronde apparaît au bord de la piste. Le matin, elle n’y est plus. Célestin aurait souri : elle a toujours aimé rentrer tard.',
    ],
    t2: [
      'Derrière la cascade, il y a une grotte. Tous les enfants de l’île le savent, et tous les parents font semblant de l’ignorer.',
      'La grotte servait d’école buissonnière. On y a trouvé trente-deux ardoises. Sur l’une d’elles, d’une très belle écriture : « Je ne dois pas aller derrière la cascade », copié cent fois.',
      'L’écriture était celle de l’institutrice, Mme Vaïana. Elle venait y corriger les cahiers, les pieds dans l’eau. Elle se punissait elle-même, par souci d’équité.',
      'La nuit, une lueur bouge derrière le rideau d’eau. On ne s’approche pas. On pose un cahier sur la pierre. Au matin, dit-on, les fautes sont soulignées.',
    ],
    t3: [
      'Le volcan dort depuis trois cents ans. La coulée a gardé la forme de la dernière vague de lave : la piste n’a eu qu’à la suivre, avec respect et de bonnes suspensions.',
      'Une cuisinière, Aïmata, y faisait cuire ses ignames directement sur la roche tiède. Son restaurant n’avait ni toit, ni gaz, ni concurrent.',
      'Le jour où la roche a refroidi, Aïmata est montée au cratère pour se plaindre. On ne sait pas ce qu’elle a dit. Le lendemain, la troisième dalle était chaude. Elle l’est encore.',
      'De nuit, sous les lampes, une odeur d’igname grillée flotte sur le dernier virage. Les chronos y sont mauvais. Tout le monde ralentit.',
    ],
  },
}
const STEPS = ['Ouvre la piste', 'Aménage toutes ses places', 'Renforce chacun de ses éléments', 'Éclaire-la pour les nocturnes']
const key = (id: string) => 'legende:' + id

/** Chapitres connus : le premier dès l'ouverture, les autres gagnés pour toujours. */
export const legendKnown = (s: GameState, id: string) => {
  const told = s.content.counters[key(id)] ?? 0 // chapitres gagnés après le premier
  return told ? Math.min(4, told + 1) : s.pistes[id].open ? 1 : 0
}
export const legendText = (id: string) => LEGENDS[WORLD_ID][id]
export const legendNext = (s: GameState, id: string) => STEPS[legendKnown(s, id)] as string | undefined

const ready = (s: GameState, id: string) => {
  const p = s.pistes[id]
  return [p.open, p.slots.every(Boolean), p.lv.every((l) => l > 0), p.lit === true][legendKnown(s, id)] ?? false
}
/** La première phrase du chapitre, pour donner envie de lire les autres. */
export const teaser = (t: string) => /^.+?[.?!…](?=\s|$)/.exec(t)?.[0] ?? t
/** Le soir : au plus un chapitre par jour, pour laisser le temps de le lire. */
export function tellLegends(s: GameState) {
  const p = PISTES.find((x) => s.pistes[x.id].open && ready(s, x.id))
  if (!p) return
  const n = legendKnown(s, p.id)
  s.content.counters[key(p.id)] = n
  s.gems += LEGEND_GEMS
  const text = LEGENDS[WORLD_ID][p.id][n]
  s.news.push({ title: `La légende de la piste « ${p.name} »`, text: `${teaser(text)} La suite se lit sur la fiche de la piste, chapitre ${n + 1}. +${LEGEND_GEMS} gemmes.`, img: LEGEND_IMGS[n], minor: true })
  addJournal(s, `Légende : ${p.name}`, text, LEGEND_IMGS[n])
}
