// Les décisions que toute partie rencontre dans ses six premières semaines, racontées autrement au canyon et sur l'île :
// mêmes choix et mêmes effets, mais une autre histoire à qui change de montagne. Les textes d'origine servent aux Alpes.
import { WORLD_ID, type WorldId } from '../data'
import type { Dilemma } from './dilemmas'
import { BUILDING_WORDS } from './buildingWordsHere'
import { CREW_WORDS } from './crewWordsHere'
import { DAY_WORDS } from './dayWordsHere'
import { DEED_WORDS } from './deedWordsHere'
import { GROUP_WORDS } from './groupWordsHere'
import { LEGACY_WORDS } from './legacyWordsHere'
import { SEASON_WORDS } from './seasonWordsHere'
import { SEQUEL_WORDS } from './sequelWordsHere'
import { STAFF_WORDS } from './staffWordsHere'
import { STAR_WORDS } from './starWordsHere'
import { TRAIL_WORDS } from './trailWordsHere'
import { VISIT_WORDS } from './visitWordsHere'
import { YEAR_WORDS } from './yearWordsHere'

/** `ends` : la suite de chaque choix, dans l'ordre. `labels` : les réponses, quand elles changent aussi. `risk` : la mauvaise surprise du premier choix ; `risks` : celle de chaque choix. */
export interface LocalWords { title: string; text: string; ends?: string[]; labels?: string[]; risk?: string; risks?: (string | undefined)[] }

export const WORDS_HERE: Record<Exclude<WorldId, 'alpes'>, Record<string, LocalWords>> = {
  canyon: {
    drone: {
      title: 'Un drone sur un cactus',
      text: 'Un adolescent a posé son drone sur le plus haut cactus du parc, juste au-dessus de la piste bleue. Il assure que c’est le cactus qui s’est approché.',
      labels: ['Faire venir quelqu’un, avec des gants', 'Secouer le cactus'],
      ends: [
        'Drone récupéré, onze épines aussi. Les images montrent le canyon comme personne ne l’avait vu. Il te les offre.',
        'Avec une perche, et très poliment. Le drone est tombé dans ses mains. Le cactus n’a rien dit.',
      ],
      risks: [undefined, 'Il est tombé sur le seul rocher à la ronde. Le cactus, lui, va bien.'],
    },
    chien: {
      title: 'Il a trouvé la seule ombre',
      text: 'Celle du panneau, large comme une planche. Un border collie s’y est couché à l’aube et se décale avec elle, sans jamais ouvrir l’œil. Ni collier, ni maître à trente kilomètres.',
      ends: [
        'Il s’appelle désormais Dérailleur, et il a sa propre gamelle d’ombre. Occupe-toi de lui chaque jour dans Gestion, onglet Vie : il apprend vite.',
        'Ses maîtres campaient au bout de la piste. Ils le cherchaient avec une saucisse au bout d’un bâton. Ils t’ont laissé la saucisse.',
      ],
    },
    chien2: {
      title: 'Dérailleur a volé la loi',
      text: 'Trois burgers, un gant, puis l’autre gant : ceux de la shérif. Elle a rempli un avis de recherche, avec une photo. Il y sourit beaucoup trop.',
      labels: ['Imprimer l’avis en grand', 'Payer la caution'],
      ends: [
        'On le voit jusqu’à la station-service. La récompense promise est un burger. Trois personnes l’ont déjà ramené, par principe.',
        'La shérif a compté la somme, puis elle a acheté des burgers avec. Pour les pièces à conviction, dit-elle.',
      ],
    },
    chien3: {
      title: 'Quatre oreilles de travers',
      text: 'Dérailleur rentre chaque matin couvert de paille. Au ranch d’à côté, la chienne qui garde les chevaux vient d’avoir quatre chiots. Le rancher a regardé les oreilles, puis il t’a regardé.',
      ends: [
        'Pignon, Pédale, Rustine et Jean-Pierre. Le rancher voulait « Éclair » quatre fois. Il a perdu le vote.',
        'Elle dort dans un chapeau posé à l’envers. Personne n’ose demander à qui est le chapeau.',
      ],
    },
    concurrent: {
      title: 'Des lumières en face',
      text: 'Cette nuit, le plateau d’en face s’est allumé d’un coup. « Mega Ride » a installé des écrans, des projecteurs et des forfaits cassés. Les coyotes se sont tus. Ils n’aiment pas la musique.',
      ends: [
        'Chez toi, on offre de l’eau fraîche et un coin d’ombre. Au bout d’une semaine, tout le monde a choisi son plateau.',
        'Un drap, une lanterne et trois mots, visibles à dix kilomètres. Le lendemain, il y avait la queue.',
        'La nuit, on voit des vélos traverser vers la lumière, comme des papillons. Certains sont des habitués.',
      ],
    },
    concurrent2: {
      title: 'Un homme en costume, dans le désert',
      text: 'Le directeur de Mega Ride a marché depuis son plateau, faute de réseau pour appeler. Le vent a emporté deux de ses virages. Il voudrait savoir comment les tiens restent en place.',
      ends: [
        'Un seul forfait pour les deux plateaux. Il est reparti avec une gourde, un accord, et du sable plein les chaussures.',
        'La réponse tenait en un mot : arroser. Il a payé la phrase entière.',
        'Il a remercié et il est reparti à pied. Ses clients, eux, avaient déjà fait le chemin dans l’autre sens.',
      ],
    },
    enseigne: {
      title: 'Un panneau que le vent a effacé',
      text: 'La poussière a décapé l’entrée jusqu’au bois. Les riders disent « le parc », le conducteur de la diligence dit « là où ça crie ». Le peintre attend, pinceau levé, dos au vent. Il est temps de lui donner un nom.',
    },
    'exploit-plaque': {
      title: 'La plaque est brûlante',
      text: 'La plaque du Guide des Sentiers est arrivée à midi, par quarante degrés. On se la passe de main en main, très vite. Il faut décider où l’accrocher avant que quelqu’un la lâche.',
      labels: ['Une fête au coucher du soleil', 'Au-dessus de la caisse', 'Dans la salle de l’équipe'],
      ends: [
        'La shérif a coupé le ruban, puis une part de gâteau, avec le même couteau. Tout le canyon était là, coyotes compris, mais plus loin.',
        'Le matin, elle éblouit tout le parking. On arrive les yeux fermés, mais on arrive.',
        'C’est leur travail, c’est leur mur, et c’est la seule pièce au frais. Depuis, les réunions durent plus longtemps.',
      ],
    },
    'exploit-cuisine': {
      title: 'L’inspecteur a posé sa valise',
      text: 'Dedans, il y a un tablier, un sachet de piments et sa lettre de démission. Trois sapins dans un désert, il dit qu’il ne pourra jamais écrire mieux. Il veut cuisiner, et « enfin être noté par les autres ».',
      ends: [
        'Il se met une note après chaque burger. Il s’est donné la moyenne une fois, un mardi. Les clients, eux, font la queue en plein soleil.',
        'On réserve trois semaines à l’avance. Il cuisine en lunettes noires. Ici, au moins, personne ne trouve cela étrange.',
      ],
      risk: 'Il note aussi les clients. La shérif a reçu une étoile. Elle en avait déjà une, et elle préférait la sienne.',
    },
    'margaux-equipe': {
      title: 'Sept adjoints et un lézard',
      text: 'Margaux a recruté à la récréation : l’inspection des bosses compte désormais sept adjoints. Le plus petit s’occupe des cailloux. Il en a déjà rapporté un qui bougeait. C’était un lézard, il est resté dans l’équipe.',
      ends: [
        'Sept enfants, sept gourdes, sept carnets, et une seule règle : ne rien toucher sans le noter. Ils ont tout noté. Ils sont repartis tout rouges, de poussière.',
        'Onze pages, dont neuf de dessins et une de sable. Le responsable des cailloux propose un musée. L’équipe a libéré une étagère, à l’ombre pour le lézard.',
      ],
    },
  },
  ile: {
    drone: {
      title: 'Un drone parmi les noix de coco',
      text: 'Tout en haut du cocotier, au-dessus de la piste bleue, il y a neuf noix de coco et un drone. L’adolescent en dessous n’est plus très sûr de vouloir rester en dessous.',
      labels: ['Appeler le grimpeur du village', 'Secouer le cocotier'],
      ends: [
        'Il est redescendu avec le drone et le goûter. Sur les images, on voit toute l’île, et le grimpeur qui salue.',
        'Le drone est tombé pile dans ses mains. Les noix de coco, pile à côté. On a applaudi, un peu plus loin.',
      ],
      risks: [undefined, 'Le drone est tombé sur la noix de coco. La noix de coco a gagné.'],
    },
    chien: {
      title: 'Il est arrivé à la nage',
      text: 'Un border collie est sorti du lagon ce matin. Il s’est secoué sur la file d’attente, puis il a pris sa place, au bout, comme tout le monde. Aucun bateau en vue.',
      ends: [
        'Il s’appelle désormais Dérailleur, et il sent encore un peu la mer. Occupe-toi de lui chaque jour dans Gestion, onglet Vie : il apprend vite.',
        'Un voilier est revenu le chercher, tout penaud. À bord, ils avaient compté les gilets, pas le chien. Ils racontent ton parc à chaque escale.',
      ],
    },
    chien2: {
      title: 'Dérailleur a une cachette',
      text: 'Il manque un gant, trois burgers et une palme. La marée basse a tout révélé : un trou dans le sable, très bien rangé. Un pêcheur a pris la photo, et toute l’île l’a vue.',
      labels: ['Ouvrir la cachette au public', 'Tout rendre à chacun'],
      ends: [
        'On visite à marée basse. Le guide a une oreille de travers, et il ajoute une pièce à la collection chaque matin.',
        'Le gant est irrécupérable, la palme est rendue. Pour les burgers, tout le monde a préféré ne pas demander.',
      ],
    },
    chien3: {
      title: 'La pirogue ne sort plus',
      text: 'Son propriétaire a renoncé à pêcher : quatre chiots dorment au fond, avec la chienne du village. Ils ont tous une oreille de travers. Dérailleur monte la garde, l’air de n’y être pour rien.',
      ends: [
        'Pignon, Pédale, Rustine et Jean-Pierre. On a voté avec des coquillages. Jean-Pierre en a mangé deux.',
        'Elle suit son père partout. Hier, elle a rapporté sa première tong. Il en était tout ému.',
      ],
    },
    concurrent: {
      title: 'L’îlot d’en face clignote',
      text: 'Une barge a déchargé des écrans toute la semaine. Ce soir, « Mega Ride » a ouvert sur l’îlot d’en face, avec des forfaits cassés et une sono que l’on entend sous l’eau. Les poissons ont déménagé chez toi.',
      ends: [
        'Un collier de fleurs, un jus frais, un prénom retenu. Ceux qui étaient allés voir en face sont revenus par le bateau suivant.',
        'Dix pirogues, dix drapeaux, un tour complet de l’îlot en chantant. On n’a rien dit de mal. On a chanté très fort.',
        'Le bateau du matin part plein dans le mauvais sens. Quelques habitués font semblant de regarder les poissons.',
      ],
    },
    concurrent2: {
      title: 'Un costume dans une pirogue',
      text: 'Le directeur de Mega Ride a traversé le lagon en ramant lui-même, d’un seul côté. Il est arrivé une heure après son discours. La pluie emporte ses pistes, et il cherche quelqu’un qui sait les entretenir.',
      ends: [
        'Un forfait commun, bateau compris. Il a signé avec le stylo que tu lui as prêté. Le sien était au fond du lagon.',
        'Il a payé sans discuter, en billets mouillés. Ses virages ressemblent enfin à des virages.',
        'Il est reparti en ramant de l’autre côté. Il tourne encore. Ses clients, eux, ont pris le bateau pour venir chez toi.',
      ],
    },
    enseigne: {
      title: 'Le panneau a trop poussé',
      text: 'On l’a planté en bois vert, et il a fait des feuilles. Le peintre les a coupées, puis il a levé son pinceau. Les riders disent « le parc », les rameurs disent « là où ça mousse ». Il est temps de lui donner un nom.',
    },
    'exploit-plaque': {
      title: 'La plaque a pris l’eau',
      text: 'La plaque du Guide des Sentiers est tombée de la pirogue à l’arrivée. Un enfant a plongé, et il l’a remontée avec un petit crabe dessus. Le crabe tient bon. Il reste à choisir le mur.',
      labels: ['Une inauguration avec toute l’île', 'Au-dessus de la caisse', 'Dans la salle de l’équipe'],
      ends: [
        'La doyenne a béni la plaque, le mur et l’échelle. Le discours a duré une chanson. Le crabe a eu droit aux applaudissements.',
        'On la voit depuis le bateau. On voit aussi qu’elle penche. Le crabe prétend que c’est la mer qui penche.',
        'C’est leur travail, c’est leur mur. Le lendemain, tout le monde est arrivé en avance, avec des fleurs pour le crabe.',
      ],
    },
    'exploit-cuisine': {
      title: 'L’inspecteur a raté son bateau',
      text: 'Trois fois de suite, et la troisième, il courait dans l’autre sens. Depuis ton troisième sapin, il n’a plus envie de noter. Il veut un tablier, une plancha et « enfin être noté par les autres ».',
      ends: [
        'Il se met une note après chaque burger au poisson. Il est sévère. Les pêcheurs, eux, reviennent avant même d’avoir pêché.',
        'On réserve trois semaines à l’avance. Il porte la toque, une chemise à fleurs et, par nostalgie, les lunettes noires.',
      ],
      risk: 'Il note aussi les clients. La doyenne a reçu deux étoiles. Elle les lui a rendues, avec la recette de sa grand-mère.',
    },
    'margaux-equipe': {
      title: 'Margaux recrute au bord de l’eau',
      text: 'Pour entrer à l’inspection des bosses, il fallait tenir une minute sans parler, sous l’eau. Sept adjoints ont été reçus. L’un d’eux est préposé aux cailloux. Il en a déjà les poches pleines, et il flotte moins bien.',
      ends: [
        'Sept enfants, sept carnets, une seule règle : ne rien toucher sans le noter. Ils ont tout noté. La mer a effacé la moitié, ils ont recommencé avec joie.',
        'Onze pages, dont neuf de dessins et une tache de mangue. Le responsable des cailloux propose un musée. L’équipe a libéré une étagère.',
      ],
    },
  },
}

/** La même décision, racontée comme ici. Les effets, les coûts et le rang des choix ne changent jamais : les parties en cours s'y retrouvent. */
export function toldHere(d: Dilemma, world: WorldId = WORLD_ID): Dilemma {
  const w = world === 'alpes' ? undefined : WORDS_HERE[world][d.id] ?? STAR_WORDS[world][d.id] ?? STAFF_WORDS[world][d.id] ?? GROUP_WORDS[world][d.id] ?? BUILDING_WORDS[world][d.id] ?? TRAIL_WORDS[world][d.id] ?? YEAR_WORDS[world][d.id] ?? CREW_WORDS[world][d.id] ?? DAY_WORDS[world][d.id] ?? SEASON_WORDS[world][d.id] ?? LEGACY_WORDS[world][d.id] ?? SEQUEL_WORDS[world][d.id] ?? DEED_WORDS[world][d.id] ?? VISIT_WORDS[world][d.id]
  if (!w) return d
  return {
    ...d, title: w.title, text: w.text,
    choices: d.choices.map((c, i) => {
      const risk = w.risks?.[i] ?? (i === 0 ? w.risk : undefined)
      return { ...c, label: w.labels?.[i] ?? c.label, text: w.ends?.[i] ?? c.text, ...(c.risk && risk ? { risk: { ...c.risk, text: risk } } : {}) }
    }),
  }
}
