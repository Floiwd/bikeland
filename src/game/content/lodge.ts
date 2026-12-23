// « Dans la loge » : les groupes du Rappel se confient à qui joue bien. Deux confidences par groupe, rangées dans l'album.
import type { GameState } from '../state'

export const LODGE_AT = [4, 6] // phrases rejouées pour chaque confidence ; la seconde, c'est le morceau entier
interface Secret { title: string; img: string; text: string }
/** Dans l'ordre des groupes d'encore.ts. */
export const LODGE: { band: string; secrets: [Secret, Secret] }[] = [
  { band: 'Les Rayons voilés', secrets: [
    { title: 'La clé à rayons', img: 'objets/ukulele', text: 'Ils accordent le ukulélé avec une clé à rayons. Une fois, ils se sont trompés de sens : la roue jouait juste, et l’instrument roulait tout droit.' },
    { title: 'Le premier concert', img: 'histoires/groupes', text: 'Il y avait un seul spectateur, et il attendait son bus. Le bus est passé. Il est resté. C’est aujourd’hui leur batteur, et il attend toujours le suivant.' },
  ] },
  { band: 'Chambre à Air', secrets: [
    { title: 'Le nom du groupe', img: 'objets/accordeon', text: 'L’accordéon fuyait. Ils ont collé une rustine, et la rustine a tenu mieux que l’accordéon. Le nom est venu tout seul, avec un petit sifflement.' },
    { title: 'La tournée sous la pluie', img: 'histoires/boue', text: 'Onze dates, onze averses. Le public venait avec des bottes et repartait avec les leurs. La douzième, il a fait beau. Personne n’a su comment s’habiller.' },
  ] },
  { band: 'Le Trio à quatre', secrets: [
    { title: 'Les comptes', img: 'objets/harmonica', text: 'Ils partagent toujours les cachets en trois, puis ils se regardent, puis ils recommencent. Le quatrième tient la caisse. Il n’a jamais rien signalé.' },
    { title: 'La vieille affiche', img: 'histoires/concert', text: 'Sur l’affiche, ils sont trois. Le quatrième a dessiné une flèche au stylo, juste au bord : « moi, un peu plus à droite ». Ils n’ont jamais voulu la réimprimer.' },
  ] },
  { band: 'La Fanfare des freins', secrets: [
    { title: 'Le silence', img: 'objets/flute', text: 'Leur plus beau morceau dure quatre minutes, dont trois de silence. Ils le répètent beaucoup. Les voisins l’adorent, et demandent souvent un bis.' },
    { title: 'Les costumes', img: 'histoires/tutu', text: 'Le loueur s’est trompé de carton. Ils avaient demandé des vestes à galons. Ils ont joué quand même, très dignes, et le maire a dansé avec la girafe.' },
  ] },
  { band: 'Mamie Distorsion', secrets: [
    { title: 'L’ampli', img: 'objets/accordeon', text: 'Il monte jusqu’à dix. Elle a fait ajouter un onze par son petit-fils, contre des crêpes. Le onze ne sert pas à jouer : il sert à faire taire le chien d’en face.' },
    { title: 'Ce qu’elle fait le matin', img: 'histoires/mamie', text: 'Avant chaque concert, elle prend la tyrolienne et elle crie. C’est son échauffement. Zacharie dit qu’elle est en do. Elle dit que c’est la tyrolienne qui est en do.' },
  ] },
  { band: 'Les Moustaches alternées', secrets: [
    { title: 'Une seule moustache', img: 'objets/harmonica', text: 'Ils sont deux et ils n’en ont qu’une, très belle, de famille. Celui qui la porte chante. L’autre fait les chœurs, et il a un peu froid.' },
    { title: 'L’affaire de la moustache', img: 'histoires/moustache', text: 'Elle a disparu une nuit entière. Un détective l’a retrouvée endormie sur une pierre. Elle n’a rien voulu dire. Depuis, elle voyage dans un étui, avec un hublot.' },
  ] },
  { band: 'Radio Garde-Boue', secrets: [
    { title: 'La météo chantée', img: 'objets/ukulele', text: 'Elle a annoncé du soleil en fa, et il a plu. Depuis, elle chante les averses en mineur et le beau temps au conditionnel. On ne lui a plus fait un seul reproche.' },
    { title: 'L’auditeur de trois heures', img: 'histoires/radio', text: 'Chaque nuit, quelqu’un appelait et ne disait rien. Elle lui dédiait une chanson. Un soir, une voix a dit : “Merci, j’ai fini mon service.” C’était l’hôpital.' },
  ] },
  { band: 'Les Chaises longues', secrets: [
    { title: 'La répétition', img: 'objets/flute', text: 'Elle commence après la sieste et s’arrête avant la suivante. Certaines semaines, les deux se touchent. Ce sont, disent-ils, leurs meilleures semaines.' },
    { title: 'Quarante ans côte à côte', img: 'histoires/vieuxmusiciens', text: 'Ils se sont fâchés une fois, en 1994, pour un ré. Ils ne se sont pas parlé de tout l’été, mais ils ont joué chaque soir. Le ré est resté. Ils en rient, chacun de son côté.' },
  ] },
  { band: 'Néon Pédale', secrets: [
    { title: 'Le tube', img: 'objets/accordeon', text: 'Il est resté numéro un pendant neuf jours, dans un seul magasin. Le magasin vendait des lampes. La chanson éclaire encore l’entrée, paraît-il.' },
    { title: 'La veste', img: 'histoires/retro', text: 'On la voit depuis le sommet d’en face. Une fois, un égaré est rentré en marchant droit vers elle. Il a demandé un autographe, puis un manteau moins fort.' },
  ] },
]
const best = (s: GameState, band: string) => { const v = s.content.counters['loge:' + band]; return Number.isFinite(v) ? v : 0 }
const opened = (rounds: number) => LODGE_AT.filter((at) => rounds >= at).length
export const lodgeOpen = (s: GameState, key: string) => { const at = key.lastIndexOf(':'); return opened(best(s, key.slice(0, at))) > Number(key.slice(at + 1)) }
/** Fin d'un concert : vrai si le groupe se confie une fois de plus. */
export function openLodge(s: GameState, band: string, rounds: number): boolean {
  const before = best(s, band)
  if (rounds > before) s.content.counters['loge:' + band] = rounds
  return opened(rounds) > opened(before)
}
