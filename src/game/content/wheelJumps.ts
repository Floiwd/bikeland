// En roue libre, sur la pente du jour, les animaux de la montagne prennent le frais au milieu : on leur passe par-dessus, sans les réveiller.
import { WORLD_ID, type WorldId } from '../data'
import type { GameState } from '../state'

export interface Dozer { id: string; over: string; name: string; tale: string } // over : ce que l'on annonce en passant ; tale : ce que l'animal en pense
/** Une nouvelle espèce va à la fin de sa liste. */
export const DOZERS: Record<WorldId, Dozer[]> = {
  alpes: [
    { id: 'marmotte', over: 'la marmotte', name: 'La marmotte', tale: 'Elle a sifflé après ton passage, pas avant. Elle appelle cela un compliment.' },
    { id: 'ecureuil', over: 'l’écureuil', name: 'L’écureuil', tale: 'Il a levé les yeux, il a baissé les yeux, il a recompté ses noisettes. Le compte y est.' },
    { id: 'blaireau', over: 'le blaireau', name: 'Le blaireau', tale: 'Il ne s’est pas réveillé. Il a rêvé d’un gros oiseau à deux roues.' },
    { id: 'renard', over: 'le renard', name: 'Le renard', tale: 'Il a noté la hauteur du saut. Il revend l’information aux poules.' },
    { id: 'marcassin', over: 'le marcassin', name: 'Le marcassin', tale: 'Il a applaudi avec les oreilles. Sa mère, derrière, a fait semblant de ne rien voir.' },
    { id: 'hermine', over: 'l’hermine', name: 'L’hermine', tale: 'Pas un poil de travers. Elle a vérifié deux fois, puis elle a exigé un second passage.' },
  ],
  canyon: [
    { id: 'geocoucou', over: 'le géocoucou', name: 'Le géocoucou', tale: 'Il court plus vite que tout le monde. Par en haut, il n’y avait pas pensé.' },
    { id: 'tatou', over: 'le tatou', name: 'Le tatou', tale: 'Il s’est roulé en boule par prudence. Il a manqué le plus beau, on le lui a raconté.' },
    { id: 'coyote', over: 'le coyote', name: 'Le coyote', tale: 'Il a hurlé une note, puis il a cherché d’où venait l’ombre. Il cherche encore.' },
    { id: 'moufette', over: 'la moufette', name: 'La moufette', tale: 'Elle a hésité à lever la queue. Le saut était propre : elle l’a baissée. Merci à elle.' },
    { id: 'chien-prairie', over: 'le chien de prairie', name: 'Le chien de prairie', tale: 'Il a prévenu ses voisins, qui sont tous sortis. Au passage suivant, il y avait un public.' },
    { id: 'grandes-oreilles', over: 'le lièvre', name: 'Le lièvre à grandes oreilles', tale: 'Il t’a entendu dès le départ. Il a simplement plié les oreilles, comme on range un parapluie.' },
  ],
  ile: [
    { id: 'crabe', over: 'le crabe', name: 'Le crabe', tale: 'Il a levé les deux pinces. Dix sur dix, ou alors une menace. On a retenu dix sur dix.' },
    { id: 'tortue', over: 'la tortue', name: 'La tortue', tale: 'Le temps qu’elle lève la tête, tu étais à la bosse suivante. Elle te félicitera la semaine prochaine.' },
    { id: 'iguane', over: 'l’iguane', name: 'L’iguane', tale: 'Une seconde d’ombre au milieu de sa sieste. Il a frissonné et il a remis sa joue au soleil.' },
    { id: 'mangouste', over: 'la mangouste', name: 'La mangouste', tale: 'Debout, droite, au garde-à-vous. Elle croit que tu es un défilé.' },
    { id: 'bernard', over: 'le bernard-l’ermite', name: 'Le bernard-l’ermite', tale: 'Il a rentré la tête, puis il est ressorti demander combien de pièces fait ton casque.' },
    { id: 'paresseux', over: 'le paresseux', name: 'Le paresseux', tale: 'Il a commencé à se retourner pour te voir. Il devrait avoir fini demain.' },
  ],
}
export const dozers = () => DOZERS[WORLD_ID]
export const DOZER_KINDS = DOZERS.alpes.length
const key = (id: string) => 'saute:' + id
export const jumpedOver = (s: GameState, id: string) => { const v = s.content.counters[key(id)]; return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0 }
/** `over` : le rang de chaque animal sauté pendant la descente. */
export function keepJumps(s: GameState, over: number[]) {
  for (const k of over) { const d = dozers()[k]; if (d) s.content.counters[key(d.id)] = jumpedOver(s, d.id) + 1 }
}
