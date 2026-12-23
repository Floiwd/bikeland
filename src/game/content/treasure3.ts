// La troisième carte au trésor : signée de ta main, dans dix ans. Plus de nouveaux lieux à deviner : on tend une ficelle entre
// deux endroits déjà trouvés sur les premières cartes, et on creuse au milieu.
import type { WorldId } from '../data'
import type { Hunt, Riddle } from './treasure'

/** Les deux bouts de chaque ficelle, par leur nom. Le milieu doit rester loin des terrains (testé). */
export const STRINGS: Record<WorldId, [string, string][]> = {
  alpes: [
    ['Le lac', 'L’épingle de la vieille route'], ['Le rocher pointu', 'La falaise de l’ouest'], ['Le torrent', 'L’épingle de la vieille route'],
    ['Le dernier rocher', 'Le sentier des prés'], ['La grande maison du village', 'La falaise de l’ouest'], ['Le lac', 'La cabane du bord de route'],
  ],
  canyon: [
    ['L’arche de la piste', 'La piste de l’est'], ['La rivière à sec', 'La grande arche de l’ouest'], ['Le château d’eau', 'La route'],
    ['La table du sommet', 'La grande arche de l’est'], ['La rivière à sec', 'La grande maison de terre'], ['L’arche de la piste', 'La route'],
  ],
  ile: [
    ['La cascade des pistes', 'Le fil blanc de l’est'], ['La grande cascade de l’ouest', 'Les cascades jumelles'], ['La maison au toit rouge', 'L’îlot noir'],
    ['Le volcan qui fume', 'Le fil blanc de l’est'], ['Le chemin de la jungle', 'L’îlot noir'], ['La cascade des pistes', 'Le pont'],
  ],
}
/** Une façon de dire « au milieu » et une lettre par étape. */
const STEPS: { place: string; clue: string; page: string }[] = [
  { place: 'Le premier milieu', clue: 'Tends une ficelle entre {a} et {b}. Creuse juste au milieu.', page: '« Bonjour. C’est toi, dans dix ans. Ne t’inquiète pas, le parc va bien. Toi aussi, à part le genou. Tu sais lequel. »' },
  { place: 'Le deuxième milieu', clue: 'Pars de {a}, marche vers {b}, et arrête-toi à la moitié du chemin.', page: '« Tu te demandes si tu as bien fait de commencer. J’ai la réponse, mais j’ai promis de ne rien dire. Regarde seulement combien de gens sourient en bas. »' },
  { place: 'Le troisième milieu', clue: '{a} et {b} se disputent ce caillou. Il est exactement entre les deux.', page: '« Un conseil : garde le vieux banc. Tu vas vouloir le changer. Ne le change pas. Quelqu’un d’important va s’y asseoir. »' },
  { place: 'Le quatrième milieu', clue: 'Un oiseau vole de {a} à {b}. À mi-parcours, il laisse tomber une boîte.', page: '« Dérailleur a appris un dixième tour. Je ne te le dis pas, tu ne me croirais pas. Achète plus de croquettes. »' },
  { place: 'Le cinquième milieu', clue: 'Autant de pas jusqu’à {a} que jusqu’à {b} : c’est ici, et nulle part ailleurs.', page: '« Il y aura une journée affreuse : la pluie, la panne et la file, tout ensemble. Le soir, vous allez tellement rire que vous en parlez encore. »' },
  { place: 'Le dernier milieu', clue: 'Une dernière ficelle, de {a} à {b}. Au milieu, j’ai laissé ce qu’il te faut.', page: '« Voilà, tu y es. Je me souviens très bien de cet instant : tu as de la terre sur les mains et tu lis ceci à voix basse. »' },
]
const fill = (t: string, a: string, b: string) => { const x = t.replace('{a}', `“${a}”`).replace('{b}', `“${b}”`); return x.charAt(0).toUpperCase() + x.slice(1) }

export function thirdHunt(world: WorldId, places: Riddle[]): Hunt {
  const at = (name: string) => places.find((p) => p.place === name)!
  return {
    who: 'signée de ta main, dans dix ans',
    intro: 'Sous le double fond, il y avait une troisième carte. L’encre est fraîche. C’est ton écriture, et la date est dans dix ans.',
    riddles: STRINGS[world].map(([a, b], i) => {
      const p = at(a), q = at(b), step = STEPS[i]
      return { x: Math.round((p.x + q.x) / 2), y: Math.round((p.y + q.y) / 2), reach: 85, place: step.place, clue: fill(step.clue, a, b), help: `${a} : ${p.help} ${b} : ${q.help}`, page: step.page }
    }),
    end: 'Le coffre est vide, ou presque : une carte blanche, un crayon taillé et un mot. « C’est à toi de l’écrire, maintenant. Prends ton temps, j’ai dix ans. Et merci pour tout ce que tu vas faire. »',
    prize: '',
  }
}
